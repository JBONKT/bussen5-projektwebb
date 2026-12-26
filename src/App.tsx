import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { FieldApp } from './field/FieldApp'
import { Overview } from './pages/Overview'
import { Stallverk } from './pages/Stallverk'
import { Objects } from './pages/Objects'
import { FaHg } from './pages/FaHg'
import { Gaps } from './pages/Gaps'
import { Inventeringsapp } from './pages/Inventeringsapp'
import { Questions } from './pages/Questions'

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined

export default function App() {
  return (
    <BrowserRouter basename={routerBasename}>
      <Routes>
        <Route path="falt" element={<FieldApp />} />
        <Route element={<Layout />}>
          <Route index element={<Overview />} />
          <Route path="stallverk" element={<Stallverk />} />
          <Route path="objekt" element={<Objects />} />
          <Route path="fahg" element={<FaHg />} />
          <Route path="gaplista" element={<Gaps />} />
          <Route path="app" element={<Inventeringsapp />} />
          <Route path="fragor" element={<Questions />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
