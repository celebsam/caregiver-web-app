'use client'

import Image from 'next/image'
import type { ReactNode, ElementType } from 'react'
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  CalendarCheck,
  ClipboardCheck,
  Facebook,
  FileCheck,
  FileText,
  Instagram,
  Linkedin,
  MapPin,
  ScanSearch,
  ShieldCheck,
  Stethoscope,
  TrendingUp,
  Twitter,
  UserPlus,
  Youtube,
  Dribbble,
  CircleCheck,
  Handshake,
  Star,
} from 'lucide-react'

type Props = {
  headline?: string
  highlight?: string
  activeNav?: string
  showWorkers?: boolean
  onPostJob?: () => void
  onRegister?: () => void
}

const DEFAULTS = {
  headline: 'Hire Verified Blue Collar Workers in',
  highlight: '24 Hour',
  activeNav: 'Home',
  showWorkers: false,
}

export default function LandingPage(props: Props) {
  const { headline, highlight, activeNav, showWorkers, onPostJob, onRegister } = { ...DEFAULTS, ...props }

  return (
    <div className="min-h-full bg-white font-sans text-ink antialiased">
      {/* Header */}
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-6 px-6">
          <div className="flex items-center gap-10">
            <a href="#" className="flex shrink-0 items-center gap-2">
              <Logo className="h-8 w-8 text-brand" />
              <span className="text-[22px] font-semibold tracking-tight text-brand">Staffpool</span>
            </a>
            <nav className="hidden items-center gap-6 lg:flex">
              {NAV.map((n) => (
                <a
                  key={n}
                  href="#"
                  className={`text-[13px] font-medium transition-colors duration-150 ${n === activeNav ? 'text-brand' : 'text-ink/80 hover:text-brand'}`}
                >
                  {n}
                </a>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-5">
            <button onClick={onPostJob} className="hidden whitespace-nowrap text-[13px] font-medium text-ink/80 hover:text-brand sm:block">
              Post a Job
            </button>
            <button
              onClick={onRegister}
              className="whitespace-nowrap rounded-full bg-brand px-5 py-2.5 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-brand-dark"
            >
              Register as Worker
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 pb-16 pt-16 lg:grid-cols-[1fr_520px] lg:pt-20">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-[11px] font-semibold tracking-wide text-brand">
            <ShieldCheck className="h-3.5 w-3.5" />
            NIGERIA · VERIFIED · TRUSTED
          </span>
          <h1 className="mt-4 max-w-[520px] text-[40px] font-bold leading-[1.08] tracking-tight sm:text-[56px]">
            {headline} <span className="text-brand">{highlight}</span>
          </h1>
          <p className="mt-6 max-w-[460px] text-[14px] leading-relaxed text-muted">
            Find drivers, cleaners, security guards, nurses, teachers, artisans, factory workers, domestic workers and more — all
            verified through StaffPool. Post a job in under 2 minutes.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <button
              onClick={onPostJob}
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-brand-dark"
            >
              Post a Job <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={onRegister}
              className="rounded-full border border-line px-6 py-3.5 text-[13px] font-semibold text-ink transition-colors duration-150 hover:border-ink/30"
            >
              Register as a Worker
            </button>
          </div>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-muted">
            {['82,000+ verified workers', '137,000+ background checks', 'Trusted across Nigeria'].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5">
                <CircleCheck className="h-3.5 w-3.5 text-brand" />
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="relative rounded-[28px] border-4 border-line/80 bg-white p-3 shadow-[0_12px_40px_rgba(20,20,60,0.08)]">
          <div className="grid grid-cols-2 gap-3">
            {HERO_IMAGES.map((src, i) => (
              <div key={i} className="relative aspect-[5/4] w-full overflow-hidden rounded-2xl">
                <Image src={src} alt="" fill sizes="(max-width: 1024px) 45vw, 240px" className="object-cover" />
              </div>
            ))}
          </div>
          <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2.5 rounded-full bg-white py-2 pl-2 pr-5 shadow-lg">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white">
              <Star className="h-4 w-4 fill-white" />
            </span>
            <span className="leading-tight">
              <span className="block text-[11px] text-muted">Identity Verified</span>
              <span className="block text-[13px] font-semibold">100% Secure</span>
            </span>
          </div>
        </div>
      </section>

      {/* Trusted strip */}
      <div className="border-y border-line py-7">
        <p className="px-6 text-center text-[13px] font-semibold uppercase tracking-tight text-ink/70 sm:text-[15px]">
          Trusted by hotels, hospitals, factories, families &amp; leading Nigerian brands
        </p>
      </div>

      {/* Platform */}
      <section className="rounded-b-[40px] border-b border-line">
        <div className="mx-auto max-w-[1200px] px-6 py-16">
          <Tag>THE PLATFORM</Tag>
          <div className="mt-3 grid items-end gap-6 lg:grid-cols-2">
            <h2 className="max-w-[460px] text-[32px] font-bold leading-[1.08] tracking-tight sm:text-[40px]">
              One Platform. Thousands of verified workers.
            </h2>
            <p className="max-w-[500px] text-[14px] leading-relaxed text-muted lg:justify-self-end">
              Whether you&apos;re hiring one driver or building an entire workforce, StaffPool helps employers connect with trusted
              professionals across Nigeria — with identity, background and reference checks completed before you ever meet.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PLATFORM.map((f) => (
              <FeatureCard key={f.title} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-[1200px] px-6 py-16">
        <Tag>HOW IT WORKS</Tag>
        <h2 className="mt-3 text-[32px] font-bold tracking-tight sm:text-[40px]">Hire in four simple steps</h2>
        <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {STEPS.map((s, i) => (
            <li key={s.title} className={`pr-6 lg:px-6 ${i === 0 ? 'lg:pl-0' : 'lg:border-l lg:border-line'}`}>
              <div className="flex items-start justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-soft text-brand">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <span className="text-[20px] font-medium text-ink/30">{s.n}</span>
              </div>
              <h3 className="mt-5 text-[15px] font-semibold">{s.title}</h3>
              <p className="mt-2 text-[12px] leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* For workers */}
      <section className="bg-tint">
        <div className="mx-auto max-w-[1200px] px-6 py-16">
          <Tag>FOR WORKERS</Tag>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="text-[32px] font-bold tracking-tight sm:text-[40px]">Build trust. Get hired.</h2>
              <p className="mt-2 text-[14px] text-muted">
                Your skills deserve to be seen. Get verified and stand out to Nigeria&apos;s leading employers.
              </p>
            </div>
            <button
              onClick={onRegister}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-brand px-6 py-3.5 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-brand-dark"
            >
              Register as a Worker <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WORKER_STEPS.map((f) => (
              <FeatureCard key={f.title} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured jobs */}
      <section className="mx-auto max-w-[1200px] px-6 py-16">
        <Tag>FEATURED JOBS</Tag>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[32px] font-bold tracking-tight sm:text-[40px]">Open roles across Nigeria</h2>
          <OutlineButton>See all jobs</OutlineButton>
        </div>
        <div className="mt-8 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {JOBS.map((j) => (
            <article key={j.title} className="flex flex-col rounded-lg border border-line p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
              <h3 className="text-[14px] font-semibold">{j.title}</h3>
              <p className="mt-0.5 text-[12px] text-muted">Employer</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {j.tags.map((t) => (
                  <span key={t} className="rounded-full border border-line px-3 py-1 text-[11px] text-muted">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-5 border-t border-line pt-4">
                <div className="flex items-center justify-between gap-3 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-muted">
                    <MapPin className="h-3.5 w-3.5" />
                    {j.location}
                  </span>
                  <span className="font-medium">₦ {j.pay}</span>
                </div>
                <p className="mt-3 text-[11px] text-muted">
                  {j.type} · Posted {j.posted}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Featured workers */}
      <section className="mx-auto max-w-[1200px] px-6 pb-16 pt-8">
        <Tag>FEATURED WORKERS</Tag>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[32px] font-bold tracking-tight sm:text-[40px]">Meet talent that&apos;s ready to work</h2>
          <OutlineButton onClick={onPostJob}>Post a Job</OutlineButton>
        </div>
        {showWorkers ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WORKERS.map((w) => (
              <article key={w.name} className="rounded-lg border border-line p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-[15px] font-semibold text-brand">
                  {w.name.split(' ').map((p) => p[0]).join('')}
                </div>
                <h3 className="mt-4 flex items-center gap-1.5 text-[14px] font-semibold">
                  {w.name} <BadgeCheck className="h-4 w-4 text-brand" />
                </h3>
                <p className="mt-0.5 text-[12px] text-muted">{w.role}</p>
                <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] text-muted">
                  <MapPin className="h-3.5 w-3.5" /> {w.location}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <div className="h-[420px]" />
        )}
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1200px] px-6 pb-16">
        <div className="flex flex-col gap-8 rounded-[32px] bg-brand px-8 py-14 text-white sm:px-16 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[32px] font-bold tracking-tight sm:text-[40px]">Ready to hire or get hired?</h2>
            <p className="mt-2 max-w-[560px] text-[14px] leading-relaxed text-white/90">
              Join 9,300+ employers and 82,000+ verified workers on Nigeria&apos;s most trusted employment marketplace.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={onPostJob}
              className="whitespace-nowrap rounded-full bg-white px-6 py-3 text-[13px] font-semibold text-brand transition-colors duration-150 hover:bg-white/90"
            >
              Post a Job
            </button>
            <button
              onClick={onRegister}
              className="whitespace-nowrap rounded-full border border-white/70 px-6 py-3 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-white/10"
            >
              Register as Worker
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-footer text-white">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-6 pb-8 pt-16 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <Logo className="h-8 w-8 text-white" />
              <span className="text-[22px] font-semibold tracking-tight">Staffpool</span>
            </div>
            <p className="mt-4 max-w-[240px] text-[14px] font-semibold leading-snug">
              Nigeria&apos;s Trusted Platform for Verified Workers.
            </p>
            <p className="mt-4 max-w-[300px] text-[12px] leading-relaxed text-white/70">
              Hiring or looking for work? Get weekly market updates, verified job alerts and hiring guides.
            </p>
            <div className="mt-5 flex gap-2.5">
              {SOCIALS.map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white/80 transition-colors duration-150 hover:border-white hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          {FOOTER.map((col) => (
            <div key={col.title}>
              <h4 className="text-[13px] text-white/60">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-[13px] text-white transition-colors duration-150 hover:text-white/70">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="pb-8 text-center text-[12px] text-white/80">© 2026 StaffPool Technologies Nigeria Ltd. All rights reserved.</p>
      </footer>
    </div>
  )
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-brand-soft px-3 py-1 text-[11px] font-semibold tracking-wide text-brand">
      {children}
    </span>
  )
}

function OutlineButton({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line px-6 py-3.5 text-[13px] font-semibold transition-colors duration-150 hover:border-ink/30"
    >
      {children} <ArrowRight className="h-4 w-4" />
    </button>
  )
}

function FeatureCard({ icon: Icon, title, body }: { icon: ElementType; title: string; body: string }) {
  return (
    <div className="rounded-lg border border-line bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-soft text-brand">
        <Icon className="h-4 w-4" />
      </span>
      <h3 className="mt-5 text-[15px] font-semibold">{title}</h3>
      <p className="mt-1.5 text-[12px] text-muted">{body}</p>
    </div>
  )
}

function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className}>
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x="14.5" y="2" width="3" height="11" rx="1.5" fill="currentColor" transform={`rotate(${i * 45} 16 16)`} />
      ))}
    </svg>
  )
}

const NAV = ['Home', 'Employers', 'Workers', 'Pricing', 'FAQ', 'About', 'Contact']

const HERO_IMAGES = [
  'https://cdn.magicpatterns.com/patterns/generated-images/e47097d0-d333-43b7-80fc-70920ece9ca7.jpg',
  'https://cdn.magicpatterns.com/patterns/generated-images/6ffe82c9-4c71-4e3d-9aa2-0f711641cb34.jpg',
  'https://cdn.magicpatterns.com/patterns/generated-images/8f90e0d3-ec9f-464a-a996-b0245872703c.jpg',
  'https://cdn.magicpatterns.com/patterns/generated-images/2ddd0c94-145e-43fc-8d8f-f37543207388.jpg',
]

const PLATFORM = [
  { icon: BadgeCheck, title: 'Identity Verified', body: 'NIN, BVN and government ID cross-checks.' },
  { icon: FileCheck, title: 'Background Checked', body: 'Criminal, address & guarantor screening.' },
  { icon: Briefcase, title: 'Employment History', body: 'Past roles and tenure independently confirmed.' },
  { icon: FileText, title: 'References Verified', body: 'At least 2 professional references contacted.' },
  { icon: Stethoscope, title: 'Medical Screening', body: 'Where the role requires physical fitness.' },
  { icon: ClipboardCheck, title: 'Document Verification', body: 'LASDRI, NMCN, trade certificates & more.' },
]

const STEPS = [
  { n: '01', title: 'Post a Job', body: 'Tell us who you need in under 3 minutes. We match you with pre-vetted candidates.' },
  { n: '02', title: 'Browse Verified Workers', body: 'Every profile carries an ID, background and reference check. Filter by location, rate & experience.' },
  { n: '03', title: 'Interview & Hire', body: 'Message, video-call and shortlist candidates. Send an offer directly from the platform.' },
  { n: '04', title: 'Manage Contracts & Payments', body: 'Digital contracts, escrow-secured payments and payroll — all in one place.' },
]

const WORKER_STEPS = [
  { icon: UserPlus, title: 'Create your profile', body: 'Skills, experience, photo, video intro.' },
  { icon: BadgeCheck, title: 'Verify your identity', body: 'Get a trusted badge that unlocks better jobs.' },
  { icon: ScanSearch, title: 'Apply for jobs', body: 'Or get matched automatically by employers.' },
  { icon: CalendarCheck, title: 'Receive offers', body: 'Chat, negotiate and accept — all in-app.' },
  { icon: Handshake, title: 'Build your reputation', body: 'Every completed job strengthens your rating.' },
  { icon: TrendingUp, title: 'Grow your career', body: 'Get promoted, upskill, earn more.' },
]

const JOBS = [
  { title: 'Care Giver', tags: ['Compassion', 'Medical knowledge', 'Patience'], location: 'rehman city, Adamawa', pay: '123,456,789', type: 'Visit Based', posted: '1 month ago' },
  { title: 'In-home baby nurse', tags: ['Infant care', 'Health monitoring'], location: 'rehman a bad, Abia', pay: '3,456,789', type: 'Visit Based', posted: '2 months ago' },
  { title: 'Professional Butler', tags: ['Organization'], location: 'ef, Abia', pay: '100', type: 'Live In', posted: '3 months ago' },
  { title: 'Baby Nurse testing testtt', tags: ['Infant care', 'Health monitoring', 'Feeding and bathing'], location: 'lekki, Lagos', pay: '1,222', type: 'Live In', posted: '4 months ago' },
  { title: 'Baby Nurse', tags: ['Infant care', 'Health monitoring', 'Feeding and bathing'], location: 'lekki, Lagos', pay: '50,000', type: 'Visit Based', posted: '4 months ago' },
  { title: 'Cleaning Specialist', tags: ['Cleaning techniques'], location: 'Uyo, Akwa Ibom', pay: '150,000', type: 'Visit Based', posted: '4 months ago' },
]

const WORKERS = [
  { name: 'Chinedu Okafor', role: 'Professional Driver', location: 'Ikeja, Lagos' },
  { name: 'Amina Bello', role: 'Housekeeper', location: 'Wuse, Abuja' },
  { name: 'Tunde Adeyemi', role: 'Security Guard', location: 'Ibadan, Oyo' },
  { name: 'Grace Effiong', role: 'Registered Nurse', location: 'Uyo, Akwa Ibom' },
]

const SOCIALS = [Facebook, Twitter, Dribbble, Instagram, Linkedin, Youtube]

const FOOTER = [
  { title: 'Navigation', links: ['Home', 'Employers', 'Workers', 'Pricing', 'Verification'] },
  { title: 'Company', links: ['About', 'Contact', 'Resources'] },
  { title: 'Legal', links: ['Terms', 'Privacy', 'Refund Policy'] },
]
