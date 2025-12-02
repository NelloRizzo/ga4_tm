import React from 'react'
import AnalyticsProvider from './analytics/AnalyticsProvider'
import Funnels from './components/Funnels'
import CustomTagBuilder from './components/CustomTagBuilder'
import Settings from './components/Settings'

export default function App() {
  return (
    <AnalyticsProvider>
      <div className="container">
        <h1>GA4 + GTM Demo (React + TypeScript)</h1>
        <Settings />
        <div className="grid">
          <Funnels />
          <CustomTagBuilder />
        </div>
        <footer style={{marginTop:20}}>
          <small>Built with ♥ — configure your Measurement ID (G-XXXX) and GTM ID (GTM-XXXX) above.</small>
        </footer>
      </div>
    </AnalyticsProvider>
  )
}
