import { MapPin } from 'lucide-react'

export default function Education() {
  return (
    <section id="education" className="w-full px-[8%] lg:px-[12%] py-20 bg-gray-50/70 dark:bg-white/[0.02] scroll-mt-16">
      <h4 className="text-center mb-2 text-lg font-ovo text-fuchsia-600 dark:text-fuchsia-400">Academic Background</h4>
      <h2 className="text-center text-4xl sm:text-5xl font-ovo mb-14">Education</h2>

      <div className="max-w-3xl mx-auto relative border-l-2 border-fuchsia-500/40 dark:border-fuchsia-400/30 ml-4 sm:ml-auto space-y-10 pl-8">
        <div className="relative group">
          <span className="absolute -left-[41px] top-1.5 w-4 h-4 rounded-full bg-fuchsia-600 ring-4 ring-white dark:ring-darkTheme group-hover:scale-125 transition"></span>

          <div className="p-6 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/15 shadow-sm hover:shadow-md transition">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-fuchsia-100 dark:bg-fuchsia-900/50 text-fuchsia-700 dark:text-fuchsia-300">
                2024 – 2027
              </span>
              <span className="px-3 py-1 text-xs font-bold rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300">
                8.2 CGPA (First Year)
              </span>
            </div>

            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
              Bachelor of Computer Applications (BCA)
            </h3>

            <p className="text-gray-600 dark:text-gray-300 font-ovo mt-1 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-fuchsia-500" />
              Jaipur National University, Jaipur
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
