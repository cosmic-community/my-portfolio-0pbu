import { getMetafieldValue } from '@/lib/cosmic'
import type { WorkExperience } from '@/types'

interface ExperienceTimelineProps {
  experiences: WorkExperience[]
}

function formatDate(dateStr: string): string {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  if (isNaN(date.getTime())) return dateStr
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

export default function ExperienceTimeline({ experiences }: ExperienceTimelineProps) {
  if (!experiences || experiences.length === 0) {
    return (
      <p className="text-slate-400 text-center">No work experience to display yet.</p>
    )
  }

  return (
    <div className="relative">
      <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-slate-700" />
      <div className="space-y-10">
        {experiences.map((exp, index) => {
          const title = getMetafieldValue(exp.metadata?.job_title) || exp.title
          const company = getMetafieldValue(exp.metadata?.company)
          const description = getMetafieldValue(exp.metadata?.description)
          const logo = exp.metadata?.company_logo
          const startDate = formatDate(getMetafieldValue(exp.metadata?.start_date))
          const isCurrent = exp.metadata?.currently_here === true
          const endDate = isCurrent
            ? 'Present'
            : formatDate(getMetafieldValue(exp.metadata?.end_date))
          const isLeft = index % 2 === 0

          return (
            <div
              key={exp.id}
              className={`relative pl-12 sm:pl-0 sm:flex ${
                isLeft ? 'sm:justify-start' : 'sm:justify-end'
              }`}
            >
              {/* Dot */}
              <div className="absolute left-4 sm:left-1/2 top-2 -translate-x-1/2 w-4 h-4 rounded-full bg-brand ring-4 ring-surface" />

              <div className="sm:w-1/2 sm:px-8">
                <div className="glass rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    {logo && (
                      <img
                        src={`${logo.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
                        alt={company}
                        width={48}
                        height={48}
                        className="w-12 h-12 rounded-lg object-cover bg-white p-1"
                      />
                    )}
                    <div>
                      <h3 className="font-semibold">{title}</h3>
                      {company && (
                        <p className="text-sm text-brand-light">{company}</p>
                      )}
                    </div>
                  </div>
                  {(startDate || endDate) && (
                    <p className="text-xs text-slate-400 mb-3">
                      {startDate} {endDate && `— ${endDate}`}
                    </p>
                  )}
                  {description && (
                    <p className="text-sm text-slate-300">{description}</p>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}