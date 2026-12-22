// Компонент для повторного використання: дані отримує через props
function ProjectCard({ title, description }) {
  return (
    <article className="rounded-xl border-2 border-stone-300 bg-stone-50 p-5 transition hover:scale-105 hover:border-orange-500 hover:shadow-lg motion-reduce:transform-none dark:border-stone-700 dark:bg-stone-950">
      <h3 className="mb-2 text-lg font-semibold text-stone-950 dark:text-white">
        {title}
      </h3>
      <p className="text-stone-700 dark:text-stone-300">{description}</p>
    </article>
  );
}

export default ProjectCard;
