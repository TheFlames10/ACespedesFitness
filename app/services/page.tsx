import type { Metadata } from 'next'
import { SITE_URL, SITE_NAME, OG_IMAGE } from '@/lib/config'
import ServicesClient from './ServicesClient'

export const metadata: Metadata = {
  title: 'Coaching Services',
  description:
    'Online nutrition coaching, 1-on-1 coaching, and in-person personal training with Angel Cespedes. Find the level of support that fits your life and goals.',
  alternates: { canonical: `${SITE_URL}/services` },
  openGraph: {
    title: `Coaching Services | ${SITE_NAME}`,
    description:
      'Nutrition coaching, 1-on-1 coaching, and in-person personal training. Find the level of support that fits your life.',
    url: `${SITE_URL}/services`,
    images: [OG_IMAGE],
  },
}

export default function ServicesPage() {
  return <ServicesClient />
}