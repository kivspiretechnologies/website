import { Brain, Cloud, CodeXml, Smartphone } from 'lucide-react'

/** The animated brand orbit that sits to the right of the hero copy. */
export default function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[540px]" aria-hidden="true">
      <div className="absolute inset-[8%] animate-pulse-glow rounded-full bg-azure/30 blur-[90px]" />
      <div className="absolute inset-[4%] animate-spin-slow rounded-full border border-dashed border-cyan/25" />
      <div className="absolute inset-[16%] animate-spin-rev rounded-full border border-violet/30">
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-cyan shadow-[0_0_18px_4px_rgba(39,211,255,.8)]" />
      </div>
      <div className="absolute inset-[28%] rounded-full border border-line" />

      <img
        alt=""
        width={1200}
        height={800}
        fetchPriority="high"
        className="absolute top-1/2 left-1/2 w-[64%] -translate-x-1/2 -translate-y-1/2 animate-float drop-shadow-[0_0_40px_rgba(47,107,255,.5)]"
        src={`${import.meta.env.BASE_URL}images/favicon.svg?v=2`}
      />

      <div className="absolute top-[6%] left-[2%] animate-float flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3.5 py-2 text-xs font-medium backdrop-blur-md">
        <CodeXml className="h-3.5 w-3.5 text-cyan" />
        Web &amp; SaaS
      </div>

      <div
        className="absolute top-[16%] right-[0%] animate-float flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3.5 py-2 text-xs font-medium backdrop-blur-md"
        style={{ animationDelay: '1.2s' }}
      >
        <Brain className="h-3.5 w-3.5 text-cyan" />
        AI &amp; Automation
      </div>

      <div
        className="absolute bottom-[26%] left-[-2%] animate-float flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3.5 py-2 text-xs font-medium backdrop-blur-md"
        style={{ animationDelay: '2.4s' }}
      >
        <Smartphone className="h-3.5 w-3.5 text-cyan" />
        Mobile Apps
      </div>

      <div
        className="absolute bottom-[14%] right-[4%] animate-float flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3.5 py-2 text-xs font-medium backdrop-blur-md"
        style={{ animationDelay: '3.2s' }}
      >
        <Cloud className="h-3.5 w-3.5 text-cyan" />
        Cloud
      </div>

      <div className="absolute bottom-0 left-[8%] hidden rounded-xl border border-line bg-surface/85 p-3.5 font-mono text-[11px] leading-5 backdrop-blur-md sm:block">
        <span className="text-violet">const</span>{' '}
        <span className="text-cyan">growth</span> = <span className="text-violet">await</span>{' '}
        kivspire
        <br />
        &nbsp;&nbsp;.<span className="text-azure">build</span>(idea);
      </div>
    </div>
  )
}
