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
    <section
      id="projects"
      className="rounded-xl border border-stone-300 bg-white p-6 shadow-lg sm:p-8 dark:border-stone-800 dark:bg-stone-900"
    >
      <h2 className="mb-5 font-serif text-2xl font-bold text-orange-700 dark:text-orange-400">
        Проєкти
      </h2>
      <div className="grid gap-4">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            description={project.description}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;
