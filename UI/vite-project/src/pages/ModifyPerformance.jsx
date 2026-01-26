import React from 'react'
import { useState,useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft } from 'lucide-react';
const ModifyPerformance = () => {
    const navigate=useNavigate();
    const { manager_id } = useParams();
    const Manager_Id = Number(manager_id);
    const [quarter, setQuarter] = useState("");
     const [empIdData, setEmpIdData] = useState([]);
     const [empId, setEmpId] = useState("");
     const [kpidata,setKPIData]=useState([]);
     useEffect(() => {
         if (!Manager_Id || isNaN(Manager_Id)) {
           console.warn("Manager_Id is not valid:", Manager_Id);
           return;
         }
         const fetchEmpId = async () => {
           try {
             // console.log("Fetching EmpIds for Manager ID:", Manager_Id);
             const response = await fetch(
               `http://localhost:8080/api/pli/existing_empIds/${Manager_Id}`,
               {
                 method: "GET",
                 headers: {
                   "Content-Type": "application/json",
                 },
               },
             );
             // console.log("Response status:", response.status, response.statusText);
             if (!response.ok) {
               const errText = await response.text();
               console.error("Error response text:", errText);
               throw new Error(
                 errText || `HTTP ${response.status}: ${response.statusText}`,
               );
             }
             const data = await response.json();
             console.log("EmpIDs received:", data);
             if (data && typeof data === "object") {
               setEmpIdData(data);
             } else {
               console.warn("Unexpected data format:", data);
               setEmpIdData(null);
             }
           } catch (e) {
             console.error("Error fetching PLI:", e);
             setEmpIdData(null);
           }
         };
         fetchEmpId();

       }, [Manager_Id]);
      const handleChange = async (e) => {
  const newEmpId = e.target.value;
  setEmpId(newEmpId);

  if (!Manager_Id || isNaN(Number(Manager_Id))) {
    console.warn("Manager_Id is not valid:", Manager_Id);
    return;
  }

  try {
    const response = await fetch(
      `http://localhost:8080/api/kpis/employee/${newEmpId}`,
      {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      console.error("Error response text:", errText);
      throw new Error(errText || `HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    console.log("KPI received:", data);

    if (data && typeof data === "object") setKPIData(data);
    else {
      console.warn("Unexpected data format:", data);
      setKPIData(null);
    }
  } catch (err) {
    console.error("Error fetching KPI:", err);
    setKPIData(null);
  }
};

  return (
    <div>
       <h1 className="bg-white flex items-center shadow-lg pl-40 text-3xl font-bold w-full h-15 gap-4">
        <ArrowLeft
          className="cursor-pointer"
          onClick={() => navigate("/dashboard/" + Manager_Id)}
        />
        Modify Performance
      </h1>
      <div className="flex flex-col items-center justify-center mt-5">
        <form className="w-full max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="flex flex-col gap-2">
              <label className="font-semibold text-sm mt-2">Quarter</label>
              <select
                value={quarter}
                onChange={(e) => setQuarter(e.target.value)}
                required
                className="border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100"
              >
                <option value="" disabled>
                  Select quarter
                </option>
                <option value="Q1_2025">Q1_2025</option>
                <option value="Q2_2025">Q2_2025</option>
                <option value="Q3_2025">Q3_2025</option>
                <option value="Q4_2025">Q4_2025</option>
              </select>
            </div>
             <div className="flex flex-col gap-2">
              <label className="font-semibold text-sm mt-2">Emp_ID</label>
              <select
                value={empId}
                onChange={handleChange}
                required
                className="border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100"
              >
                <option value="" disabled>
                  Select Employee Id
                </option>

                {empIdData.map((id) => (
                  <option key={id} value={id}>
                    {id}
                  </option>
                ))}
              </select>
            </div>
            </div>
            </form>
            </div>
    </div>
  )
}

export default ModifyPerformance
