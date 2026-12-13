
import { BrowserRouter, Routes, Route } from 'react-router'
import { Home } from './pages/Home'
import { Register } from './pages/Register'
import Login from './pages/Login'

import { RecoverPassword } from './pages/RecoverPassword'
import { NewPassword } from './pages/NewPassword'
import { Confirmacion } from './pages/Confirmacion'

import { ToastContainer } from 'react-toastify'

function App() {
  return (
    <BrowserRouter>
      <ToastContainer/>
      <Routes>
        <Route path="/" element={<Home />} />
        
        <Route path="/register" element={<Register/>} />

        <Route path="/login" element={<Login/>}/>

        <Route path='/recover-password' element={<RecoverPassword/>}/>

        <Route path='/new-password/:token' element={<NewPassword/>}/>

        <Route path='confirmacion' element={<Confirmacion/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App