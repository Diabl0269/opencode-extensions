const SGR_MOUSE = /^(?:\u001b\[|\u009b)<(\d+);(\d+);(\d+)([Mm])$/
const BUTTON_BACK = 128
const BUTTON_FORWARD = 129

export function navigationButton(sequence) {
  const match = SGR_MOUSE.exec(sequence)
  if (!match || match[4] !== "M") return undefined

  const button = Number(match[1])
  const baseButton = button & 0b11
  const isExtended = (button & 0b10000000) !== 0
  if (!isExtended || baseButton > 1) return undefined

  return baseButton === 0 ? "back" : "forward"
}

export function navigationFromMouseButton(button) {
  if (button === 3) return "back"
  if (button === 4) return "forward"
  return undefined
}

export const mouseCodes = { back: BUTTON_BACK, forward: BUTTON_FORWARD }
