import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.join(__dirname, "src", "assets");
const publicDir = path.join(__dirname, "public");

const files = fs.readdirSync(assetsDir).filter(f => f.endsWith(".asset.json"));

console.log(`Found ${files.length} asset metadata files.`);

let downloaded = 0;
let skipped = 0;
let failed = 0;

for (const file of files) {
  const content = JSON.parse(fs.readFileSync(path.join(assetsDir, file), "utf-8"));
  const url = content.url;
  if (!url || !url.startsWith("/")) {
    console.warn(`Skipping invalid url in ${file}: ${url}`);
    continue;
  }

  // target local path inside public/
  const relativePath = url.slice(1); // remove leading /
  const targetPath = path.join(publicDir, relativePath);

  if (fs.existsSync(targetPath)) {
    const stat = fs.statSync(targetPath);
    if (stat.size === content.size || stat.size > 0) {
      skipped++;
      continue;
    }
  }

  fs.mkdirSync(path.dirname(targetPath), { recursive: true });

  const remoteUrl = `https://cedarclinic.net${url}`;
  try {
    const res = await fetch(remoteUrl);
    if (!res.ok) {
      console.error(`Failed ${file} (${remoteUrl}): ${res.status} ${res.statusText}`);
      failed++;
      continue;
    }
    const buffer = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(targetPath, buffer);
    downloaded++;
    console.log(`[${downloaded + skipped}/${files.length}] Downloaded ${content.original_filename || file}`);
  } catch (err) {
    console.error(`Error downloading ${file}:`, err.message);
    failed++;
  }
}

console.log(`\nFinished: ${downloaded} downloaded, ${skipped} skipped, ${failed} failed.`);
