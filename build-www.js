// Copies the web app into www/ (the folder Capacitor packs into the app). Run: npm run build
const fs = require("fs");
fs.rmSync("www", { recursive: true, force: true });
fs.mkdirSync("www");
for (const f of ["index.html", "firebase-config.js", "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png"]) fs.copyFileSync(f, "www/" + f);
console.log("www ready");
