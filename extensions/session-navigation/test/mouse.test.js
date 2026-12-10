import test from "node:test"
import assert from "node:assert/strict"

import { navigationButton, navigationFromMouseButton } from "../src/mouse.js"

test("recognizes SGR side-button presses", () => {
  assert.equal(navigationButton("\u001b[<128;10;20M"), "back")
  assert.equal(navigationButton("\u001b[<129;10;20M"), "forward")
})

test("accepts C1 CSI form and modifier bits", () => {
  assert.equal(navigationButton("\u009b<144;10;20M"), "back")
  assert.equal(navigationButton("\u009b<157;10;20M"), "forward")
})

test("ignores releases and ordinary mouse buttons", () => {
  assert.equal(navigationButton("\u001b[<128;10;20m"), undefined)
  assert.equal(navigationButton("\u001b[<129;10;20m"), undefined)
  assert.equal(navigationButton("\u001b[<0;10;20M"), undefined)
  assert.equal(navigationButton("not a mouse event"), undefined)
})

test("maps DOM side buttons to navigation", () => {
  assert.equal(navigationFromMouseButton(3), "back")
  assert.equal(navigationFromMouseButton(4), "forward")
  assert.equal(navigationFromMouseButton(0), undefined)
})
