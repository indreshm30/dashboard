import { useState } from 'react'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AddEmployee from './pages/AddEmployee'
import BulkUpload from './pages/BulkUpload'
import SetPerformance from './pages/SetPerformance'
import { BrowserRouter,Routes,Route } from "react-router";
import './App.css'

function App() {
   

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard/:manager_id" element={<Dashboard />} />
      <Route path="/add-employee/:manager_id" element={<AddEmployee />} />
      <Route path="/bulk-upload/:manager_id" element={<BulkUpload />} />
       <Route path="/set-performance/:manager_id" element={<SetPerformance />} />
    </Routes>
       </BrowserRouter>
    </>
  )
}

export default App
