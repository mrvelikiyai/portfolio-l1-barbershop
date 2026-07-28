const assert = require("node:assert");
const fs = require("node:fs");

const script = fs.readFileSync("./script.js", "utf8");
const html = fs.readFileSync("./index.html", "utf8");

assert.ok(!script.includes("WEB3FORMS_KEY"));
assert.ok(!script.includes("web3forms"));
assert.ok(!html.includes('type="tel"'));
assert.ok(!html.includes(">Отзывы<"));
assert.ok(!html.includes("Разработка —"));

console.log("ok - CUTBASE не собирает контакты на лендинге и оформлен от имени студии");
