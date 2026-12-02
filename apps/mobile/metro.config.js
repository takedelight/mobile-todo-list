const fs = require("node:fs");
const path = require("node:path");
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Keep Metro's file-map cache inside the project: %TEMP% can be blocked by
// antivirus on Windows, which makes Expo log EPERM cache write errors.
const cacheDirectory = path.join(__dirname, ".expo", "metro-cache");
fs.mkdirSync(cacheDirectory, { recursive: true });
config.fileMapCacheDirectory = cacheDirectory;

module.exports = config;
