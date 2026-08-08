import clientPromise from '../../lib/mongodb';

export const config = {
  api: {
    responseLimit: '10mb',
  },
};

export default async function handler(req, res) {
  try {
    const client = await clientPromise;
    const db = client.db('portfolio');
    const data = await db.collection('content').findOne({ _id: 'resume' });

    // Check if a custom PDF is saved in MongoDB as a Base64 Data URI
    if (data && data.data) {
      // Base64 format: "data:application/pdf;base64,JVBERi0xLjQK..."
      const parts = data.data.split(',');
      if (parts.length === 2) {
        const base64Data = parts[1];
        const pdfBuffer = Buffer.from(base64Data, 'base64');
        
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename=Atul_Kshirsagar_Resume.pdf');
        return res.send(pdfBuffer);
      }
    }

    // Fallback: Redirect to the static resume in the public folder.
    // This safely offloads static file serving to Vercel's CDN, avoiding `fs` module issues in serverless.
    return res.redirect(302, '/resume.pdf');
  } catch (error) {
    console.error('Database connection failed, falling back to static resume:', error.message);
    // If the database is completely unreachable, still serve the static file!
    return res.redirect(302, '/resume.pdf');
  }
}
