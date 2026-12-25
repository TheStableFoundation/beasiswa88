use tauri::AppHandle;

#[cfg(any(
    target_os = "macos",
    target_os = "windows",
    target_os = "linux",
    target_os = "android",
    target_os = "ios"
))]
use {super::emit_chat_status, super::ENGINE, crate::constants::ChatStatus};

#[cfg(any(
    target_os = "macos",
    target_os = "windows",
    target_os = "linux",
    target_os = "android",
    target_os = "ios"
))]
#[tauri::command]
pub async fn chat_unload_model(app: AppHandle) -> Result<String, String> {
    if ENGINE.is_loaded().await {
        let unloaded_model = ENGINE
            .unload_model()
            .await
            .unwrap_or_else(|| "chat model".to_string());
        emit_chat_status(&app, ChatStatus::Unloaded, None, None);
        Ok(format!("Unloaded {unloaded_model}."))
    } else {
        Ok("No chat model loaded.".to_string())
    }
}

#[cfg(not(any(
    target_os = "macos",
    target_os = "windows",
    target_os = "linux",
    target_os = "android",
    target_os = "ios"
)))]
#[tauri::command]
pub async fn chat_unload_model(_app: AppHandle) -> Result<String, String> {
    Ok("Chat is not supported on this platform yet.".to_string())
}
