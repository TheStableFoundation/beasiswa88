use super::*;
use tauri::AppHandle;

#[cfg(any(
    target_os = "macos",
    target_os = "windows",
    target_os = "linux",
    target_os = "android",
    target_os = "ios"
))]
use {
    crate::events::EVENT_CHAT_REPLY,
    log::error,
    tauri::{async_runtime, Emitter},
};

#[cfg(any(
    target_os = "macos",
    target_os = "windows",
    target_os = "linux",
    target_os = "android",
    target_os = "ios"
))]
#[tauri::command]
pub async fn chat_send_message(app: AppHandle, message: String) -> Result<(), String> {
    let trimmed = message.trim().to_string();
    if trimmed.is_empty() {
        return Err("Message cannot be empty.".to_string());
    }

    async_runtime::spawn(async move {
        if !ENGINE.is_loaded().await {
            let config = model_config();
            let display_name = config.display_name.clone();
            emit_chat_status(&app, ChatStatus::Loading, Some(&display_name), None);

            if let Err(model_error) = ENGINE
                .load_gguf_model(
                    config,
                    Some(CHAT_SYSTEM_PROMPT.to_string()),
                    Some(sampling_config()),
                )
                .await
            {
                let message = format!("Failed to load chat model: {model_error}");
                emit_chat_status(&app, ChatStatus::Error, Some(&display_name), Some(&message));
                emit_reply(
                    &app,
                    ChatReplyPayload {
                        reply: None,
                        duration: None,
                        error: Some(message),
                    },
                );
                return;
            }

            emit_chat_status(&app, ChatStatus::Ready, Some(&display_name), None);
        }

        let current_model_name = ENGINE.info().await.model_name;
        emit_chat_status(
            &app,
            ChatStatus::Generating,
            current_model_name.as_deref(),
            None,
        );

        let reply = match ENGINE.send_message(trimmed).await {
            Ok(inference_result) => {
                emit_chat_status(&app, ChatStatus::Ready, current_model_name.as_deref(), None);
                ChatReplyPayload {
                    reply: Some(inference_result.text),
                    duration: Some(inference_result.duration_display),
                    error: None,
                }
            }
            Err(inference_error) => {
                let message = format!("Failed to run chat inference: {inference_error}");
                error!("{message}");
                emit_chat_status(
                    &app,
                    ChatStatus::Error,
                    current_model_name.as_deref(),
                    Some(&message),
                );
                ChatReplyPayload {
                    reply: None,
                    duration: None,
                    error: Some(message),
                }
            }
        };

        emit_reply(&app, reply);
    });

    Ok(())
}

#[cfg(any(
    target_os = "macos",
    target_os = "windows",
    target_os = "linux",
    target_os = "android",
    target_os = "ios"
))]
fn emit_reply(app: &AppHandle, payload: ChatReplyPayload) {
    if let Err(error) = app.emit(EVENT_CHAT_REPLY, &payload) {
        error!("failed to emit chat reply event: {error}");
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
pub async fn chat_send_message(_app: AppHandle, _message: String) -> Result<(), String> {
    Err("Chat is not supported on this platform yet.".to_string())
}
