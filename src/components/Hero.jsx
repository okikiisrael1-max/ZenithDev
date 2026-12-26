import { MotionConfig, motion } from 'framer-motion'
import { assets } from '../assets/assets'


const rise = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400'

const Hero = () => {
  return (
    <MotionConfig reducedMotion='user'>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700&display=swap');`}</style>

      <section className='relative isolate flex min-h-screen w-full flex-col justify-center overflow-hidden px-6 pt-28 pb-10 text-white sm:px-[8%]'>
        {/* Background */}
        <img
          src={assets.bgImage1}
          alt=''
          className='absolute inset-0 -z-10 h-full w-full object-cover opacity-15 mask-b-from-50%'
        />

        <div className='mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_1fr]'>
          {/* Copy */}
          <motion.div
            initial='hidden'
            animate='show'
            transition={{ staggerChildren: 0.1 }}
            className='text-center lg:text-left'
          >
            <motion.p variants={rise} className='mb-5 text-base text-gray-300 md:text-lg'>
              I’m <span className='font-semibold text-white'>Onakomaya Israel</span>, a web developer.
            </motion.p>

            <motion.h1
              variants={rise}
              style={{ fontFamily: "'Bricolage Grotesque', ui-sans-serif, sans-serif" }}
              className='text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl xl:text-7xl'
            >
              I build digital products people enjoy using.
            </motion.h1>

            <motion.p
              variants={rise}
              className='mx-auto mt-6 max-w-xl text-lg leading-relaxed text-gray-400 lg:mx-0'
            >
              For the last 5 years, I’ve helped businesses turn ideas into polished websites and mobile apps with thoughtful interfaces, reliable code, and a clear focus on users.
            </motion.p>

            <motion.div
              variants={rise}
              className='mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start'
            >
              <a
                href='#contact'
                className={`rounded-lg bg-blue-600 px-7 py-3.5 text-center font-semibold transition-colors hover:bg-blue-500 ${focusRing}`}
              >
                Let’s work together
              </a>
              <a
                href='#project'
                className={`rounded-lg border border-white/20 px-7 py-3.5 text-center font-semibold transition-colors hover:border-white/50 hover:bg-white/5 ${focusRing}`}
              >
                Explore my work
              </a>
            </motion.div>
          </motion.div>

          {/* Image in a browser frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className='overflow-hidden rounded-xl border border-white/10 bg-slate-900 shadow-2xl shadow-blue-950/60'
          >
            <img
              src='https://images.unsplash.com/photo-1641736494173-e7d5775121b2?auto=format&fit=crop&w=1400&q=85'
              alt='Blue-lit laptop showing a modern coding workspace'
              className='block w-full'
            />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}

export default Hero
