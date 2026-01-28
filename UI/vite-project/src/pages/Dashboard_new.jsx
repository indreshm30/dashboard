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
  LayoutDashboard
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
  
  const navigate = useNavigate();
  const { manager_id } = useParams();
  const Manager_Id = Number(manager_id);

  useEffect(() => {
    async function fetchData() {
      try {
        const empRes = await fetch(`http://localhost:8080/api/managers/employee/${Manager_Id}`);
        if (empRes.ok) setData(await empRes.json());

        const manRes = await fetch(`http://localhost:8080/api/managers/${Manager_Id}`);
        if (manRes.ok) {
          const mData = await manRes.json();
          setManagerName(mData.managerName);
        }

        const revRes = await fetch(`http://localhost:8080/api/revenue/${Manager_Id}`);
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
                  <button className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-red-600">
                    <Trash2 size={18} /> Delete Employee
                  </button>
                  <button className="bg-yellow-500 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-yellow-600">
                    <SquarePen size={18} /> Modify Employee
                  </button>
                  <button className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-red-600">
                    <Trash2 size={18} /> Bulk Delete
                  </button>
                </div>

                <div className="border border-gray-200 rounded-lg overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 border-b font-bold text-gray-700">Name</th>
                        <th className="px-6 py-3 border-b font-bold text-gray-700">Department</th>
                        <th className="px-6 py-3 border-b font-bold text-gray-700">Project</th>
                        <th className="px-6 py-3 border-b font-bold text-gray-700">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.map((emp) => (
                        <tr key={emp.empId} className="hover:bg-gray-50">
                          <td className="px-6 py-4 border-b">{emp.empName}</td>
                          <td className="px-6 py-4 border-b">{emp.department?.deptName}</td>
                          <td className="px-6 py-4 border-b">{emp.project?.projectName}</td>
                          <td className="px-6 py-4 border-b">
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-bold">{emp.empStatus}</span>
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
    </div>
  );
};

export default Dashboard_new;