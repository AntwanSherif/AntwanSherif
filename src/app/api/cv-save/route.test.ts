import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { POST } from "./route";

const CONTENT = `before
// === CV-DATA-START ===
export const CV: CVData = { name: "old" };
// === CV-DATA-END ===
after
`;
const CONFIG = "export const PUBLISHED_CONFIG = { colSplit: 0.58 };\n";

let dataDir: string;
const read = (file: string) => readFileSync(join(dataDir, file), "utf8");
const save = (body: unknown) =>
  POST(new Request("http://localhost/api/cv-save", { method: "POST", body: JSON.stringify(body) }));

beforeEach(() => {
  const root = mkdtempSync(join(tmpdir(), "cv-save-"));
  dataDir = join(root, "src", "data");
  mkdirSync(dataDir, { recursive: true });
  writeFileSync(join(dataDir, "cv.ts"), CONTENT);
  writeFileSync(join(dataDir, "cv-config.ts"), CONFIG);
  vi.spyOn(process, "cwd").mockReturnValue(root);
});
afterEach(() => vi.restoreAllMocks());

test("saving only dials leaves the content file alone", async () => {
  expect((await save({ config: { colSplit: 0.6 } })).status).toBe(200);
  expect(read("cv.ts")).toBe(CONTENT);
  expect(read("cv-config.ts")).toContain('"colSplit": 0.6');
});

test("saving only content replaces the data block and keeps the rest", async () => {
  expect((await save({ data: { name: "new" } })).status).toBe(200);
  const cv = read("cv.ts");
  expect(cv).toContain('"name": "new"');
  expect(cv).not.toContain("old");
  expect(cv).toMatch(/^before\n[^]*\nafter\n$/);
  expect(read("cv-config.ts")).toBe(CONFIG);
});

test("saving nothing changes neither file", async () => {
  expect((await save({})).status).toBe(200);
  expect(read("cv.ts")).toBe(CONTENT);
  expect(read("cv-config.ts")).toBe(CONFIG);
});
