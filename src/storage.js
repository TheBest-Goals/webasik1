import fs from "node:fs/promises";
import path from "node:path";

const DATA_DIR = path.resolve("data");
const FILE_PATH = path.join(DATA_DIR, "movies.json");

export async function readAll() {
  try {
    const content = await fs.readFile(FILE_PATH, "utf8");
    const parsed = JSON.parse(content);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err.code === "ENOENT") {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await writeAll([]);
      return [];
    }
    throw err;
  }
}

export async function writeAll(records) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(FILE_PATH, JSON.stringify(records, null, 2) + "\n", "utf8");
}