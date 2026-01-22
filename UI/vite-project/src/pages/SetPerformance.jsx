import React from 'react'
import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft } from 'lucide-react'
const SetPerformance = () => {
    const navigate = useNavigate();
    const { manager_id } = useParams();
    const Manager_Id = Number(manager_id);
    const [quarter, setQuarter] = useState("");
    const [empId, setEmpId] = useState("");
    const blankKpi = () => ({
        kpiName: "",
        threshold: "",
        target: "",
        achieved: "",
        weightage: "",
    });

    const [kpis, setKpis] = useState([blankKpi()]);

    const addMore = () => setKpis((prev) => [...prev, blankKpi()]);

    const updateKpi = (idx, field, value) => {
        setKpis((prev) => {
            const copy = [...prev];
            copy[idx] = { ...copy[idx], [field]: value };
            return copy;
        });
    };

    const [pliData, setPliData] = useState([]);
    const [pliError, setPliError] = useState(null);
    const [pliLoading, setPliLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        let temp=0;
        for(let i=0;i<kpis.length;i++){
            temp+=parseFloat(kpis[i].weightage);
        }
        if(temp!==1.0){
            alert("Total weightage must be equal to 1.0");
            return;
        }
        const payload = kpis.map((k) => ({
            quarter: quarter,
            empId: Number(empId),
            kpiName: k.kpiName,
            threshold: Number(k.threshold),
            target: Number(k.target),
            achieved: Number(k.achieved),
            weightage: String(k.weightage),
        }));
        
        console.log("Sending payload:", payload);

        try {

            const res = await fetch("http://localhost:8080/api/kpis/bulk", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (!res.ok) {
                const errText = await res.text();
                alert("Invalid data! Please check and try again.");
                console.log("Error response text:", errText);
                throw new Error(errText);
            }

            alert("All KPIs added successfully!");
            window.location.reload();
        } catch (err) {
            console.error(err);
        }
        window.location.reload();
    }
    useEffect(() => {
        if (!Manager_Id || isNaN(Manager_Id)) {
            console.warn('Manager_Id is not valid:', Manager_Id);
            return;
        }

        const fetchPli = async () => {
            setPliLoading(true);
            setPliError(null);
            try {
                console.log('Fetching PLI for Manager ID:', Manager_Id);
                const response = await fetch(`http://localhost:8080/api/pli/${Manager_Id}`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json"
                    }
                });

                console.log('Response status:', response.status, response.statusText);

                if (!response.ok) {
                    const errText = await response.text();
                    console.error("Error response text:", errText);
                    setPliError(errText || `HTTP ${response.status}: ${response.statusText}`);
                    throw new Error(errText || `HTTP ${response.status}: ${response.statusText}`);
                }

                const data = await response.json();
                console.log('PLI Data received:', data);
                console.log('PLI Data type:', typeof data);
                console.log('PLI Data keys:', Object.keys(data));
                console.log('PLI Data entries:', Object.entries(data));

                if (data && typeof data === 'object') {
                    setPliData(data);
                    if (Object.keys(data).length === 0) {
                        console.warn('PLI data is empty - no employees found for this manager');
                        setPliError('No PLI data found for this manager');
                    }
                } else {
                    console.warn('Unexpected data format:', data);
                    setPliData(null);
                }
            } catch (e) {
                console.error('Error fetching PLI:', e);
                setPliError(e.message || 'Failed to fetch PLI data');
                setPliData(null);
            } finally {
                setPliLoading(false);
            }
        };

        fetchPli();
    }, [Manager_Id]);

    return (
        <div>
            <h1 className='bg-white flex items-center shadow-lg pl-40 text-3xl font-bold w-full h-15 gap-4'><ArrowLeft className='cursor-pointer' onClick={() => navigate("/dashboard/" + Manager_Id)} />Set Performance</h1>
            <div className="flex flex-col items-center justify-center mt-5">
                <form onSubmit={handleSubmit} className="w-full max-w-4xl">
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
                            <input
                                type="number"
                                value={empId}
                                placeholder="Enter employee id"
                                min={1}
                                step={1}
                                inputMode="numeric"
                                onKeyDown={(e) => {
                                    if ([".", ",", "e", "E", "+", "-"].includes(e.key)) e.preventDefault();
                                }}
                                onChange={(e) => {
                                    const v = e.target.value;
                                    if (v === "" || /^[1-9]\d*$/.test(v)) setEmpId(v);
                                }}
                                required
                                className="border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100"
                            />
                        </div>
                    </div>

                    {/* KPI Sections */}
                    {kpis.map((k, idx) => (
                        <div key={idx} className="mt-5 border rounded-xl p-4 bg-gray-50">
                            <div className="font-bold text-base mb-3">KPI #{idx + 1}</div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor={`kpiName-${idx}`} className="font-bold text-base mb-3">
                                    Enter KPI Name:-
                                </label>

                                <input
                                    id={`kpiName-${idx}`}
                                    type="text"
                                    value={k.kpiName}
                                    placeholder="Enter KPI Name"
                                    onChange={(e) => updateKpi(idx, "kpiName", e.target.value)}
                                    required
                                    className="border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100"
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
                                            if ([".", ",", "e", "E", "+", "-"].includes(e.key)) e.preventDefault();
                                        }}
                                        onChange={(e) => {
                                            const v = e.target.value;
                                            if (v === "" || /^[1-9]\d*$/.test(v)) updateKpi(idx, "threshold", v);
                                        }}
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
                                            if ([".", ",", "e", "E", "+", "-"].includes(e.key)) e.preventDefault();
                                        }}
                                        onChange={(e) => {
                                            const v = e.target.value;
                                            if (v === "" || /^[1-9]\d*$/.test(v)) updateKpi(idx, "target", v);
                                        }}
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
                                            if ([".", ",", "e", "E", "+", "-"].includes(e.key)) e.preventDefault();
                                        }}
                                        onChange={(e) => {
                                            const v = e.target.value;
                                            if (v === "" || /^[1-9]\d*$/.test(v)) updateKpi(idx, "achieved", v);
                                        }}
                                        required
                                        className="border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100"
                                    />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="font-semibold text-sm mt-2">Weightage</label>
                                    <input
                                        type="number"
                                        step="0.0001"
                                        value={k.weightage}
                                        placeholder="e.g. 0.2500"
                                        onChange={(e) => updateKpi(idx, "weightage", e.target.value)}
                                        required
                                        className="border mb-2 w-full px-4 py-2 rounded-lg bg-gray-100"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}

                  
                    <button
                        type="button"
                        onClick={addMore}
                        className="w-full bg-gray-800 text-white py-2 rounded-lg font-bold cursor-pointer mt-5"
                    >
                        Add More KPI
                    </button>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full bg-blue-500 text-white py-2 rounded-lg font-bold cursor-pointer mt-3"
                    >
                        Submit All KPIs
                    </button>
                </form>



                <div className="mt-8 w-full max-w-4xl border rounded-xl p-4 bg-gray-50">
                    <h3 className="font-bold text-base mb-3">PLI Data</h3>
                    {pliLoading && (
                        <p className="text-gray-600">Loading PLI data...</p>
                    )}
                    {pliError && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-3">
                            <p className="font-semibold">Error:</p>
                            <p>{pliError}</p>
                        </div>
                    )}
                    {!pliLoading && !pliError && pliData && Object.keys(pliData).length > 0 && (
                        <div className="overflow-x-auto">
                            <table className="min-w-full bg-white border border-gray-300">
                                <thead>
                                    <tr className="bg-gray-200">
                                        <th className="px-4 py-2 border border-gray-300 text-left">Emp ID</th>
                                        <th className="px-4 py-2 border border-gray-300 text-left">Eligible Amount (USD)</th>
                                        <th className="px-4 py-2 border border-gray-300 text-left">Payable Amount (USD)</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {Object.entries(pliData ?? {}).map(([empId, data]) => {
                                        const eligibleAmount = data?.eligibleAmount;
                                        const payableAmount = data?.finalPli;

                                        const fmt = (v) =>
                                            typeof v === "number"
                                                ? v.toLocaleString("en-US", { maximumFractionDigits: 2 })
                                                : (v ?? "-");

                                        return (
                                            <tr key={empId} className="hover:bg-gray-50">
                                                <td className="px-4 py-2 border border-gray-300">{empId}</td>
                                                <td className="px-4 py-2 border border-gray-300">{fmt(eligibleAmount)}</td>
                                                <td className="px-4 py-2 border border-gray-300">{fmt(payableAmount)}</td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                    {!pliLoading && !pliError && pliData && Object.keys(pliData).length === 0 && (
                        <p className="text-gray-600">No PLI data available for this manager.</p>
                    )}
                    {!pliLoading && !pliError && !pliData && (
                        <p className="text-gray-600">No PLI data loaded yet.</p>
                    )}
                </div>

            </div>
        </div>
    )
}

export default SetPerformance
