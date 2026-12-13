//! Clash Verge Native Module for NSH
//!
//! Exports Rust components, modules and classes to NSH TSX UI.
//! TypeScript declarations are generated into `.nsh/types/clash-verge-native.d.ts`.

use nsh_base::theme;
use nsh_core::prelude::*;
use serde::{Deserialize, Serialize};
use std::sync::{Arc, Mutex};
use tokio::sync::mpsc;
use tokio_tungstenite::{connect_async, tungstenite::Message};
use futures_util::stream::StreamExt;

/// What the nshm exports to TSX, imported from `clash-verge-native`.
#[native_module("clash-verge-native")]
fn native(registry: &mut Registry) {
    registry
        .register::<SettingsButton>()
        .module::<VergeConfig>()
        .class::<ConfigStore>()
        .class::<LogStream>();
}

// ============================================================================
// Components
// ============================================================================

/// A simple button for the PoC.
#[derive(Debug, Clone, PartialEq, Props)]
pub struct SettingsButtonProps {
    /// Button text.
    pub label: Prop<SharedString>,
}

#[derive(Debug, Clone, PartialEq, Event)]
pub enum SettingsButtonEvent {
    Press,
}

/// A styled button for settings.
#[component]
pub fn SettingsButton(props: SettingsButtonProps, cx: Scope<SettingsButtonEvent>) -> impl IntoElement {
    view()
        .px_4()
        .py_2()
        .rounded_md()
        .bg(move || theme().primary)
        .active(|s| s.bg(move || theme().primary.opacity(0.9)))
        .on_press(move || cx.emit(SettingsButtonEvent::Press))
        .child(text(props.label).text_color(move || theme().primary_foreground))
}

// ============================================================================
// Config Store (simplified for PoC)
// ============================================================================

/// Verge configuration subset for Phase 1 PoC.
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct VergeConfigData {
    pub language: Option<String>,
    pub theme_mode: Option<String>,
    pub tray_event: Option<String>,
}

impl Default for VergeConfigData {
    fn default() -> Self {
        Self {
            language: Some("en".to_string()),
            theme_mode: Some("system".to_string()),
            tray_event: Some("main_window".to_string()),
        }
    }
}

/// A config store that holds Verge settings.
/// 
/// For the PoC, this is in-memory only. Phase 2+ will connect to
/// `src-tauri/` Tauri commands or read `verge.yaml` directly.
#[class]
pub struct ConfigStore {
    data: VergeConfigData,
}

#[class]
impl ConfigStore {
    /// Create a new config store with defaults.
    pub fn new() -> Self {
        ConfigStore {
            data: VergeConfigData::default(),
        }
    }

    /// Get the current language.
    #[getter]
    pub fn language(&self) -> String {
        self.data.language.clone().unwrap_or_else(|| "en".to_string())
    }

    /// Set the language.
    #[setter]
    pub fn set_language(&mut self, value: String) {
        self.data.language = Some(value);
    }

    /// Get the theme mode.
    #[getter]
    pub fn theme_mode(&self) -> String {
        self.data.theme_mode.clone().unwrap_or_else(|| "system".to_string())
    }

    /// Set the theme mode.
    #[setter]
    pub fn set_theme_mode(&mut self, value: String) {
        self.data.theme_mode = Some(value);
    }

    /// Get the tray event.
    #[getter]
    pub fn tray_event(&self) -> String {
        self.data.tray_event.clone().unwrap_or_else(|| "main_window".to_string())
    }

    /// Set the tray event.
    #[setter]
    pub fn set_tray_event(&mut self, value: String) {
        self.data.tray_event = Some(value);
    }

    /// Get all settings as JSON.
    pub fn to_json(&self) -> String {
        serde_json::to_string(&self.data).unwrap_or_else(|_| "{}".to_string())
    }
}

// ============================================================================
// Module: static helpers
// ============================================================================

/// Static helpers for config operations.
#[module]
pub struct VergeConfig;

#[module]
impl VergeConfig {
    /// Get the app version (placeholder).
    pub fn version() -> String {
        "2.6.0-nsh-poc".to_string()
    }
}

// ============================================================================
// Log Stream
// ============================================================================

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct LogEntry {
    #[serde(rename = "type")]
    pub log_type: String,
    pub payload: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub time: Option<String>,
}

enum LogStreamCommand {
    Pause,
    Resume,
    Clear,
}

/// WebSocket log stream from Clash API.
#[class]
pub struct LogStream {
    logs: Arc<Mutex<Vec<LogEntry>>>,
    command_tx: Arc<Mutex<Option<mpsc::UnboundedSender<LogStreamCommand>>>>,
    is_paused: Arc<Mutex<bool>>,
}

#[class]
impl LogStream {
    /// Create a new log stream.
    pub fn new() -> Self {
        LogStream {
            logs: Arc::new(Mutex::new(Vec::new())),
            command_tx: Arc::new(Mutex::new(None)),
            is_paused: Arc::new(Mutex::new(false)),
        }
    }

    /// Connect to the WebSocket log stream.
    pub fn connect(&mut self, url: String) {
        let logs = Arc::clone(&self.logs);
        let (tx, mut rx) = mpsc::unbounded_channel();
        *self.command_tx.lock().unwrap() = Some(tx);
        let is_paused = Arc::clone(&self.is_paused);

        tokio::spawn(async move {
            let ws_stream = match connect_async(&url).await {
                Ok((stream, _)) => stream,
                Err(e) => {
                    eprintln!("Failed to connect to log stream: {}", e);
                    return;
                }
            };

            let (_, mut read) = ws_stream.split();

            loop {
                tokio::select! {
                    Some(cmd) = rx.recv() => {
                        match cmd {
                            LogStreamCommand::Pause => {
                                *is_paused.lock().unwrap() = true;
                            }
                            LogStreamCommand::Resume => {
                                *is_paused.lock().unwrap() = false;
                            }
                            LogStreamCommand::Clear => {
                                logs.lock().unwrap().clear();
                            }
                        }
                    }
                    msg = read.next() => {
                        match msg {
                            Some(Ok(Message::Text(text))) => {
                                if *is_paused.lock().unwrap() {
                                    continue;
                                }
                                if let Ok(entry) = serde_json::from_str::<LogEntry>(&text) {
                                    let mut logs_guard = logs.lock().unwrap();
                                    logs_guard.push(entry);
                                    // Keep only last 1000 logs
                                    let len = logs_guard.len();
                                    if len > 1000 {
                                        logs_guard.drain(0..len - 1000);
                                    }
                                }
                            }
                            Some(Err(e)) => {
                                eprintln!("WebSocket error: {}", e);
                                break;
                            }
                            None => {
                                break;
                            }
                            _ => {}
                        }
                    }
                }
            }
        });
    }

    /// Pause log reception.
    pub fn pause(&self) {
        if let Some(tx) = self.command_tx.lock().unwrap().as_ref() {
            let _ = tx.send(LogStreamCommand::Pause);
        }
    }

    /// Resume log reception.
    pub fn resume(&self) {
        if let Some(tx) = self.command_tx.lock().unwrap().as_ref() {
            let _ = tx.send(LogStreamCommand::Resume);
        }
    }

    /// Clear all logs.
    pub fn clear(&self) {
        if let Some(tx) = self.command_tx.lock().unwrap().as_ref() {
            let _ = tx.send(LogStreamCommand::Clear);
        }
    }

    /// Get logs as JSON string.
    #[getter]
    pub fn logs(&self) -> String {
        let logs = self.logs.lock().unwrap();
        serde_json::to_string(&*logs).unwrap_or_else(|_| "[]".to_string())
    }

    /// Check if paused.
    #[getter]
    pub fn is_paused(&self) -> bool {
        *self.is_paused.lock().unwrap()
    }
}
