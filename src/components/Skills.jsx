import { MotionConfig, motion } from 'framer-motion'

const skillGroups = [
  {
    title: 'Interfaces',
    text: 'Layouts that look right and work well on any screen.',
    tools: ['HTML5', 'CSS3', 'Tailwind CSS', 'Responsive UI'],
  },
  {
    title: 'Web and mobile apps',
    text: 'Interactive products built from reusable components.',
    tools: ['React', 'React Native', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Back end',
    text: 'The server side that connects your product to its data.',
    tools: ['Node.js', 'Express'],
  },
]

const Skills = () => {
  return (
    <MotionConfig reducedMotion='user'>
      <section id='skills' className='w-full px-6 py-24 text-white sm:px-[8%]'>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className='mx-auto max-w-7xl'
        >
          <div className='flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between'>
            <h2
              style={{ fontFamily: "'Bricolage Grotesque', ui-sans-serif, sans-serif" }}
              className='text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl'
            >
              Skills and experience
            </h2>
            <p className='text-lg text-gray-400'>
              <span className='font-semibold text-white'>5 years</span> building web and mobile products.
            </p>
          </div>

          <dl className='mt-12 border-b border-white/10'>
            {skillGroups.map(({ title, text, tools }) => (
              <div
                key={title}
                className='grid gap-4 border-t border-white/10 py-8 lg:grid-cols-[1fr_2fr] lg:gap-10'
              >
                <dt>
                  <h3 className='text-xl font-semibold'>{title}</h3>
                  <p className='mt-2 max-w-sm text-gray-400'>{text}</p>
                </dt>
                <dd>
                  <ul className='flex flex-wrap gap-3'>
                    {tools.map((tool) => (
                      <li key={tool} className='rounded-lg border border-white/15 bg-white/5 px-4 py-2'>
                        {tool}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </section>
    </MotionConfig>
  )
}

export default Skills