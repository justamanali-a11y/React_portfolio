
import { ExternalLink, Award } from 'lucide-react'
import Autoplay from 'embla-carousel-autoplay'
import { certificates } from '../data.js'

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="w-full px-[8%] lg:px-[12%] py-20 bg-gray-50/70 dark:bg-white/[0.02] scroll-mt-16"
    >
      {/* Section Heading */}
      <div className="text-center mb-12">
        <h4 className="mb-2 text-lg font-ovo text-fuchsia-600 dark:text-fuchsia-400">
          Certifications & Learning
        </h4>

        <h2 className="text-4xl sm:text-5xl font-ovo">
          Certificates
        </h2>

        <p className="max-w-2xl mx-auto mt-4 font-ovo text-gray-600 dark:text-gray-300">
          Certifications and professional learning accomplishments.
        </p>
      </div>

      {/* Certificate Carousel */}
      <div className="max-w-6xl mx-auto px-3">
        <Carousel
          opts={{
            align: 'start',
            loop: certificates.length > 3,
          }}
          plugins={[
  Autoplay({
    delay: 3000,
    stopOnMouseEnter: true,
    stopOnInteraction: false,
  }),
]}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {certificates.map((c) => (
              <CarouselItem
                key={c.name}
                className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
              >
                <div className="group h-full overflow-hidden rounded-2xl border border-gray-200 dark:border-white/15 bg-white dark:bg-white/[0.05] p-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-fuchsia-500/10">

                  {/* Certificate Image */}
                  <div className="relative overflow-hidden rounded-xl bg-gray-100 dark:bg-white/10">
                    {c.image && (
                      <img
                        src={c.image}
                        alt={c.name}
                        className="h-56 w-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                      />
                    )}

                    <div className="absolute top-3 right-3 rounded-full bg-fuchsia-500/10 p-2 text-fuchsia-600 dark:text-fuchsia-400">
                      <Award size={20} />
                    </div>
                  </div>

                  {/* Certificate Details */}
                  <div className="pt-5">
                    <h3 className="text-lg font-semibold line-clamp-1">
                      {c.name}
                    </h3>

                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                      {c.issuer}
                    </p>

                    {c.link && (
                      <a
                        href={c.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 mt-5 text-sm font-medium text-fuchsia-600 dark:text-fuchsia-400 hover:gap-3 transition-all"
                      >
                        View Certificate
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>

                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Navigation */}
          <CarouselPrevious className="-left-5 sm:-left-12" />
          <CarouselNext className="-right-5 sm:-right-12" />
        </Carousel>
      </div>
    </section>
  )
}
