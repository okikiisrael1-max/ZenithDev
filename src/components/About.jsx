import { MotionConfig, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { assets } from '../assets/assets'
import Skills from './Skills'

const strengths = [
  'React, Redux, Tailwind CSS and Bootstrap',
  'Responsive, mobile-first design',
  'Attention to performance, accessibility and SEO',
  'Close collaboration to bring your idea to life',
]

const About = () => {
  return (
    <MotionConfig reducedMotion='user'>
      <section id='about' className='w-full px-6 pt-24 text-white sm:px-[8%]'>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className='mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16'
        >
          <img
            src={assets.hero}
            alt='Onakomaya Israel'
            loading='lazy'
            className='aspect-4/3 w-full rounded-xl border border-white/10 object-cover lg:aspect-4/5'
          />

          <div>
            <h2
              style={{ fontFamily: "'Bricolage Grotesque', ui-sans-serif, sans-serif" }}
              className='text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl'
            >
              About me
            </h2>

            <div className='mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-gray-400'>
              <p>
                I enjoy turning ideas into useful, good-looking web applications. I work mainly with
                React, JavaScript, HTML and CSS to build responsive websites that serve your goals.
              </p>
              <p>
                I like solving problems, writing clean code and delivering work that makes a real
                difference to a business. I’m also growing my back-end skills with Node.js and
                Express.
              </p>
            </div>

            <ul className='mt-8 border-b border-white/10'>
              {strengths.map((item) => (
                <li key={item} className='flex items-center gap-3 border-t border-white/10 py-4'>
                  <Check size={20} className='shrink-0 text-blue-400' aria-hidden='true' />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </section>

      <Skills />
    </MotionConfig>
  )
}

export default About