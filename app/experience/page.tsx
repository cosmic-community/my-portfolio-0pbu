import ExperienceTimeline from '@/components/ExperienceTimeline'
import { getWorkExperience } from '@/lib/cosmic'

export const revalidate = 60

export const metadata = {
  title: 'Experience | My Portfolio',
  description: 'My professional work experience.',
}

export default async function ExperiencePage() {
  const experiences = await getWorkExperience()

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold mb-4">
          Work <span className="text-gradient">Experience</span>
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          A timeline of the roles and companies that shaped my journey.
        </p>
      </div>

      <ExperienceTimeline experiences={experiences} />
    </section>
  )
}