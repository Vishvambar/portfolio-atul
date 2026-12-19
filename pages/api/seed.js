import portfolioData from "../../data/portfolio";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed. Use POST." });
  }

  const configuredSecret = process.env.ADMIN_SECRET;
  if (!configuredSecret || req.headers["x-admin-secret"] !== configuredSecret) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized. Provide a valid x-admin-secret header matching ADMIN_SECRET.",
    });
  }

  if (!process.env.MONGODB_URI) {
    return res.status(503).json({
      success: false,
      message: "MONGODB_URI is not configured.",
    });
  }

  try {
    const { default: clientPromise } = await import("../../lib/mongodb");
    const client = await clientPromise;
    const db = client.db("portfolio");
    const collection = db.collection("content");

    const result = await collection.updateOne(
      { _id: "main" },
      { $set: portfolioData },
      { upsert: true }
    );

    return res.status(200).json({
      success: true,
      message: "Database seeded from data/portfolio.js",
      result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to seed database.",
      error: error.message,
    });
  }
}
