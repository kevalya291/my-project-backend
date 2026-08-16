import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, "..", "data");
const filePath = path.join(dataDir, "submissions.json");

const empty = {
  contacts: [],
  demos: [],
  questions: [],
  featureRequests: [],
};

async function ensureFile() {
  await mkdir(dataDir, { recursive: true });
  try {
    await readFile(filePath, "utf8");
  } catch {
    await writeFile(filePath, JSON.stringify(empty, null, 2));
  }
}

async function readStore() {
  await ensureFile();
  const raw = await readFile(filePath, "utf8");
  return { ...empty, ...JSON.parse(raw) };
}

async function writeStore(data) {
  await writeFile(filePath, JSON.stringify(data, null, 2));
}

export async function addSubmission(type, payload) {
  const store = await readStore();
  const key =
    type === "contact"
      ? "contacts"
      : type === "demo"
        ? "demos"
        : type === "question"
          ? "questions"
          : "featureRequests";

  const record = {
    id: `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    ...payload,
  };

  store[key].unshift(record);
  await writeStore(store);
  return record;
}

export async function listSubmissions() {
  const store = await readStore();
  return {
    contacts: store.contacts.length,
    demos: store.demos.length,
    questions: store.questions.length,
    featureRequests: store.featureRequests.length,
  };
}
