use std::path::PathBuf;
use tauri::{App, Manager};

pub fn setup_application_filesystem(app: &App) -> Result<(), Box<dyn std::error::Error>> {
    let app_data_dir = app.path().app_data_dir()?;
    std::fs::create_dir_all(&app_data_dir)?;

    setup_hf_home(&app_data_dir)?;
    setup_tmpdir(&app_data_dir)?;

    Ok(())
}

fn setup_hf_home(base_dir: &PathBuf) -> Result<(), Box<dyn std::error::Error>> {
    let models_home = base_dir.join("models");
    let model_hub = models_home.join("hub");

    std::fs::create_dir_all(&model_hub)?;

    if std::env::var("HF_HOME").is_err() {
        std::env::set_var("HF_HOME", &models_home);
    }

    if std::env::var("HF_HUB_CACHE").is_err() {
        std::env::set_var("HF_HUB_CACHE", &model_hub);
    }

    Ok(())
}

fn setup_tmpdir(base_dir: &PathBuf) -> Result<(), Box<dyn std::error::Error>> {
    let current_tmp = std::env::temp_dir();
    let probe_file = current_tmp.join(".beasiswa88_tmp_probe");
    let tmp_is_writable = std::fs::write(&probe_file, b"probe")
        .and_then(|_| std::fs::remove_file(&probe_file))
        .is_ok();

    if tmp_is_writable {
        return Ok(());
    }

    let app_tmp = base_dir.join("tmp");
    std::fs::create_dir_all(&app_tmp)?;
    std::env::set_var("TMPDIR", &app_tmp);

    Ok(())
}
