import { useCallback, useContext, useEffect } from 'react';

import '../styles/projects.css';
import { deleteProject, getProjects } from '../api/projects';
import { ProjectsContext } from '../context/projectContext';

export default function Projects({ allowDelete }) {
  const { projects, dispatch } = useContext(ProjectsContext);

  useEffect(() => {
    getProjects()
      .then((response) => {
        dispatch({ type: 'read', payload: response });
      })
      .catch((error) => console.error(error));
  }, []);

  const handleDelete = useCallback(async (_id, e) => {
    try {
      const response = await deleteProject(_id);
      dispatch({ type: 'delete', payload: response });
    } catch (error) {
      console.error(error);
    }
  });

  return (
    <section id="projects">
      <h2>Projects</h2>
      <ul className="project-cards">
        {projects &&
          projects.map(({ title, imgSrc, demoLink, description, _id }) => (
            <li className="project-card" key={_id}>
              <img className="project-img" src={imgSrc} />
              <div className="project-content">
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="controls">
                  {demoLink && (
                    <a href={demoLink} className="button" target="_blank">
                      Live demo
                    </a>
                  )}
                  {allowDelete && (
                    <button className="button delete-button" onClick={(e) => handleDelete(_id, e)}>
                      x
                    </button>
                  )}
                </div>
              </div>
            </li>
          ))}
      </ul>
    </section>
  );
}
