import ProjectCard from '@/components/ProjectCard'
import { getProjects } from '@/lib/cosmic'

export const revalidate = 60

export const metadata = {
  title: 'Projects | My Portfolio',
  description: 'A collection of projects I have built.',
}

export default async function ProjectsPage() {
  const projects = await getProjects()

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold mb-4">
          My <span className="text-gradient">Projects</span>
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          A curated selection of things I have designed and built.
        </p>
      </div>

      {projects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <p className="text-slate-400 text-center">No projects to display yet.</p>
      )}
    </section>
  )
}