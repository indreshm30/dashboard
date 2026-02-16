import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft } from "lucide-react";

const ModifyPerformance = () => {
  const navigate = useNavigate();
  const { manager_id } = useParams();
  const Manager_Id = Number(manager_id);

  const [quarter, setQuarter] = useState("");
  const [empIdData, setEmpIdData] = useState([]);
  const [empId, setEmpId] = useState("");

 
  const [kpis, setKpis] = useState([]);
  const [loadingEmpIds, setLoadingEmpIds] = useState(false);
  const [loadingKpis, setLoadingKpis] = useState(false);

  
  useEffect(() => {
    if (!Manager_Id || isNaN(Manager_Id)) {
      console.warn("Manager_Id is not valid:", Manager_Id);
      return;
    }

    const fetchEmpId = async () => {
      setLoadingEmpIds(true);
      try {
        const response = await fetch(
          `http://localhost:8081/api/pli/existing_empIds/${Manager_Id}`,
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
          }
        );

        if (!response.ok) {
          const errText = await response.text();
          throw new Error(errText || `HTTP ${response.status}`);
        }

        const data = await response.json();
        console.log("EmpIDs received:", data);

        if (Array.isArray(data)) setEmpIdData(data);
        else {
          console.warn("Unexpected empIdData format:", data);
          setEmpIdData([]);
        }
      } catch (e) {
        console.error("Error fetching EmpIds:", e);
        setEmpIdData([]);
      } finally {
        setLoadingEmpIds(false);
      }
    };

    fetchEmpId();
  }, [Manager_Id]);

  useEffect(() => {
    if (!empId || !quarter) {
      setKpis([]);
      return;
    }

    const fetchKpis = async () => {
      setLoadingKpis(true);
      try {
      
        const response = await fetch(
          `http://localhost:8081/api/kpis/employee/${empId}`,
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
          }
        );

        if (!response.ok) {
          const errText = await response.text();
          throw new Error(errText || `HTTP ${response.status}`);
        }

        const data = await response.json();
        console.log("KPI received:", data);

        const rows = Array.isArray(data) ? data : [];
        const filtered = rows.filter((r) => r.quarter === quarter);

       
        setKpis(
          filtered.map((r) => ({
            empId: r.empId,
            quarter: r.quarter,
            kpiName: r.kpiName,

            threshold: r.threshold ?? "",
            target: r.target ?? "",
            achieved: r.achieved ?? "",
           weightage: (r.weightage != null) ? (r.weightage * 100) : "",
          }))
        );
      } catch (err) {
        console.error("Error fetching KPI:", err);
        setKpis([]);
      } finally {
        setLoadingKpis(false);
      }
    };

    fetchKpis();
  }, [empId]);

 
  const updateKpi = (idx, field, value) => {
    setKpis((prev) =>
      prev.map((k, i) => (i === idx ? { ...k, [field]: value } : k))
    );
  };


  const handleEmpChange = (e) => setEmpId(e.target.value);

 
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!empId || !quarter) {
      alert("Please select quarter and employee.");
      return;
    }
    if (!kpis.length) {
      alert("No KPIs found for this employee/quarter.");
      return;
    }

    try {
      for (const k of kpis) {
        
        const encodedName = encodeURIComponent(k.kpiName);

        const url = `http://localhost:8081/api/kpis/emp/${Number(
          empId
        )}/quarter/${encodeURIComponent(quarter)}/name/${encodedName}`;

       
        const payload = {
          threshold: Number(k.threshold),
          target: Number(k.target),
          achieved: Number(k.achieved),
          weightage: Number(k.weightage)/100,
        };

        const res = await fetch(url, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          const errText = await res.text();
          throw new Error(errText || `PUT failed for KPI: ${k.kpiName}`);
        }
      }

      alert("KPIs updated successfully!");
     
    } catch (err) {
      console.error(err);
      alert("Update failed: " + err.message);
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
        <form className="w-full max-w-4xl" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Quarter */}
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

            {/* Emp ID */}
            <div className="flex flex-col gap-2">
              <label className="font-semibold text-sm mt-2">Emp_ID</label>
              <select
                value={empId}
                onChange={handleEmpChange}
                required
                className="border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100"
              >
                <option value="" disabled>
                  {loadingEmpIds ? "Loading..." : "Select Employee Id"}
                </option>

                {empIdData.map((id) => (
                  <option key={id} value={id}>
                    {id}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {loadingKpis && (
            <div className="mt-4 text-sm text-gray-600">Loading KPIs...</div>
          )}

          {/* KPI editable cards */}
          {kpis.map((k, idx) => (
            <div key={idx} className="mt-5 border rounded-xl p-4 bg-gray-50">
              <div className="font-bold text-base mb-3">KPI #{idx + 1}</div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor={`kpiName-${idx}`}
                  className="font-bold text-base mb-3"
                >
                  KPI Name
                </label>

               
                <input
                  id={`kpiName-${idx}`}
                  type="text"
                  value={k.kpiName}
                  readOnly
                  className="border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100 opacity-80 cursor-not-allowed"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              
                <div className="flex flex-col gap-2">
                  <label className="font-semibold text-sm mt-2">Threshold</label>
                  <input
                    type="number"
                    value={k.threshold}
                    placeholder="Enter threshold"
                    min={1}
                    step={1}
                    inputMode="numeric"
                    onKeyDown={(e) => {
                      if ([".", ",", "e", "E", "+", "-"].includes(e.key))
                        e.preventDefault();
                    }}
                    onChange={(e) => {
                      const v = e.target.value;
                      if (v === "" || /^[1-9]\d*$/.test(v))
                        updateKpi(idx, "threshold", v);
                    }}
                    onWheel={(e) => e.currentTarget.blur()}
                    required
                    className="border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100"
                  />
                </div>

           
                <div className="flex flex-col gap-2">
                  <label className="font-semibold text-sm mt-2">Target</label>
                  <input
                    type="number"
                    value={k.target}
                    placeholder="Enter target"
                    min={1}
                    step={1}
                    inputMode="numeric"
                    onKeyDown={(e) => {
                      if ([".", ",", "e", "E", "+", "-"].includes(e.key))
                        e.preventDefault();
                    }}
                    onChange={(e) => {
                      const v = e.target.value;
                      if (v === "" || /^[1-9]\d*$/.test(v))
                        updateKpi(idx, "target", v);
                    }}
                    onWheel={(e) => e.currentTarget.blur()}
                    required
                    className="border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-semibold text-sm mt-2">Achieved</label>
                  <input
                    type="number"
                    value={k.achieved}
                    placeholder="Enter achieved"
                    min={1}
                    step={1}
                    inputMode="numeric"
                    onKeyDown={(e) => {
                      if ([".", ",", "e", "E", "+", "-"].includes(e.key))
                        e.preventDefault();
                    }}
                    onChange={(e) => {
                      const v = e.target.value;
                      if (v === "" || /^[1-9]\d*$/.test(v))
                        updateKpi(idx, "achieved", v);
                    }}
                    onWheel={(e) => e.currentTarget.blur()}
                    required
                    className="border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100"
                  />
                </div>

                
                <div className="flex flex-col gap-2">
                  <label className="font-semibold text-sm mt-2">Weightage</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={k.weightage}
                    placeholder="e.g. 0.20"
                    onChange={(e) =>
                      updateKpi(idx, "weightage", e.target.value)
                    }
                    onWheel={(e) => e.currentTarget.blur()}
                    required
                    className="border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100"
                  />
                </div>
              </div>
            </div>
          ))}

          <button
            type="submit"
            disabled={!empId || !quarter || !kpis.length}
            className="mt-6 px-6 py-2 rounded-lg bg-black text-white disabled:opacity-50"
          >
            Update KPIs
          </button>
        </form>
      </div>
    </div>
  );
};

export default ModifyPerformance;

