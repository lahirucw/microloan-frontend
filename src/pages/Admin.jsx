import React, { useState } from 'react'
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Shield, Wallet, Users, UserPlus, LogOut, Menu, X,ClipboardPlus } from 'lucide-react'
import Guarantor from '../adminpage/Guarantor'
import Loan from '../adminpage/Loan'

import Userdata from '../adminpage/User'
import Addadmin from '../adminpage/Addadmin'
import Dashboard from '../adminpage/Dashbord'
import Reports from '../adminpage/Report'
import Footer from '../components/Footer'



export default function Admin() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const location = useLocation()
  const navigate = useNavigate();
  
      function logout() {
        localStorage.removeItem("token");      
        localStorage.removeItem("user_id");       
        navigate("/");
      }

  const navItems = [
    { path: '/admin/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/admin/guarantor', label: 'Guarantor', icon: Shield },
    { path: '/admin/loan', label: 'Loan', icon: Wallet },
    { path: '/admin/users', label: 'Users', icon: Users },
    { path: '/admin/addadmin', label: 'Add Admin', icon: UserPlus },
    { path: '/admin/report', label: 'Report', icon: ClipboardPlus },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <div className='w-full h-screen bg-gradient-to-br from-slate-50 to-slate-100'>
      {/* Header */}
      <div className="w-full h-[80px] bg-white shadow-sm flex items-center justify-between px-6 relative z-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <img src="logo.png" alt="logo" className="h-12 w-auto object-contain"/>
        </div>
        <button 
          className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-2.5 rounded-xl hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-md hover:shadow-lg font-medium"
          onClick={logout}
        >
          <LogOut size={20} />
          <span>Log Out</span>
        </button>
      </div>

      <div className='w-full h-[calc(100vh-80px)] flex'>
        {/* Sidebar */}
        <div className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:relative h-[calc(100vh-80px)] w-[280px] bg-white shadow-xl transition-transform duration-300 ease-in-out z-20`}>
          <div className='h-full flex flex-col py-8 px-4'>
            <nav className='flex flex-col gap-2'>
              {navItems.map((item) => {
                const Icon = item.icon
                const active = isActive(item.path)
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 px-5 py-3.5 rounded-xl transition-all duration-300 group ${
                      active 
                        ? 'bg-gradient-to-r from-accent/70 to-accent/80 text-white shadow-lg shadow-blue-500/30' 
                        : 'text-slate-700 hover:bg-slate-100 hover:text-accent/80'
                    }`}
                  >
                    <Icon size={22} className={active ? '' : 'group-hover:scale-110 transition-transform'} />
                    <span className='font-medium text-lg'>{item.label}</span>
                  </Link>
                )
              })}
            </nav>
          </div>
        </div>

        {/* Overlay for mobile */}
        {isSidebarOpen && (
          <div 
            className="lg:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-10"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <div className='flex-1 overflow-auto'>
          <div className='p-8'>
            <div className='bg-white rounded-2xl shadow-lg p-8 min-h-[calc(100vh-176px)]'>
              <Routes>
                <Route path='/' element={
                  <Dashboard/>
                }/>
                <Route path='/guarantor' element={
                  <Guarantor/>
                }/>
                <Route path='/loan' element={
                  <Loan/>
                }/>
                <Route path='/users' element={
                  <Userdata/>
                }/>
                <Route path='/addadmin' element={
                  <Addadmin/>
                }/>
                <Route path='/report' element={
                  <Reports/>
                }/>
              </Routes>
            </div>
          </div>
        </div>
      </div>

        
    </div>
  )
}