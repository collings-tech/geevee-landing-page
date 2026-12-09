// Server-only data access for published insights, in MongoDB:
//   - collection `insights`  (one document per article, unique by slug)
//   - GridFS bucket `media`  (hero images, served by GET /api/media/<id>)
// Imported only via dynamic import() from server functions and the API
// handler, so the driver never reaches the browser bundle.
import { GridFSBucket, ObjectId } from "mongodb";
import type { Insight } from "../insights";
import { getDb, isDbConfigured } from "./db";

export { isDbConfigured };

type InsightDoc = Insight & { updatedAt?: Date };

let indexesReady: Promise<unknown> | undefined;

async function collection() {
  const db = await getDb();
  const c = db.collection<InsightDoc>("insights");
  if (!indexesReady) {
    indexesReady = Promise.all([
      c.createIndex({ slug: 1 }, { unique: true }),
      c.createIndex({ date: -1 }),
    ]).catch((err) => {
      indexesReady = undefined;
      console.error("[insights] index setup failed", err);
    });
  }
  await indexesReady;
  return c;
}

const PROJECTION = { _id: 0, updatedAt: 0 } as const;

export async function upsertInsight(doc: Insight): Promise<void> {
  const c = await collection();
  // Drop undefined optionals so a republish without e.g. an image clears it.
  const set: Record<string, unknown> = { updatedAt: new Date() };
  const unset: Record<string, ""> = {};
  for (const [k, v] of Object.entries(doc)) {
    if (v === undefined) unset[k] = "";
    else set[k] = v;
  }
  await c.updateOne(
    { slug: doc.slug },
    { $set: set, ...(Object.keys(unset).length ? { $unset: unset } : {}) },
    { upsert: true },
  );
}

// Newest first, for the /insights index and the sitemap.
export async function listInsightsFromDb(): Promise<Insight[]> {
  const c = await collection();
  return (await c
    .find({}, { projection: PROJECTION })
    .sort({ date: -1, updatedAt: -1 })
    .toArray()) as unknown as Insight[];
}

export async function getInsightFromDb(slug: string): Promise<Insight | null> {
  const c = await collection();
  return (await c.findOne({ slug }, { projection: PROJECTION })) as unknown as Insight | null;
}

// Deleting a slug that doesn't exist is a no-op, not an error.
export async function deleteInsightFromDb(slug: string): Promise<void> {
  const c = await collection();
  await c.deleteOne({ slug });
}

const IMAGE_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);

export function isSupportedImageType(contentType: string): boolean {
  return IMAGE_TYPES.has(contentType);
}

async function mediaBucket() {
  return new GridFSBucket(await getDb(), { bucketName: "media" });
}

// Stores a hero image; returns its id (served at /api/media/<id>).
export async function saveImage(bytes: Uint8Array, contentType: string): Promise<string> {
  if (!isSupportedImageType(contentType)) throw new Error(`unsupported image type: ${contentType}`);
  const b = await mediaBucket();
  return new Promise<string>((resolve, reject) => {
    const up = b.openUploadStream("insight-hero", { metadata: { contentType } });
    up.on("error", reject);
    up.on("finish", () => resolve(String(up.id)));
    up.end(Buffer.from(bytes));
  });
}

export async function getImage(
  id: string,
): Promise<{ bytes: Uint8Array; contentType: string } | null> {
  if (!ObjectId.isValid(id)) return null;
  const _id = new ObjectId(id);
  const b = await mediaBucket();
  const [file] = await b.find({ _id }).toArray();
  if (!file) return null;
  const meta = file.metadata as { contentType?: string } | undefined;
  const chunks: Buffer[] = [];
  return new Promise((resolve, reject) => {
    b.openDownloadStream(_id)
      .on("data", (chunk: Buffer) => chunks.push(chunk))
      .on("error", reject)
      .on("end", () =>
        resolve({
          bytes: new Uint8Array(Buffer.concat(chunks)),
          contentType: meta?.contentType || "image/png",
        }),
      );
  });
}
