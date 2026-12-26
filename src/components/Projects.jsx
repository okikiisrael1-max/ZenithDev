import { MotionConfig, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../assets/assets'

const Projects = () => {
  return (
    <MotionConfig reducedMotion='user'>
      <section id='project' className='w-full px-6 py-24 text-white sm:px-[8%]'>
        <div className='mx-auto max-w-7xl'>
          <h2
            style={{ fontFamily: "'Bricolage Grotesque', ui-sans-serif, sans-serif" }}
            className='text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl'
          >
            Recent work
          </h2>
          <p className='mt-4 max-w-xl text-lg text-gray-400'>
            Projects I’ve built with React, Tailwind and modern front-end tools.
          </p>

          <div className='mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2'>
            {projects.map((project) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className='group relative'
              >
                <div className='aspect-16/10 overflow-hidden rounded-xl border border-white/10 bg-slate-900 transition-colors group-hover:border-blue-500'>
                  <img
                    src={project.image}
                    alt=''
                    loading='lazy'
                    className='h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none'
                  />
                </div>

                <h3 className='mt-5 text-2xl font-semibold'>
                  <a
                    href={project.URL}
                    target='_blank'
                    rel='noreferrer'
                    className='flex items-center justify-between gap-4 after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400'
                  >
                    {project.title}
                    <ArrowUpRight className='shrink-0 text-blue-400' aria-hidden='true' />
                    <span className='sr-only'>(opens in a new tab)</span>
                  </a>
                </h3>

                <p className='mt-2 leading-relaxed text-gray-400'>{project.desc}</p>

                <ul className='mt-4 flex flex-wrap gap-2'>
                  {project.skill.map((skill) => (
                    <li key={skill} className='rounded-md border border-white/15 px-3 py-1 text-sm text-gray-300'>
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}

export default Projects