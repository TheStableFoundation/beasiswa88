use serde::{Deserialize, Serialize};
use smbcloud_auth_sdk::{
    client_credentials::ClientCredentials, login, logout, me, remove, signup,
};
use smbcloud_model::error_codes::{ErrorCode, ErrorResponse};
use smbcloud_model::{account::User, login::AccountStatus, signup::SignupResult};
use smbcloud_network::environment::Environment;

// Set at build time: build.rs passes them from the repo's .env, or the
// environment sets them (the release workflow uses the CI secrets). There are
// no fallbacks in the source, so a build without them cannot sign in.
const DEFAULT_DEV_APP_ID: &str = "";
const DEFAULT_DEV_APP_SECRET: &str = "";
const DEFAULT_PRODUCTION_APP_ID: &str = "";
const DEFAULT_PRODUCTION_APP_SECRET: &str = "";

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CredentialsInput {
    pub email: String,
    pub password: String,
}

#[derive(Debug, Clone, Copy, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum AuthEnvironment {
    Development,
    Production,
}

#[tauri::command]
pub async fn signup_user(
    input: CredentialsInput,
    auth_environment: Option<AuthEnvironment>,
) -> Result<SignupResult, ErrorResponse> {
    match signup::signup_with_client(
        environment(auth_environment),
        client_credentials(auth_environment),
        input.email,
        input.password,
    )
    .await
    {
        Ok(result) => Ok(result),
        Err(ErrorResponse::Error {
            error_code: ErrorCode::ParseError,
            ..
        }) => {
            // The account was created but the server response didn't match
            // the expected SignupResult shape. Treat as success.
            Ok(SignupResult {
                code: None,
                message: "Akun jadi. Cek email dulu sebelum masuk.".to_string(),
                data: None,
            })
        }
        Err(e) => Err(e),
    }
}

#[tauri::command]
pub async fn sign_in_user(
    input: CredentialsInput,
    auth_environment: Option<AuthEnvironment>,
) -> Result<AccountStatus, ErrorResponse> {
    login::login_with_client(
        environment(auth_environment),
        client_credentials(auth_environment),
        input.email,
        input.password,
    )
    .await
}

#[tauri::command]
pub async fn current_user(
    access_token: String,
    auth_environment: Option<AuthEnvironment>,
) -> Result<User, ErrorResponse> {
    me::me_with_client(
        environment(auth_environment),
        client_credentials(auth_environment),
        &access_token,
    )
    .await
}

#[tauri::command]
pub async fn sign_out_user(
    access_token: String,
    auth_environment: Option<AuthEnvironment>,
) -> Result<(), ErrorResponse> {
    logout::logout_with_client(
        environment(auth_environment),
        client_credentials(auth_environment),
        access_token,
    )
    .await
}

#[tauri::command]
pub async fn delete_current_user(
    access_token: String,
    auth_environment: Option<AuthEnvironment>,
) -> Result<(), ErrorResponse> {
    remove::remove_with_client(
        environment(auth_environment),
        client_credentials(auth_environment),
        &access_token,
    )
    .await
}

#[tauri::command]
pub fn switch_smbcloud_environment(auth_environment: AuthEnvironment) {
    let runtime_environment = match auth_environment {
        AuthEnvironment::Development => "development",
        AuthEnvironment::Production => "production",
    };
    let gresiq_environment = match auth_environment {
        AuthEnvironment::Development => "dev",
        AuthEnvironment::Production => "production",
    };

    std::env::set_var("SMBCLOUD_RUNTIME_ENVIRONMENT", runtime_environment);
    std::env::set_var("GRESIQ_ENVIRONMENT", gresiq_environment);
}

fn environment(auth_environment: Option<AuthEnvironment>) -> Environment {
    match auth_environment.unwrap_or_else(default_auth_environment) {
        AuthEnvironment::Development => Environment::Dev,
        AuthEnvironment::Production => Environment::Production,
    }
}

fn default_auth_environment() -> AuthEnvironment {
    match std::env::var("SMBCLOUD_RUNTIME_ENVIRONMENT").as_deref() {
        Ok("development") => AuthEnvironment::Development,
        Ok("production") => AuthEnvironment::Production,
        _ => {
            if cfg!(debug_assertions) {
                AuthEnvironment::Development
            } else {
                AuthEnvironment::Production
            }
        }
    }
}

/// Public-client note: these credentials are embedded into the app binary.
/// Treat them as non-confidential client identifiers, not as secrets.
fn client_credentials(
    auth_environment: Option<AuthEnvironment>,
) -> ClientCredentials<'static> {
    let (app_id, app_secret) = match auth_environment.unwrap_or_else(default_auth_environment) {
        AuthEnvironment::Development => (
            compile_time_value("SMBCLOUD_APP_ID_DEV").unwrap_or(DEFAULT_DEV_APP_ID),
            compile_time_value("SMBCLOUD_APP_SECRET_DEV")
                .unwrap_or(DEFAULT_DEV_APP_SECRET),
        ),
        AuthEnvironment::Production => (
            compile_time_value("SMBCLOUD_APP_ID_PRODUCTION")
                .unwrap_or(DEFAULT_PRODUCTION_APP_ID),
            compile_time_value("SMBCLOUD_APP_SECRET_PRODUCTION")
                .unwrap_or(DEFAULT_PRODUCTION_APP_SECRET),
        ),
    };

    ClientCredentials { app_id, app_secret }
}

fn compile_time_value(variable_name: &str) -> Option<&'static str> {
    match variable_name {
        "SMBCLOUD_APP_ID_DEV" => option_env!("SMBCLOUD_APP_ID_DEV").filter(|value| !value.trim().is_empty()),
        "SMBCLOUD_APP_SECRET_DEV" => {
            option_env!("SMBCLOUD_APP_SECRET_DEV").filter(|value| !value.trim().is_empty())
        }
        "SMBCLOUD_APP_ID_PRODUCTION" => {
            option_env!("SMBCLOUD_APP_ID_PRODUCTION").filter(|value| !value.trim().is_empty())
        }
        "SMBCLOUD_APP_SECRET_PRODUCTION" => option_env!("SMBCLOUD_APP_SECRET_PRODUCTION")
            .filter(|value| !value.trim().is_empty()),
        _ => None,
    }
}
