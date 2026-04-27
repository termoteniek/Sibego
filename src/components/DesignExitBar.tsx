import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

/** Fixed bar height (h-10). Site navs use `top-10` to sit below this. */
export function DesignExitBar() {
  return (
    <header
      className="fixed top-0 left-0 z-[60] flex h-10 w-full items-center border-b border-zinc-200/90 bg-zinc-50/95 px-4 text-sm font-medium text-zinc-700 shadow-sm backdrop-blur-sm dark:border-zinc-700/90 dark:bg-zinc-950/95 dark:text-zinc-200"
      role="navigation"
      aria-label="Back to design selection"
    >
      <Link
        to="/"
        className="inline-flex items-center gap-2 rounded-sm text-zinc-600 no-underline transition hover:text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:text-zinc-300 dark:hover:text-white"
      >
        <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden />
        <span className="font-semibold tracking-tight text-zinc-800 dark:text-zinc-100">Sibego</span>
        <span className="text-zinc-400 dark:text-zinc-500">·</span>
        <span>All designs</span>
      </Link>
    </header>
  )
}
