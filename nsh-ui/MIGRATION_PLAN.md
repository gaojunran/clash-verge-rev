# NSH UI Migration Plan - Phase 2+

## Migration Strategy

### Pages Priority (8 total)
1. **Phase 2a** (Simple, foundational)
   - Rules (109 lines) - Simple list view
   - Logs (203 lines) - Log stream viewer
   
2. **Phase 2b** (Core functionality)
   - Proxies (208 lines) - Proxy group selector
   - Home (404 lines) - Dashboard with stats
   
3. **Phase 2c** (Complex interaction)
   - Connections (381 lines) - Real-time connection table
   - Unlock (408 lines) - Streaming unlock status
   
4. **Phase 2d** (Most complex)
   - Profiles (829 lines) - Profile CRUD with import/export
   - Settings (complete) - Expand Phase 1 PoC to all sections

## Parallel Execution Plan

### Team A: Foundation & Logs
- **Scope**: Rules + Logs
- **Deliverable**: 
  - `nsh-ui/src/RulesPage.tsx`
  - `nsh-ui/src/LogsPage.tsx`
  - Native module: `LogStream` class
- **Timeline**: 2-3 days

### Team B: Core Views
- **Scope**: Proxies + Home
- **Deliverable**:
  - `nsh-ui/src/ProxiesPage.tsx`
  - `nsh-ui/src/HomePage.tsx`
  - Native module: `ProxyStore`, `StatsMonitor` classes
- **Timeline**: 3-4 days

### Team C: Complex Interaction
- **Scope**: Connections + Unlock
- **Deliverable**:
  - `nsh-ui/src/ConnectionsPage.tsx`
  - `nsh-ui/src/UnlockPage.tsx`
  - Native module: `ConnectionTracker`, `UnlockMonitor` classes
- **Timeline**: 4-5 days

### Lead: Integration & Profiles
- **Scope**: App shell, routing, Profiles, Settings completion
- **Deliverable**:
  - Navigation/routing in `App.tsx`
  - `nsh-ui/src/ProfilesPage.tsx`
  - Settings expansion (System/Clash/Verge Advanced)
- **Timeline**: 5-6 days

## UI Consistency Verification

### Baseline Capture (Tauri UI)
```bash
# Launch Tauri app, navigate to each page, take screenshot:
# - Home: /
# - Proxies: /proxies
# - Profiles: /profile
# - Connections: /connections
# - Rules: /rules
# - Logs: /logs
# - Unlock: /unlock
# - Settings: /settings
# Save to: nsh-ui/screenshots/baseline-tauri/<page>.png
```

### NSH Implementation Verification
```bash
# Launch NSH app, navigate to each page, take screenshot:
# Save to: nsh-ui/screenshots/nsh/<page>.png
# Pixel diff: compare-screenshots.sh baseline-tauri/<page>.png nsh/<page>.png
```

### Acceptance Criteria
- Visual diff < 5% (accounting for anti-aliasing/font rendering differences)
- All interactive elements respond correctly
- Data binding updates in real-time
- No console errors/warnings

## Technical Constraints

### NSH Limitations (discovered in Phase 1)
1. No `color: "inherit"` - must use explicit RGB values
2. No CSS class names - inline styles only
3. `flexWrap: "wrap"` for multi-row layouts
4. `cursor: "pointer"` for clickable elements
5. Signals required for all reactive state

### Integration Points
- **Tauri Commands**: NSH → IPC → `src-tauri/` commands (keep Tauri layer as RPC bridge)
- **Config**: Read/write through native module wrapping `verge.yaml` / `clash.yaml`
- **Real-time data**: Polling or WebSocket from Clash API (via native module HTTP client)

## Next Actions
1. ✅ Capture Tauri baseline screenshots (all 8 pages)
2. Create `nsh-ui/src/pages/` directory structure
3. Spawn 3 subagents for Teams A/B/C with detailed specs
4. Implement routing and navigation shell in `App.tsx`
5. Each team delivers + screenshot comparison
6. Integration testing & benchmark update
