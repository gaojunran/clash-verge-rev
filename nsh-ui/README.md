# Clash Verge NSH UI

**Native UI rewrite** of Clash Verge Rev using [NSH (Native Shell)](https://github.com/longbridge/nsh).

## Motivation

Replace the Tauri WebView + React/MUI layer with native platform views to:

1. **Reduce memory footprint** — no separate WebView process tree, fixes #8657, #6874, #8395, #5254
2. **Improve cold start time** — no WebView init, no React mount, no first-paint CSS/font loading
3. **Keep cross-platform** — NSH targets macOS / Windows / Linux / iOS / Android / Web from one codebase
4. **Keep Rust foundation** — `src-tauri/` crates stay as they are; only the rendering layer changes

## Project Structure

```
nsh-ui/
├── nsh.json                      NSH app manifest
├── App.tsx                       Entry point (Window + routing)
├── App.test.tsx                  Headless tests
├── src/                          TSX screens (Settings, About, Home, Proxies, Profiles…)
└── ext/
    └── clash-verge-native/       nshm crate: Rust components/modules/classes for TSX
        ├── Cargo.toml
        └── src/lib.rs            #[native_module("clash-verge-native")]
```

The nshm crate (`ext/clash-verge-native`) depends on workspace crates under `../crates/` (config-render, profile, subscription, i18n…) and exports a subset of their APIs to TSX via NSH's `#[component]`, `#[module]`, and `#[class]` macros.

## Development

Requires `nsh` CLI (install: `curl -fsSL https://nsh.dev/install.sh | sh`).

```sh
cd nsh-ui
nsh run                # Run on this machine's backend (macOS AppKit by default)
nsh run --target web   # Run in browser
nsh check              # Type-check App.tsx
nsh test               # Run App.test.tsx headless
nsh package --target macos  # Build standalone .app
```

TSX edits hot-reload; Rust edits rebuild and restart.

## Incremental Migration Plan

1. **Phase 1 (PoC):** Settings + About screens only, benchmark cold start / memory / tray latency → report to #8904
2. **Phase 2:** Home, Proxies, Profiles
3. **Phase 3:** Connections, Logs, Rules (data-heavy views, may keep WebView)

During the transition, `src-tauri/` Tauri command layer serves as an RPC bridge so both UIs can coexist.

## Related

- Feature request: [clash-verge-rev#8904](https://github.com/clash-verge-rev/clash-verge-rev/issues/8904)
- NSH docs: [nsh.dev](https://nsh.dev)
