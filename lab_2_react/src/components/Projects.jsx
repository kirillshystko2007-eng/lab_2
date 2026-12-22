import ProjectCard from './ProjectCard';

const projects = [
  {
    title: 'Sunset Rider',
    description:
      'Мобільна 3D-гра про мотоцикл у чорно-білому світі, доступна на itch.io.',
  },
  {
    title: 'Meridian Express',
    description: 'Гра в Roblox Studio з анімацією прицілювання револьвера.',
  },
  {
    title: 'Dead Frontier',
    description:
      'Острівна карта для королівської битви в Roblox Studio з 10 локаціями.',
  },
];

function Projects() {
  return (
    <section id="projects">
      <h2>Проєкти</h2>
      {projects.map((project) => (
        <ProjectCard
          key={project.title}
          title={project.title}
          description={project.description}
        />
      ))}
    </section>
  );
}

export default Projects;
