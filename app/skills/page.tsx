import SkillsSection from '@/components/SkillsSection'
import { getSkills } from '@/lib/cosmic'

export const revalidate = 60

export const metadata = {
  title: 'Skills | My Portfolio',
  description: 'My technical skills and proficiencies.',
}

export default async function SkillsPage() {
  const skills = await getSkills()

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold mb-4">
          My <span className="text-gradient">Skills</span>
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          The tools and technologies I work with, organized by category.
        </p>
      </div>

      <SkillsSection skills={skills} />
    </section>
  )
}