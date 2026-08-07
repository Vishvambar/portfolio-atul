import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Admin = () => {
  const [formData, setFormData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetch('/api/content')
      .then(res => res.json())
      .then(data => {
        const defaultData = {
          home: data.home || { title: 'ENGINEERING TOMORROW.', subtitle: 'A passionate Civil Engineering student focused on sustainable infrastructure, structural integrity, and modern construction management.' },
          about: data.about || { data: [] },
          work: data.work || { projects: [] }
        };
        setFormData(defaultData);
        setIsLoading(false);
      });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await fetch('/api/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      alert('Content saved successfully to MongoDB!');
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

  return (
    <div className="h-full bg-primary/30 py-36 px-6 overflow-y-auto scrollbar-none">
      <div className="max-w-5xl mx-auto bg-white/5 p-8 sm:p-12 rounded-3xl border border-white/10 backdrop-blur-md">
        <h1 className="text-3xl font-bold mb-8 text-white">Portfolio Content Manager</h1>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-12">
          
          {/* ----------------- HOME SECTION ----------------- */}
          <section className="p-8 bg-black/20 rounded-2xl border border-white/5">
            <h2 className="text-2xl font-semibold mb-6 text-accent">Home Page</h2>
            <div className="flex flex-col gap-6">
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

          {/* ----------------- ABOUT SECTION ----------------- */}
          <section className="p-8 bg-black/20 rounded-2xl border border-white/5">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-blue-400">About Page Data</h2>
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
