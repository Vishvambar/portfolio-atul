import { MongoClient } from 'mongodb';

export default async function handler(req, res) {
  const uri = process.env.MONGODB_URI;
  
  if (!uri) {
    return res.status(200).json({ 
      status: 'ERROR',
      step: 'env_check',
      message: 'MONGODB_URI is NOT set in environment variables',
      nodeVersion: process.version,
      env: process.env.NODE_ENV
    });
  }

  // Mask the password for safety
  const maskedUri = uri.replace(/:([^@]+)@/, ':***@');

  try {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
      maxPoolSize: 1,
    });

    await client.connect();
    const db = client.db('portfolio');
    const doc = await db.collection('content').findOne({ _id: 'main' });
    await client.close();

    return res.status(200).json({
      status: 'SUCCESS',
      message: 'MongoDB connection works!',
      maskedUri,
      hasDocument: !!doc,
      documentKeys: doc ? Object.keys(doc) : [],
      nodeVersion: process.version,
    });
  } catch (error) {
    return res.status(200).json({
      status: 'ERROR',
      step: 'connection',
      message: error.message,
      code: error.code,
      maskedUri,
      nodeVersion: process.version,
      stack: error.stack?.split('\n').slice(0, 5),
    });
  }
}
