import fs from 'node:fs';
import path from 'node:path';

const DIST_ASSETS_DIR = path.resolve(process.cwd(), 'dist/assets');
const MAX_SINGLE_ASSET_KB = Number(process.env.BUNDLE_MAX_SINGLE_KB ?? 450);
const MAX_TOTAL_JS_KB = Number(process.env.BUNDLE_MAX_TOTAL_KB ?? 900);

const toKb = (bytes) => Number((bytes / 1024).toFixed(2));

if (!fs.existsSync(DIST_ASSETS_DIR)) {
  throw new Error(`Bundle assets directory not found: ${DIST_ASSETS_DIR}. Run "npm run build" first.`);
}

const jsAssets = fs
  .readdirSync(DIST_ASSETS_DIR)
  .filter((filename) => filename.endsWith('.js'))
  .map((filename) => {
    const fullPath = path.join(DIST_ASSETS_DIR, filename);
    const sizeInBytes = fs.statSync(fullPath).size;

    return {
      filename,
      sizeInBytes,
      sizeInKb: toKb(sizeInBytes),
    };
  })
  .sort((first, second) => second.sizeInBytes - first.sizeInBytes);

if (jsAssets.length === 0) {
  throw new Error(`No JavaScript assets found in ${DIST_ASSETS_DIR}.`);
}

const largestAsset = jsAssets[0];
const totalJsSizeInBytes = jsAssets.reduce((sum, asset) => sum + asset.sizeInBytes, 0);
const totalJsSizeInKb = toKb(totalJsSizeInBytes);

const budgetErrors = [
  largestAsset.sizeInKb > MAX_SINGLE_ASSET_KB
    ? `Largest JS asset is ${largestAsset.sizeInKb}KB (limit: ${MAX_SINGLE_ASSET_KB}KB): ${largestAsset.filename}`
    : null,
  totalJsSizeInKb > MAX_TOTAL_JS_KB
    ? `Total JS size is ${totalJsSizeInKb}KB (limit: ${MAX_TOTAL_JS_KB}KB)`
    : null,
].filter(Boolean);

console.log('Bundle budget report:');
jsAssets.forEach((asset) => {
  console.log(`- ${asset.filename}: ${asset.sizeInKb}KB`);
});
console.log(`Total JS size: ${totalJsSizeInKb}KB`);
console.log(`Largest JS asset: ${largestAsset.filename} (${largestAsset.sizeInKb}KB)`);

if (budgetErrors.length > 0) {
  budgetErrors.forEach((error) => {
    console.error(`BUNDLE_BUDGET_ERROR: ${error}`);
  });
  process.exit(1);
}

console.log('Bundle budget check passed.');
