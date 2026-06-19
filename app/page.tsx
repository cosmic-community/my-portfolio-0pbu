import Link from 'next/link'
import Hero from '@/components/Hero'
import ProjectCard from '@/components/ProjectCard'
import SkillsSection from '@/components/SkillsSection'
import ExperienceTimeline from '@/components/ExperienceTimeline'
import { getFeaturedProjects, getProjects, getSkills, getWorkExperience } from '@/lib/cosmic'

export const revalidate = 60

export default async function HomePage() {
  const [featured, allProjects, skills, experiences] = await Promise.all([
    getFeaturedProjects(),
    getProjects(),
    getSkills(),
    getWorkExperience(),
  ])

  const projectsToShow = featured.length > 0 ? featured : allProjects.slice(0, 3)

  return (
    <>
      <Hero />

      {/* Featured Projects */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold">
            {featured.length > 0 ? 'Featured Projects' : 'Recent Projects'}
          </h2>
          <Link
            href="/projects"
            className="text-sm text-brand-light hover:text-white transition-colors"
          >
            View all →
          </Link>
        </div>
        {projectsToShow.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectsToShow.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <p className="text-slate-400">No projects yet.</p>
        )}
      </section>

      {/* Skills Preview */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold">Skills</h2>
          <Link
            href="/skills"
            className="text-sm text-brand-light hover:text-white transition-colors"
          >
            View all →
          </Link>
        </div>
        <SkillsSection skills={skills.slice(0, 6)} />
      </section>

      {/* Experience */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-3xl font-bold mb-10">Experience</h2>
        <ExperienceTimeline experiences={experiences} />
      </section>
    </>
  )
}