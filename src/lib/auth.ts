import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URL as string);
const db = client.db("Bangla_news_i");

export const auth = betterAuth({
    database:mongodbAdapter(db,{
        client,
    }),
    emailAndPassword: { 
    enabled: true, 
  }, 
})