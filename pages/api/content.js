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
      const data = await collection.findOne({ _id: 'main' }) || {};
      
      // Automatically scrub legacy resume data from the main document to fix the TLS crash
      if (data.resume) {
        if (data.resume.data) {
          // migrate it
          await collection.updateOne({ _id: 'resume' }, { $set: { data: data.resume.data } }, { upsert: true });
        }
        await collection.updateOne({ _id: 'main' }, { $unset: { resume: "" } });
        delete data.resume;
      }

      const resumeDoc = await collection.findOne({ _id: 'resume' }, { projection: { _id: 1 } });
      const hasResume = !!resumeDoc;
      
      return res.status(200).json({ ...data, resume: { data: hasResume ? 'exists' : null } });
    }

    if (req.method === 'POST') {
      const { resume, ...mainContent } = req.body;

      // Upsert the main document
      const result = await collection.updateOne(
        { _id: 'main' },
        { $set: mainContent },
        { upsert: true }
      );

      // Only save the resume if the admin uploaded a NEW base64 string
      if (resume && resume.data && resume.data !== 'exists') {
        await collection.updateOne(
          { _id: 'resume' },
          { $set: { data: resume.data } },
          { upsert: true }
        );
      }

      return res.status(200).json({ success: true, result });
    }

    return res.status(405).json({ message: 'Method not allowed' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Internal server error', error: error.message });
  }
}
