import portfolioData from "../data/portfolio";

const DB_TIMEOUT_MS = 500;

function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error(`MongoDB timeout after ${ms}ms`)), ms)
    ),
  ]);
}

/**
 * Loads portfolio content instantly from static `data/portfolio.js`.
 * If `MONGODB_URI` is explicitly configured in the environment, attempts a
 * capped 500ms lookup and merges remote overrides on top of static defaults.
 */
export async function getPortfolioContent() {
  if (!process.env.MONGODB_URI) {
    return portfolioData;
  }

  try {
    const { default: clientPromise } = await import("./mongodb");
    const client = await withTimeout(clientPromise, DB_TIMEOUT_MS);
    const db = client.db("portfolio");
    const doc = await withTimeout(
      db.collection("content").findOne({ _id: "main" }),
      DB_TIMEOUT_MS
    );

    if (!doc) {
      return portfolioData;
    }

    const sanitized = JSON.parse(JSON.stringify(doc));
    delete sanitized._id;
    delete sanitized.resume;

    return {
      ...portfolioData,
      identity: {
        ...portfolioData.identity,
        ...(sanitized.identity || {}),
      },
      contact: {
        ...portfolioData.contact,
        ...(sanitized.contact || {}),
      },
    };
  } catch {
    return portfolioData;
  }
}

