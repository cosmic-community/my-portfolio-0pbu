export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-800 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 text-center text-sm text-slate-400">
        <p>© {year} My Portfolio. Crafted with passion.</p>
      </div>
    </footer>
  )
}