import "server-only";
import { MongoClient } from "mongodb";

const DB_NAME_PATTERN = /^[A-Za-z0-9_-]{1,64}$/;

const CLIENT_OPTIONS = {
  maxPoolSize: 10,
  minPoolSize: 0,
  connectTimeoutMS: 8_000,
  serverSelectionTimeoutMS: 8_000,
  socketTimeoutMS: 15_000,
  retryWrites: true,
};

const globalStore = globalThis;

/**
 * Validates MONGO_URL and MONGO_DB_NAME without ever logging or returning
 * raw credentials. No implicit production database name fallback is permitted.
 */
export function getMongoConfigStatus() {
  const rawUri = String(process.env.MONGO_URL || "").trim();
  const dbName = String(process.env.MONGO_DB_NAME || "").trim();

  if (!rawUri) {
    return { configured: false, valid: false, reason: "missing_mongo_url" };
  }
  if (!/^mongodb(\+srv)?:\/\//i.test(rawUri)) {
    return { configured: true, valid: false, reason: "invalid_mongo_url_scheme" };
  }
  if (!dbName) {
    return { configured: false, valid: false, reason: "missing_mongo_db_name" };
  }
  if (!DB_NAME_PATTERN.test(dbName)) {
    return { configured: true, valid: false, reason: "invalid_mongo_db_name" };
  }

  return {
    configured: true,
    valid: true,
    reason: null,
    dbName,
  };
}

/**
 * Returns a shared, hot-reload-safe MongoClient instance.
 * Never connects at module import or build time — connects lazily on first call.
 */
export async function getMongoClient() {
  const status = getMongoConfigStatus();
  if (!status.configured || !status.valid) {
    const err = new Error(`MongoDB configuration error: ${status.reason}`);
    err.code = status.reason;
    throw err;
  }

  const uri = String(process.env.MONGO_URL).trim();

  if (globalStore.__ryanClinicMongoClient && globalStore.__ryanClinicMongoUri === uri) {
    return globalStore.__ryanClinicMongoClient;
  }

  if (globalStore.__ryanClinicMongoPromise && globalStore.__ryanClinicMongoUri === uri) {
    return globalStore.__ryanClinicMongoPromise;
  }

  const client = new MongoClient(uri, CLIENT_OPTIONS);
  const connectPromise = client
    .connect()
    .then((connectedClient) => {
      globalStore.__ryanClinicMongoClient = connectedClient;
      globalStore.__ryanClinicMongoUri = uri;
      return connectedClient;
    })
    .catch((err) => {
      if (globalStore.__ryanClinicMongoPromise === connectPromise) {
        delete globalStore.__ryanClinicMongoPromise;
      }
      throw err;
    });

  globalStore.__ryanClinicMongoPromise = connectPromise;
  globalStore.__ryanClinicMongoUri = uri;

  return connectPromise;
}

/**
 * Returns the configured logical MongoDB Database instance.
 */
export async function getDb() {
  const status = getMongoConfigStatus();
  if (!status.configured || !status.valid) {
    const err = new Error(`MongoDB configuration error: ${status.reason}`);
    err.code = status.reason;
    throw err;
  }
  const client = await getMongoClient();
  return client.db(status.dbName);
}

/**
 * Closes the shared MongoClient (primarily for scripts and graceful test teardown).
 */
export async function closeMongoClient() {
  const client = globalStore.__ryanClinicMongoClient;
  delete globalStore.__ryanClinicMongoClient;
  delete globalStore.__ryanClinicMongoPromise;
  delete globalStore.__ryanClinicMongoUri;
  if (client) {
    try {
      await client.close();
    } catch {
      // Ignore close errors during teardown
    }
  }
}
