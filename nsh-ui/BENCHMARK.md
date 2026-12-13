# NSH UI Phase 1 PoC Benchmark

## Goal

Quantify memory footprint and startup performance of the NSH UI compared to the current Tauri + WebView UI.

## Metrics

### Primary
1. **Cold start time** (from process spawn to window shown, ms)
2. **Resident memory (RSS)** after idle 30s (MB)
3. **Window open latency** (tray click → window visible, ms)

### Secondary
4. Peak memory during Settings page interaction (MB)
5. Binary size (stripped release build, MB)

## Method

### Cold Start
```bash
# Tauri (baseline)
time (src-tauri/target/release/clash-verge &)
# Measure: time to window shown

# NSH PoC
time (nsh-ui/.nsh/out/clash-verge-nsh &)
# Measure: time to window shown
```

### Memory (macOS)
```bash
# Start app, wait 30s idle on Settings page
ps aux | grep -E 'clash-verge|nsh' | awk '{print $6/1024 " MB"}'
```

### Tray latency
Manual measurement: tray click → window visible (10 runs, median).

## Expected Results

Target improvements over Tauri baseline:
- **Cold start**: 30–50% faster (native widget tree vs WebView initialization)
- **RSS idle**: 40–60% lower (no Chromium/V8 runtime)
- **Tray latency**: 20–40% faster (direct window show vs IPC round-trip)

## Actual Results

*To be filled after real device testing.*

| Metric | Tauri (baseline) | NSH PoC | Improvement |
|--------|------------------|---------|-------------|
| Cold start (ms) | — | — | — |
| RSS idle (MB) | — | — | — |
| Tray latency (ms) | — | — | — |
| Peak memory (MB) | — | — | — |
| Binary size (MB) | — | — | — |

## Notes

- Phase 1 PoC implements only Settings (3 fields: Language, Theme, Tray) + About page
- Config is in-memory only; Phase 2+ will integrate with `src-tauri/` Tauri commands or direct YAML I/O
- Benchmark environment: macOS 14.x, Apple Silicon
