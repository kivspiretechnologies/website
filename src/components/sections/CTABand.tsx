import { ArrowRight, MessageCircle } from 'lucide-react'
import { ButtonLink } from '../ui/Button'
import Reveal from '../ui/Reveal'

type CTABandProps = {
  title?: string
  description?: string
}

export default function CTABand({
  title = 'Ready to turn your idea into a digital product?',
  description = "Book a free consultation and tell us what you want to build. We'll respond with honest guidance on scope, approach and next steps.",
}: CTABandProps) {
  return (
    <section className="relative py-20 sm:py-24" aria-labelledby="cta-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-azure/25 via-surface to-violet/25 p-8 text-center sm:p-14">
            <div className="bg-grid absolute inset-0 opacity-70" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-60 w-[600px] -translate-x-1/2 rounded-full bg-cyan/20 blur-[100px]"
              aria-hidden="true"
            />
            <div className="relative">
              <h2
                id="cta-title"
                className="mx-auto max-w-3xl font-display text-3xl leading-tight font-semibold sm:text-4xl lg:text-5xl"
              >
                {title}
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">{description}</p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <ButtonLink to="/contact?type=consultation" size="lg">
                  Get a Free Consultation
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </ButtonLink>
                <ButtonLink to="/contact?type=quote" size="lg" variant="ghost">
                  Request a Quote
                </ButtonLink>
                <ButtonLink to="/contact?type=project" size="lg" variant="outline">
                  Discuss Your Project
                </ButtonLink>
                <ButtonLink
                  to="https://wa.me/919391171393?text=Hello%20KIVSPIRE%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20project."
                  external
                  size="lg"
                  variant="ghost"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
