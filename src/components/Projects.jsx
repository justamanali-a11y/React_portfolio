
import { ExternalLink, Github, Info } from 'lucide-react'
import { projects } from '../data.js'
import Autoplay from 'embla-carousel-autoplay'


import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'

import {
  Card,
  CardContent,
  CardFooter,
} from '@/components/ui/card'

import { Badge } from '@/components/ui/badge'

export default function Projects() {
  return (
    <section
      id="projects"
      className="w-full px-[8%] lg:px-[12%] py-20 scroll-mt-16"
    >
      <h4 className="text-center mb-2 text-lg font-ovo text-fuchsia-600 dark:text-fuchsia-400">
        My Portfolio
      </h4>

      <h2 className="text-center text-4xl sm:text-5xl font-ovo text-gray-900 dark:text-white">
        My Latest Work
      </h2>

      <p className="text-center max-w-2xl mx-auto mt-4 mb-10 font-ovo text-gray-600 dark:text-gray-300">
        Explore my frontend and full-stack projects built while learning
        modern web development.
      </p>

      {/* Notice Banner */}
      <div className="max-w-3xl mx-auto mb-12 p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-700/50 flex items-start sm:items-center gap-3 text-sm text-amber-800 dark:text-amber-200">
        <Info className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5 sm:mt-0" />

        <p>
          <strong>Note:</strong> This portfolio showcases selected
          academic and personal projects built using modern web technologies.
        </p>
      </div>

      {/* Projects Carousel */}
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 2000,
            stopOnMouseEnter: true,
            stopOnInteraction: false,
          }),
        ]}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {projects.map((p) => (
            <CarouselItem
              key={p.title}
              className="pl-4 md:basis-1/2 lg:basis-1/3"
            >
              <Card className="h-full overflow-hidden flex flex-col border border-gray-200 dark:border-white/20 bg-white dark:bg-[#171724] shadow-sm hover:shadow-xl transition-all duration-300 group">

                {/* Project Image */}
                <div
                  className={`relative h-48 overflow-hidden bg-gradient-to-br ${p.gradient} flex items-center justify-center p-6`}
                >
                  <img
                    src={p.image}
                    alt={`${p.title} project preview`}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                    className="w-full h-full object-cover opacity-90 rounded-lg group-hover:scale-105 transition-transform duration-500"
                  />

                  <Badge className="absolute top-3 right-3 bg-black/70 text-white border-0 backdrop-blur-sm">
                    {p.badge || 'Project'}
                  </Badge>
                </div>

                {/* Project Details */}
                <CardContent className="p-6 flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {p.title}
                  </h3>

                  <p
                    className={`text-xs font-medium uppercase tracking-wider mb-3 ${p.subtitleClass}`}
                  >
                    {p.subtitle}
                  </p>

                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-5">
                    {p.description}
                  </p>

                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-xs bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-200 border-0"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                {/* Project Links */}
                <CardFooter className="px-6 pb-6 pt-4 border-t border-gray-100 dark:border-white/10 flex gap-2">
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2.5 px-3 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-semibold hover:opacity-90 transition flex items-center justify-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Live Demo
                  </a>

                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Source Code"
                    className="py-2.5 px-3 rounded-xl border border-gray-300 dark:border-white/25 text-xs font-medium text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition flex items-center gap-1.5"
                  >
                    <Github className="w-3.5 h-3.5" />
                    GitHub
                  </a>
                </CardFooter>

              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Navigation Arrows */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <CarouselPrevious className="static translate-y-0" />
          <CarouselNext className="static translate-y-0" />
        </div>
      </Carousel>
    </section>
  )
}
