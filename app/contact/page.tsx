import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/config'
import ContactClient from './ContactClient'

export const metadata: Metadata = {
  title: 'Book a Free Discovery Call',
  description:
    'Ready to start? Book a free 30-minute discovery call or send a message. No pressure — just a conversation about your goals and how Meridian can help you get there.',
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    title: 'Book a Free Discovery Call | Meridian Coaching',
    description:
      'Book a free 30-minute call or send a message. No pressure — just a conversation about your goals.',
    url: `${SITE_URL}/contact`,
  },
}

export default function ContactPage() {
  return <ContactClient />
}