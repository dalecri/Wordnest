// Copies the web app into www/ for Capacitor (webDir) and adds the Capacitor
// runtime, so the phone's own voice can be used. The repo's index.html stays a
// plain browser page; only www/ gets the runtime.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const out = "www", mark = "<!--CAPACITOR-->";
rmSync(out, { recursive: true, force: true });
mkdirSync(`${out}/js`, { recursive: true });
cpSync("node_modules/@capacitor/core/dist/capacitor.js", `${out}/js/capacitor.js`);
cpSync("icon.png", `${out}/icon.png`);
const html = readFileSync("index.html", "utf8");
if (!html.includes(mark)) throw new Error("index.html: capacitor marker not found");
writeFileSync(`${out}/index.html`, html.replace(mark, '<script src="js/capacitor.js"></script>'));
console.log("copied web app to www/");
