import { CheckCircle2 } from 'lucide-react'

export default function Toast({ visible, message }) {
  return (
    <div
      className={`fixed bottom-6 right-6 z-50 transform transition-all duration-300 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-5 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-sm font-medium ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0'
      }`}
    >
      <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
      <span>{message}</span>
    </div>
  )
}
