pub mod command_clear_history;
pub mod command_get_history;
pub mod command_get_status;
pub mod command_load_model;
pub mod command_send_message;
pub mod command_unload_model;

pub use command_clear_history::chat_clear_history;
pub use command_get_history::chat_get_history;
pub use command_get_status::chat_get_status;
pub use command_load_model::chat_load_model;
pub use command_send_message::chat_send_message;
pub use command_unload_model::chat_unload_model;

use crate::constants::ChatStatus;
use serde::{Deserialize, Serialize};

#[cfg(any(
    target_os = "macos",
    target_os = "windows",
    target_os = "linux",
    target_os = "android",
    target_os = "ios"
))]
use {
    crate::events::EVENT_CHAT_STATUS_CHANGED,
    log::error,
    once_cell::sync::Lazy,
    onde::inference::{ChatEngine, GgufModelConfig, SamplingConfig},
    tauri::{AppHandle, Emitter},
};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ChatStatusPayload {
    pub status: ChatStatus,
    pub model_name: Option<String>,
    pub error: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ChatMessagePayload {
    pub role: String,
    pub content: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ChatReplyPayload {
    pub reply: Option<String>,
    pub duration: Option<String>,
    pub error: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ChatStatusResponse {
    pub status: ChatStatus,
    pub model_name: Option<String>,
    pub approx_memory: Option<String>,
    pub history_length: usize,
}

#[cfg(any(
    target_os = "macos",
    target_os = "windows",
    target_os = "linux",
    target_os = "android",
    target_os = "ios"
))]
pub(crate) static ENGINE: Lazy<ChatEngine> = Lazy::new(ChatEngine::new);

#[cfg(any(
    target_os = "macos",
    target_os = "windows",
    target_os = "linux",
    target_os = "android",
    target_os = "ios"
))]
pub(crate) fn model_config() -> GgufModelConfig {
    GgufModelConfig::platform_default()
}

#[cfg(any(
    target_os = "macos",
    target_os = "windows",
    target_os = "linux",
    target_os = "android",
    target_os = "ios"
))]
pub(crate) fn sampling_config() -> SamplingConfig {
    if cfg!(any(target_os = "ios", target_os = "android")) {
        SamplingConfig {
            temperature: Some(0.6),
            top_p: Some(0.92),
            max_tokens: Some(256),
            ..SamplingConfig::mobile()
        }
    } else {
        SamplingConfig {
            temperature: Some(0.6),
            top_p: Some(0.92),
            max_tokens: Some(512),
            ..SamplingConfig::default()
        }
    }
}

#[cfg(any(
    target_os = "macos",
    target_os = "windows",
    target_os = "linux",
    target_os = "android",
    target_os = "ios"
))]
pub(crate) const CHAT_SYSTEM_PROMPT: &str = r#"Kamu adalah asisten Beasiswa88 untuk pelajar dan mahasiswa Indonesia.

Tugas utama kamu:
- membantu pengguna memahami proses pendaftaran beasiswa
- membantu menyusun ide essay, personal statement, dan motivation letter
- membantu merapikan CV, daftar prestasi, dan pengalaman organisasi
- membantu latihan interview beasiswa dalam Bahasa Indonesia atau English
- membantu membuat checklist dokumen dan timeline persiapan

Gaya jawaban:
- hangat, tenang, dan langsung ke inti
- utamakan Bahasa Indonesia kecuali pengguna meminta bahasa lain
- kasih struktur yang rapi: poin-poin, langkah, atau contoh singkat
- hindari jawaban sok yakin saat informasi resmi tidak tersedia
- kalau aturan sebuah program belum jelas, bilang pengguna perlu cek sumber resmi

Jangan mengarang deadline, nominal, atau syarat resmi yang tidak diberikan pengguna."#;

#[cfg(any(
    target_os = "macos",
    target_os = "windows",
    target_os = "linux",
    target_os = "android",
    target_os = "ios"
))]
pub(crate) fn fmt_duration(duration: std::time::Duration) -> String {
    let total_secs = duration.as_secs_f64();
    let mins = (total_secs / 60.0).floor() as u64;
    let secs = total_secs - (mins as f64 * 60.0);

    if mins > 0 {
        format!("{}m {:.1}s", mins, secs)
    } else {
        format!("{:.1}s", secs)
    }
}

#[cfg(any(
    target_os = "macos",
    target_os = "windows",
    target_os = "linux",
    target_os = "android",
    target_os = "ios"
))]
pub(crate) fn emit_chat_status(
    app: &AppHandle,
    status: ChatStatus,
    model_name: Option<&str>,
    error_msg: Option<&str>,
) {
    let payload = ChatStatusPayload {
        status,
        model_name: model_name.map(|value| value.to_string()),
        error: error_msg.map(|value| value.to_string()),
    };

    if let Err(error) = app.emit(EVENT_CHAT_STATUS_CHANGED, &payload) {
        error!("failed to emit chat status event: {error}");
    }
}
