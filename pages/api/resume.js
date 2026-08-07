import clientPromise from '../../lib/mongodb';
import fs from 'fs';
import path from 'path';

export default async function handler(req, res) {
  try {
    const client = await clientPromise;
    const db = client.db('portfolio');
    const data = await db.collection('content').findOne({ _id: 'main' });

    let pdfBuffer;

    // Check if a custom PDF is saved in MongoDB as a Base64 Data URI
    if (data?.resume?.data) {
      // Base64 format: "data:application/pdf;base64,JVBERi0xLjQK..."
      const base64Data = data.resume.data.split(',')[1];
      pdfBuffer = Buffer.from(base64Data, 'base64');
    } else {
      // Fallback to the local public/resume.pdf file
      const filePath = path.join(process.cwd(), 'public', 'resume.pdf');
      if (fs.existsSync(filePath)) {
        pdfBuffer = fs.readFileSync(filePath);
      } else {
        return res.status(404).json({ message: 'No resume found.' });
      }
    }

    res.setHeader('Content-Type', 'application/pdf');
    // Forces the browser to download the file instead of opening it inline (though user can configure their browser otherwise)
    res.setHeader('Content-Disposition', 'attachment; filename=Atul_Kshirsagar_Resume.pdf');
    res.send(pdfBuffer);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
}
