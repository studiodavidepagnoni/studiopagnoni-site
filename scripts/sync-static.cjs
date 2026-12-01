/**
 * Sincronizza contenuti statici per Next.js:
 * - assets/ → public/assets/
 * - robots.txt, sitemap.xml, llms.txt / llms.md (+ full) se presenti
 * - md-mirrors/ → public/ (markdown mirror pagine, llms.txt v2)
 */
const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");

const restore = spawnSync(process.execPath, [path.join(__dirname, "fetch-lfs-assets-from-cdn.cjs")], {
  stdio: "inherit",
  env: process.env,
});
if (restore.status !== 0) {
  process.exit(restore.status ?? 1);
}

const assetsSrc = path.join(root, "assets");
const assetsDest = path.join(root, "public", "assets");
if (fs.existsSync(assetsSrc)) {
  fs.mkdirSync(path.dirname(assetsDest), { recursive: true });
  fs.cpSync(assetsSrc, assetsDest, { recursive: true });
  console.log("[sync-static] assets/ → public/assets/");
} else {
  console.warn("[sync-static] Cartella assets/ assente.");
}

for (const extra of ["favicon.ico", "robots.txt", "sitemap.xml", "llms.txt", "llms-full.txt", "CNAME"]) {
  const p = path.join(root, extra);
  if (fs.existsSync(p)) {
    fs.copyFileSync(p, path.join(root, "public", extra));
    console.log(`[sync-static] ${extra} → public/${extra}`);
  }
}

/** Mirror `.md` degli indici llms (stesso contenuto dei `.txt`). */
for (const base of ["llms", "llms-full"]) {
  const txt = path.join(root, `${base}.txt`);
  if (!fs.existsSync(txt)) continue;
  const mdRoot = path.join(root, `${base}.md`);
  const mdPublic = path.join(root, "public", `${base}.md`);
  fs.copyFileSync(txt, mdRoot);
  fs.copyFileSync(txt, mdPublic);
  console.log(`[sync-static] ${base}.txt → ${base}.md (+ public/)`);
}

/** Markdown mirror delle pagine (llms.txt v2). */
const mdMirrors = path.join(root, "md-mirrors");
if (fs.existsSync(mdMirrors)) {
  fs.cpSync(mdMirrors, path.join(root, "public"), { recursive: true });
  console.log("[sync-static] md-mirrors/ → public/");
} else {
  console.warn("[sync-static] Cartella md-mirrors/ assente.");
}

console.log("[sync-static] Completato.");
