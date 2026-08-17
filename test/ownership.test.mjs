import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const read = (path) => readFileSync(join(root, path), "utf8");

test("owned identity and Tora defaults stay coherent", () => {
  const manifest = JSON.parse(read("manifest.json"));
  const cat = read("Cat.qml");
  const readme = read("README.md");

  assert.equal(manifest.id, "io.github.ol4vr.navbar-cat");
  assert.equal(manifest.version, "1.3.0");
  assert.equal(manifest.author, "Olav Rorvik");
  assert.deepEqual(manifest.kinds, ["panel"]);
  assert.equal(manifest.entryPoints.panel, "Cat.qml");

  assert.ok(cat.includes('String(config.character || "tora")'));
  assert.ok(cat.includes('? wanted : "tora"'));
  assert.ok(cat.includes('WlrLayershell.namespace: "omarchy-plus-navbar-cat"'));
  assert.ok(cat.includes('Number(config.speed) : 0.7'));
  assert.ok(cat.includes('command: ["/usr/bin/pw-play", "--volume=0.5", root.meowSound]'));
  assert.ok(cat.includes('speechText = "Lepostei?"'));
  assert.ok(!cat.includes("io.github.tallsam.navbar-cat"));

  assert.ok(readme.includes("ol4vr/omarchy-plus-navbar-cat"));
  assert.ok(readme.includes("Tora is the owned default"));
  assert.ok(readme.includes('`character` | `"tora"`'));
  assert.ok(readme.includes('`speed` | `0.7`'));
  assert.ok(!readme.includes("io.github.tallsam.navbar-cat"));
});
