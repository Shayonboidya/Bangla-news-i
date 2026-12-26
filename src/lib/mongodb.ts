
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URL;

if (!uri) {
    throw new Error("MONGODB_URL is not defined");
}

const globalForMongo = globalThis as typeof globalThis & {
    mongoClient?: MongoClient;
    mongoClientPromise?: Promise<MongoClient>;
};

if (!globalForMongo.mongoClient) {
    globalForMongo.mongoClient = new MongoClient(uri, {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 10000,
    });
}

if (!globalForMongo.mongoClientPromise) {
    globalForMongo.mongoClientPromise =
        globalForMongo.mongoClient.connect().catch((error) => {
            globalForMongo.mongoClientPromise = undefined;
            throw error;
        });
}

export const client = globalForMongo.mongoClient;
export const clientPromise = globalForMongo.mongoClientPromise;
export const db = client.db("Bangla_news_i");
