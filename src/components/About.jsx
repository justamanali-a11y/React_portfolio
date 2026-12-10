import { Terminal } from 'lucide-react'
import profileImg from '../assets/aman.png'
import { highlights } from '../data.js'

export default function About() {
  return (
    <section id="about" className="w-full px-[8%] lg:px-[12%] py-20 scroll-mt-16">
      <h4 className="text-center mb-2 text-lg font-ovo text-fuchsia-600 dark:text-fuchsia-400">Introduction</h4>
      <h2 className="text-center text-4xl sm:text-5xl font-ovo">About me</h2>

      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 my-14">
        {/* Left Side Visual Card */}
        <div className="w-64 sm:w-80 rounded-3xl overflow-hidden shadow-xl border border-gray-200 dark:border-white/15 relative group shrink-0">
          <img
            src={profileImg}
            alt="Aman working on development"
            className="w-full h-auto object-cover group-hover:scale-105 transition duration-500"
          />

          <div className="absolute bottom-4 left-4 right-4 bg-white/90 dark:bg-darkTheme/90 backdrop-blur-md p-3.5 rounded-2xl border border-gray-200 dark:border-white/15 flex items-center gap-3 shadow-md">
            <div className="p-2.5 rounded-xl bg-fuchsia-100 dark:bg-fuchsia-900/40 text-fuchsia-600 dark:text-fuchsia-300">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-black dark:text-gray-400">Focus Area</p>
              <p className="text-sm font-semibold text-black">Fullstack software developer</p>
            </div>
          </div>
        </div>

        {/* Right Side Details */}
        <div className="flex-1">
          <p className="mb-8 max-w-2xl font-ovo text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed">
            I am a BCA student and frontend developer focused on HTML, CSS, JavaScript, and React. I enjoy creating
            clean, responsive user interfaces and learning full-stack development by building real-world projects.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-3xl">
            {highlights.map(({ icon: Icon, iconBox, title, text }) => (
              <li
                key={title}
                className="border border-gray-300 dark:border-white/25 rounded-2xl p-6 cursor-pointer hover:bg-lightHover dark:hover:bg-darkHover/60 hover:-translate-y-1 transition duration-300 hover:shadow-black dark:hover:shadow-white"
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${iconBox}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="my-2 font-semibold text-gray-800 dark:text-white text-lg">{title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
