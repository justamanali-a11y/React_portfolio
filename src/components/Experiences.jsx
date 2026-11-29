import { Trophy, BriefcaseBusiness } from 'lucide-react'
import {  experiences } from '../data.js'

const icons = { trophy: Trophy, briefcase: BriefcaseBusiness }

export default function Experiences() {
  return (
    <section id="achievements" className="w-full px-[8%] lg:px-[12%] py-20 scroll-mt-16">
      <h4 className="text-center mb-2 text-lg font-ovo text-fuchsia-600 dark:text-fuchsia-400">
        Milestones & Recognition
      </h4>
      <h2 className="text-center text-4xl sm:text-5xl font-ovo">Experience</h2>
      <p className="text-center max-w-2xl mx-auto mt-4 mb-12 font-ovo text-gray-600 dark:text-gray-300">
        A few milestones from my learning journey, development experience, and technical activities.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {experiences.map((a) => {
          const Icon = icons[a.iconName]
          return (
            <div
              key={a.title}
              className="border border-gray-200 dark:border-white/20 rounded-2xl p-6 bg-white dark:bg-white/5 hover:bg-lightHover dark:hover:bg-darkHover/60 hover:-translate-y-1 transition duration-300 shadow-sm"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${a.iconBox}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${a.badgeClass}`}>{a.badge}</span>
              </div>

              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{a.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{a.text}</p>
              <p className="text-xs text-fuchsia-600 dark:text-fuchsia-400 font-medium mt-4">{a.meta}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
