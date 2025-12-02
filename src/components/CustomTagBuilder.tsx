import React, { useState } from 'react'
import { useAnalytics } from '../analytics/AnalyticsProvider'

export default function CustomTagBuilder(){
  const { pushDataLayer, sendEvent } = useAnalytics()
  const [eventName, setEventName] = useState('custom_event')
  const [paramsJson, setParamsJson] = useState('{\n  "key": "value"\n}')
  const [last, setLast] = useState<string | null>(null)

  const send = () => {
    let params = {}
    try {
      params = paramsJson ? JSON.parse(paramsJson) : {}
    } catch(e) {
      alert('Invalid JSON for params')
      return
    }
    // push to dataLayer (GTM)
    pushDataLayer({ event: eventName, ...params })
    // send to gtag (GA4)
    sendEvent(eventName, params)
    setLast(JSON.stringify({ event: eventName, ...params }, null, 2))
    alert('Custom tag/event sent — check console or network calls.')
  }

  return (
    <div className="card">
      <h2>Custom Tag Builder</h2>
      <label>Event name</label>
      <input value={eventName} onChange={e=>setEventName(e.target.value)} />
      <label>Event params (JSON)</label>
      <textarea rows={6} value={paramsJson} onChange={e=>setParamsJson(e.target.value)} style={{width:'100%'}} />
      <div style={{marginTop:8}}>
        <button onClick={send}>Push to dataLayer & send to GA</button>
      </div>
      {last && (
        <>
          <h4>Last sent payload</h4>
          <pre className="code">{last}</pre>
        </>
      )}
    </div>
  )
}
