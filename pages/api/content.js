import clientPromise from '../../lib/mongodb';

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  },
};

export default async function handler(req, res) {
  try {
    const client = await clientPromise;
    const db = client.db('portfolio'); // default DB name
    const collection = db.collection('content');

    if (req.method === 'GET') {
      const data = await collection.findOne({ _id: 'main' });
      return res.status(200).json(data || {});
    }

    if (req.method === 'POST') {
      // Upsert the entire main document
      const result = await collection.updateOne(
        { _id: 'main' },
        { $set: req.body },
        { upsert: true }
      );
      return res.status(200).json({ success: true, result });
    }

    return res.status(405).json({ message: 'Method not allowed' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Internal server error', error: error.message });
  }
}
