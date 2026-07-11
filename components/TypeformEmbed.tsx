'use client'

import Script from 'next/script'

interface TypeformEmbedProps {
  formId: string
  height?: number
}

export default function TypeformEmbed({ formId, height = 700 }: TypeformEmbedProps) {
  return (
    <>
      <div
        data-tf-widget={formId}
        data-tf-opacity="100"
        data-tf-inline-on-mobile
        data-tf-transitive-search-params
        style={{ width: '100%', height: `${height}px` }}
      />
      <Script src="https://embed.typeform.com/next/embed.js" strategy="afterInteractive" />
    </>
  )
}