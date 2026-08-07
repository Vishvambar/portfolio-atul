import clientPromise from '../../lib/mongodb';

export default async function handler(req, res) {
  try {
    const client = await clientPromise;
    const db = client.db('portfolio');
    const collection = db.collection('content');

    const seedData = {
      home: {
        title: "ENGINEERING TOMORROW.",
        subtitle: "Building tomorrow's infrastructure through sustainable engineering, structural design, and practical innovation."
      },
      about: {
        data: [
          {
            title: "skills",
            info: [
              { title: "AutoCAD", stage: "95" },
              { title: "STAAD Pro", stage: "85" },
              { title: "SketchUp", stage: "80" },
              { title: "Traffic Engineering", stage: "90" }
            ]
          },
          {
            title: "experience",
            info: [
              { title: "Management Trainee - E Construct Design & Build Pvt. Ltd.", stage: "Client Coordination, Site Management" },
              { title: "Internship - Valin Agro Industries", stage: "Business Strategy, Operations Management" }
            ]
          },
          {
            title: "education",
            info: [
              { title: "B.Tech in Civil Engineering", stage: "" }
            ]
          },
          {
            title: "projects",
            info: [
              { title: "Diverging Diamond Interchange (DDI)", stage: "Traffic Engineering" },
              { title: "Recycled Aggregate Concrete", stage: "Sustainable Engineering" },
              { title: "Zero Energy Stone Crusher Plant", stage: "Plant Design" }
            ]
          }
        ]
      },
      work: {
        projects: [
          {
            title: "Diverging Diamond Interchange (DDI)",
            image: "/ddi_traffic.png",
            tags: ["AutoCAD", "Traffic Engineering"],
            description: "Designed and analyzed a traffic management model using AutoCAD to improve traffic flow and reduce congestion.",
            links: { github: "https://github.com", live: "#", more: "#" }
          },
          {
            title: "Recycled Aggregate Concrete",
            image: "/recycled_concrete.png",
            tags: ["Concrete Technology", "Sustainable Engineering"],
            description: "Research project focused on sustainable construction using recycled aggregates.",
            links: { github: "https://github.com", live: "#", more: "#" }
          },
          {
            title: "Fly Ash Concrete",
            image: "/fly_ash.png",
            tags: ["Civil Engineering", "Material Research"],
            description: "Study on eco-friendly concrete materials to improve sustainability.",
            links: { github: "https://github.com", live: "#", more: "#" }
          },
          {
            title: "Zero Energy Stone Crusher Plant",
            image: "/stone_crusher.png",
            tags: ["Plant Design", "Sustainable Construction"],
            description: "Designed an energy-efficient stone crusher plant with sustainable operational methods.",
            links: { github: "https://github.com", live: "#", more: "#" }
          }
        ]
      }
    };

    const result = await collection.updateOne(
      { _id: 'main' },
      { $set: seedData },
      { upsert: true }
    );

    return res.status(200).json({ 
      success: true, 
      message: 'Database successfully seeded with all default portfolio data!',
      result 
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'Failed to seed database. Did you update the <db_username> and restart the server?', error: error.message });
  }
}
