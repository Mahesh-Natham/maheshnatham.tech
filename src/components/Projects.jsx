import React from 'react';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with dynamic routing and Stripe payment integration.',
    tags: ['React', 'Node.js', 'MongoDB'],
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'Fintech Dashboard',
    description: 'Real-time financial analytics dashboard with complex data visualizations.',
    tags: ['React', 'TypeScript', 'D3.js'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'AI Content Generator',
    description: 'Web application leveraging OpenAI API to generate marketing copy automatically.',
    tags: ['Next.js', 'OpenAI', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section-container">
      <h2 className="section-title gradient-text">Featured Work</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div 
            key={project.id} 
            className="project-card glass"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            <div className="project-image-container">
              <img src={project.image} alt={project.title} className="project-image" />
              <div className="project-overlay">
                <a href="#" className="btn btn-primary">View Project</a>
              </div>
            </div>
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tags">
                {project.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
