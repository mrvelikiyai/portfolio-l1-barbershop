const assert = require("node:assert");
const fs = require("node:fs");

const page = fs.readFileSync("./app/page.tsx", "utf8");
const packageJson = JSON.parse(fs.readFileSync("./package.json", "utf8"));
const workflow = fs.readFileSync("./.github/workflows/deploy-pages.yml", "utf8");

assert.ok(!page.includes('type="tel"'));
assert.ok(!page.includes("+7 (900) 000-00-00"));
assert.ok(!page.includes("ул. Пушкина"));
assert.ok(!page.includes("Отзывы"));
assert.ok(!page.includes("<form"));
assert.ok(page.includes("портфолио-концепция"));
assert.ok(page.includes("Великолепие Технологий"));
assert.ok(page.includes("демо-запись"));
assert.ok(packageJson.dependencies.next);
assert.ok(packageJson.dependencies.react);
assert.ok(workflow.includes("actions/deploy-pages"));

console.log("ok - CUTBASE работает на Next.js и честно обозначен как безопасное демо");
