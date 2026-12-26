import { useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { CheckCircle2, AlertCircle, LoaderCircle } from 'lucide-react'
import { Mail, MessageCircle, Linkedin, Github, MapPin } from 'lucide-react'

const inputStyles =
  'w-full rounded-lg border border-white/15 bg-slate-950/60 px-4 py-3 text-base text-white placeholder:text-gray-500 transition-colors focus:border-blue-500 focus:outline-2 focus:outline-blue-500/40'

const steps = [
  { title: 'Tell me about your project', text: 'Your business, what you need and any deadline.' },
  { title: 'We talk it through', text: 'I reply by email with questions and next steps.' },
  { title: 'I build your website', text: 'We agree on the scope before work starts.' },
]

const contactOptions = [
  { label: 'Email me', value: 'onakomayaokiki@gmail.com', href: 'mailto:onakomayaokiki@gmail.com', icon: Mail },
  { label: 'WhatsApp', value: 'Start a quick conversation', href: 'https://wa.me/09162629299', icon: MessageCircle },
  { label: 'LinkedIn', value: 'Connect professionally', href: 'www.linkedin.com/in/onakomaya-israel-980a15458', icon: Linkedin },
  { label: 'GitHub', value: 'Browse my code', href: 'https://github.com/okikiisrael1-max', icon: Github },
]

const Contact = () => {
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [error, setError] = useState('')
  const [messageLength, setMessageLength] = useState(0)

  const onSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')

    const formData = new FormData(form)
    formData.append('access_key', '0f47b09b-8114-4120-9d36-60c74f39990c')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const data = await response.json()

      if (!data.success) throw new Error(data.message)

      form.reset()
      setStatus('success')
    } catch (err) {
      console.error(err)
      setError('Your message wasn’t sent. Check your connection and try again.')
      setStatus('error')
    }
  }

  return (
    <MotionConfig reducedMotion='user'>
      <section id='contact' className='w-full px-6 py-24 text-white sm:px-[8%]'>
        <div className='mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_1.1fr]'>
          {/* Intro */}
          <div>
            <h2
              style={{ fontFamily: "'Bricolage Grotesque', ui-sans-serif, sans-serif" }}
              className='text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl'
            >
              Let’s talk about your website.
            </h2>
            <p className='mt-5 max-w-md text-lg leading-relaxed text-gray-400'>
              Send a few details and I’ll get back to you.
            </p>

            <ol className='mt-10 space-y-6'>
              {steps.map(({ title, text }, i) => (
                <li key={title} className='flex gap-4'>
                  <span className='flex size-8 shrink-0 items-center justify-center rounded-full border border-white/20 text-sm font-semibold'>
                    {i + 1}
                  </span>
                  <div>
                    <h3 className='font-semibold'>{title}</h3>
                    <p className='mt-1 text-sm text-gray-400'>{text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className='mt-10 border-t border-white/10 pt-7'>
              <p className='mb-4 text-xs font-bold uppercase tracking-[.2em] text-cyan-300'>Prefer a direct line?</p>
              <div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-1'>
                {contactOptions.map(({ label, value, href, icon: Icon }) => (
                  <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined} className='group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.04] p-3 transition hover:-translate-y-0.5 hover:border-cyan-300/40 hover:bg-white/[.08]'>
                    <span className='flex size-10 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-300'><Icon size={18} /></span>
                    <span><strong className='block text-sm text-white'>{label}</strong><small className='text-xs text-gray-400'>{value}</small></span>
                    <span className='ml-auto text-cyan-300 opacity-0 transition group-hover:opacity-100'>↗</span>
                  </a>
                ))}
              </div>
              <p className='mt-4 flex items-center gap-2 text-sm text-gray-500'><MapPin size={15} /> Based in Nigeria · Working remotely worldwide</p>
            </div>
          </div>

          {/* Form */}
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className='relative grid content-start gap-5 rounded-[2rem] border border-white/10 bg-white/[.06] p-6 shadow-2xl shadow-blue-950/20 backdrop-blur-xl sm:grid-cols-2 sm:p-8'
          >
            <div className='pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent' />
            <label className='grid gap-2 text-sm font-medium'>
              Full name
              <input required name='name' autoComplete='name' placeholder='Your name' className={inputStyles} />
            </label>

            <label className='grid gap-2 text-sm font-medium'>
              Email
              <input required type='email' name='email' autoComplete='email' placeholder='you@example.com' className={inputStyles} />
            </label>

            <label className='grid gap-2 text-sm font-medium'>
              Project type
              <select required name='project_type' defaultValue='' className={`${inputStyles} appearance-none`}>
                <option value='' disabled>Select a service</option>
                <option>Website design & development</option>
                <option>React web application</option>
                <option>React Native mobile app</option>
                <option>Node.js / Express backend</option>
                <option>Website improvement or maintenance</option>
              </select>
            </label>

            <label className='grid gap-2 text-sm font-medium'>
              Estimated budget
              <select required name='budget' defaultValue='' className={`${inputStyles} appearance-none`}>
                <option value='' disabled>Choose a range</option>
                <option>₦100k – ₦300k</option>
                <option>₦300k – ₦700k</option>
                <option>₦700k – ₦1.5m</option>
                <option>Let’s discuss</option>
              </select>
            </label>

            <label className='grid gap-2 text-sm font-medium'>
              Preferred timeline
              <select required name='timeline' defaultValue='' className={`${inputStyles} appearance-none`}>
                <option value='' disabled>When do you want to start?</option>
                <option>As soon as possible</option>
                <option>Within 1 month</option>
                <option>Within 2–3 months</option>
                <option>Just exploring</option>
              </select>
            </label>

            <label className='grid gap-2 text-sm font-medium sm:col-span-2'>
              Project details <span className='font-normal text-gray-500'>({messageLength}/500)</span>
              <textarea
                required
                name='message'
                minLength='20'
                maxLength='500'
                rows='5'
                placeholder='Tell me about your product, your goals, and what you would like to build or improve...'
                onChange={(event) => setMessageLength(event.target.value.length)}
                className={`${inputStyles} resize-y`}
              />
            </label>

            <button
              type='submit'
              disabled={status === 'sending'}
              className='flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 px-7 py-3.5 font-bold text-slate-950 shadow-lg transition hover:-translate-y-0.5 hover:from-cyan-300 hover:to-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 disabled:cursor-wait disabled:opacity-60 sm:col-span-2'
            >
              {status === 'sending' ? <><LoaderCircle size={18} className='animate-spin' /> Sending message...</> : 'Send message ↗'}
            </button>

            <div role='status' aria-live='polite' className='min-h-6 text-center text-sm sm:col-span-2'>
              {status === 'success' && (
                <span className='inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-emerald-300'><CheckCircle2 size={16} /> Message sent successfully. I’ll be in touch soon.</span>
              )}
              {status === 'error' && <span className='inline-flex items-center gap-2 rounded-full border border-red-400/20 bg-red-400/10 px-4 py-2 text-red-300'><AlertCircle size={16} /> {error}</span>}
            </div>
          </motion.form>
        </div>
      </section>
    </MotionConfig>
  )
}

export default Contact
