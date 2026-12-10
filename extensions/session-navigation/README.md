# Session Navigation

OpenCode V2 Desktop + TUI extension that maps a mouse's browser **Back** and **Forward** buttons to OpenCode's native session-tab history.

Entering a subagent is recorded by OpenCode. Back returns to the parent session; Forward returns to that same subagent. Navigation among open session tabs and other routed sessions uses the same history stack.

## Install

Reference the extension directory in OpenCode configuration:

```json
{
  "plugins": [
    "/path/to/opencode-extensions/extensions/session-navigation"
  ]
}
```

Desktop reads `~/.config/opencode/opencode.json` or `opencode.jsonc`. The TUI reads plugins from `~/.config/opencode/cli.json`; configure the same directory there when using the terminal UI.

## Keyboard alternatives

The extension binds Ctrl+O to Back. OpenCode's native Ctrl+I Forward binding remains available, and the command palette includes both history commands.

## Mouse compatibility

- Desktop handles standard DOM mouse buttons 3 and 4.
- TUI handles SGR mouse button codes 128 (Back) and 129 (Forward).

Terminal emulators vary in how they forward extra mouse buttons to applications. If a terminal suppresses those buttons, use the keyboard alternatives or configure its mouse-button mapping to forward SGR mouse events.

## Test

```bash
npm test --prefix extensions/session-navigation
```
