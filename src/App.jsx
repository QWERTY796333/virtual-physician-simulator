import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Clinical from './pages/Clinical.jsx'
import Research from './pages/Research.jsx'
import Profile from './pages/Profile.jsx'
import ModelGuide from './pages/ModelGuide.jsx'

const ArtPrototype = lazy(() => import('./pages/ArtPrototype.jsx'))

function PrototypeFallback() {
  return (
    <div style={{ display: 'grid', minHeight: '100vh', placeItems: 'center', color: '#173b55' }}>
      正在加载视觉原型…
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route
        path="art-prototype"
        element={
          <Suspense fallback={<PrototypeFallback />}>
            <ArtPrototype />
          </Suspense>
        }
      />
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="clinical" element={<Clinical />} />
        <Route path="research" element={<Research />} />
        <Route path="profile" element={<Profile />} />
        <Route path="model" element={<ModelGuide />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
