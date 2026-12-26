import { Github, Linkedin, Mail } from 'lucide-react'

// TODO: replace with your real email address
const EMAIL = 'onakomayaokiki@gmail.com'

const links = [
  { label: 'Services', href: '#service' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#project' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { label: 'GitHub', href: 'https://github.com/okikiisrael1-max', icon: Github },
  { label: 'LinkedIn', href: 'www.linkedin.com/in/onakomaya-israel-980a15458', icon: Linkedin },
  { label: 'Email', href: `mailto:${EMAIL}`, icon: Mail },
]

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400'

export default function Footer() {
  return (
    <footer className='w-full border-t border-white/10 bg-slate-950/60 px-6 py-14 text-white sm:px-[8%]'>
      <div className='mx-auto max-w-7xl'>
        <div className='mb-12 flex flex-col gap-8 rounded-[2rem] border border-white/10 bg-white/[.04] p-7 backdrop-blur-xl md:flex-row md:items-center md:justify-between md:p-10'>
          <div>
            <p
              style={{ fontFamily: "'Bricolage Grotesque', ui-sans-serif, sans-serif" }}
              className='text-2xl font-bold tracking-tight'
            >
              Onakomaya Israel
            </p>
            <p className='mt-2 max-w-sm text-gray-400'>Web and mobile developer building thoughtful digital products with React, React Native, TypeScript, and Node.js.</p>
          </div>

          <nav aria-label='Footer' className='grid grid-cols-2 gap-x-8 gap-y-3 text-sm'>
            {links.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className={`text-gray-400 transition-colors hover:text-cyan-300 ${focusRing}`}
              >
                {label}
              </a>
            ))}
          </nav>

          <ul className='flex gap-3'>
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                  className={`flex size-11 items-center justify-center rounded-xl border border-white/15 bg-white/[.04] text-gray-300 transition-all hover:-translate-y-1 hover:border-cyan-300/60 hover:text-cyan-300 ${focusRing}`}
                >
                  <Icon size={20} aria-hidden='true' />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className='mt-12 border-t border-white/10 pt-6 text-sm text-gray-500'>
          © {new Date().getFullYear()} CodeVanta. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
