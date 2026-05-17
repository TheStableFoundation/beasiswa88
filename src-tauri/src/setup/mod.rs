pub mod setup_application_filesystem;
pub mod setup_onde;

use crate::constants::{ACCOUNT_STORE, SMBCLOUD_AUTH_ENV_KEY, STORE};
use setup_application_filesystem::setup_application_filesystem;
use tauri::App;

const INSTALLATION_ID_KEY: &str = "installation_id";

pub fn setup(app: &App) -> Result<(), Box<dyn std::error::Error>> {
    setup_application_filesystem(app)?;

    let installation_id = resolve_installation_id(app);
    let gresiq_environment = resolve_gresiq_environment(app);
    setup_onde::setup_onde(&installation_id, &gresiq_environment);

    Ok(())
}

fn resolve_gresiq_environment(app: &App) -> String {
    use tauri_plugin_store::StoreExt;

    let default = if cfg!(debug_assertions) {
        "development"
    } else {
        "production"
    };

    let store = match app.handle().store(ACCOUNT_STORE) {
        Ok(store) => store,
        Err(error) => {
            log::warn!("failed to open account store for environment: {error}");
            return if cfg!(debug_assertions) {
                "dev".to_string()
            } else {
                "production".to_string()
            };
        }
    };

    let environment = store
        .get(SMBCLOUD_AUTH_ENV_KEY)
        .and_then(|value| value.as_str().map(String::from))
        .unwrap_or_else(|| default.to_string());

    match environment.as_str() {
        "development" => "dev".to_string(),
        _ => "production".to_string(),
    }
}

fn resolve_installation_id(app: &App) -> String {
    use tauri_plugin_store::StoreExt;

    let store = match app.handle().store(STORE) {
        Ok(store) => store,
        Err(error) => {
            log::warn!("failed to open store for installation_id: {error}");
            return uuid::Uuid::new_v4().to_string();
        }
    };

    if let Some(value) = store.get(INSTALLATION_ID_KEY) {
        if let Some(installation_id) = value.as_str() {
            return installation_id.to_string();
        }
    }

    let installation_id = uuid::Uuid::new_v4().to_string();
    store.set(INSTALLATION_ID_KEY, serde_json::json!(installation_id.clone()));

    if let Err(error) = store.save() {
        log::warn!("failed to persist installation_id: {error}");
    }

    installation_id
}
