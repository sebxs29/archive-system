
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Home } from './pages/Home'
import { Register } from './pages/Register'
import Login from './pages/Login'

import { RecoverPassword } from './pages/RecoverPassword'
import { NewPassword } from './pages/NewPassword'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        
        <Route path="/register" element={<Register/>} />

        <Route path="/login" element={<Login/>}/>

        <Route path='/recover-password' element={<RecoverPassword/>}/>

        <Route path='/new-password/:token' element={<NewPassword/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App