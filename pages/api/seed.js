import clientPromise from '../../lib/mongodb';

export default async function handler(req, res) {
  try {
    const client = await clientPromise;
    const db = client.db('portfolio');
    const collection = db.collection('content');

    const seedData = {
      identity: {
        name: "Atul Kshirsagar",
        role1: "Civil Engineer",
        role2: "Infrastructure Designer"
      },
      socials: {
        linkedin: "https://linkedin.com",
        github: "https://github.com",
        email: "kshirsagaratul1604@gmail.com",
        whatsapp: "1234567890"
      },
      home: {
        badge: "Hi, I'm Atul Kshirsagar",
        title: "ENGINEERING TOMORROW.",
        subtitle: "Building tomorrow's infrastructure through sustainable engineering, structural design, and practical innovation."
      },
      contact: {
        description: "I am currently open to graduate engineering roles and exciting infrastructure projects. Let's discuss how we can build a sustainable future together.",
        email: "kshirsagaratul1604@gmail.com",
        location: "Pune, Maharashtra",
        linkedin: "linkedin.com/in/atulkshirsagar",
        availableFor: ["Graduate Engineering Roles", "Civil Infrastructure Projects", "Material Research", "Sustainable Consultation"]
      },
      about: {
        counters: {
          projects: 4,
          research: 3,
          internships: 2,
          skills: 6
        },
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
      },
      testimonials: {
        data: [
          {
            image: "/t-avt-1.png",
            name: "Anne Smith",
            position: "Customer",
            message: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum expedita odit beatae, cupiditate saepe quam officia aut placeat quas neque!"
          },
          {
            image: "/t-avt-2.png",
            name: "Jane Doe",
            position: "Customer",
            message: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum expedita odit beatae, cupiditate saepe quam officia aut placeat quas neque!"
          },
          {
            image: "/t-avt-3.png",
            name: "Jhon Doe",
            position: "Customer",
            message: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum expedita odit beatae, cupiditate saepe quam officia aut placeat quas neque!"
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
