import { access, readdir, readFile } from "node:fs/promises";
import { constants } from "node:fs";

const requiredFiles = [
  "package.json",
  "out/renderer/index.html",
  "out/main/index.js",
  "out/preload/index.js",
  "src/dashboard/app.js",
  "src/assets/styles.css",
  "src/store/appStore.js",
  "src/notifications/notificationService.js",
  "README.md",
  "docs/ARCHITECTURE.md"
];

for (const file of requiredFiles) {
  await access(file, constants.R_OK);
}

JSON.parse(await readFile("package.json", "utf8"));

const prompts = await readdir("src/prompts");
if (prompts.filter((file) => file.endsWith(".json")).length < 5) {
  throw new Error("Expected at least five emergency workflow prompt JSON files.");
}

console.log("Smart Ambulance MVP validation passed.");
