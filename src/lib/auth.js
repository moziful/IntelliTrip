import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("Please add your MONGODB_URI to .env");

const client = new MongoClient(uri);
const db = client.db("IntelliTrip");

export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || "placeholder-google-id",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "placeholder-google-secret",
    },
  },
  user: {
    // Expose the `role` field in the session so it is readable on the client
    // via session.user.role without needing a separate DB fetch.
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "user",
        returned: true,
      },
    },
  },
});
