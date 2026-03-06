import '../styles/projects.css';

export default function Projects() {
  const projects = [
    {
      projectName: 'Some website',
      imgSrc: '/project-1.jpg',
      demoLink: 'https://google.com',
      description:
        'Porta vel platea tempor, ornare ipsum leo. Elementum in risus nulla vel ornarehabitasse pharetra. Purus aliquet amet rhoncus tincidunt mauris metus.',
    },
    {
      projectName: 'Another website',
      imgSrc: '/project-2.jpg',
      demoLink: 'https://google.com',
      description:
        'Porta vel platea tempor, ornare ipsum leo. Elementum in risus nulla vel ornarehabitasse pharetra. Purus aliquet amet rhoncus tincidunt mauris metus.',
    },
    {
      projectName: 'Not a website',
      imgSrc: '/project-3.jpg',
      demoLink: 'https://google.com',
      description:
        'Porta vel platea tempor, ornare ipsum leo. Elementum in risus nulla vel ornarehabitasse pharetra. Purus aliquet amet rhoncus tincidunt mauris metus.',
    },
    {
      projectName: 'Last website',
      imgSrc: '/project-4.jpg',
      description:
        'Porta vel platea tempor, ornare ipsum leo. Elementum in risus nulla vel ornarehabitasse pharetra. Purus aliquet amet rhoncus tincidunt mauris metus.',
    },
  ];

  return (
    <section id="projects">
      <h2>Projects</h2>
      <ul className="project-cards">
        {projects.map(({ title, imgSrc, demoLink, description, _id }) => (
          <li className="project-card" key={_id}>
            <img className="project-img" src={imgSrc} />
            <div className="project-content">
              <h3>{title}</h3>
              <p>{description}</p>
              {demoLink && (
                <a href={demoLink} className="button" target="_blank">
                  Live demo
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
