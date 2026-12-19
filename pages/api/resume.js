const DB_TIMEOUT_MS = 500;

function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error(`MongoDB timeout after ${ms}ms`)), ms)
    ),
  ]);
}

export const config = {
  api: {
    responseLimit: "10mb",
  },
};

export default async function handler(req, res) {
  // Fast path: redirect straight to static CDN PDF when no DB is configured
  if (!process.env.MONGODB_URI) {
    return res.redirect(302, "/resume.pdf");
  }

  try {
    const { default: clientPromise } = await import("../../lib/mongodb");
    const client = await withTimeout(clientPromise, DB_TIMEOUT_MS);
    const db = client.db("portfolio");
    const data = await withTimeout(
      db.collection("content").findOne({ _id: "resume" }),
      DB_TIMEOUT_MS
    );

    if (data && data.data) {
      const parts = data.data.split(",");
      if (parts.length === 2) {
        const pdfBuffer = Buffer.from(parts[1], "base64");
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader(
          "Content-Disposition",
          'inline; filename="Atul_Kshirsagar_Resume.pdf"'
        );
        res.setHeader("Cache-Control", "public, max-age=300");
        return res.send(pdfBuffer);
      }
    }

    return res.redirect(302, "/resume.pdf");
  } catch {
    return res.redirect(302, "/resume.pdf");
  }
}
