// Bundles src/styles.css and the token variables into one file for apps to import.
import { writeFileSync } from "node:fs";
import path from "node:path";
import { bundle } from "lightningcss";

const root = path.resolve(import.meta.dirname, "..");
const { code } = bundle({ filename: path.join(root, "src/styles.css"), minify: true });
writeFileSync(path.join(root, "dist/styles.css"), code);
console.log(`styles.css: ${(code.length / 1024).toFixed(1)} kB`);
