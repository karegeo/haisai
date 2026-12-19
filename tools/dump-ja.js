/* Prints every Japanese text the site can show, as JSON, for tools/furigana.py. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const ctx = { console };
vm.createContext(ctx);
const A = (f) => path.join(__dirname, "..", "assets", f);
let src = "";
for (const f of ["i18n.js", "i18n-pages.js", "i18n-en-simple.js", "i18n-ja-easy.js", "data.js"]) src += fs.readFileSync(A(f), "utf8") + "\n";
src += "this.OUT = { I18N, PLAIN, RESOURCES, PARTNERS, SAMPLE };";
vm.runInContext(src.replace(/^const (\w+) =/gm, "var $1 ="), ctx);
const { I18N, PLAIN, ...data } = ctx.OUT;
const out = new Set();
const add = (v) => typeof v === "string" ? out.add(v) : Array.isArray(v) ? v.forEach(add) : v && typeof v === "object" ? Object.values(v).forEach(add) : 0;
add(I18N.ja); add(I18N["ja-easy"]); add(PLAIN["ja-easy"]);
const walk = (o) => { if (!o || typeof o !== "object") return; for (const [k, v] of Object.entries(o)) k === "ja" ? add(v) : walk(v); };
walk(data);
process.stdout.write(JSON.stringify([...out]));
