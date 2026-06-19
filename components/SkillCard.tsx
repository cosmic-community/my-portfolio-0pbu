import { getMetafieldValue } from '@/lib/cosmic'
import type { Skill } from '@/types'

interface SkillCardProps {
  skill: Skill
}

const proficiencyWidth: Record<string, string> = {
  Beginner: 'w-1/4',
  Intermediate: 'w-2/4',
  Advanced: 'w-3/4',
  Expert: 'w-full',
}

export default function SkillCard({ skill }: SkillCardProps) {
  const name = getMetafieldValue(skill.metadata?.skill_name) || skill.title
  const proficiency = getMetafieldValue(skill.metadata?.proficiency)
  const widthClass = proficiencyWidth[proficiency] || 'w-1/2'

  return (
    <div className="glass rounded-xl p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold">{name}</h3>
        {proficiency && (
          <span className="text-xs text-brand-light font-medium">{proficiency}</span>
        )}
      </div>
      <div className="h-2 w-full bg-surface-lighter rounded-full overflow-hidden">
        <div
          className={`h-full bg-hero-gradient rounded-full ${widthClass} animate-grow-width`}
        />
      </div>
    </div>
  )
}