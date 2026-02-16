import React from 'react'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft } from 'lucide-react'
const AddEmployee = () => {
  const navigate = useNavigate();
  const { manager_id } = useParams();
  const Manager_Id = Number(manager_id);
  const [employeeName, setEmployeeName] = useState("");
  const [employeeID, setEmployeeID] = useState("");
  const [Grade, setGrade] = useState("");
  const [employmentType, setEmploymentType] = useState("");
  const [ctc, setCtc] = useState("");
  const [fixedPay, setFixedPay] = useState("");
  const [variablePay, setVariablePay] = useState("");
  const [empStatus, setEmpStatus] = useState("");
  const [email, setEmail] = useState("");
  const [deptId, setDeptId] = useState("");
  const [projectId, setProjectId] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      empId: Number(employeeID),
      empName: employeeName,
      grade: Grade,
      employmentType,
      baseCtc: Number(ctc),
      fixedPay: Number(fixedPay),
      variablePay: Number(variablePay),
      empStatus,
      email,

      department: { deptId: Number(deptId) },
      project: { projectId: Number(projectId) },
      manager: { managerId: Number(Manager_Id) },

      changedBy: `Manager-${Manager_Id}`
    };

    console.log("sending payload:", payload);
    try {
      const response = await fetch("http://localhost:8081/api/employees", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        navigate("/dashboard/" + Manager_Id);
        console.log("Employee added successfully");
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
      <h1 className='bg-white flex items-center shadow-lg pl-40 text-3xl font-bold w-full h-15 gap-4'><ArrowLeft className='cursor-pointer' onClick={() => navigate("/dashboard/" + Manager_Id)} />Add New Employee</h1>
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
              <label className='font-semibold text-sm mt-2'>Grade</label>
              <input type="text" value={Grade} placeholder="Select Grade" onChange={(e) => setGrade(e.target.value)} required
                className='border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100' />
            </div>
            <div className='flex flex-col gap-2'>
              <label className='font-semibold text-sm mt-2'>Employment Type</label>
              <input type="text" value={employmentType} placeholder="Enter Employment Type" onChange={(e) => setEmploymentType(e.target.value)} required
                className='border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100' />
            </div>
            <div className='flex flex-col gap-2'>
              <label className='font-semibold text-sm mt-2'>CTC</label>
              <input type="text" value={ctc} placeholder="Enter CTC amount" onChange={(e) => setCtc(e.target.value)} required
                className='border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100' />
            </div>
            <div className='flex flex-col gap-2'>
              <label className='font-semibold text-sm mt-2'>Fixed Pay</label>
              <input type="text" value={fixedPay} placeholder="Enter Fixed Pay" onChange={(e) => setFixedPay(e.target.value)} required
                className='border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100' />
            </div>
            <div className='flex flex-col gap-2'>
              <label className='font-semibold text-sm mt-2'>Variable Pay</label>
              <input type="text" value={variablePay} placeholder="Enter Variable Pay" onChange={(e) => setVariablePay(e.target.value)} required
                className='border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100' />
            </div>
            <div className='flex flex-col gap-2'>
              <label className='font-semibold text-sm mt-2'>Employee Status</label>
              <input type="text" value={empStatus} placeholder="Set Employee Status" onChange={(e) => setEmpStatus(e.target.value)} required
                className='border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100' />
            </div>
            <div className='flex flex-col gap-2'>
              <label className='font-semibold text-sm mt-2'>Email</label>
              <input type="text" value={email} placeholder="Enter Email" onChange={(e) => setEmail(e.target.value)} required
                className='border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100' />
            </div>
            <div className='flex flex-col gap-2'>
              <label className='font-semibold text-sm mt-2'>Department Id</label>
              <input type="text" value={deptId} placeholder="Enter Department Id" onChange={(e) => setDeptId(e.target.value)} required
                className='border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100' />
            </div>
            <div className='flex flex-col gap-2'>
              <label className='font-semibold text-sm mt-2'>Project Id</label>
              <input type="text" value={projectId} placeholder="Enter Project Id" onChange={(e) => setProjectId(e.target.value)} required
                className='border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100' />
            </div>
          </div>
          <button type='submit' className="w-full bg-blue-500 text-white py-2 rounded-lg font-bold cursor-pointer mt-4">Add Employee</button>
        </form>
      </div>
    </div>
  )
}

export default AddEmployee

