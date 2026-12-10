
import {
  Trophy,
  Users,
  Image as ImageIcon,
} from 'lucide-react'

import { achievmet } from '../data.js'

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="w-full px-[8%] lg:px-[12%] py-20 scroll-mt-16"
    >
      <h4 className="text-center mb-2 text-lg font-ovo text-fuchsia-600 dark:text-fuchsia-400">
        Milestones & Recognition
      </h4>

      <h2 className="text-center text-4xl sm:text-5xl font-ovo">
        Achievements
      </h2>

      <p className="text-center max-w-2xl mx-auto mt-4 mb-12 font-ovo text-gray-600 dark:text-gray-300">
        Highlights of my technical journey, teamwork, and participation
        in national-level innovation initiatives.
      </p>

      <div className="max-w-5xl mx-auto grid grid-cols-1 gap-8">

        {achievmet.map((a) => (
          <div
            key={a.title}
            className="border border-gray-200 dark:border-white/20 rounded-2xl p-6 sm:p-8 bg-white dark:bg-white/5 shadow-sm"
          >
            {/* Achievement Header */}

            <div className="flex items-center gap-4 mb-5">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${a.iconBox}`}>
                <Trophy className="w-6 h-6" />
              </div>

              <div>
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${a.badgeClass}`}>
                  {a.badge}
                </span>

                <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white mt-3">
                  {a.title}
                </h3>
              </div>
            </div>

            {/* Description */}

            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
              {a.text}
            </p>

            <p className="text-sm text-fuchsia-600 dark:text-fuchsia-400 font-medium mt-4">
              {a.meta}
            </p>

            {/* Team Information */}

            <div className="mt-7 p-4 rounded-xl bg-fuchsia-50 dark:bg-fuchsia-900/10">
              <h4 className="flex items-center gap-2 font-semibold text-gray-900 dark:text-white">
                <Users size={19} />
                Team: {a.teamName}
              </h4>

              <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                Project: {a.project}
              </p>
            </div>

            {/* Team Images - Same Row */}

            <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Official Team List */}

              {a.teamList && (
                <div className="min-w-0">
                  <h4 className="font-semibold mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
                    <Users size={19} />
                    Official Team List
                  </h4>

                  <div className="w-full h-[350px] sm:h-[420px] rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 p-3 flex items-center justify-center overflow-hidden">
                    <img
                      src={a.teamList}
                      alt="Official Smart India Hackathon team list"
                      className="w-full h-full object-contain rounded-lg"
                      loading="lazy"
                    />
                  </div>
                </div>
              )}

              {/* Team Group Photos */}

              {a.teamPhotos?.length > 0 && (
                <div className="min-w-0">
                  <h4 className="font-semibold mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
                    <ImageIcon size={19} />
                    Team Group Photos
                  </h4>

                  <div className="w-full h-[350px] sm:h-[420px] rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 overflow-hidden">

                    {a.teamPhotos.length === 1 ? (
                      <img
                        src={a.teamPhotos[0]}
                        alt="FarmerDetect team group photo"
                        className="w-full h-full object-contain"
                        loading="lazy"
                      />
                    ) : (
                      <div className="grid grid-cols-2 gap-3 p-3 h-full overflow-y-auto">
                        {a.teamPhotos.map((photo, index) => (
                          <img
                            key={index}
                            src={photo}
                            alt={`Team group photo ${index + 1}`}
                            className="w-full h-48 sm:h-52 object-contain rounded-lg bg-white dark:bg-black/20"
                            loading="lazy"
                          />
                        ))}
                      </div>
                    )}

                  </div>
                </div>
              )}

            </div>

      {/* Hackathon Certificate */}

{a.certificate && (
  <div className="mt-9">
    <h4 className="font-semibold mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
      <Trophy size={19} />
      Participation Certificate
    </h4>

    <div className="w-full max-w-4xl mx-auto h-[280px] sm:h-[400px] md:h-[480px] rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 p-3 overflow-hidden">
      <img
        src={a.certificate}
        alt={`${a.title} participation certificate`}
        className="w-full h-full object-cover object-center rounded-xl"
        loading="lazy"
      />
    </div>
  </div>
)}

          </div>
        ))}

      </div>
    </section>
  )
}
