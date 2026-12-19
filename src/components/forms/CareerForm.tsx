import { useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'
import { experienceLevels, hiringAreas } from '../../data/careers'
import { mailtoLink, site } from '../../lib/site'
import { Button } from '../ui/Button'
import { CheckboxField, SelectField, TextAreaField, TextField } from '../ui/Fields'

type Errors = Partial<Record<string, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+]?[\d\s\-()]{7,20}$/
const URL_RE = /^https?:\/\/.+/i

export default function CareerForm() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    area: '',
    experience: '',
    link: '',
    about: '',
    consent: false,
    website: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const set = (key: keyof typeof values, value: string | boolean) => {
    setValues((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const validate = () => {
    const next: Errors = {}

    if (!values.name.trim()) next.name = 'Please enter your full name.'
    if (!values.email.trim()) next.email = 'Email is required.'
    else if (!EMAIL_RE.test(values.email.trim())) next.email = 'Enter a valid email address.'
    if (!values.phone.trim()) next.phone = 'Phone number is required.'
    else if (!PHONE_RE.test(values.phone.trim())) next.phone = 'Enter a valid phone number.'
    if (!values.area) next.area = 'Select the area you are interested in.'
    if (!values.experience) next.experience = 'Select your experience level.'
    if (!values.link.trim()) next.link = 'Add a link to your resume, LinkedIn or portfolio.'
    else if (!URL_RE.test(values.link.trim()))
      next.link = 'Enter a full URL starting with http:// or https://'
    if (values.about.trim().length < 20)
      next.about = 'Tell us a bit about yourself (at least 20 characters).'
    if (!values.consent) next.consent = 'Please give consent so we can process your application.'

    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (values.website) return
    if (!validate()) return

    const subject = `Application — ${values.area} — ${values.name}`
    const body = [
      `Full name: ${values.name}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone}`,
      `Area of interest: ${values.area}`,
      `Experience: ${values.experience}`,
      `Resume / portfolio: ${values.link}`,
      '',
      'About you:',
      values.about,
    ].join('\n')

    try {
      window.location.href = mailtoLink(subject, body)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="card p-8 sm:p-10">
        <span className="icon-tile">
          <Send className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-semibold">Application received</h3>
        <p className="mt-3 text-muted">
          A pre-filled email has opened in your mail app. Press send there to submit it. If
          nothing opened, email us directly at{' '}
          <a href={`mailto:${site.email}`} className="text-cyan underline underline-offset-4">
            {site.email}
          </a>
          .
        </p>
        <div className="mt-6">
          <Button type="button" variant="ghost" onClick={() => setStatus('idle')}>
            Submit another application
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card p-8 sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Full name"
          name="name"
          autoComplete="name"
          placeholder="Your name"
          required
          value={values.name}
          error={errors.name}
          onChange={(e) => set('name', e.target.value)}
        />
        <TextField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          required
          value={values.email}
          error={errors.email}
          onChange={(e) => set('email', e.target.value)}
        />
        <TextField
          label="Phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+91 90000 00000"
          required
          value={values.phone}
          error={errors.phone}
          onChange={(e) => set('phone', e.target.value)}
        />
        <SelectField
          label="Area of interest"
          name="area"
          placeholder="Select an area"
          options={hiringAreas}
          required
          value={values.area}
          error={errors.area}
          onChange={(e) => set('area', e.target.value)}
        />
        <SelectField
          label="Experience"
          name="experience"
          placeholder="Select experience"
          options={experienceLevels}
          required
          value={values.experience}
          error={errors.experience}
          onChange={(e) => set('experience', e.target.value)}
        />
        <TextField
          label="Resume / LinkedIn / Portfolio link"
          name="link"
          type="url"
          placeholder="https://"
          required
          value={values.link}
          error={errors.link}
          onChange={(e) => set('link', e.target.value)}
        />
      </div>

      <div className="mt-5">
        <TextAreaField
          label="About you"
          name="about"
          placeholder="Your skills, projects and what you'd like to work on…"
          required
          value={values.about}
          error={errors.about}
          onChange={(e) => set('about', e.target.value)}
        />
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="career-website">Leave this field empty</label>
        <input
          id="career-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => set('website', e.target.value)}
        />
      </div>

      <div className="mt-6">
        <CheckboxField
          id="career-consent"
          checked={values.consent}
          onChange={(checked) => set('consent', checked)}
          error={errors.consent}
        >
          I consent to KIVSPIRE Technologies processing my details for recruitment purposes.
        </CheckboxField>
      </div>

      {status === 'error' ? (
        <p className="mt-4 rounded-xl border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
          Something went wrong. Please try again or contact us on WhatsApp.
        </p>
      ) : null}

      <div className="mt-7">
        <Button type="submit" size="lg">
          Submit Application
          <Send className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </form>
  )
}
