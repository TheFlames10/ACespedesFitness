import type { Metadata } from 'next'
import { SITE_URL, OG_IMAGE } from '@/lib/config'
import AboutClient from './AboutClient'

export const metadata: Metadata = {
  title: 'About the Coach',
  description:
    'Meet the coach behind Meridian. NASM-certified, Precision Nutrition Level 2, and 5+ years building sustainable transformations for 200+ clients. Science-driven. People-first.',
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: 'About the Coach | Meridian Coaching',
    description:
      'NASM-certified, Precision Nutrition Level 2, and 5+ years building sustainable transformations. Science-driven. People-first.',
    url: `${SITE_URL}/about`,
    images: [OG_IMAGE],
  },
}

export default function AboutPage() {
  return <AboutClient />
}