import React, { useEffect } from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft } from "lucide-react";
const ShowEmployeePli = () => {
  const navigate = useNavigate();
  const { manager_id, emp_id } = useParams();
  const Manager_Id = Number(manager_id);
  const Employee_Id = Number(emp_id);
  const [empName, setempName] = useState("");
  const [pliData,setPLIData]=useState([]);
  const[managerName,setManagerName]=useState("");
  useEffect(()=>{
  const getEmpName = async () => {
    try {
      const response = await fetch(
        `http://localhost:8081/api/employees/name/${Employee_Id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      if (!response.ok) {
        const errText = await response.text();
        console.error("Error response text:", errText);
        setPliError(
          errText || `HTTP ${response.status}: ${response.statusText}`,
        );
        throw new Error(
          errText || `HTTP ${response.status}: ${response.statusText}`,
        );
      }
      const data = await response.text();
      setempName(data);
      // console.log(data);
    } catch (e) {
      console.error("Error fetching PLI:", e);
    }
  };
  getEmpName();
  const getManagerName = async () => {
    try {
      const response = await fetch(
        `http://localhost:8081/api/managers/${Manager_Id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      if (!response.ok) {
        const errText = await response.text();
        console.error("Error response text:", errText);
        setPliError(
          errText || `HTTP ${response.status}: ${response.statusText}`,
        );
        throw new Error(
          errText || `HTTP ${response.status}: ${response.statusText}`,
        );
      }
      const data = await response.json();
      setManagerName(data['managerName']);
    } catch (e) {
      console.error("Error fetching PLI:", e);
    }
  };
  getManagerName();
  const getPLIData = async () =>{
    try {
      const response = await fetch(
        `http://localhost:8081/api/pli/employee/${Employee_Id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      if (!response.ok) {
        const errText = await response.text();
        console.error("Error response text:", errText);
        throw new Error(
          errText || `HTTP ${response.status}: ${response.statusText}`,
        );
      }
      const data = await response.json();
      setPLIData(data);
      console.log(data);
    } catch (e) {
      console.error("Error fetching PLI Data:", e);
    }
  }
  getPLIData();
},[]);
  return (
    <div>
     <h1 className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-gray-200 px-6 py-4 flex items-center justify-between">
  <div className="flex items-center gap-3">
    <button
      onClick={() => navigate(`/show-pli/${Manager_Id}`)}
      className="p-2 rounded-full hover:bg-gray-100 active:scale-95 transition"
      aria-label="Back"
      title="Back"
    >
      <ArrowLeft className="h-5 w-5" />
    </button>

    <div className="flex flex-col leading-tight">
      <span className="text-xl font-semibold text-gray-900">PLI Details</span>
      <span className="text-sm text-gray-500">
        Employee performance snapshot
      </span>
    </div>
  </div>

  <div className="flex flex-col items-end gap-2 sm:flex-row sm:items-center">
 
    <div className="flex flex-col gap-2">
      <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-sm">
        Emp ID: <span className="font-semibold text-gray-900">{Employee_Id}</span>
      </span>
      <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-sm">
        Name: <span className="font-semibold text-gray-900">{empName}</span>
      </span>
    </div>

  
    <div className="flex flex-col gap-2">
      <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 text-sm">
        Manager ID: <span className="font-semibold text-blue-900">{Manager_Id}</span>
      </span>
      <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 text-sm">
        Manager: <span className="font-semibold text-blue-900">{managerName || "N/A"}</span>
      </span>
    </div>
  </div>
</h1>
     <table className="min-w-full border border-gray-300">
  <thead>
    <tr className="bg-gray-100">
      <th className="border border-gray-300 px-4 py-2 text-left">KPI</th>
      <th className="border border-gray-300 px-4 py-2 text-right">Eligible</th>
      <th className="border border-gray-300 px-4 py-2 text-right">Payable</th>
    </tr>
  </thead>

  <tbody>
    {Object.entries(pliData)
      .filter(([kpi]) => kpi !== "total")
      .map(([kpi, vals]) => (
        <tr key={kpi}>
          <td className="border border-gray-300 px-4 py-2">{kpi}</td>
          <td className="border border-gray-300 px-4 py-2 text-right">
            {vals.eligibleAmount.toLocaleString("en-US")}
          </td>
          <td className="border border-gray-300 px-4 py-2 text-right">
            {vals.payableAmount.toLocaleString("en-US")}
          </td>
        </tr>
      ))}

    
    {"total" in pliData && (
      <tr>
        <td className="border border-gray-300 px-4 py-2 font-semibold">Total</td>
        <td className="border border-gray-300 px-4 py-2 text-right font-semibold">
          {pliData.total.eligibleAmount.toLocaleString("en-US")}
        </td>
        <td className="border border-gray-300 px-4 py-2 text-right font-semibold">
          {pliData.total.payableAmount.toLocaleString("en-US")}
        </td>
      </tr>
    )}
  </tbody>
</table>

    </div>
  );
};

export default ShowEmployeePli;

