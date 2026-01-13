import React, { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { Users, TrendingUp, ChartColumn, LogOut, Plus, Upload, Trash2, SquarePen } from 'lucide-react';
const Dashboard = () => {
    const [isManageEmployees, setIsManageEmployees] = useState(true);
    const [isManageRevenue, setIsManageRevenue] = useState(false);
    const [managerName, setManagerName] = useState("");
    const [data, setData] = useState([]);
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
    useEffect(() => {
        async function fetchData() {
            try {
                const response = await fetch('http://localhost:8080/api/employees');
                if (!response.ok) {
                    throw new Error(response.statusText);
                }
                else {
                    const temp = await response.json();
                    setData(temp);
                }
            }
            catch (e) {
                console.error(e);
            }
        }
        fetchData();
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
                            <p className="text-2xl mt-1 font-bold"><h1>145</h1></p>
                            <p className='mt-3'>12% increase from last month.</p>
                        </div>
                        <div><Users className="w-10 h-10 bg-slate-200 p-2 rounded" /></div>
                    </div>
                    <div className='flex justify-between bg-white shadow-lg w-full p-5'>
                        <div>
                            <h2 className='font-semibold'>Total Revenue</h2>
                            <p className="text-2xl mt-1 font-bold"><h1>$2.4M</h1></p>
                            <p className='mt-3'>8% increase from last month.</p>
                        </div>
                        <div><TrendingUp className="w-10 h-10 bg-slate-200 p-2 rounded" /></div>
                    </div>
                    <div className='flex justify-between bg-white shadow-lg w-full p-5'>
                        <div>
                            <h2 className='font-semibold'>Active Departments</h2>
                            <p className="text-2xl mt-1 font-bold"><h1>8</h1></p>
                            <p className='mt-3'>All departments active.</p>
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
                        </div>
                        <table className="min-w-full mt-4">
                            <thead>
                                <tr>
                                    <th className="py-2 px-4 border">Revenue by Department</th>
                                    <th className="py-2 px-4 border">Monthly Growth</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="py-2 px-4 border">
                                        <div className='flex justify-between'>
                                            <div> Sales</div>
                                            <div className='font-bold'>$850K </div>
                                        </div>
                                    </td>
                                    <td className='py-2 px-4 border'>
                                        <div className='flex justify-between'>
                                            <div>Oct</div>
                                            <div>75%</div>
                                        </div>
                                        <progress value="70" max="100" className='rounded-full w-full'
                                            style={{
                                                appearance: 'none',
                                                borderRadius: '9999px',
                                            }}
                                        >75%</progress>
                                    </td>
                                </tr>
                                <tr>
                                    <td className="py-2 px-4 border">
                                        <div className='flex justify-between'>
                                            <div>Services</div>
                                            <div className='font-bold'>$920K </div>
                                        </div>
                                    </td>
                                    <td className='py-2 px-4 border'>
                                        <div className='flex justify-between'>
                                            <div>Nov</div>
                                            <div>85%</div>
                                        </div>
                                        <progress value="85" max="100" className='rounded-full w-full'
                                            style={{
                                                appearance: 'none',
                                                borderRadius: '9999px',
                                            }}
                                        >85%</progress>
                                    </td>
                                </tr>
                                <tr>
                                    <td className="py-2 px-4 border">
                                        <div className='flex justify-between'>
                                            <div>Products</div>
                                            <div className='font-bold'>$630K </div>
                                        </div>
                                    </td>
                                    <td className='py-2 px-4 border'>
                                        <div className='flex justify-between'>
                                            <div>Dec</div>
                                            <div>92%</div>
                                        </div>
                                        <progress value="92" max="100" className='rounded-full w-full'
                                            style={{
                                                appearance: 'none',
                                                borderRadius: '9999px',
                                            }}
                                        >92%</progress>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Dashboard
