import { useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'
import { site, mailtoLink } from '../../lib/site'
import { serviceNames } from '../../data/services'
import { CheckboxField, SelectField, TextAreaField, TextField } from '../ui/Fields'
import { Button } from '../ui/Button'

type Errors = Partial<Record<string, string>>

const enquiryTypes = [
  'General Enquiry',
  'Request a Quote',
  'Discuss Your Project',
  'Free Consultation',
] as const

const budgetRanges = [
  'Not sure yet',
  'Under ₹1 lakh',
  '₹1 – 5 lakh',
  '₹5 – 15 lakh',
  '₹15 lakh+',
  'Under $2,000',
  '$2,000 – 10,000',
  '$10,000+',
] as const

const serviceOptions = [...serviceNames, 'Not sure — need guidance']

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+]?[\d\s\-()]{7,20}$/

export default function ContactForm({ defaultType }: { defaultType?: string }) {
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    enquiryType: defaultType ?? '',
    service: '',
    budget: '',
    message: '',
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
    if (values.phone.trim() && !PHONE_RE.test(values.phone.trim()))
      next.phone = 'Enter a valid phone number.'
    if (!values.service) next.service = 'Please choose a service.'
    if (values.message.trim().length < 20)
      next.message = 'Please tell us a little more (at least 20 characters).'
    if (values.message.length > 2000) next.message = 'Message is too long (max 2000 characters).'
    if (!values.consent) next.consent = 'Please agree so we can contact you about your enquiry.'

    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (values.website) return // honeypot
    if (!validate()) return

    const subject = `${values.enquiryType || 'General Enquiry'} — ${values.service} — ${values.name}`
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone || '—'}`,
      `Company: ${values.company || '—'}`,
      `Enquiry type: ${values.enquiryType || 'General Enquiry'}`,
      `Service of interest: ${values.service}`,
      `Estimated budget: ${values.budget || 'Not specified'}`,
      '',
      'Project details:',
      values.message,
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
        <h3 className="mt-5 font-display text-2xl font-semibold">Thanks — we have your details</h3>
        <p className="mt-3 text-muted">
          A pre-filled email has opened in your mail app. Press send there to submit it. If
          nothing opened, email us directly at{' '}
          <a href={`mailto:${site.email}`} className="text-cyan underline underline-offset-4">
            {site.email}
          </a>
          .
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button type="button" variant="ghost" onClick={() => setStatus('idle')}>
            Send another enquiry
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
          label="Phone / WhatsApp (optional)"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+91 90000 00000"
          value={values.phone}
          error={errors.phone}
          onChange={(e) => set('phone', e.target.value)}
        />
        <TextField
          label="Company (optional)"
          name="company"
          autoComplete="organization"
          placeholder="Company name"
          value={values.company}
          onChange={(e) => set('company', e.target.value)}
        />
        <SelectField
          label="I'd like to"
          name="enquiryType"
          options={enquiryTypes}
          value={values.enquiryType}
          onChange={(e) => set('enquiryType', e.target.value)}
        />
        <SelectField
          label="Service of interest"
          name="service"
          placeholder="Select a service"
          options={serviceOptions}
          required
          value={values.service}
          error={errors.service}
          onChange={(e) => set('service', e.target.value)}
        />
        <SelectField
          label="Estimated budget (optional)"
          name="budget"
          placeholder="Select a range"
          options={budgetRanges}
          containerClassName="sm:col-span-2"
          value={values.budget}
          onChange={(e) => set('budget', e.target.value)}
        />
      </div>

      <div className="mt-5">
        <TextAreaField
          label="Tell us about your project"
          name="message"
          placeholder="Goals, timeline, existing systems, anything useful…"
          required
          value={values.message}
          error={errors.message}
          onChange={(e) => set('message', e.target.value)}
        />
      </div>

      {/* honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => set('website', e.target.value)}
        />
      </div>

      <div className="mt-6">
        <CheckboxField
          id="consent"
          checked={values.consent}
          onChange={(checked) => set('consent', checked)}
          error={errors.consent}
        >
          I agree to KIVSPIRE Technologies contacting me about this enquiry.
        </CheckboxField>
      </div>

      {status === 'error' ? (
        <p className="mt-4 rounded-xl border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
          Something went wrong. Please try again or contact us on WhatsApp.
        </p>
      ) : null}

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg">
          Send Enquiry
          <Send className="h-4 w-4" aria-hidden="true" />
        </Button>
        <span className="text-xs text-muted">We reply within 1 business day.</span>
      </div>
    </form>
  )
}
