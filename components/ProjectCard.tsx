import Link from 'next/link'
import { getMetafieldValue } from '@/lib/cosmic'
import type { Project } from '@/types'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const name = getMetafieldValue(project.metadata?.project_name) || project.title
  const description = getMetafieldValue(project.metadata?.description)
  const screenshot = project.metadata?.featured_screenshot
  const techStack = project.metadata?.tech_stack || []

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group glass rounded-xl overflow-hidden hover:-translate-y-1 transition-transform duration-300 flex flex-col"
    >
      <div className="relative aspect-video overflow-hidden bg-surface-light">
        {screenshot ? (
          <img
            src={`${screenshot.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={name}
            width={400}
            height={225}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-600">
            No image
          </div>
        )}
        {project.metadata?.featured && (
          <span className="absolute top-3 right-3 bg-accent text-white text-xs font-medium px-3 py-1 rounded-full">
            Featured
          </span>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-lg font-semibold mb-2 group-hover:text-brand-light transition-colors">
          {name}
        </h3>
        {description && (
          <p className="text-sm text-slate-400 line-clamp-2 mb-4 flex-1">
            {description}
          </p>
        )}
        {techStack.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {techStack.slice(0, 4).map((tech, i) => (
              <span
                key={i}
                className="text-xs px-2 py-1 rounded-md bg-surface-lighter text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}