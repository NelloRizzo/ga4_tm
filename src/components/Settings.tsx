import React, { useState } from 'react'
import { useAnalytics } from '../analytics/AnalyticsProvider'

export default function Settings(){
  const { measurementId, gtmId, setMeasurementId, setGtmId } = useAnalytics()
  const [m, setM] = useState(measurementId || '')
  const [g, setG] = useState(gtmId || '')

  return (
    <div className="card">
      <h2>Settings</h2>
      <label>GA4 Measurement ID (G-...)</label>
      <input value={m} onChange={e=>setM(e.target.value)} placeholder="G-XXXXXXX"/>
      <label>GTM Container ID (GTM-...)</label>
      <input value={g} onChange={e=>setG(e.target.value)} placeholder="GTM-XXXX"/>
      <div style={{marginTop:10}}>
        <button onClick={()=>{ setMeasurementId(m||null); setGtmId(g||null) }}>Save & Inject</button>
        <button style={{marginLeft:8}} onClick={()=>{ setMeasurementId(null); setGtmId(null); setM(''); setG('') }}>Clear</button>
      </div>
      <p className="small">Saved to localStorage — the provider will inject GTM/gtag when IDs are present.</p>
    </div>
  )
}
