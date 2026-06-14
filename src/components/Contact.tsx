import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { revealOnScroll } from '../utils/animations'

export default function Contact({ minimal = false }: { minimal?: boolean }) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm()
  const [submitted, setSubmitted] = useState(false)

  const onSubmit = () => {
    setTimeout(() => {
      setSubmitted(true)
      reset()
    }, 1000)
  }
  useEffect(() => {
    if (!minimal) revealOnScroll('#contact .glass-panel')
  }, [])

  return (
    <section id="contact" className="py-14 sm:py-20 lg:py-24 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-primary/10 via-dark-bg to-dark-bg" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-start">
        <div>
          <h2 className="text-4xl font-bold font-display mb-6">Let's Connect</h2>
          <p className="text-neutral-400 text-lg mb-12 leading-relaxed">
            Looking to add a dedicated developer to your team? Let's connect to discuss full-time opportunities, custom projects, or technology stacks.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/5 flex items-center justify-center text-primary shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-semibold mb-1">Email</h3>
                <a href="mailto:hello@example.com" className="text-neutral-400 hover:text-primary transition-colors break-all text-sm sm:text-base">hello@example.com</a>
              </div>
            </div>

            <div className="flex items-start gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/5 flex items-center justify-center text-primary shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-semibold mb-1">Location</h3>
                <p className="text-neutral-400 text-sm sm:text-base">Mumbai, India</p>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-panel p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-white/5">
          {submitted ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className='text-center py-12'>
              <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
              </div>
              <h3 className='text-2xl font-bold mb-2'>Message Sent!</h3>
              <p className='text-neutral-400'>I'll get back to you as soon as possible.</p>
            </motion.div>
          ) : (
            <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
              <div>
                <label htmlFor="name" className="block text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">Your Name</label>
                <input id="name" {...register('name', { required: true })} className="input-modern" placeholder="John Doe" />
                {errors.name && <span className='text-red-500 text-xs mt-1.5 block'>Name is required</span>}
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">Email Address</label>
                <input id="email" {...register('email', { required: true, pattern: /\S+@\S+\.\S+/ })} className="input-modern" placeholder="you@example.com" />
                {errors.email && <span className='text-red-500 text-xs mt-1.5 block'>Valid email is required</span>}
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">How can I help?</label>
                <textarea id="message" {...register('message', { required: true })} className="input-modern h-32 resize-none" placeholder="Tell me about the role, project, or how we can collaborate" />
                {errors.message && <span className='text-red-500 text-xs mt-1.5 block'>Message is required</span>}
              </div>

              <button className="btn-primary w-full flex items-center justify-center gap-2 mt-2">
                <span>Send Message</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
