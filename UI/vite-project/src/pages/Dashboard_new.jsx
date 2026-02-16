import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  Users,
  TrendingUp,
  ChartColumn,
  LogOut,
  Plus,
  Upload,
  Trash2,
  SquarePen,
  Eye,
  X,
} from "lucide-react";

const Dashboard_new = () => {
  const [isManageEmployees, setIsManageEmployees] = useState(true);
  const [isManageRevenue, setIsManageRevenue] = useState(false);
  const [managerName, setManagerName] = useState("");
  const [deptCount, setDeptCount] = useState(0);
  const [empCount, setEmpCount] = useState(0);
  const [rev, setRev] = useState("");
  const [data, setData] = useState([]);
  const [deptRev, setDeptRev] = useState([]);
  const [MonthRev, setMonthRev] = useState([]);
  
  // Modal states
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showModifyModal, setShowModifyModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [modifyFormData, setModifyFormData] = useState({});
  
  const navigate = useNavigate();
  const { manager_id } = useParams();
  const Manager_Id = Number(manager_id);

  const fetchEmployees = async () => {
    try {
      const empRes = await fetch(`http://localhost:8081/api/managers/employee/${Manager_Id}`);
      if (empRes.ok) setData(await empRes.json());
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    async function fetchData() {
      try {
        await fetchEmployees();

        const manRes = await fetch(`http://localhost:8081/api/managers/${Manager_Id}`);
        if (manRes.ok) {
          const mData = await manRes.json();
          setManagerName(mData.managerName);
        }

        const revRes = await fetch(`http://localhost:8081/api/revenue/${Manager_Id}`);
        if (revRes.ok) {
          const rData = await revRes.json();
          setRev(`$${(rData.totalRevenue / 1_000_000).toFixed(2)}M`);
          setEmpCount(rData.totalEmployees - 1);
          setDeptCount(rData.totalDepartments);
          setDeptRev(rData.departmentRevenues || []);
          setMonthRev(rData.monthlyRevenues || []);
        }
      } catch (e) {
        console.error(e);
      }
    }
    fetchData();
  }, [Manager_Id]);

  // Delete Employee Handler
  const handleDeleteEmployee = async () => {
    if (!selectedEmployee) return;
    
    try {
      const response = await fetch(`http://localhost:8081/api/employees/${selectedEmployee.empId}`, {
        method: 'DELETE',
      });

      if (response.ok || response.status === 204) {
        alert(`Employee ${selectedEmployee.empName} deleted successfully!`);
        setShowDeleteModal(false);
        setSelectedEmployee(null);
        await fetchEmployees();
      } else {
        throw new Error('Failed to delete employee');
      }
    } catch (error) {
      console.error(error);
      alert('Error deleting employee. Please try again.');
    }
  };

  // Modify Employee Handler
  const handleModifyEmployee = async (e) => {
    e.preventDefault();
    if (!selectedEmployee) return;

    try {
      const payload = {
        empName: modifyFormData.empName,
        grade: modifyFormData.grade,
        employmentType: modifyFormData.employmentType,
        baseCtc: modifyFormData.baseCtc ? Number(modifyFormData.baseCtc) : undefined,
        fixedPay: modifyFormData.fixedPay ? Number(modifyFormData.fixedPay) : undefined,
        variablePay: modifyFormData.variablePay ? Number(modifyFormData.variablePay) : undefined,
        empStatus: modifyFormData.empStatus,
        email: modifyFormData.email,
        phone: modifyFormData.phone,
        location: modifyFormData.location,
        department: modifyFormData.deptId ? { deptId: Number(modifyFormData.deptId) } : undefined,
        project: modifyFormData.projectId ? { projectId: Number(modifyFormData.projectId) } : undefined,
        changedBy: `Manager-${Manager_Id}`,
      };

      // Remove undefined values
      Object.keys(payload).forEach(key => payload[key] === undefined && delete payload[key]);

      const response = await fetch(`http://localhost:8081/api/employees/${selectedEmployee.empId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        alert(`Employee ${selectedEmployee.empName} updated successfully!`);
        setShowModifyModal(false);
        setSelectedEmployee(null);
        setModifyFormData({});
        await fetchEmployees();
      } else {
        throw new Error('Failed to update employee');
      }
    } catch (error) {
      console.error(error);
      alert('Error updating employee. Please try again.');
    }
  };

  const openDeleteModal = (emp) => {
    setSelectedEmployee(emp);
    setShowDeleteModal(true);
  };

  const openModifyModal = (emp) => {
    setSelectedEmployee(emp);
    setModifyFormData({
      empName: emp.empName || '',
      grade: emp.grade || '',
      employmentType: emp.employmentType || '',
      baseCtc: emp.baseCtc || '',
      fixedPay: emp.fixedPay || '',
      variablePay: emp.variablePay || '',
      empStatus: emp.empStatus || '',
      email: emp.email || '',
      phone: emp.phone || '',
      location: emp.location || '',
      deptId: emp.department?.deptId || '',
      projectId: emp.project?.projectId || '',
    });
    setShowModifyModal(true);
  };


  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-black p-2 rounded">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Employee Hub</h1>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right hidden sm:block">
              <p className="text-xs text-gray-500 uppercase">Welcome</p>
              <p className="text-sm font-semibold text-gray-900">{managerName}</p>
            </div>
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2 border border-gray-200 bg-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Employees</p>
              <h3 className="text-2xl font-bold">{empCount}</h3>
            </div>
            <Users className="w-10 h-10 bg-gray-100 p-2 rounded-lg text-gray-600" />
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Revenue</p>
              <h3 className="text-2xl font-bold">{rev}</h3>
            </div>
            <TrendingUp className="w-10 h-10 bg-gray-100 p-2 rounded-lg text-gray-600" />
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Active Departments</p>
              <h3 className="text-2xl font-bold">{deptCount}</h3>
            </div>
            <ChartColumn className="w-10 h-10 bg-gray-100 p-2 rounded-lg text-gray-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="flex border-b">
            <button
              onClick={() => { setIsManageEmployees(true); setIsManageRevenue(false); }}
              className={`flex-1 py-4 text-sm font-bold transition-all ${isManageEmployees ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50/50" : "text-gray-500 hover:bg-gray-50"}`}
            >
              Manage Employees
            </button>
            <button
              onClick={() => { setIsManageEmployees(false); setIsManageRevenue(true); }}
              className={`flex-1 py-4 text-sm font-bold transition-all ${isManageRevenue ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50/50" : "text-gray-500 hover:bg-gray-50"}`}
            >
              Manage Revenue
            </button>
          </div>

          <div className="p-6">
            {isManageEmployees && (
              <div className="overflow-hidden">
                <div className="flex flex-wrap gap-3 mb-6">
                  <button onClick={() => navigate("/add-employee/"+Manager_Id)} className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-green-700">
                    <Plus size={18} /> Add Employee
                  </button>
                  <button onClick={() => navigate("/bulk-upload/"+Manager_Id)} className="bg-yellow-500 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-yellow-600">
                    <Upload size={18} /> Bulk Upload
                  </button>
                </div>

                <div className="border border-gray-200 rounded-lg overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 border-b font-bold text-gray-700">Employee ID</th>
                        <th className="px-6 py-3 border-b font-bold text-gray-700">Name</th>
                        <th className="px-6 py-3 border-b font-bold text-gray-700">Department</th>
                        <th className="px-6 py-3 border-b font-bold text-gray-700">Project</th>
                        <th className="px-6 py-3 border-b font-bold text-gray-700">Status</th>
                        <th className="px-6 py-3 border-b font-bold text-gray-700 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.map((emp) => (
                        <tr key={emp.empId} className="hover:bg-gray-50">
                          <td className="px-6 py-4 border-b font-mono text-sm">{emp.empId}</td>
                          <td className="px-6 py-4 border-b">{emp.empName}</td>
                          <td className="px-6 py-4 border-b">{emp.department?.deptName}</td>
                          <td className="px-6 py-4 border-b">{emp.project?.projectName}</td>
                          <td className="px-6 py-4 border-b">
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-bold">{emp.empStatus}</span>
                          </td>
                          <td className="px-6 py-4 border-b">
                            <div className="flex gap-2 justify-center">
                              <button
                                onClick={() => openModifyModal(emp)}
                                className="bg-yellow-500 text-white p-2 rounded hover:bg-yellow-600 transition"
                                title="Modify Employee"
                              >
                                <SquarePen size={16} />
                              </button>
                              <button
                                onClick={() => openDeleteModal(emp)}
                                className="bg-red-500 text-white p-2 rounded hover:bg-red-600 transition"
                                title="Delete Employee"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {isManageRevenue && (
              <div className="overflow-hidden">
                <div className="flex flex-wrap gap-3 mb-6">
                  <button onClick={() => navigate("/add-revenue/"+Manager_Id)} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-blue-700">
                    <Plus size={18} /> Add Revenue
                  </button>
                  <button className="bg-yellow-500 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-yellow-600">
                    <Upload size={18} /> Upload Review
                  </button>
                  <button onClick={() => navigate("/set-performance/"+Manager_Id)} className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-red-600">
                    <Plus size={18} /> Set Performance
                  </button>
                  <button onClick={() => navigate("/show-pli/"+Manager_Id)} className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-blue-600">
                    <Eye size={18} /> Show PLI
                  </button>
                  <button onClick={() => navigate("/modify-performance/"+Manager_Id)} className="bg-yellow-500 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-yellow-600">
                    <SquarePen size={18} /> Modify Performance
                  </button>
                </div>

                <div className="border border-gray-200 rounded-lg">
                  <table className="w-full text-left">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 border-b font-bold text-gray-700">Revenue by Department</th>
                        <th className="px-6 py-3 border-b font-bold text-gray-700">Monthly Growth</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Array.from({ length: Math.max(deptRev.length ?? 0, MonthRev.length ?? 0) }).map((_, i) => {
                        const d = deptRev?.[i];
                        const m = MonthRev?.[i];
                        const prev = i > 0 ? MonthRev?.[i - 1]?.totalRevenue : null;
                        const curr = m?.totalRevenue ?? null;
                        let growthPct = (prev != null && curr != null && Number(prev) !== 0) ? ((Number(curr) - Number(prev)) / Number(prev)) * 100 : null;

                        return (
                          <tr key={i} className="hover:bg-gray-50">
                            <td className="px-6 py-4 border-b">
                              <div className="flex justify-between">
                                <span>{d?.deptName ?? "-"}</span>
                                <span className="font-bold">{d?.totalRevenue != null ? `$${Number(d.totalRevenue).toLocaleString()}` : "-"}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 border-b">
                              <div className="flex justify-between mb-2">
                                <span>{m?.month ? new Date(m.month).toLocaleString("en-US", { month: "short" }) : "-"}</span>
                                <span className="font-bold">{growthPct == null ? "-" : `${growthPct.toFixed(1)}%`}</span>
                              </div>
                              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                  className="h-full transition-all duration-500"
                                  style={{ 
                                    width: `${Math.min(100, Math.abs(growthPct ?? 0))}%`,
                                    backgroundColor: (growthPct ?? 0) < 0 ? "#ef4444" : "#22c55e"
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
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Delete Employee Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">Delete Employee</h2>
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setSelectedEmployee(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="mb-6">
              <p className="text-gray-600 mb-4">Are you sure you want to delete this employee?</p>
              {selectedEmployee && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Employee ID: <span className="font-semibold text-gray-900">{selectedEmployee.empId}</span></p>
                  <p className="text-sm text-gray-600">Name: <span className="font-semibold text-gray-900">{selectedEmployee.empName}</span></p>
                  <p className="text-sm text-gray-600">Department: <span className="font-semibold text-gray-900">{selectedEmployee.department?.deptName}</span></p>
                </div>
              )}
              <p className="text-red-600 text-sm mt-4 font-semibold">⚠️ This action cannot be undone!</p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setSelectedEmployee(null);
                }}
                className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteEmployee}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modify Employee Modal */}
      {showModifyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl p-6 m-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4 sticky top-0 bg-white pb-4 border-b">
              <h2 className="text-xl font-bold text-gray-900">Modify Employee</h2>
              <button
                onClick={() => {
                  setShowModifyModal(false);
                  setSelectedEmployee(null);
                  setModifyFormData({});
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleModifyEmployee}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Employee Name</label>
                  <input
                    type="text"
                    value={modifyFormData.empName}
                    onChange={(e) => setModifyFormData({...modifyFormData, empName: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Grade</label>
                  <input
                    type="text"
                    value={modifyFormData.grade}
                    onChange={(e) => setModifyFormData({...modifyFormData, grade: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Employment Type</label>
                  <input
                    type="text"
                    value={modifyFormData.employmentType}
                    onChange={(e) => setModifyFormData({...modifyFormData, employmentType: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Base CTC</label>
                  <input
                    type="number"
                    value={modifyFormData.baseCtc}
                    onChange={(e) => setModifyFormData({...modifyFormData, baseCtc: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Fixed Pay</label>
                  <input
                    type="number"
                    value={modifyFormData.fixedPay}
                    onChange={(e) => setModifyFormData({...modifyFormData, fixedPay: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Variable Pay</label>
                  <input
                    type="number"
                    value={modifyFormData.variablePay}
                    onChange={(e) => setModifyFormData({...modifyFormData, variablePay: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Employee Status</label>
                  <input
                    type="text"
                    value={modifyFormData.empStatus}
                    onChange={(e) => setModifyFormData({...modifyFormData, empStatus: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={modifyFormData.email}
                    onChange={(e) => setModifyFormData({...modifyFormData, email: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                  <input
                    type="text"
                    value={modifyFormData.phone}
                    onChange={(e) => setModifyFormData({...modifyFormData, phone: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    value={modifyFormData.location}
                    onChange={(e) => setModifyFormData({...modifyFormData, location: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Department ID</label>
                  <input
                    type="number"
                    value={modifyFormData.deptId}
                    onChange={(e) => setModifyFormData({...modifyFormData, deptId: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Project ID</label>
                  <input
                    type="number"
                    value={modifyFormData.projectId}
                    onChange={(e) => setModifyFormData({...modifyFormData, projectId: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="flex gap-3 sticky bottom-0 bg-white pt-4 border-t">
                <button
                  type="button"
                  onClick={() => {
                    setShowModifyModal(false);
                    setSelectedEmployee(null);
                    setModifyFormData({});
                  }}
                  className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Update Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard_new;

