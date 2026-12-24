import type { Metadata } from 'next'
import { SITE_URL, SITE_NAME, OG_IMAGE } from '@/lib/config'
import AboutClient from './AboutClient'

export const metadata: Metadata = {
  title: 'About the Coach',
  description:
    'Meet Angel Cespedes, the coach behind the ACES Method. Realistic, sustainable training and nutrition programs designed around your actual life.',
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: `About the Coach | ${SITE_NAME}`,
    description:
      'Meet Angel Cespedes, the coach behind the ACES Method. Realistic, sustainable programs designed around your actual life.',
    url: `${SITE_URL}/about`,
    images: [OG_IMAGE],
  },
}

export default function AboutPage() {
  return <AboutClient />
}