import React, { createContext, useContext, useEffect, useState } from 'react'

type AnalyticsContextType = {
  measurementId: string | null
  gtmId: string | null
  setMeasurementId: (id: string | null) => void
  setGtmId: (id: string | null) => void
  sendEvent: (name: string, params?: Record<string, any>) => void
  pushDataLayer: (obj: Record<string, any>) => void
}

const AnalyticsContext = createContext<AnalyticsContextType | undefined>(undefined)

declare global {
  interface Window { dataLayer?: any[]; gtag?: (...args: any[]) => void }
}

function injectGtm(gtmId: string) {
  if (!gtmId) return
  if (document.getElementById('gtm-script')) return
  const script = document.createElement('script')
  script.id = 'gtm-script'
  script.innerHTML = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`
  document.head.appendChild(script)
}

function injectGtag(measurementId: string) {
  if (!measurementId) return
  if (document.getElementById('gtag-script')) return
  const s1 = document.createElement('script')
  s1.async = true
  s1.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
  s1.id = 'gtag-script'
  document.head.appendChild(s1)

  window.dataLayer = window.dataLayer || []
  function gtag(){window.dataLayer!.push(arguments)}
  // @ts-ignore
  window.gtag = gtag

  window.gtag('js', new Date())
  window.gtag('config', measurementId)
}

export default function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const [measurementId, setMeasurementIdState] = useState<string | null>(() => localStorage.getItem('measurementId'))
  const [gtmId, setGtmIdState] = useState<string | null>(() => localStorage.getItem('gtmId'))

  useEffect(() => {
    if (gtmId) injectGtm(gtmId)
  }, [gtmId])

  useEffect(() => {
    if (measurementId) injectGtag(measurementId)
  }, [measurementId])

  const setMeasurementId = (id: string | null) => {
    if (id) localStorage.setItem('measurementId', id)
    else localStorage.removeItem('measurementId')
    setMeasurementIdState(id)
    if (id) injectGtag(id)
  }

  const setGtmId = (id: string | null) => {
    if (id) localStorage.setItem('gtmId', id)
    else localStorage.removeItem('gtmId')
    setGtmIdState(id)
    if (id) injectGtm(id)
  }

  const sendEvent = (name: string, params?: Record<string, any>) => {
    try {
      if (window.gtag) {
        window.gtag('event', name, params || {})
      } else {
        // fallback push to dataLayer
        window.dataLayer = window.dataLayer || []
        window.dataLayer.push({ event: name, ...params })
      }
      console.log('Sent event', name, params)
    } catch (e) {
      console.warn('sendEvent error', e)
    }
  }

  const pushDataLayer = (obj: Record<string, any>) => {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push(obj)
    console.log('Pushed to dataLayer', obj)
  }

  return (
    <AnalyticsContext.Provider value={{ measurementId, gtmId, setMeasurementId, setGtmId, sendEvent, pushDataLayer }}>
      {children}
    </AnalyticsContext.Provider>
  )
}

export const useAnalytics = () => {
  const ctx = useContext(AnalyticsContext)
  if (!ctx) throw new Error('useAnalytics must be used inside AnalyticsProvider')
  return ctx
}
