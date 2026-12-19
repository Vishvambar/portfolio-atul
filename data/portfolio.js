const portfolioData = {
  identity: {
    name: "Atul Kshirsagar",
    shortName: "Atul",
    title: "Civil Engineering Student",
    roles: [
      "Construction Management",
      "Infrastructure Development",
      "Business Operations",
    ],
    location: "Pune, Maharashtra, India",
    availability: "Open to Civil Engineering & Construction Management Internships / Roles",
    headline: "Civil Engineer building sustainable, practical infrastructure.",
    summary:
      "B.Tech Civil Engineering student at MIT-ADT University (2023–2027) combining site execution, CAD design, and sustainable material research with business operations experience.",
  },
  contact: {
    email: "kshirsagaratul1604@gmail.com",
    linkedin: "https://www.linkedin.com/in/atulkshirsagar",
    linkedinDisplay: "linkedin.com/in/atulkshirsagar",
    location: "Pune, Maharashtra, India",
    description:
      "Currently open to graduate engineering roles, construction management internships, and sustainable infrastructure projects. Reach out directly via email or LinkedIn.",
    availableFor: [
      "Construction Management Roles & Internships",
      "Civil Infrastructure & Highway Projects",
      "Sustainable Material Research",
      "Quantity Estimation & Site Coordination",
    ],
  },
  education: [
    {
      degree: "Bachelor of Technology (B.Tech), Civil Engineering",
      institution: "MIT-ADT University, School of Engineering & Science (SOES)",
      location: "Pune, Maharashtra",
      period: "2023 – 2027",
      status: "Currently in Third Year",
      highlights: [
        "Focused on construction management, sustainable building materials, concrete technology, and highway engineering.",
        "Student Secretary (SOES) and Cultural Head (CESA), balancing academic research with campus operations.",
      ],
    },
  ],
  experience: [
    {
      role: "Management Trainee",
      company: "E Construct Design & Build Pvt. Ltd.",
      logo: "/E_construct_design.webp",
      type: "Industry Training",
      summary:
        "Supported day-to-day construction management, stakeholder coordination, and contract workflows across project operations.",
      bullets: [
        "Assisted in management and business operations across ongoing engineering deliverables.",
        "Coordinated team meetings, project discussions, and follow-ups between technical and business teams.",
        "Handled client communication and supported preparation of contract documentation.",
        "Gained practical exposure to business development and project lifecycle coordination.",
      ],
      tags: ["Project Coordination", "Client Communication", "Contract Documentation", "Business Ops"],
    },
    {
      role: "Business Operations",
      company: "Valin Agro Industries (OPC) Pvt. Ltd.",
      logo: "/valin_agro.webp",
      type: "Internship",
      summary:
        "Contributed to operational planning and workflow coordination in an agri-business environment.",
      bullets: [
        "Supported strategic planning initiatives to streamline business processes.",
        "Coordinated cross-functional workflows and day-to-day process tracking.",
        "Assisted with business operations and operational management tasks.",
      ],
      tags: ["Strategic Planning", "Process Coordination", "Operations Management"],
    },
  ],
  projects: [
    {
      id: "zero-energy-stone-crusher",
      title: "Zero Energy Stone Crusher Plant with Smart Energy Management",
      category: "Sustainable Plant Design",
      duration: "18-Month Research Project",
      image: "/stone_crusher.webp",
      summary:
        "Long-term research designing an energy-efficient stone crusher plant integrating smart energy management principles for sustainable aggregate production.",
      tags: ["Plant Design", "Energy Optimization", "Sustainable Construction"],
      details: {
        objective:
          "Reduce the conventional energy footprint of stone crushing operations while maintaining reliable aggregate output for construction supply chains.",
        approach:
          "Analyzed operational stages of crushing plants over an 18-month research cycle, mapping power demand bottlenecks and integrating smart energy management workflows.",
        outcome:
          "Delivered a practical plant-design concept focused on sustainable industrial energy optimization and lower operational energy waste.",
        tools: ["Process Flow Planning", "Energy Management Analysis", "Sustainable Construction"],
      },
    },
    {
      id: "diverging-diamond-interchange",
      title: "Diverging Diamond Interchange (DDI)",
      category: "Traffic Engineering",
      duration: "CAD Design Project",
      image: "/ddi_traffic.webp",
      summary:
        "Highway intersection model drafted in AutoCAD to improve vehicle flow, minimize left-turn conflict points, and reduce peak-hour congestion.",
      tags: ["AutoCAD", "Traffic Engineering", "Highway Design"],
      details: {
        objective:
          "Model an alternative highway interchange geometry that addresses congestion and safety bottlenecks found in conventional diamond interchanges.",
        approach:
          "Designed the lane crossover layout, turning radii, and traffic movement paths in AutoCAD following geometric traffic design principles.",
        outcome:
          "Produced a clear CAD-based interchange plan illustrating improved traffic throughput and reduced vehicular conflict zones.",
        tools: ["AutoCAD", "Traffic Flow Analysis", "Highway Geometry"],
      },
    },
    {
      id: "recycled-aggregate-concrete",
      title: "Recycled Aggregate Concrete",
      category: "Material Research",
      duration: "Academic Research",
      image: "/recycled_concrete.webp",
      summary:
        "Experimental study evaluating recycled construction aggregates as a sustainable substitute for virgin coarse aggregates in structural concrete.",
      tags: ["Concrete Technology", "Sustainable Materials", "Material Research"],
      details: {
        objective:
          "Assess how recycled demolition aggregates can lower natural resource extraction and construction waste without compromising practical usability.",
        approach:
          "Reviewed material properties, concrete mix considerations, and sustainability trade-offs associated with partial and full recycled aggregate replacement.",
        outcome:
          "Documented practical insights on sustainable concrete formulation and responsible construction waste reuse.",
        tools: ["Concrete Technology", "Building Materials", "Research Documentation"],
      },
    },
    {
      id: "fly-ash-concrete",
      title: "Fly Ash Concrete",
      category: "Material Research",
      duration: "Academic Study",
      image: "/fly_ash.webp",
      summary:
        "Eco-friendly concrete development study exploring industrial fly ash as a partial cement replacement to cut embodied carbon in building materials.",
      tags: ["Concrete Technology", "Building Materials", "Sustainability"],
      details: {
        objective:
          "Investigate environmentally responsible cementitious alternatives to reduce the carbon footprint of standard concrete mixes.",
        approach:
          "Studied the physical and durability behavior of fly ash blended concrete alongside cost and sustainability considerations for construction projects.",
        outcome:
          "Highlighted actionable pathways for integrating industrial byproducts into durable, lower-emission construction mixes.",
        tools: ["Concrete Technology", "Material Evaluation", "Sustainability Analysis"],
      },
    },
    {
      id: "brick-making-machine",
      title: "Brick Making Machine",
      category: "Engineering Model",
      duration: "Hands-On Prototype",
      image: null,
      summary:
        "Mechanical engineering model built to demonstrate streamlined brick molding and practical small-scale masonry production mechanics.",
      tags: ["Mechanical Model", "Construction Materials", "Prototyping"],
      details: {
        objective:
          "Demonstrate the core mechanical principles behind efficient, repeatable brick fabrication for small-scale construction contexts.",
        approach:
          "Designed and assembled a working conceptual model highlighting material compaction, mold alignment, and manual operating workflow.",
        outcome:
          "Successfully demonstrated functional prototyping, practical fabrication thinking, and team coordination.",
        tools: ["Mechanical Prototyping", "Material Handling", "Team Coordination"],
      },
    },
  ],
  skillGroups: [
    {
      title: "Design & Estimation",
      items: ["AutoCAD", "Quantity Estimation", "Cost Estimation", "Surveying"],
    },
    {
      title: "Construction & Management",
      items: ["Construction Management", "Project Planning", "Site Management"],
    },
    {
      title: "Materials & Research",
      items: ["Building Materials", "Concrete Technology"],
    },
    {
      title: "Productivity & Reporting",
      items: ["Advanced Excel", "Microsoft PowerPoint", "Microsoft Word"],
    },
  ],
  leadership: [
    {
      role: "Student Secretary",
      organization: "School of Engineering & Science (SOES)",
    },
    {
      role: "Cultural Head",
      organization: "Civil Engineering Students Association (CESA)",
    },
    {
      role: "Head Mess Representative",
      organization: "MIT-ADT University",
    },
    {
      role: "Event Coordinator",
      organization: "Multiple University Events",
    },
  ],
  certifications: [
    "AutoCAD",
    "Advanced Excel",
    "NPTEL Courses",
    "Construction Certifications",
  ],
  softSkills: [
    "Leadership",
    "Communication",
    "Decision Making",
    "Problem Solving",
    "Team Management",
    "Public Speaking",
    "Event Management",
    "Time Management",
  ],
  languages: ["English", "Hindi", "Marathi"],
  sports: ["Competitive Swimming", "Basketball"],
  interests: [
    "Construction Management",
    "Infrastructure Development",
    "Business Strategy",
    "Entrepreneurship",
    "Cold Storage Infrastructure",
    "Agri-Business Operations",
  ],
};

export default portfolioData;

