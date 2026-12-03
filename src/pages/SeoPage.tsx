import { useEffect } from 'react'
import { FinalCta, Footer } from '../components/layout/Footer'
import { Navbar } from '../components/layout/Navbar'
import { Container } from '../components/ui/Primitives'
import { seoPages, type SeoPage as SeoPageData } from '../content/seo/pages.generated'

function usePageMeta(title: string, description: string) {
  useEffect(() => {
    const previousTitle = document.title
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const previousDescription = meta?.content
    document.title = title
    if (meta) meta.content = description
    return () => {
      document.title = previousTitle
      if (meta && previousDescription) meta.content = previousDescription
    }
  }, [title, description])
}

export function SeoPage({ page }: { page: SeoPageData }) {
  usePageMeta(`${page.title} | LeadFlow`, page.description)
  return <>
    <Navbar />
    <main className="seo-page">
      <Container>
        <article className="seo-article">
          <a className="seo-back" href="/resources">← All resources</a>
          <h1>{page.heading}</h1>
          {/* Our own content, generated at build time from src/content/seo/*.md. */}
          <div dangerouslySetInnerHTML={{ __html: page.html }} />
        </article>
      </Container>
      <FinalCta />
    </main>
    <Footer />
  </>
}

export function ResourcesPage() {
  usePageMeta('Resources | LeadFlow', 'Guides for home-service businesses on answering every lead, by trade and city.')
  return <>
    <Navbar />
    <main className="seo-page">
      <Container>
        <div className="seo-article">
          <div className="eyebrow">Resources</div>
          <h1>Guides for home-service businesses</h1>
          <p>How missed calls cost jobs in your trade and city, and how LeadFlow helps you answer every lead.</p>
          <ul className="seo-list">
            {seoPages.map(page => <li key={page.slug}><a href={`/${page.slug}`}><b>{page.title}</b><span>{page.description}</span></a></li>)}
          </ul>
        </div>
      </Container>
      <FinalCta />
    </main>
    <Footer />
  </>
}
