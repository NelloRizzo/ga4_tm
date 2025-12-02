import React, { useState } from 'react'
import { useAnalytics } from '../analytics/AnalyticsProvider'

type Step = { id: string; label: string }

const demoSteps: Step[] = [
  { id: 'landing', label: 'Landing' },
  { id: 'signup', label: 'Signup' },
  { id: 'checkout', label: 'Checkout' },
  { id: 'payment', label: 'Payment' },
]

export default function Funnels(){
  const { sendEvent } = useAnalytics()
  const [openSteps] = useState<Step[]>(demoSteps)
  const [closedSteps] = useState<Step[]>(demoSteps)
  const [closedIndex, setClosedIndex] = useState(0)

  // open funnel: user can fire any step event; GA reports event with funnel_stage param
  const fireOpen = (s: Step) => {
    sendEvent('funnel_open_step', { funnel_stage: s.id, funnel_label: s.label })
    alert('Open funnel event fired: ' + s.label)
  }

  // closed funnel: enforce order (must fire steps sequentially)
  const fireClosed = (s: Step, idx: number) => {
    if (idx !== closedIndex) {
      alert('This is a closed funnel: you must complete steps in order. Current expected: ' + closedSteps[closedIndex].label)
      return
    }
    sendEvent('funnel_closed_step', { funnel_stage: s.id, funnel_label: s.label, step_index: idx })
    setClosedIndex(idx+1)
    alert('Closed funnel event fired: ' + s.label)
  }

  const resetClosed = () => setClosedIndex(0)

  return (
    <div className="card">
      <h2>Funnels</h2>
      <div>
        <h3 className="small">Open Funnel (events in any order)</h3>
        {openSteps.map(s=>(
          <div key={s.id} style={{marginBottom:8}}>
            <strong>{s.label}</strong> <button style={{marginLeft:8}} onClick={()=>fireOpen(s)}>Fire open step</button>
          </div>
        ))}
      </div>

      <hr/>

      <div style={{marginTop:8}}>
        <h3 className="small">Closed Funnel (must be sequential)</h3>
        <p className="small">Current expected step: <strong>{closedSteps[closedIndex]?.label || 'Done'}</strong></p>
        {closedSteps.map((s,idx)=>(
          <div key={s.id} style={{marginBottom:8}}>
            <strong>{s.label}</strong> <button style={{marginLeft:8}} onClick={()=>fireClosed(s, idx)}>Fire closed step</button>
          </div>
        ))}
        <div style={{marginTop:10}}>
          <button onClick={resetClosed}>Reset closed funnel</button>
        </div>
      </div>
    </div>
  )
}
