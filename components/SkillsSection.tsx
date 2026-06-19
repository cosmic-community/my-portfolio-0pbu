import SkillCard from '@/components/SkillCard'
import { getMetafieldValue } from '@/lib/cosmic'
import type { Skill } from '@/types'

interface SkillsSectionProps {
  skills: Skill[]
}

export default function SkillsSection({ skills }: SkillsSectionProps) {
  if (!skills || skills.length === 0) {
    return (
      <p className="text-slate-400 text-center">No skills to display yet.</p>
    )
  }

  // Group skills by category
  const grouped: Record<string, Skill[]> = {}
  skills.forEach((skill) => {
    const category = getMetafieldValue(skill.metadata?.category) || 'Other'
    const existing = grouped[category]
    if (existing) {
      existing.push(skill)
    } else {
      grouped[category] = [skill]
    }
  })

  const categories = Object.keys(grouped)

  return (
    <div className="space-y-12">
      {categories.map((category) => {
        const categorySkills = grouped[category]
        if (!categorySkills || categorySkills.length === 0) {
          return null
        }

        return (
          <div key={category}>
            <h3 className="text-xl font-bold mb-6 text-gradient inline-block">
              {category}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {categorySkills.map((skill) => (
                <SkillCard key={skill.id} skill={skill} />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}