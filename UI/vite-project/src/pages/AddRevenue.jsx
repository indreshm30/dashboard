import React from 'react'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft } from 'lucide-react'
const AddRevenue = () => {
  const navigate = useNavigate();
  const { manager_id } = useParams();
  const Manager_Id = Number(manager_id);
  const [employeeName, setEmployeeName] = useState("");
  const [employeeID, setEmployeeID] = useState("");
  const [revenueID, setRevenueID] = useState("");
  const [month, setMonth] = useState("");
  const [cost, setCost] = useState("");
  const [costCurrency, setCostCurrency] = useState("");
  const [revenue, setRevenue] = useState("");
  const [revenuCurrency, setRevenueCurrency] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
   const payload = {
  revenueId: revenueID, 
  empName: employeeName,
 
  month: month.length === 7 ? `${month}-01` : month, 
  cost: parseFloat(cost), 
  costCurrency: costCurrency,
  revenue: parseFloat(revenue),
  revenueCurrency: revenuCurrency, 
  employee: {
    
    empId: employeeID
  }
};

    console.log("sending payload:", payload);
    try {
      const response = await fetch("http://localhost:8081/api/revenue", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        navigate("/dashboard/" + Manager_Id);
        console.log("Revenue added successfully");
      }
      else if (!response.ok) {
        alert("Invalid data! Please check the details and try again.");
        const errText = await response.text();
        console.log("Error response text:", errText);
        throw new Error(errText);
      }
    } catch (e) {
      console.error(e);
    }
  };
  return (
    <div>
      <h1 className='bg-white flex items-center shadow-lg pl-40 text-3xl font-bold w-full h-15 gap-4'><ArrowLeft className='cursor-pointer' onClick={() => navigate("/dashboard/" + Manager_Id)} />Add Revenue</h1>
      <div className='flex items-center justify-center mt-5'>
        <form onSubmit={handleSubmit}>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
            <div className='flex flex-col gap-2'>
              <label className='font-semibold text-sm mt-2'>Employee Name</label>
              <input type="text" value={employeeName} placeholder="Enter employee name" onChange={(e) => setEmployeeName(e.target.value)} required
                className='border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100' />
            </div>

            <div className='flex flex-col gap-2'>
              <label className='font-semibold text-sm mt-2'>Employee ID</label>
              <input type="text" value={employeeID} placeholder="Enter employee ID" onChange={(e) => setEmployeeID(e.target.value)} required
                className='border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100' />
            </div>
            <div className='flex flex-col gap-2'>
              <label className='font-semibold text-sm mt-2'>Revenue ID</label>
              <input type="text" value={revenueID} placeholder="Enter Revenue ID" onChange={(e) => setRevenueID(e.target.value)} required
                className='border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100' />
            </div>
            <div className='flex flex-col gap-2'>
              <label className='font-semibold text-sm mt-2'>Month</label>
              <input type="text" value={month} placeholder="Enter Month" onChange={(e) => setMonth(e.target.value)} required
                className='border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100' />
            </div>
            <div className='flex flex-col gap-2'>
              <label className='font-semibold text-sm mt-2'>Cost</label>
              <input type="text" value={cost} placeholder="Enter Cost" onChange={(e) => setCost(e.target.value)} required
                className='border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100' />
            </div>
            <div className='flex flex-col gap-2'>
              <label className='font-semibold text-sm mt-2'>Cost_Currency</label>
              <input type="text" value={costCurrency} placeholder="Enter Cost Currency" onChange={(e) => setCostCurrency(e.target.value)} required
                className='border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100' />
            </div>
            <div className='flex flex-col gap-2'>
              <label className='font-semibold text-sm mt-2'>Revenue</label>
              <input type="text" value={revenue} placeholder="Enter Revenue" onChange={(e) => setRevenue(e.target.value)} required
                className='border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100' />
            </div>
            <div className='flex flex-col gap-2'>
              <label className='font-semibold text-sm mt-2'>Revenue Currency</label>
              <input type="text" value={revenuCurrency} placeholder="Set Revenue Currency" onChange={(e) => setRevenueCurrency(e.target.value)} required
                className='border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100' />
            </div>
          </div>
          <button type='submit' className="w-full bg-blue-500 text-white py-2 rounded-lg font-bold cursor-pointer mt-4">Add Revenue</button>
        </form>
      </div>
    </div>
  )
}

export default AddRevenue

