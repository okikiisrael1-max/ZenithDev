import { MotionConfig, motion } from 'framer-motion'
import { Monitor, Smartphone, LayoutDashboard, Code2, Settings, Zap } from 'lucide-react'

const services = [
  {
    name: 'Web product development',
    description:
      'Modern, responsive websites that give your brand a clear presence and help visitors take action.',
    icon: LayoutDashboard,
  },
  {
    name: 'React applications',
    description:
      'Fast, maintainable interfaces built with React, TypeScript or JavaScript, and a thoughtful component system.',
    icon: Code2,
  },
  {
    name: 'Mobile app development',
    description:
      'Cross-platform mobile apps with React Native that feel natural, reliable and ready to scale.',
    icon: Smartphone,
  },
  {
    name: 'APIs & backend services',
    description:
      'Practical Node.js and Express services that connect your product to data, users and third-party tools.',
    icon: Zap,
  },
  {
    name: 'UI implementation',
    description:
      'Turning product ideas and Figma designs into polished, accessible, responsive experiences.',
    icon: Monitor,
  },
  {
    name: 'Performance & maintenance',
    description:
      'Improving speed, fixing issues and keeping your digital product dependable as it grows.',
    icon: Settings,
  },
]

export default function Services() {
  return (
    <MotionConfig reducedMotion='user'>
      <section id='service' className='w-full border-y border-white/10 px-6 py-24 text-white sm:px-[8%]'>
        <div className='mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_2fr]'>
          {/* Heading */}
          <div className='lg:sticky lg:top-28 lg:self-start'>
            <h2
              style={{ fontFamily: "'Bricolage Grotesque', ui-sans-serif, sans-serif" }}
              className='text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl'
            >
              What I can build for you.
            </h2>
            <p className='mt-5 max-w-sm text-lg leading-relaxed text-gray-400'>
              From a new website to a mobile app, with support after launch.
            </p>
            <a
              href='#contact'
              className='mt-8 inline-block rounded-lg bg-blue-600 px-7 py-3.5 font-semibold transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400'
            >
              Start your project
            </a>
          </div>

          {/* Services list */}
          <motion.ul
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className='grid gap-x-10 sm:grid-cols-2'
          >
            {services.map(({ name, description, icon: Icon }) => (
              <li key={name} className='border-t border-white/10 py-8'>
                <Icon size={28} strokeWidth={1.5} className='text-blue-400' aria-hidden='true' />
                <h3 className='mt-5 text-xl font-semibold'>{name}</h3>
                <p className='mt-2 leading-relaxed text-gray-400'>{description}</p>
              </li>
            ))}
          </motion.ul>
        </div>
      </section>
    </MotionConfig>
  )
}