import { skillGroups } from '../data.js'

export default function Skills() {
  return (
    <section id="skills" className="w-full px-[8%] lg:px-[12%] py-20 bg-gray-50/70 dark:bg-white/[0.02] scroll-mt-16">
      <h4 className="text-center mb-2 text-lg font-ovo text-fuchsia-600 dark:text-fuchsia-400">What I Work With</h4>
      <h2 className="text-center text-4xl sm:text-5xl font-ovo">Technical Skills</h2>
      <p className="text-center max-w-2xl mx-auto mt-4 mb-12 font-ovo text-gray-600 dark:text-gray-300">
        Technologies, tools, and programming languages I use while building projects and improving my development
        skills.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
        {skillGroups.map(({ icon: Icon, iconBox, title, items, wide }) => (
          <div
            key={title}
            className={`${
              wide ? 'sm:col-span-2 ' : ''
            }border border-gray-300 dark:border-white/25 rounded-2xl p-5 bg-white dark:bg-white/5 hover:bg-lightHover dark:hover:bg-darkHover/60 hover:-translate-y-1 transition duration-300 shadow-sm`}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconBox}`}>
                <Icon className="w-5 h-5" />
              </div>
              <h4 className="font-semibold text-lg">{title}</h4>
            </div>

            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span key={item} className="px-3 py-1.5 text-sm rounded-lg bg-gray-100 dark:bg-white/10">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
