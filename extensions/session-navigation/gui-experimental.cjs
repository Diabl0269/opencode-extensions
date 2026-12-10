const { Plugin } = require("@opencode/plugin/gui")

const BACK = 3
const FORWARD = 4
const COMMANDS = new Map([
  [BACK, "session.tab.history.back"],
  [FORWARD, "session.tab.history.forward"],
])

module.exports = Plugin.define({
  setup(ctx) {
    const onMouseUp = (event) => {
      const command = COMMANDS.get(event.button)
      if (!command) return

      const handled = ctx.commands.run(command)
      if (handled === false) return

      event.preventDefault()
      event.stopPropagation()
    }

    window.addEventListener("mouseup", onMouseUp, true)
    return () => window.removeEventListener("mouseup", onMouseUp, true)
  },
})
