import { Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useAuth } from './hooks/useAuth'
import { Toaster } from 'react-hot-toast'

import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import NewScan from './pages/NewScan'

import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import ProtectedRoute from './components/ProtectedRoute'
import LoadingScreen from './components/LoadingScreen'

function App() {
  const { user, loading } = useAuth()

  console.log('App render - user:', user, 'loading:', loading)

  if (loading) {
    return <LoadingScreen />
  }

  return (
    <div className="min-h-screen bg-background text-white">
      <Toaster position="top-right" />
      
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={!user ? <LandingPage /> : <Navigate to="/dashboard" />} />
          <Route element={<ProtectedRoute user={user} />}>
            <Route path="/*" element={
              <div className="flex h-screen overflow-hidden">
                <Sidebar />
                <div className="flex-1 flex flex-col overflow-hidden">
                  <Navbar />
                  <main className="flex-1 overflow-y-auto p-6">
                    <Routes>
                      <Route path="/dashboard" element={<Dashboard />} />
                      <Route path="/scan/new" element={<NewScan />} />
                    </Routes>
                  </main>
                </div>
              </div>
            } />
          </Route>
        </Routes>
      </AnimatePresence>
    </div>
  )
}

export default App
