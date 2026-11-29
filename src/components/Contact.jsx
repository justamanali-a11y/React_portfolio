
import { useState } from 'react'
import { Send } from 'lucide-react'

const inputClass =
  'w-full outline-none border border-gray-300 dark:border-white/20 rounded-xl bg-white dark:bg-[#171724] text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-400 focus:border-fuchsia-500 transition'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [feedback, setFeedback] = useState('')

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const name = form.name.trim()
    setSending(true)

    setTimeout(() => {
      setFeedback(
        `Thank you, ${name}! Your message has been submitted in this demo. Connect an email service to receive it.`
      )
      setForm({ name: '', email: '', message: '' })
      setSending(false)
    }, 700)
  }

  return (
    <section
      id="contact"
      className="w-full px-[8%] lg:px-[12%] py-20 hero-gradient scroll-mt-16 text-gray-900 dark:text-white"
    >
      <h4 className="text-center mb-2 text-lg font-ovo text-fuchsia-600 dark:text-fuchsia-400">
        Connect with me
      </h4>

      <h2 className="text-center text-4xl sm:text-5xl font-ovo text-gray-900 dark:text-white">
        Get in touch
      </h2>

      <p className="text-center max-w-2xl mx-auto mt-4 mb-12 font-ovo text-gray-600 dark:text-gray-300">
        I'd love to hear from you! Whether you have a project idea, internship opportunity, or just want to say hi,
        feel free to drop a message below.
      </p>

      <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          <div>
            <label htmlFor="name" className="sr-only">
              Your Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              required
              value={form.name}
              onChange={handleChange}
              className={`${inputClass} p-3.5`}
            />
          </div>

          <div>
            <label htmlFor="email" className="sr-only">
              Your Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
              value={form.email}
              onChange={handleChange}
              className={`${inputClass} p-3.5`}
            />
          </div>
        </div>

        <div className="mb-6">
          <label htmlFor="message" className="sr-only">
            Your Message
          </label>
          <textarea
            id="message"
            name="message"
            rows="5"
            placeholder="Enter your message"
            required
            value={form.message}
            onChange={handleChange}
            className={`${inputClass} p-4 resize-none`}
          />
        </div>

        <button
          type="submit"
          disabled={sending}
          className="py-3.5 px-9 w-max flex items-center justify-center gap-2 bg-gray-900 dark:bg-fuchsia-600 text-white rounded-full mx-auto hover:bg-gray-800 dark:hover:bg-fuchsia-700 transition duration-300 shadow-md cursor-pointer font-medium disabled:opacity-70"
        >
          {sending ? (
            'Sending...'
          ) : (
            <>
              Submit now
              <Send className="w-4 h-4" />
            </>
          )}
        </button>

        {feedback && (
          <div className="mt-6 p-4 rounded-xl text-center text-sm font-medium transition-all duration-300 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700">
            {feedback}
          </div>
        )}
      </form>
    </section>
  )
}
