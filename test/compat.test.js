import test from "node:test";
import assert from "node:assert/strict";

import { Application, Class, Flow } from "@ares/programming";
import { Repository } from "@ares/programming/git.js";
import { writeClass } from "@ares/programming/drivers/ecma.js";

test("programming package re-exports merged scd programming API", () => {
  assert.equal(typeof Application, "function");
  assert.equal(typeof Flow, "function");
  assert.equal(typeof Class, "function");
  assert.equal(typeof Repository, "function");
  assert.match(writeClass(new Class("CompatDemo")), /class CompatDemo/);
});
