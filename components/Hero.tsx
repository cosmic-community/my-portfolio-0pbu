import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient opacity-20 blur-3xl" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-24 sm:py-32 text-center animate-fade-in">
        <p className="text-brand-light font-medium mb-4 tracking-wide uppercase text-sm">
          Welcome to my world
        </p>
        <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight mb-6">
          Building digital experiences,
          <br />
          <span className="text-gradient">one project at a time.</span>
        </h1>
        <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-10">
          A passionate developer turning ideas into reality. Explore my projects,
          skills, and the journey that shaped my craft.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/projects"
            className="px-8 py-3 bg-brand hover:bg-brand-dark rounded-lg font-medium transition-colors"
          >
            View Projects
          </Link>
          <Link
            href="/experience"
            className="px-8 py-3 glass rounded-lg font-medium hover:bg-surface-light transition-colors"
          >
            My Experience
          </Link>
        </div>
      </div>
    </section>
  )
}