import { Plugin } from "@opencode/plugin/tui"
import { navigationButton } from "./mouse.js"

const commands = {
  back: "session.tab.history.back",
  forward: "session.tab.history.forward",
} as const

export default Plugin.define({
  id: "diabl0269.session-navigation",
  setup(context) {
    context.keymap.layer(() => ({
      mode: "global",
      priority: 10,
      commands: [
        {
          id: "diabl0269.session-navigation.back",
          title: "Navigate session history back",
          bind: "ctrl+o",
          run: () => context.keymap.dispatch(commands.back),
        },
      ],
    }))

    context.renderer.prependInputHandler((event: unknown) => {
      const input = event as { raw?: string; sequence?: string }
      const direction = navigationButton(input.raw ?? input.sequence ?? "")
      if (!direction) return false

      return context.keymap.dispatch(commands[direction]) !== false
    })
  },
})
