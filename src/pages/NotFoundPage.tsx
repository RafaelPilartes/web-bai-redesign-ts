import { ButtonLink } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { ROUTES } from '../constants/routes'
import { useLocale } from '../hooks/useLocale'

export function NotFoundPage() {
  const { copy, path } = useLocale()
  return (
    <section className="grid bg-abyss min-h-[80svh] place-items-center text-white" style={{ paddingTop: 'calc(var(--strip-h) + var(--header-h))' }}>
      <Container className="text-center">
        <p className="text-[120px] leading-none font-semibold tracking-[-0.06em] text-sky/40">404</p>
        <h1 className="mt-4 text-[32px] font-semibold tracking-[-0.03em]">{copy.notFound.title}</h1>
        <ButtonLink to={path(ROUTES.home)} variant="light" className="mt-8">
          {copy.notFound.back}
        </ButtonLink>
      </Container>
    </section>
  )
}
