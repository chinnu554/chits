import { createHash } from "node:crypto";
import mongoose from "mongoose";

const collectionName = "rate_limit_counters";
let indexedCollection;
let indexPromise;

const getCollection = async () => {
  const db = mongoose.connection.db;
  if (!db) {
    throw new Error("MongoDB must be connected before rate limits are used");
  }

  const collection = db.collection(collectionName);
  if (indexedCollection !== collection) {
    indexedCollection = collection;
    indexPromise = Promise.resolve()
      .then(() => collection.createIndex(
        { resetTime: 1 },
        { expireAfterSeconds: 0, name: "rate_limit_expiry" },
      ))
      .catch((error) => {
        indexedCollection = undefined;
        indexPromise = undefined;
        throw error;
      });
  }

  await indexPromise;
  return collection;
};

export class MongoRateLimitStore {
  constructor(scope) {
    this.scope = scope;
    this.windowMs = 60_000;
    this.prefix = `mongo:${scope}:`;
    this.localKeys = false;
  }

  init({ windowMs }) {
    this.windowMs = windowMs;
  }

  getDocumentId(key) {
    return createHash("sha256")
      .update(`${this.scope}\0${key}`)
      .digest("hex");
  }

  async get(key) {
    const collection = await getCollection();
    const record = await collection.findOne({ _id: this.getDocumentId(key) });

    if (!record || record.resetTime <= new Date()) return undefined;
    return { totalHits: record.totalHits, resetTime: record.resetTime };
  }

  async increment(key) {
    const collection = await getCollection();
    const _id = this.getDocumentId(key);
    const now = new Date();
    const resetTime = new Date(now.getTime() + this.windowMs);
    const expired = { $lte: [{ $ifNull: ["$resetTime", new Date(0)] }, now] };
    const update = [{
      $set: {
        scope: { $literal: this.scope },
        totalHits: {
          $cond: [expired, 1, { $add: [{ $ifNull: ["$totalHits", 0] }, 1] }],
        },
        resetTime: { $cond: [expired, resetTime, "$resetTime"] },
      },
    }];
    const options = { upsert: true, returnDocument: "after", includeResultMetadata: false };

    let record;
    try {
      record = await collection.findOneAndUpdate({ _id }, update, options);
    } catch (error) {
      // Simultaneous first requests can race to create the same counter.
      if (error?.code !== 11000) throw error;
      record = await collection.findOneAndUpdate({ _id }, update, {
        returnDocument: "after",
        includeResultMetadata: false,
      });
    }

    if (!record) {
      throw new Error("Failed to update the rate limit counter");
    }

    return { totalHits: record.totalHits, resetTime: record.resetTime };
  }

  async decrement(key) {
    const collection = await getCollection();
    await collection.updateOne(
      { _id: this.getDocumentId(key), totalHits: { $gt: 0 }, resetTime: { $gt: new Date() } },
      { $inc: { totalHits: -1 } },
    );
  }

  async resetKey(key) {
    const collection = await getCollection();
    await collection.deleteOne({ _id: this.getDocumentId(key) });
  }

  async resetAll() {
    const collection = await getCollection();
    await collection.deleteMany({ scope: this.scope });
  }
}
