// Server-only MongoDB connection for published insights. Only reached through
// dynamic import() from server functions and src/server.ts, so the driver never
// ships to the browser. The client promise is cached at module scope so warm
// serverless invocations reuse one pooled connection.
//
// Env: MONGODB_URI (required), GEEVEE_DB_NAME (optional, default "geevee-site").
import { MongoClient, type Db } from "mongodb";

let clientPromise: Promise<MongoClient> | undefined;

export function isDbConfigured(): boolean {
  return !!process.env["MONGODB_URI"];
}

export async function getDb(): Promise<Db> {
  const uri = process.env["MONGODB_URI"];
  if (!uri) throw new Error("MONGODB_URI not set");
  if (!clientPromise) {
    clientPromise = new MongoClient(uri, { maxPoolSize: 5 }).connect();
    // Don't cache a failed connect: the next request retries.
    clientPromise.catch(() => {
      clientPromise = undefined;
    });
  }
  const client = await clientPromise;
  return client.db(process.env["GEEVEE_DB_NAME"] || "geevee-site");
}
