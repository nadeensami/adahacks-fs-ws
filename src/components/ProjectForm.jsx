import { useContext, useState } from 'react';
import { addProject } from '../api/projects';
import '../styles/projectForm.css';
import { ProjectsContext } from '../context/projectContext';

export default function Projects() {
  const { dispatch } = useContext(ProjectsContext);
  const [project, setProject] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await addProject(project);
      dispatch({ type: 'create', payload: response });
      setProject({});
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form id="project-form" onSubmit={handleSubmit}>
      <label htmlFor="title">Project Title</label>
      <input
        id="title"
        type="text"
        onChange={(e) => setProject({ ...project, title: e.target.value })}
        value={project.title || ''}
      />

      <label htmlFor="imgSrc">Image link</label>
      <input
        id="imgSrc"
        type="text"
        onChange={(e) => setProject({ ...project, imgSrc: e.target.value })}
        value={project.imgSrc || ''}
      />

      <label htmlFor="description">Project description</label>
      <input
        id="description"
        type="text"
        onChange={(e) => setProject({ ...project, description: e.target.value })}
        value={project.description || ''}
      />

      <label htmlFor="demoLink">Demo link</label>
      <input
        id="demoLink"
        type="text"
        onChange={(e) => setProject({ ...project, demoLink: e.target.value })}
        value={project.demoLink || ''}
      />

      <button className="button form-button">Add project</button>
    </form>
  );
}
