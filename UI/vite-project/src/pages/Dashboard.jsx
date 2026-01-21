import React, { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { Users, TrendingUp, ChartColumn, LogOut, Plus, Upload, Trash2, SquarePen } from 'lucide-react';
const Dashboard = () => {
    const [isManageEmployees, setIsManageEmployees] = useState(true);
    const [isManageRevenue, setIsManageRevenue] = useState(false);
    const [managerName, setManagerName] = useState("");
    const [deptCount, setDeptCount] = useState(0);
    const [empCount, setEmpCount] = useState(0);
    const [rev, setRev] = useState("");
    const [data, setData] = useState([]);
    const [deptRev, setDeptRev] = useState([]);
    const [MonthRev, setMonthRev] = useState([]);
    const navigate = useNavigate();
    const { manager_id } = useParams();
    const Manager_Id = Number(manager_id);
    const handleManageEmployees = () => {
        setIsManageEmployees(true);
        setIsManageRevenue(false);
    }
    const handleManageRevenue = () => {
        setIsManageEmployees(false);
        setIsManageRevenue(true);
    }
    const handleAddEmployee = () => {
        navigate("/add-employee/" + Manager_Id);
    }
    const handleBulkUpload = () => {
        navigate("/bulk-upload/" + Manager_Id);
    }
    const handleSetPerformance = () => {
        navigate("/set-performance/" + Manager_Id);
    }
    useEffect(() => {
        async function fetchEmployeeData() {
            try {
                const response = await fetch('http://localhost:8080/api/employees');
                if (!response.ok) {
                    throw new Error(response.statusText);
                }
                else {
                    const temp = await response.json();
                    setData(temp);
                    // setEmpCount(temp.length);
                }
            }
            catch (e) {
                console.error(e);
            }
        }
        fetchEmployeeData();
        async function fetchManagerData() {
            try {
                const response = await fetch('http://localhost:8080/api/managers/' + Manager_Id);
                if (!response.ok) {
                    throw new Error(response.statusText);
                }
                else {
                    const temp = await response.json();
                    setManagerName(temp.managerName);
                    console.log(temp.managerName);
                }
            }
            catch (e) {
                console.error(e);
            }
        }
        fetchManagerData();
        async function fetchDepartmentData() {
            try {
                const response = await fetch('http://localhost:8080/api/departments');
                if (!response.ok) {
                    throw new Error(response.statusText);
                }
                else {
                    const temp = await response.json();
                    // setDeptCount(temp.length);
                }
            }
            catch (e) {
                console.error(e);
            }
        }
        fetchDepartmentData();
        async function fetchRevenueData() {
            try {
                const response = await fetch('http://localhost:8080/api/revenue/'+Manager_Id);
                if (!response.ok) {
                    throw new Error(response.statusText);
                }
                else {
                    const temp = await response.json();
                    console.log('Revenue Data:', temp);
                    let totalRevenue = temp.totalRevenue;
                    const totalRevenueM = (totalRevenue / 1_000_000).toFixed(2);
                    setRev(`$${totalRevenueM}M`);
                    setEmpCount(temp.totalEmployees-1);
                    setDeptCount(temp.totalDepartments);
                    setDeptRev(temp.departmentRevenues);
                    setMonthRev(temp.monthlyRevenues);
                    // console.log(temp.departmentRevenues)
                }
            }
            catch (e) {
                console.error(e);
            }
        }
        fetchRevenueData();
        
        async function fetchRevenueDeptData() {
            try {
                const response = await fetch('http://localhost:8080/api/revenue/department');
                if (!response.ok) {
                    throw new Error(response.statusText);
                }
                else {
                    const temp = await response.json();
                    // setDeptRev(temp);
                    // console.log(temp);
                }
            }
            catch (e) {
                console.error(e);
            }
        }
        // fetchRevenueDeptData();
        async function fetchRevenueMonthData() {
            try {
                const response = await fetch('http://localhost:8080/api/revenue/by-month');
                if (!response.ok) {
                    throw new Error(response.statusText);
                }
                else {
                    const temp = await response.json();
                    // setMonthRev(temp);
                    // console.log(temp);
                }
            }
            catch (e) {
                console.error(e);
            }
        }
        // fetchRevenueMonthData();
    }, [])
    return (
        
        <div>
            <div className='flex items-center justify-between bg-white shadow-lg h-20'>
                <div>
                    <h2 className='flex gap-2 items-center pl-30  font-bold text-3xl'><Users className="w-8 h-8 bg-black text-white p-2 rounded" />
                        Employee Hub</h2></div>
                <div className="flex items-center justify-between gap-3 bg-white border border-gray-200 rounded-xl px-4 py-3 shadow-sm">
                    <div className="min-w-0">
                        <p className="text-xs text-gray-500">Welcome</p>
                        <p className="text-base sm:text-lg font-semibold text-gray-900 truncate">
                            {managerName}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition"
                        aria-label="Logout"
                        title="Logout"
                    >
                        <LogOut className="h-5 w-5" />
                        <span className="hidden sm:inline">Logout</span>
                    </button>
                </div>

            </div>
            <div className="w-full max-w-6xl mx-auto mt-10">
                <div className='grid grid-cols-1 md:grid-cols-3 gap-2 mt-10'>
                    <div className='flex justify-between bg-white shadow-lg w-full p-5'>
                        <div>
                            <h2 className='font-semibold'>Total Employees</h2>
                            <p className="text-2xl mt-1 font-bold"><h1>{empCount}</h1></p>
                            {/* <p className='mt-3'>12% increase from last month.</p> */}
                        </div>
                        <div><Users className="w-10 h-10 bg-slate-200 p-2 rounded" /></div>
                    </div>
                    <div className='flex justify-between bg-white shadow-lg w-full p-5'>
                        <div>
                            <h2 className='font-semibold'>Total Revenue</h2>
                            <p className="text-2xl mt-1 font-bold"><h1>{rev}</h1></p>
                            {/* <p className='mt-3'>8% increase from last month.</p> */}
                        </div>
                        <div><TrendingUp className="w-10 h-10 bg-slate-200 p-2 rounded" /></div>
                    </div>
                    <div className='flex justify-between bg-white shadow-lg w-full p-5'>
                        <div>
                            <h2 className='font-semibold'>Active Departments</h2>
                            <p className="text-2xl mt-1 font-bold"><h1>{deptCount}</h1></p>
                            {/* <p className='mt-3'>All departments active.</p> */}
                        </div>
                        <div><ChartColumn className="w-10 h-10 bg-slate-200 p-2 rounded" /></div>
                    </div>
                </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg mb-6">
                <div className='flex justify-around pt-4'>
                    <button className="text-xl font-semibold cursor-pointer hover:underline " onClick={handleManageEmployees}>Manage Employees</button>
                    <button className="text-xl font-semibold cursor-pointer hover:underline" onClick={handleManageRevenue}>Manage Revenue</button>
                </div>
                {isManageEmployees && (
                    <div>
                        <div className="flex gap-4 mt-4">
                            <button className="bg-green-500 text-white px-4 py-2 rounded-lg mb-4 cursor-pointer flex items-center gap-2" onClick={handleAddEmployee}><Plus /> Add Employee</button>
                            <button className="bg-yellow-500 text-white px-4 py-2 rounded-lg mb-4 cursor-pointer flex items-center gap-2" onClick={handleBulkUpload}><Upload />Bulk Upload</button>
                            <button className="bg-red-500 text-white px-4 py-2 rounded-lg mb-4 cursor-pointer  flex items-center gap-2"><Trash2 />Delete Employee</button>
                            <button className="bg-yellow-500 text-white px-4 py-2 rounded-lg mb-4 cursor-pointer  flex items-center gap-2"><SquarePen />Modify Employee</button>
                            <button className="bg-red-500 text-white px-4 py-2 rounded-lg mb-4 cursor-pointer  flex items-center gap-2"><Trash2 />Bulk Delete</button>
                        </div>
                        <table className="min-w-full mt-4">
                            <thead>
                                <tr>
                                    <th className="py-2  border">Name</th>
                                    <th className="py-2  border">Department</th>
                                    <th className="py-2  border">Project</th>
                                    <th className="py-2  border">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data
                                    ?.filter(emp => Number(emp.manager.managerId) === Number(Manager_Id))
                                    .map(emp => (
                                        <tr key={emp.empId}>
                                            <td className="py-2 px-4 border">{emp.empName}</td>
                                            <td className="py-2 px-4 border">{emp.department.deptName}</td>
                                            <td className="py-2 px-4 border">{emp.project.projectName}</td>
                                            <td className="py-2 px-4 border">{emp.empStatus}</td>
                                        </tr>
                                    ))}
                            </tbody>

                        </table>
                    </div>
                )}
                {isManageRevenue && (
                    <div>
                        <div className="flex gap-4 mt-4">
                            <button className="bg-blue-500 text-white px-4 py-2 rounded-lg mb-4 cursor-pointer flex items-center gap-2"><Plus />Add Revenue</button>
                            <button className="bg-yellow-500 text-white px-4 py-2 rounded-lg mb-4 cursor-pointer flex items-center gap-2"><Upload />Upload Review</button>
                            <button className="bg-red-500 text-white px-4 py-2 rounded-lg mb-4 cursor-pointer  flex items-center gap-2" onClick={handleSetPerformance}><Plus />Set Performance</button>
                        </div>
                        <table className="min-w-full mt-4">
                            <thead>
                                <tr>
                                    <th className="py-2 px-4 border">Revenue by Department</th>
                                    <th className="py-2 px-4 border">Monthly Growth</th>
                                </tr>
                            </thead>

                            <tbody>
                                {Array.from({ length: Math.max(deptRev.length ?? 0, MonthRev.length ?? 0) }).map((_, i) => {
                                    const d = deptRev?.[i];
                                    const m = MonthRev?.[i];


                                    const monthLabel = m?.month
                                        ? new Date(m.month).toLocaleString("en-US", { month: "short" })
                                        : "-";


                                    const prev = i > 0 ? MonthRev?.[i - 1]?.totalRevenue : null;
                                    const curr = m?.totalRevenue ?? null;

                                    let growthPct = null;
                                    if (prev != null && curr != null && Number(prev) !== 0) {
                                        growthPct = ((Number(curr) - Number(prev)) / Number(prev)) * 100;
                                    }


                                    const progressVal = growthPct == null ? 0 : Math.min(100, Math.round(growthPct));

                                    return (
                                        <tr key={`${d?.deptId ?? "dept"}-${m?.month ?? "month"}-${i}`}>

                                            <td className="py-2 px-4 border">
                                                <div className="flex justify-between">
                                                    <div>{d?.deptName ?? "-"}</div>
                                                    <div className="font-bold">
                                                        {d?.totalRevenue != null ? `$${Number(d.totalRevenue).toLocaleString()}` : "-"}
                                                    </div>
                                                </div>
                                            </td>


                                            <td className="py-2 px-4 border">
                                                <div className="flex justify-between">
                                                    <div>{monthLabel}</div>
                                                    <div>
                                                        {growthPct == null ? "-" : `${growthPct.toFixed(1)}%`}
                                                    </div>
                                                </div>

                                                

                                                <div className="w-full h-3 rounded-full bg-gray-200 overflow-hidden">
                                                    <div
                                                        className="h-full rounded-full"
                                                        style={{
                                                            width: `${Math.min(100, Math.abs(progressVal))}%`,
                                                            backgroundColor: progressVal < 0 ? "#f87171" : "#22c55e",
                                                        }}
                                                    />
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>

                    </div>
                )}
            </div>
        </div>
    )
}

export default Dashboard
