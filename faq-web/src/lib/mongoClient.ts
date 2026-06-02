/**
 * src/lib/mongoClient.ts
 *
 * Native MongoDB driver singleton for Next.js App Router.
 *
 * Exports a `clientPromise` (Promise<MongoClient>) that resolves to a
 * connected client. Use this when you want to call the MongoDB driver API
 * directly — e.g. collection.insertOne(), collection.find() — without
 * going through Mongoose.
 *
 * Usage in a Route Handler:
 *   import clientPromise from "@/lib/mongoClient";
 *   const client = await clientPromise;
 *   const db = client.db(process.env.MONGODB_DB ?? "samagama");
 *   await db.collection("pending_questions").insertOne({ ... });
 *
 * The singleton is attached to `globalThis` so Next.js hot-reloads in
 * development do not open a new connection on every module re-evaluation.
 */
import { MongoClient, ServerApiVersion } from 'mongodb';

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

function createMongoClient(): MongoClient {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not set in environment variables");
  }

  return new MongoClient(uri, {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: true,
      deprecationErrors: true,
    },
  });
}

let client: MongoClient | undefined;

export default async function ConnectDB(): Promise<MongoClient> {
  if (!client) {
    client = createMongoClient();
  }

  if (!globalThis._mongoClientPromise) {
    globalThis._mongoClientPromise = client.connect().then((connectedClient) => {
      console.log("Connected to MongoDB!");
      return connectedClient;
    });
  }

  try {
    return await globalThis._mongoClientPromise;
  } catch (err) {
    globalThis._mongoClientPromise = undefined;
    throw new Error("Cant connect to database");
  }
}

