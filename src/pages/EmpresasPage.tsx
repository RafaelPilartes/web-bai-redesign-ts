import { BusinessScene } from '../components/illustrations/Scenes'
import { PageHero } from '../components/layout/PageHero'
import { Eyebrow } from '../components/ui/Badge'
import { ProductGroupCard } from '../components/ui/ProductGroupCard'
import { RevealGroup, RevealText } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { BUSINESS } from '../constants/products'
import { OFFICIAL } from '../constants/site'
import { useLocale } from '../hooks/useLocale'

export function EmpresasPage() {
  const { copy } = useLocale()
  const b = copy.business
  return (
    <>
      <PageHero
        eyebrow={b.eyebrow}
        title={b.title}
        lead={b.lead}
        source={OFFICIAL.business}
        visual={
          <div className="overflow-hidden rounded-[28px] ring-1 ring-white/10">
            <img
              src="/photos/luanda-marginal-1000.webp"
              srcSet="/photos/luanda-marginal-600.webp 600w, /photos/luanda-marginal-1000.webp 1000w"
              sizes="(min-width: 1024px) 520px, 100vw"
              alt=""
              className="aspect-[4/3] w-full object-cover lg:aspect-[3/4]"
            />
          </div>
        }
      />
      <Section tone="light" source={OFFICIAL.business}>
        <div className="mb-14 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Eyebrow>{copy.home.business.eyebrow}</Eyebrow>
            <RevealText className="max-w-[16ch] text-title font-semibold tracking-[-0.035em] text-navy">{copy.home.business.title}</RevealText>
            <p className="mt-5 max-w-[46ch] text-[18px] leading-relaxed text-slate">{copy.home.business.lead}</p>
          </div>
          <div className="rounded-[28px] bg-paper p-2 sm:p-5">
            <BusinessScene className="w-full" />
          </div>
        </div>
        <RevealGroup className="grid gap-4 md:grid-cols-2">
          {BUSINESS.map((g) => (
            <ProductGroupCard key={g.id} group={g} />
          ))}
        </RevealGroup>
      </Section>
    </>
  )
}
