use super::*;
use tauri::AppHandle;

#[cfg(any(
    target_os = "macos",
    target_os = "windows",
    target_os = "linux",
    target_os = "android",
    target_os = "ios"
))]
use log::{error, info};

#[cfg(any(
    target_os = "macos",
    target_os = "windows",
    target_os = "linux",
    target_os = "android",
    target_os = "ios"
))]
#[tauri::command]
pub async fn chat_load_model(app: AppHandle) -> Result<String, String> {
    if ENGINE.is_loaded().await {
        let info = ENGINE.info().await;
        emit_chat_status(&app, ChatStatus::Ready, info.model_name.as_deref(), None);
        return Ok("Chat model already loaded.".to_string());
    }

    let config = model_config();
    let display_name = config.display_name.clone();
    emit_chat_status(&app, ChatStatus::Loading, Some(&display_name), None);

    let elapsed = ENGINE
        .load_gguf_model(
            config,
            Some(CHAT_SYSTEM_PROMPT.to_string()),
            Some(sampling_config()),
        )
        .await
        .map_err(|model_error| {
            let message = format!("Failed to load chat model: {model_error}");
            error!("{message}");
            emit_chat_status(&app, ChatStatus::Error, Some(&display_name), Some(&message));
            message
        })?;

    let message = format!(
        "Chat model {display_name} loaded in {}",
        fmt_duration(elapsed)
    );
    info!("{message}");
    emit_chat_status(&app, ChatStatus::Ready, Some(&display_name), None);
    Ok(message)
}

#[cfg(not(any(
    target_os = "macos",
    target_os = "windows",
    target_os = "linux",
    target_os = "android",
    target_os = "ios"
)))]
#[tauri::command]
pub async fn chat_load_model(_app: AppHandle) -> Result<String, String> {
    Err("Chat model is not supported on this platform yet.".to_string())
}
