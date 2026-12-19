import portfolioData from "../../data/portfolio";

const DB_TIMEOUT_MS = 500;

function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error(`MongoDB timeout after ${ms}ms`)), ms)
    ),
  ]);
}

function isAuthorized(req) {
  const configuredSecret = process.env.ADMIN_SECRET;
  if (!configuredSecret) return false;
  return req.headers["x-admin-secret"] === configuredSecret;
}

export const config = {
  api: {
    bodyParser: {
      sizeLimit: "10mb",
    },
  },
};

export default async function handler(req, res) {
  if (req.method === "GET") {
    if (!process.env.MONGODB_URI) {
      return res.status(200).json({ ...portfolioData, source: "static" });
    }

    try {
      const { default: clientPromise } = await import("../../lib/mongodb");
      const client = await withTimeout(clientPromise, DB_TIMEOUT_MS);
      const db = client.db("portfolio");
      const data = await withTimeout(
        db.collection("content").findOne({ _id: "main" }),
        DB_TIMEOUT_MS
      );

      if (!data) {
        return res.status(200).json({ ...portfolioData, source: "static" });
      }

      const resumeDoc = await withTimeout(
        db.collection("content").findOne({ _id: "resume" }, { projection: { _id: 1 } }),
        DB_TIMEOUT_MS
      );

      return res.status(200).json({
        ...portfolioData,
        ...data,
        resume: { data: resumeDoc ? "exists" : null },
        source: "mongodb",
      });
    } catch {
      return res.status(200).json({ ...portfolioData, source: "static" });
    }
  }

  if (req.method === "POST") {
    if (!isAuthorized(req)) {
      return res.status(401).json({
        message: "Unauthorized. Provide a valid x-admin-secret header matching ADMIN_SECRET.",
      });
    }

    if (!process.env.MONGODB_URI) {
      return res.status(503).json({ message: "MONGODB_URI is not configured." });
    }

    try {
      const { default: clientPromise } = await import("../../lib/mongodb");
      const client = await withTimeout(clientPromise, 5000);
      const db = client.db("portfolio");
      const collection = db.collection("content");

      const { resume, ...mainContent } = req.body;
      const result = await collection.updateOne(
        { _id: "main" },
        { $set: mainContent },
        { upsert: true }
      );

      if (resume && resume.data && resume.data !== "exists") {
        await collection.updateOne(
          { _id: "resume" },
          { $set: { data: resume.data } },
          { upsert: true }
        );
      }

      return res.status(200).json({ success: true, result });
    } catch (error) {
      return res.status(500).json({ message: "Database error", error: error.message });
    }
  }

  return res.status(405).json({ message: "Method not allowed" });
}
