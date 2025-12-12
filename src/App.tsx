import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import ReplayAnalysis from './pages/ReplayAnalysis'
import ProjectAnalysis from './pages/ProjectAnalysis'
import ChannelAnalysis from './pages/ChannelAnalysis'
import CrowdAnalysis from './pages/CrowdAnalysis'
import MaterialEngine from './pages/MaterialEngine'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/replay-analysis" element={<ReplayAnalysis />} />
        <Route path="/reports/project" element={<ProjectAnalysis />} />
        <Route path="/reports/channel" element={<ChannelAnalysis />} />
        <Route path="/reports/crowd" element={<CrowdAnalysis />} />
        <Route path="/material" element={<MaterialEngine />} />
      </Routes>
    </Layout>
  )
}

export default App

