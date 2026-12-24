import type { Metadata } from 'next'
import { SITE_URL, OG_IMAGE } from '@/lib/config'
import ServicesClient from './ServicesClient'

export const metadata: Metadata = {
  title: 'Services & Pricing',
  description:
    'Explore 1:1 Elite Coaching ($350/mo), Group Accelerator ($120/mo), and the Fitness Audit & Blueprint ($199 one-time). Find the level that fits your life and goals.',
  alternates: { canonical: `${SITE_URL}/services` },
  openGraph: {
    title: 'Services & Pricing | Meridian Coaching',
    description:
      '1:1 Elite Coaching, Group Accelerator, and the one-time Fitness Audit & Blueprint. Choose the level that fits your life.',
    url: `${SITE_URL}/services`,
    images: [OG_IMAGE],
  },
}

export default function ServicesPage() {
  return <ServicesClient />
}