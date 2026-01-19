import { Container } from '@/components/layout/Container'
import { SectionWrapper } from '@/components/layout/SectionWrapper'
import { generatePageMetadata } from '@/lib/seo/metadata'

export const metadata = generatePageMetadata('Hello', 'A simple hello page')

export default function HelloPage() {
  return (
    <SectionWrapper as="main">
      <Container>
        <h1 className="text-4xl font-bold">Hello</h1>
      </Container>
    </SectionWrapper>
  )
}
