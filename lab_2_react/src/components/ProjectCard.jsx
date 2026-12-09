function ProjectCard({ title, description }) {
  return (
    <article className="rounded-xl border border-slate-300 bg-white p-5 shadow-sm transition-shadow hover:shadow-lg">
      <h3 className="font-semibold text-indigo-800">
        {title}
      </h3>
      <p className="mt-2 leading-relaxed">{description}</p>
    </article>
  )
}

export default ProjectCard
