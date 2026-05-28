import { Routes, Route, Navigate } from 'react-router-dom'
import { LoginPage } from './components/pages/LoginPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      {/* <Route path="/cadastro" element={<RegisterPage />} /> — futuro */}
    </Routes>
  )
}
