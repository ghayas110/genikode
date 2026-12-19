// IndexNow: tell Bing, Yandex and other IndexNow search engines which pages
// changed, right after a production build on Vercel (Ahrefs flags changed pages
// that weren't submitted).
//
// Only pages whose text changed since the last production build are sent. Their
// text hashes are kept in .next/cache, which Vercel restores between builds; the
// first build without that cache sends every page in the sitemap.
//
// This never fails the build: any error is logged and the script exits 0.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOST = "genikode.com";
// The key is also served at https://genikode.com/<key>.txt (public/<key>.txt),
// which is how search engines confirm the submission is ours.
const KEY = "f1f0ab766b64954972ce637ae63013f5";
const APP_DIR = ".next/server/app";
const CACHE_FILE = ".next/cache/indexnow-hashes.json";

function pageText(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<link\b[^>]*>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function htmlFileFor(url) {
  const path = new URL(url).pathname.replace(/\/$/, "");
  return join(APP_DIR, (path || "/index") + ".html");
}

async function main() {
  if (process.env.VERCEL_ENV !== "production") {
    console.log("[indexnow] not a production build, skipping");
    return;
  }
  const sitemap = readFileSync(join(APP_DIR, "sitemap.xml.body"), "utf8");
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());

  const previous = existsSync(CACHE_FILE) ? JSON.parse(readFileSync(CACHE_FILE, "utf8")) : {};
  const current = {};
  const changed = [];
  for (const url of urls) {
    const file = htmlFileFor(url);
    if (!existsSync(file)) {
      changed.push(url);
      continue;
    }
    const hash = createHash("sha256").update(pageText(readFileSync(file, "utf8"))).digest("hex");
    current[url] = hash;
    if (previous[url] !== hash) changed.push(url);
  }

  if (changed.length === 0) {
    console.log("[indexnow] no changed pages");
  } else {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: HOST,
        key: KEY,
        keyLocation: `https://${HOST}/${KEY}.txt`,
        urlList: changed.slice(0, 10000),
      }),
      signal: AbortSignal.timeout(15000),
    });
    console.log(`[indexnow] submitted ${changed.length} changed page(s): HTTP ${res.status}`);
    // Only remember the new hashes once the submission was accepted, so a
    // failed submission is retried on the next build.
    if (!res.ok) return;
  }
  mkdirSync(".next/cache", { recursive: true });
  writeFileSync(CACHE_FILE, JSON.stringify(current));
}

main().catch((err) => console.log("[indexnow] skipped:", err?.message ?? err));
