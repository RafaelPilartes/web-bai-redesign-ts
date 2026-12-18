import { CardExplorer } from '../components/cards/CardExplorer'
import { PageHero } from '../components/layout/PageHero'
import { Eyebrow } from '../components/ui/Badge'
import { Arrow, ConceptAction } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { CreditSimulator } from '../components/ui/CreditSimulator'
import { RevealGroup, RevealText } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { ACCOUNTS, CREDITS, PERSONAL_MORE } from '../constants/products'
import { OFFICIAL } from '../constants/site'
import { useLocale } from '../hooks/useLocale'
import { keepTogether } from '../services/format'
import type { Product } from '../types/product.interface'

function ProductTile({ p, tone = 'light' }: { p: Product; tone?: 'light' | 'paper' }) {
  const { locale } = useLocale()
  return (
    <article className={`flex flex-col rounded-[28px] p-6 ring-1 ring-mist sm:p-7 ${tone === 'paper' ? 'bg-paper' : 'bg-white'}`}>
      <h3 className="text-[21px] font-semibold tracking-[-0.02em] text-navy">{p.name[locale]}</h3>
      <p className="mt-2 text-[15.5px] leading-relaxed text-slate">{p.summary[locale]}</p>
      <dl className="mt-6 space-y-3.5 border-t border-mist pt-5">
        {p.facts.map((f) => (
          <div key={f.label.pt}>
            <dt className="text-[13px] text-slate">{f.label[locale]}</dt>
            <dd className="mt-0.5 text-[16px] font-medium tracking-[-0.01em] text-abyss">{keepTogether(f.value[locale])}</dd>
          </div>
        ))}
      </dl>
      <a href={p.source} target="_blank" rel="noreferrer noopener" className="link-draw mt-auto self-start pt-6 text-[14px] font-medium text-sky-ink">
        bancobai.ao ↗
      </a>
    </article>
  )
}

export function ParticularesPage() {
  const { copy, locale } = useLocale()
  const p = copy.personal
  const sub = [
    { id: 'contas', label: p.sub.accounts },
    { id: 'cartoes', label: p.sub.cards },
    { id: 'credito', label: p.sub.credit },
    { id: 'mais', label: p.sub.more },
  ]

  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} lead={p.lead} source={OFFICIAL.home} />

      <nav aria-label={p.eyebrow} className="sticky z-30 border-b border-mist bg-white/85 backdrop-blur-xl" style={{ top: 'calc(var(--strip-h) + var(--header-h))' }}>
        <Container>
          <ul className="-mx-2 flex gap-1 overflow-x-auto py-2.5 [scrollbar-width:none]">
            {sub.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="press block rounded-full px-4 py-2 text-[14.5px] whitespace-nowrap text-navy hover:bg-paper">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <Section id="contas" tone="light" source={OFFICIAL.accounts} labelledBy="h-contas">
        <div className="mb-12 max-w-[720px]">
          <Eyebrow>{p.sub.accounts}</Eyebrow>
          <RevealText id="h-contas" className="text-title font-semibold tracking-[-0.035em] text-navy">
            {p.accounts.heading}
          </RevealText>
          <p className="mt-5 max-w-[52ch] text-[18px] leading-relaxed text-slate">{p.accounts.lead}</p>
        </div>
        <RevealGroup className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {ACCOUNTS.map((a) => (
            <ProductTile key={a.id} p={a} tone="paper" />
          ))}
        </RevealGroup>
        <div className="mt-6 grid gap-8 rounded-[32px] bg-navy p-7 text-white sm:p-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <h3 className="text-[28px] font-semibold tracking-[-0.025em]">{p.accounts.online}</h3>
            <p className="mt-2 text-[16px] text-haze">{p.accounts.onlineNote}</p>
            <ConceptAction action={p.accounts.online} href={OFFICIAL.onlineAccount} className="mt-7">
              {p.accounts.online} <Arrow />
            </ConceptAction>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {p.accounts.onlineSteps.map((step, i) => (
              <li key={step} className="flex gap-3 rounded-2xl bg-white/[0.07] p-4 text-[15px] leading-snug ring-1 ring-white/10 ring-inset">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sky text-[13px] font-semibold text-abyss tabular">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section id="cartoes" tone="tinted" source={OFFICIAL.cards} labelledBy="h-cartoes">
        <div className="mb-12 max-w-[720px]">
          <Eyebrow tone="dark">{p.sub.cards}</Eyebrow>
          <RevealText id="h-cartoes" className="text-title font-semibold tracking-[-0.035em]">
            {copy.home.cards.title}
          </RevealText>
          <p className="mt-5 text-[17px] leading-relaxed text-haze">{p.cards.lead}</p>
        </div>
        <CardExplorer />
      </Section>

      <Section id="credito" tone="paper" source={OFFICIAL.credit} labelledBy="h-credito">
        <div className="mb-12 max-w-[760px]">
          <Eyebrow>{p.sub.credit}</Eyebrow>
          <RevealText id="h-credito" className="text-title font-semibold tracking-[-0.035em] text-navy">
            {p.credit.heading}
          </RevealText>
          <p className="mt-5 max-w-[56ch] text-[18px] leading-relaxed text-slate">{p.credit.lead}</p>
        </div>
        <RevealGroup className="grid gap-4 lg:grid-cols-3">
          {CREDITS.map((c) => (
            <ProductTile key={c.id} p={c} />
          ))}
        </RevealGroup>
        <div className="mt-6">
          <CreditSimulator />
        </div>
      </Section>

      <Section id="mais" tone="light" source={OFFICIAL.savings} labelledBy="h-mais">
        <div className="mb-10 max-w-[720px]">
          <Eyebrow>{p.sub.more}</Eyebrow>
          <h2 id="h-mais" className="text-[clamp(1.8rem,1rem+2vw,2.6rem)] font-semibold tracking-[-0.03em] text-navy">
            {p.more.title}
          </h2>
          <p className="mt-3 text-[16px] text-slate">{p.more.lead}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {PERSONAL_MORE.map((g) => (
            <div key={g.id} className="rounded-[28px] bg-paper p-6 sm:p-7">
              <h3 className="text-[18px] font-semibold text-navy">{g.title[locale]}</h3>
              <ul className="mt-4 divide-y divide-mist">
                {g.items.map((i) => (
                  <li key={i.source}>
                    <a href={i.source} target="_blank" rel="noreferrer noopener" className="group flex items-center justify-between py-3 text-[15.5px] text-abyss">
                      {i.name[locale]}
                      <span className="text-sky-ink transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
