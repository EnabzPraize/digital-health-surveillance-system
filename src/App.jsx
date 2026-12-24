import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import DataEntry from './pages/DataEntry'
import Reports from './pages/Reports'
import Surveillance from './pages/Surveillance'
import Alerts from './pages/Alerts'
import AdminPanel from './pages/AdminPanel'
import About from './pages/About'
import Contact from './pages/Contact'
import ProtectedRoute from './components/ProtectedRoute'
import RoleRedirect from './components/RoleRedirect'
import PublicDashboard from './pages/PublicDashboard'
import HealthWorkerDashboard from './pages/HealthWorkerDashboard'
import AdminDashboard from './pages/AdminDashboard'
import UploadLabResults from './pages/UploadLabResults'
import MyProfile from './pages/MyProfile'
import MyCases from './pages/MyCases'
import HealthTips from './pages/HealthTips'
import EmergencyContacts from './pages/EmergencyContacts'


function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      

      {/* Protected Routes */}
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <RoleRedirect />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/data-entry" 
        element={
          <ProtectedRoute>
            <DataEntry />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/reports" 
        element={
          <ProtectedRoute>
            <Reports />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/surveillance" 
        element={
          <ProtectedRoute>
            <Surveillance />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/alerts" 
        element={
          <ProtectedRoute>
            <Alerts />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin" 
        element={
          <ProtectedRoute>
            <AdminPanel />
          </ProtectedRoute>
        } 
      />
      <Route path="/public-dashboard"
       element={  
       <ProtectedRoute>
        <PublicDashboard />
        </ProtectedRoute>
       } />
       <Route path="/health-worker-dashboard" element={<ProtectedRoute><HealthWorkerDashboard /></ProtectedRoute>} />
       <Route path="/admin-dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
       <Route path="/upload" element={<ProtectedRoute><UploadLabResults /></ProtectedRoute>} />
       <Route path="/profile" element={<ProtectedRoute><MyProfile /></ProtectedRoute>} />
       <Route path="/my-cases" element={<ProtectedRoute><MyCases /></ProtectedRoute>} />
       <Route path="/health-tips" element={<ProtectedRoute><HealthTips /></ProtectedRoute>} />
       <Route path="/emergency-contacts" element={<ProtectedRoute><EmergencyContacts /></ProtectedRoute>} />
       
    </Routes>
  )
}

export default App