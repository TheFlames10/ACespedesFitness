import type { Metadata } from 'next'
import { SITE_URL, SITE_NAME, OG_IMAGE } from '@/lib/config'
import ContactClient from './ContactClient'

export const metadata: Metadata = {
  title: 'Work With Me',
  description:
    "Ready to start? Fill out a quick form and I'll be in touch to talk through your goals and how coaching can help you get there.",
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    title: `Work With Me | ${SITE_NAME}`,
    description: "Fill out a quick form and I'll be in touch to talk through your goals.",
    url: `${SITE_URL}/contact`,
    images: [OG_IMAGE],
  },
}

export default function ContactPage() {
  return <ContactClient />
}