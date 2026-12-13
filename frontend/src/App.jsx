
import { BrowserRouter, Routes, Route } from 'react-router'
import { Home } from './pages/Home'
import { Register } from './pages/Register'
import Login from './pages/Login'

import { RecoverPassword } from './pages/RecoverPassword'
import { NewPassword } from './pages/NewPassword'
import { Confirmacion } from './pages/Confirmacion'
import { Dashboard } from './pages/Dashboard'
import { ToastContainer } from 'react-toastify'

import PublicRoute from './routes/PublicRoute'
import PrivateRoute from './routes/PrivateRoute'

function App() {
  return (
    <BrowserRouter>
      <ToastContainer/>
      <Routes>
          {/* Siempre accesibles */}
          <Route path="/" element={<Home />} />
          <Route path="/confirmacion" element={<Confirmacion />} />
          <Route path="/new-password/:token" element={<NewPassword />} />

          {/* Solo sin sesión */}
          <Route element={<PublicRoute />}>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/recover-password" element={<RecoverPassword />} />
          </Route>

          {/* Solo con sesión */}
          <Route element={<PrivateRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
          </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App