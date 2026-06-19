// app/projects/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProject, getProjects, getMetafieldValue } from '@/lib/cosmic'

export const revalidate = 60

export async function generateStaticParams() {
  const projects = await getProjects()
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = await getProject(slug)

  if (!project) {
    notFound()
  }

  const name = getMetafieldValue(project.metadata?.project_name) || project.title
  const description = getMetafieldValue(project.metadata?.description)
  const screenshot = project.metadata?.featured_screenshot
  const gallery = project.metadata?.gallery || []
  const techStack = project.metadata?.tech_stack || []
  const liveUrl = getMetafieldValue(project.metadata?.live_url)
  const sourceUrl = getMetafieldValue(project.metadata?.source_url)

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
      <Link
        href="/projects"
        className="text-sm text-brand-light hover:text-white transition-colors mb-8 inline-block"
      >
        ← Back to projects
      </Link>

      <h1 className="text-4xl font-extrabold mb-6">{name}</h1>

      {techStack.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-8">
          {techStack.map((tech, i) => (
            <span
              key={i}
              className="text-sm px-3 py-1 rounded-md bg-surface-lighter text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      )}

      {screenshot && (
        <div className="rounded-xl overflow-hidden mb-8 glass">
          <img
            src={`${screenshot.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
            alt={name}
            width={1000}
            height={563}
            className="w-full h-auto object-cover"
          />
        </div>
      )}

      {description && (
        <p className="text-lg text-slate-300 leading-relaxed mb-10 whitespace-pre-line">
          {description}
        </p>
      )}

      <div className="flex flex-wrap gap-4 mb-12">
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-brand hover:bg-brand-dark rounded-lg font-medium transition-colors"
          >
            View Live Demo
          </a>
        )}
        {sourceUrl && (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 glass rounded-lg font-medium hover:bg-surface-light transition-colors"
          >
            View Source Code
          </a>
        )}
      </div>

      {gallery.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Gallery</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {gallery.map((image, i) => (
              <div key={i} className="rounded-xl overflow-hidden glass">
                <img
                  src={`${image.imgix_url}?w=1200&h=800&fit=crop&auto=format,compress`}
                  alt={`${name} gallery image ${i + 1}`}
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  )
}