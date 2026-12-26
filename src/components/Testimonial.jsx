import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const testimonials = [
  ['Sarah Johnson', 'Startup Founder', 'The frontend delivery was flawless. Clean UI, excellent performance, and great attention to detail.'],
  ['Michael Lee', 'Product Manager', 'An outstanding developer. He translated our designs into a fast, elegant interface.'],
  ['David Williams', 'Creative Director', 'Beautiful execution. Smooth interactions, modern layout, and a very professional finish.'],
  ['Amina Yusuf', 'Business Owner', 'He understood the goal quickly and turned it into a website that feels premium and easy to use.'],
  ['Daniel Okafor', 'Product Lead', 'The React Native build was smooth and thoughtful. Communication was clear, and every detail felt intentional.'],
  ['Grace Mensah', 'Marketing Consultant', 'Our new site finally represents the quality of our work. Fast, responsive, and enjoyable to navigate.'],
]

export default function Testimonials() {
  const [active, setActive] = useState(0)
  useEffect(() => { const timer = setInterval(() => setActive((current) => (current + 1) % testimonials.length), 4500); return () => clearInterval(timer) }, [])
  const [name, role, message] = testimonials[active]

  return (
    <section className='relative overflow-hidden border-y border-white/5 bg-slate-950/45 py-28'>
      <div className='absolute left-0 top-1/3 h-72 w-72 rounded-full bg-indigo-600/15 blur-3xl' />
      <div className='relative mx-auto max-w-6xl px-6'>
        <div className='mb-14 text-center'>
          <p className='mb-3 text-xs font-bold uppercase tracking-[.25em] text-cyan-300'>Client notes</p>
          <h2 className='mb-4 text-4xl font-bold tracking-tight text-white md:text-5xl'>Good work gets remembered.</h2>
          <p className='mx-auto max-w-xl text-gray-400'>A few words from people I’ve helped turn ideas into useful digital experiences.</p>
        </div>
        <div className='grid items-stretch gap-5 lg:grid-cols-[1.2fr_.8fr]'>
          <motion.div key={active} initial={{ opacity: .4, y: 10 }} animate={{ opacity: 1, y: 0 }} className='relative flex min-h-[330px] flex-col justify-between overflow-hidden rounded-[2rem] border border-cyan-200/15 bg-gradient-to-br from-cyan-300/10 via-white/[.06] to-violet-400/10 p-8 shadow-2xl backdrop-blur-xl sm:p-11'>
            <div className='absolute -right-12 -top-16 text-[11rem] font-serif leading-none text-white/[.04]'>“</div>
            <div className='relative'><div className='mb-7 tracking-[.2em] text-cyan-300' aria-label='5 out of 5 stars'>★★★★★</div><p className='max-w-2xl text-xl leading-relaxed text-white sm:text-2xl'>“{message}”</p></div>
            <div className='relative mt-8 flex items-center gap-4'><div className='flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300 to-violet-500 font-bold text-slate-950'>{name[0]}</div><div><strong className='block text-white'>{name}</strong><span className='text-sm text-slate-400'>{role}</span></div></div>
          </motion.div>
          <div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-1'>
            {testimonials.map(([client, clientRole], index) => <button key={client} type='button' onClick={() => setActive(index)} className={`group rounded-2xl border p-5 text-left transition ${active === index ? 'border-cyan-300/40 bg-white/10' : 'border-white/10 bg-white/[.035] hover:border-white/25 hover:bg-white/[.07]'}`}><span className='flex items-center gap-3'><span className='flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sm font-bold text-cyan-200'>{client[0]}</span><span><strong className='block text-sm text-white'>{client}</strong><small className='text-xs text-slate-400'>{clientRole}</small></span><span className='ml-auto text-cyan-300 opacity-0 transition group-hover:opacity-100'>↗</span></span></button>)}
          </div>
        </div>
      </div>
    </section>
  )
}
