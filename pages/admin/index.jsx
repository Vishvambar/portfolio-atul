import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Admin = () => {
  const [formData, setFormData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [loadError, setLoadError] = useState(null);
  const [adminSecret, setAdminSecret] = useState('');

  useEffect(() => {
    fetch('/api/content')
      .then(res => {
        if (!res.ok) throw new Error(`API returned ${res.status}`);
        return res.json();
      })
      .then(data => {
        const defaultData = {
          identity: data.identity || { name: 'Atul Kshirsagar', role1: 'Civil Engineer', role2: 'Infrastructure Designer' },
          socials: data.socials || { linkedin: 'https://linkedin.com', github: 'https://github.com', email: 'kshirsagaratul1604@gmail.com', whatsapp: '1234567890' },
          home: data.home || { badge: "Hi, I'm Atul Kshirsagar", title: 'ENGINEERING TOMORROW.', subtitle: "Building tomorrow's infrastructure through sustainable engineering, structural design, and practical innovation." },
          contact: data.contact || { description: '', email: '', location: '', linkedin: '', availableFor: [] },
          about: data.about || { data: [], counters: { projects: 4, research: 3, internships: 2, skills: 6 } },
          work: data.work || { projects: [] },
          testimonials: data.testimonials || { data: [] },
          resume: data.resume || { data: null }
        };
        setFormData(defaultData);
        setIsLoading(false);
      })
      .catch(err => {
        console.error('Failed to load CMS data:', err);
        setLoadError(err.message);
        setIsLoading(false);
      });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await fetch('/api/content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-secret': adminSecret,
        },
        body: JSON.stringify(formData)
      });
      const result = await res.json();
      if (!res.ok) {
        alert(`Error: ${result.message || res.statusText}`);
      } else {
        alert('Content saved successfully to MongoDB!');
      }
    } catch (err) {
      alert('Error saving content.');
    }
    setIsSaving(false);
  };

  // --- WORK PROJECT HANDLERS ---
  const updateProject = (index, field, value) => {
    const newProjects = [...formData.work.projects];
    newProjects[index][field] = value;
    setFormData({ ...formData, work: { ...formData.work, projects: newProjects } });
  };
  const updateProjectLink = (index, linkField, value) => {
    const newProjects = [...formData.work.projects];
    newProjects[index].links[linkField] = value;
    setFormData({ ...formData, work: { ...formData.work, projects: newProjects } });
  };
  const addProject = () => {
    const newProject = { title: '', description: '', image: '', tags: [], links: { github: '', live: '', more: '' } };
    setFormData({ ...formData, work: { ...formData.work, projects: [...formData.work.projects, newProject] } });
  };
  const removeProject = (index) => {
    const newProjects = formData.work.projects.filter((_, i) => i !== index);
    setFormData({ ...formData, work: { ...formData.work, projects: newProjects } });
  };

  // --- TESTIMONIAL HANDLERS ---
  const updateTestimonial = (index, field, value) => {
    const newTestimonials = [...formData.testimonials.data];
    newTestimonials[index][field] = value;
    setFormData({ ...formData, testimonials: { ...formData.testimonials, data: newTestimonials } });
  };
  const addTestimonial = () => {
    const newTestimonial = { image: '', name: '', position: '', message: '' };
    setFormData({ ...formData, testimonials: { ...formData.testimonials, data: [...formData.testimonials.data, newTestimonial] } });
  };
  const removeTestimonial = (index) => {
    const newTestimonials = formData.testimonials.data.filter((_, i) => i !== index);
    setFormData({ ...formData, testimonials: { ...formData.testimonials, data: newTestimonials } });
  };

  // --- CONTACT PAGE HANDLERS ---
  const addAvailableForItem = () => {
    setFormData({ ...formData, contact: { ...formData.contact, availableFor: [...(formData.contact.availableFor || []), ''] } });
  };
  const updateAvailableForItem = (index, value) => {
    const newItems = [...formData.contact.availableFor];
    newItems[index] = value;
    setFormData({ ...formData, contact: { ...formData.contact, availableFor: newItems } });
  };
  const removeAvailableForItem = (index) => {
    const newItems = formData.contact.availableFor.filter((_, i) => i !== index);
    setFormData({ ...formData, contact: { ...formData.contact, availableFor: newItems } });
  };

  // --- ABOUT PAGE HANDLERS ---
  const updateAboutInfo = (sectionIndex, infoIndex, field, value) => {
    const newAboutData = [...formData.about.data];
    newAboutData[sectionIndex].info[infoIndex][field] = value;
    setFormData({ ...formData, about: { ...formData.about, data: newAboutData } });
  };
  const addAboutInfo = (sectionIndex) => {
    const newAboutData = [...formData.about.data];
    newAboutData[sectionIndex].info.push({ title: '', stage: '' });
    setFormData({ ...formData, about: { ...formData.about, data: newAboutData } });
  };
  const removeAboutInfo = (sectionIndex, infoIndex) => {
    const newAboutData = [...formData.about.data];
    newAboutData[sectionIndex].info = newAboutData[sectionIndex].info.filter((_, i) => i !== infoIndex);
    setFormData({ ...formData, about: { ...formData.about, data: newAboutData } });
  };
  const addAboutCategory = () => {
    const newCategory = { title: 'New Category', info: [] };
    setFormData({ ...formData, about: { ...formData.about, data: [...formData.about.data, newCategory] } });
  };
  const updateAboutCategoryTitle = (sectionIndex, value) => {
    const newAboutData = [...formData.about.data];
    newAboutData[sectionIndex].title = value;
    setFormData({ ...formData, about: { ...formData.about, data: newAboutData } });
  };
  const removeAboutCategory = (sectionIndex) => {
    const newAboutData = formData.about.data.filter((_, i) => i !== sectionIndex);
    setFormData({ ...formData, about: { ...formData.about, data: newAboutData } });
  };

  if (isLoading) return <div className="h-full bg-primary/30 py-36 px-10 text-white flex items-center justify-center text-xl font-light">Loading CMS...</div>;

  if (loadError) return (
    <div className="h-full bg-primary/30 py-36 px-10 text-white flex flex-col items-center justify-center gap-6">
      <h2 className="text-2xl font-bold text-red-400">Failed to load CMS</h2>
      <p className="text-white/70 max-w-md text-center">{loadError}</p>
      <p className="text-white/50 text-sm max-w-md text-center">This usually means the MongoDB connection failed on Vercel. Check that MONGODB_URI is set in your Vercel Environment Variables and that your MongoDB Atlas cluster allows connections from all IPs (0.0.0.0/0).</p>
      <button onClick={() => window.location.reload()} className="bg-accent text-white px-6 py-3 rounded-full font-semibold hover:bg-accent/80 transition-colors">Retry</button>
    </div>
  );

  return (
    <div className="h-full bg-primary/30 py-36 px-6 overflow-y-auto scrollbar-none">
      <div className="max-w-5xl mx-auto bg-white/5 p-8 sm:p-12 rounded-3xl border border-white/10 backdrop-blur-md">
        <h1 className="text-3xl font-bold mb-8 text-white">Portfolio Content Manager</h1>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-12">

          {/* ----------------- ADMIN AUTH ----------------- */}
          <section className="p-6 bg-slate-900/70 rounded-2xl border border-accent/30">
            <label htmlFor="admin-secret" className="block text-sm font-semibold mb-2 text-accent">
              Admin Secret (required to save changes)
            </label>
            <input
              id="admin-secret"
              type="password"
              placeholder="Enter ADMIN_SECRET environment value"
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3.5 text-white outline-none focus:border-accent"
              value={adminSecret}
              onChange={(e) => setAdminSecret(e.target.value)}
            />
          </section>

          {/* ----------------- GLOBAL IDENTITY ----------------- */}
          <section className="p-8 bg-black/20 rounded-2xl border border-white/5">
            <h2 className="text-2xl font-semibold mb-6 text-purple-400">Global Site Identity (Header)</h2>
            <div className="flex flex-col gap-6">
              <div>
                <label className="block text-sm mb-2 text-white/70">Your Name</label>
                <input 
                  type="text" 
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white outline-none focus:border-purple-400"
                  value={formData.identity.name}
                  onChange={(e) => setFormData({...formData, identity: {...formData.identity, name: e.target.value}})}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mb-2 text-white/70">Sub-Role 1</label>
                  <input 
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white outline-none focus:border-purple-400"
                    value={formData.identity.role1}
                    onChange={(e) => setFormData({...formData, identity: {...formData.identity, role1: e.target.value}})}
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2 text-white/70">Sub-Role 2</label>
                  <input 
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white outline-none focus:border-purple-400"
                    value={formData.identity.role2}
                    onChange={(e) => setFormData({...formData, identity: {...formData.identity, role2: e.target.value}})}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ----------------- SOCIAL LINKS ----------------- */}
          <section className="p-8 bg-black/20 rounded-2xl border border-white/5">
            <h2 className="text-2xl font-semibold mb-6 text-cyan-400">Social Links</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs mb-1 text-white/50">LinkedIn URL</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white outline-none focus:border-cyan-400" value={formData.socials.linkedin} onChange={(e) => setFormData({...formData, socials: {...formData.socials, linkedin: e.target.value}})} />
              </div>
              <div>
                <label className="block text-xs mb-1 text-white/50">GitHub URL</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white outline-none focus:border-cyan-400" value={formData.socials.github} onChange={(e) => setFormData({...formData, socials: {...formData.socials, github: e.target.value}})} />
              </div>
              <div>
                <label className="block text-xs mb-1 text-white/50">Email Address</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white outline-none focus:border-cyan-400" value={formData.socials.email} onChange={(e) => setFormData({...formData, socials: {...formData.socials, email: e.target.value}})} />
              </div>
              <div>
                <label className="block text-xs mb-1 text-white/50">WhatsApp Number (without +)</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white outline-none focus:border-cyan-400" value={formData.socials.whatsapp} onChange={(e) => setFormData({...formData, socials: {...formData.socials, whatsapp: e.target.value}})} />
              </div>
            </div>
          </section>
          
          {/* ----------------- HOME SECTION ----------------- */}
          <section className="p-8 bg-black/20 rounded-2xl border border-white/5">
            <h2 className="text-2xl font-semibold mb-6 text-accent">Home Page</h2>
            <div className="flex flex-col gap-6">
              <div>
                <label className="block text-sm mb-2 text-white/70">Badge Text (e.g. &ldquo;Hi, I&apos;m Atul Kshirsagar&rdquo;)</label>
                <input 
                  type="text" 
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white outline-none focus:border-accent"
                  value={formData.home.badge || ''}
                  onChange={(e) => setFormData({...formData, home: {...formData.home, badge: e.target.value}})}
                />
              </div>
              <div>
                <label className="block text-sm mb-2 text-white/70">Main Headline</label>
                <input 
                  type="text" 
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white outline-none focus:border-accent"
                  value={formData.home.title}
                  onChange={(e) => setFormData({...formData, home: {...formData.home, title: e.target.value}})}
                />
              </div>
              <div>
                <label className="block text-sm mb-2 text-white/70">Subtitle Paragraph</label>
                <textarea 
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white outline-none focus:border-accent h-32 resize-none"
                  value={formData.home.subtitle}
                  onChange={(e) => setFormData({...formData, home: {...formData.home, subtitle: e.target.value}})}
                />
              </div>
            </div>
          </section>

          {/* ----------------- CONTACT PAGE ----------------- */}
          <section className="p-8 bg-black/20 rounded-2xl border border-white/5">
            <h2 className="text-2xl font-semibold mb-6 text-teal-400">Contact Page</h2>
            <div className="flex flex-col gap-6">
              <div>
                <label className="block text-sm mb-2 text-white/70">Intro Description</label>
                <textarea className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white outline-none focus:border-teal-400 h-24 resize-none" value={formData.contact.description || ''} onChange={(e) => setFormData({...formData, contact: {...formData.contact, description: e.target.value}})} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs mb-1 text-white/50">Contact Email</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white outline-none focus:border-teal-400" value={formData.contact.email || ''} onChange={(e) => setFormData({...formData, contact: {...formData.contact, email: e.target.value}})} />
                </div>
                <div>
                  <label className="block text-xs mb-1 text-white/50">Location</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white outline-none focus:border-teal-400" value={formData.contact.location || ''} onChange={(e) => setFormData({...formData, contact: {...formData.contact, location: e.target.value}})} />
                </div>
                <div>
                  <label className="block text-xs mb-1 text-white/50">LinkedIn Display Text</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white outline-none focus:border-teal-400" value={formData.contact.linkedin || ''} onChange={(e) => setFormData({...formData, contact: {...formData.contact, linkedin: e.target.value}})} />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm text-white/70">&ldquo;Available For&rdquo; List Items</label>
                  <button type="button" onClick={addAvailableForItem} className="text-sm bg-teal-500/20 text-teal-400 px-4 py-2 rounded-lg hover:bg-teal-500/30">+ Add Item</button>
                </div>
                <div className="flex flex-col gap-3">
                  {(formData.contact.availableFor || []).map((item, i) => (
                    <div key={i} className="flex gap-3 items-center">
                      <input type="text" className="flex-1 bg-black/30 border border-white/10 rounded-md p-3 text-white outline-none focus:border-teal-400" value={item} onChange={(e) => updateAvailableForItem(i, e.target.value)} />
                      <button type="button" onClick={() => removeAvailableForItem(i)} className="text-white/50 hover:text-red-400">✕</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ----------------- ABOUT SECTION ----------------- */}
          <section className="p-8 bg-black/20 rounded-2xl border border-white/5">
            <h2 className="text-2xl font-semibold mb-6 text-blue-400">About Page Data</h2>
            
            <div className="mb-8 p-6 bg-white/5 rounded-xl border border-white/10">
              <h3 className="text-lg font-semibold mb-4 text-white/90">Stat Counters</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs mb-1 text-white/50">Major Projects</label>
                  <input type="number" className="w-full bg-black/30 border border-white/10 rounded-md p-3 text-white outline-none focus:border-blue-400" value={formData.about.counters?.projects || 0} onChange={(e) => setFormData({...formData, about: {...formData.about, counters: {...formData.about.counters, projects: parseInt(e.target.value) || 0}}})} />
                </div>
                <div>
                  <label className="block text-xs mb-1 text-white/50">Research Papers</label>
                  <input type="number" className="w-full bg-black/30 border border-white/10 rounded-md p-3 text-white outline-none focus:border-blue-400" value={formData.about.counters?.research || 0} onChange={(e) => setFormData({...formData, about: {...formData.about, counters: {...formData.about.counters, research: parseInt(e.target.value) || 0}}})} />
                </div>
                <div>
                  <label className="block text-xs mb-1 text-white/50">Internships</label>
                  <input type="number" className="w-full bg-black/30 border border-white/10 rounded-md p-3 text-white outline-none focus:border-blue-400" value={formData.about.counters?.internships || 0} onChange={(e) => setFormData({...formData, about: {...formData.about, counters: {...formData.about.counters, internships: parseInt(e.target.value) || 0}}})} />
                </div>
                <div>
                  <label className="block text-xs mb-1 text-white/50">Core Skills</label>
                  <input type="number" className="w-full bg-black/30 border border-white/10 rounded-md p-3 text-white outline-none focus:border-blue-400" value={formData.about.counters?.skills || 0} onChange={(e) => setFormData({...formData, about: {...formData.about, counters: {...formData.about.counters, skills: parseInt(e.target.value) || 0}}})} />
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center mb-6 mt-10">
              <h3 className="text-lg font-semibold text-white/90">Info Categories</h3>
              <button type="button" onClick={addAboutCategory} className="text-sm bg-blue-500/20 text-blue-400 px-4 py-2 rounded-lg hover:bg-blue-500/30">
                + Add Category
              </button>
            </div>
            
            <div className="flex flex-col gap-8">
              {formData.about.data.map((section, sIndex) => (
                <div key={sIndex} className="p-6 bg-white/5 rounded-xl border border-white/10">
                  <div className="flex justify-between items-center mb-4">
                    <input 
                      type="text" 
                      className="bg-transparent border-b border-white/20 text-xl font-semibold text-white outline-none focus:border-blue-400 pb-1"
                      value={section.title}
                      onChange={(e) => updateAboutCategoryTitle(sIndex, e.target.value)}
                    />
                    <button type="button" onClick={() => removeAboutCategory(sIndex)} className="text-red-400 text-sm hover:text-red-300">Delete Category</button>
                  </div>
                  
                  <div className="flex flex-col gap-4 mt-6">
                    {section.info.map((info, iIndex) => (
                      <div key={iIndex} className="flex gap-4 items-center bg-black/30 p-4 rounded-lg">
                        <input 
                          type="text" placeholder="Title (e.g., Software: AutoCAD)" 
                          className="flex-1 bg-transparent border border-white/10 rounded-md p-2 text-sm text-white outline-none focus:border-blue-400"
                          value={info.title} onChange={(e) => updateAboutInfo(sIndex, iIndex, 'title', e.target.value)}
                        />
                        <input 
                          type="text" placeholder="Stage/Description" 
                          className="flex-1 bg-transparent border border-white/10 rounded-md p-2 text-sm text-white outline-none focus:border-blue-400"
                          value={info.stage || ''} onChange={(e) => updateAboutInfo(sIndex, iIndex, 'stage', e.target.value)}
                        />
                        <button type="button" onClick={() => removeAboutInfo(sIndex, iIndex)} className="text-white/50 hover:text-red-400">✕</button>
                      </div>
                    ))}
                    <button type="button" onClick={() => addAboutInfo(sIndex)} className="text-sm text-blue-400 mt-2 self-start hover:underline">
                      + Add Item
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ----------------- WORK PROJECTS SECTION ----------------- */}
          <section className="p-8 bg-black/20 rounded-2xl border border-white/5">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-amber">Work Projects</h2>
              <button type="button" onClick={addProject} className="text-sm bg-amber/20 text-amber px-4 py-2 rounded-lg hover:bg-amber/30">
                + Add Project
              </button>
            </div>

            <div className="flex flex-col gap-8">
              {formData.work.projects.map((project, index) => (
                <div key={index} className="p-6 bg-white/5 rounded-xl border border-white/10 flex flex-col gap-4 relative group">
                  <button type="button" onClick={() => removeProject(index)} className="absolute top-6 right-6 text-red-400 text-sm hover:text-red-300 opacity-0 group-hover:opacity-100 transition-opacity">
                    Remove Project
                  </button>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs mb-1 text-white/50">Project Title</label>
                      <input 
                        type="text" className="w-full bg-black/30 border border-white/10 rounded-md p-3 text-white outline-none focus:border-amber"
                        value={project.title} onChange={(e) => updateProject(index, 'title', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-xs mb-1 text-white/50">Image Path (e.g., /thumb1.jpg)</label>
                      <input 
                        type="text" className="w-full bg-black/30 border border-white/10 rounded-md p-3 text-white outline-none focus:border-amber"
                        value={project.image} onChange={(e) => updateProject(index, 'image', e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs mb-1 text-white/50">Description</label>
                    <textarea 
                      className="w-full bg-black/30 border border-white/10 rounded-md p-3 text-white outline-none focus:border-amber h-24 resize-none"
                      value={project.description} onChange={(e) => updateProject(index, 'description', e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-xs mb-1 text-white/50">Tags (comma separated)</label>
                    <input 
                      type="text" className="w-full bg-black/30 border border-white/10 rounded-md p-3 text-white outline-none focus:border-amber"
                      value={project.tags ? project.tags.join(', ') : ''} 
                      onChange={(e) => updateProject(index, 'tags', e.target.value.split(',').map(t => t.trim()))}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/5 mt-2">
                    <div>
                      <label className="block text-xs mb-1 text-white/50">GitHub Link</label>
                      <input 
                        type="text" className="w-full bg-black/30 border border-white/10 rounded-md p-3 text-white outline-none focus:border-amber"
                        value={project.links?.github || ''} onChange={(e) => updateProjectLink(index, 'github', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-xs mb-1 text-white/50">Live Demo Link</label>
                      <input 
                        type="text" className="w-full bg-black/30 border border-white/10 rounded-md p-3 text-white outline-none focus:border-amber"
                        value={project.links?.live || ''} onChange={(e) => updateProjectLink(index, 'live', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-xs mb-1 text-white/50">More Link</label>
                      <input 
                        type="text" className="w-full bg-black/30 border border-white/10 rounded-md p-3 text-white outline-none focus:border-amber"
                        value={project.links?.more || ''} onChange={(e) => updateProjectLink(index, 'more', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ----------------- TESTIMONIALS SECTION ----------------- */}
          <section className="p-8 bg-black/20 rounded-2xl border border-white/5">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-pink-400">Testimonials</h2>
              <button type="button" onClick={addTestimonial} className="text-sm bg-pink-500/20 text-pink-400 px-4 py-2 rounded-lg hover:bg-pink-500/30">
                + Add Testimonial
              </button>
            </div>

            <div className="flex flex-col gap-8">
              {formData.testimonials.data.map((testimonial, index) => (
                <div key={index} className="p-6 bg-white/5 rounded-xl border border-white/10 flex flex-col gap-4 relative group">
                  <button type="button" onClick={() => removeTestimonial(index)} className="absolute top-6 right-6 text-red-400 text-sm hover:text-red-300 opacity-0 group-hover:opacity-100 transition-opacity">
                    Remove Testimonial
                  </button>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs mb-1 text-white/50">Client Name</label>
                      <input 
                        type="text" className="w-full bg-black/30 border border-white/10 rounded-md p-3 text-white outline-none focus:border-pink-400"
                        value={testimonial.name} onChange={(e) => updateTestimonial(index, 'name', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-xs mb-1 text-white/50">Position / Company</label>
                      <input 
                        type="text" className="w-full bg-black/30 border border-white/10 rounded-md p-3 text-white outline-none focus:border-pink-400"
                        value={testimonial.position} onChange={(e) => updateTestimonial(index, 'position', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-xs mb-1 text-white/50">Avatar Image Path</label>
                      <input 
                        type="text" className="w-full bg-black/30 border border-white/10 rounded-md p-3 text-white outline-none focus:border-pink-400"
                        value={testimonial.image} onChange={(e) => updateTestimonial(index, 'image', e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs mb-1 text-white/50">Testimonial Message</label>
                    <textarea 
                      className="w-full bg-black/30 border border-white/10 rounded-md p-3 text-white outline-none focus:border-pink-400 h-24 resize-none"
                      value={testimonial.message} onChange={(e) => updateTestimonial(index, 'message', e.target.value)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ----------------- RESUME SECTION ----------------- */}
          <section className="p-8 bg-black/20 rounded-2xl border border-white/5">
            <h2 className="text-2xl font-semibold mb-6 text-green-400">Resume Upload</h2>
            <div className="flex flex-col gap-6">
              <div>
                <label className="block text-sm mb-2 text-white/70">Upload PDF Resume (Overrides default)</label>
                <input 
                  type="file" 
                  accept="application/pdf"
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white outline-none focus:border-green-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-400/20 file:text-green-400 hover:file:bg-green-400/30"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        setFormData({...formData, resume: { ...formData.resume, data: reader.result }});
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                />
                {formData.resume?.data && (
                  <p className="mt-3 text-green-400 text-sm font-medium">✓ A custom PDF is currently saved in the database.</p>
                )}
              </div>
            </div>
          </section>

          <button 
            type="submit" 
            disabled={isSaving}
            className="bg-accent text-white px-10 py-5 rounded-full font-bold hover:bg-accent/80 transition-colors self-start shadow-lg text-lg tracking-wide"
          >
            {isSaving ? 'Saving to Database...' : 'Save All Changes'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Admin;
