import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './pages/Login.jsx'
import Home from './pages/Home.jsx'
import Register from './pages/Register.jsx'
import Admin from './pages/Admin.jsx'
import Userhome from './pages/Userhome.jsx'
import ProtectedRoute from './pages/ProtectedRouter.jsx'
import ProtectedAdmin from './pages/ProtectedAdmin.jsx'
import { HowToRepay } from './components/Howtorepay.jsx'
import { HowToBorrow } from './components/Howtoborrow.jsx'
import { FAQ } from './components/Faq.jsx'
import { AboutUs } from './components/Aboutus.jsx'

function App() {
 

  return (
    <>
      <BrowserRouter>
      <Routes path='/'>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/login" element={<Login/>}></Route>
        <Route path="/register" element={<Register/>}></Route>
        <Route path="/admin/*" element={<ProtectedAdmin><Admin/></ProtectedAdmin>}></Route>
        <Route path="/user/*" element={<ProtectedRoute><Userhome/></ProtectedRoute>}></Route>
        <Route path="*" element={<h1>not found 404</h1>} ></Route>

        

<Route path="/how-to-borrow" element={<HowToBorrow />} />
<Route path="/how-to-repay" element={<HowToRepay />} />
<Route path="/faq" element={<FAQ />} />
<Route path="/about" element={<AboutUs />} />

        
        


      </Routes>
      </BrowserRouter>
       
    </>
  )
}

export default App
