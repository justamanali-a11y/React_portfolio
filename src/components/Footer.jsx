import { Mail, Copy, Github, Linkedin } from 'lucide-react'
import { EMAIL } from '../data.js'

export default function Footer({ showToast }) {
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      showToast('Email copied to clipboard!')
    } catch (err) {
      showToast('Add your email address in src/data.js first.')
    }
  }

  return (
    <footer className="pt-12 pb-8 px-[8%] lg:px-[12%] border-t border-gray-200 dark:border-white/15">
      <div className="text-center">
        <a href="#top" className="text-3xl font-bold tracking-tight inline-flex items-center gap-1 mb-3">
          Aman Ali<span className="text-fuchsia-600 text-4xl leading-none">.</span>
        </a>

        <div className="flex items-center justify-center gap-2 text-gray-600 dark:text-gray-300 mb-8">
          <Mail className="w-4 h-4 text-fuchsia-600 dark:text-fuchsia-400" />

          <a href={`mailto:${EMAIL}`} className="hover:text-fuchsia-600 dark:hover:text-fuchsia-400 transition">
            {EMAIL}
          </a>

          <button
            onClick={copyEmail}
            title="Copy Email"
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 text-gray-500 hover:text-gray-800 dark:hover:text-white transition cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="border-t border-gray-200 dark:border-white/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-600 dark:text-gray-400">
        <p>© 2026 Aman Ali. All rights reserved.</p>

        <ul className="flex items-center gap-6">
          <li>
            <a
              href="https://github.com/justamanali-a11y"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-fuchsia-600 dark:hover:text-fuchsia-400 transition"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/aman-ali-83049b381/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-fuchsia-600 dark:hover:text-fuchsia-400 transition"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
