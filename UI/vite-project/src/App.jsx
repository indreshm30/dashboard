import { useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard_new";
import AddEmployee from "./pages/AddEmployee";
import BulkUpload from "./pages/BulkUpload";
import SetPerformance from "./pages/SetPerformance";
import ShowPli from "./pages/ShowPli";
import { BrowserRouter, Routes, Route } from "react-router";
import "./App.css";
import ShowEmployeePli from "./pages/ShowEmployeePli";
import ModifyPerformance from "./pages/ModifyPerformance";
import AddRevenue from "./pages/AddRevenue";
import Dashboard_new from "./pages/Dashboard_new";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard/:manager_id" element={<Dashboard_new />} />
          <Route path="/add-employee/:manager_id" element={<AddEmployee />} />
          <Route path="/bulk-upload/:manager_id" element={<BulkUpload />} />
          <Route
            path="/set-performance/:manager_id"
            element={<SetPerformance />}
          />
          <Route path="/show-pli/:manager_id" element={<ShowPli />} />
          <Route path="/show-employee-pli/:manager_id/:emp_id" element={<ShowEmployeePli/>}/>
          <Route path="/modify-performance/:manager_id" element={<ModifyPerformance/>}/>
          <Route path="/add-revenue/:manager_id" element={<AddRevenue/>}/>
        </Routes> 
      </BrowserRouter>
    </>
  );
}

export default App;
