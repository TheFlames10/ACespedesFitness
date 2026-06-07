'use client'

import { useEffect } from 'react'

interface CalendlyEmbedProps {
  url?: string
}

export default function CalendlyEmbed({
  url = 'https://calendly.com/your-coaching-handle/30min',
}: CalendlyEmbedProps) {
  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://assets.calendly.com/assets/external/widget.js'
    script.async = true
    document.head.appendChild(script)

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script)
      }
    }
  }, [])

  return (
    <div className="w-full">
      <div
        className="calendly-inline-widget w-full"
        data-url={`${url}?hide_gdpr_banner=1`}
        style={{ minWidth: '320px', height: '700px' }}
      />
    </div>
  )
}
