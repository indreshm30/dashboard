import React from "react";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft } from "lucide-react";
const ShowPli = () => {
  const navigate = useNavigate();
  const { manager_id } = useParams();
  const Manager_Id = Number(manager_id);
  const [pliData, setPliData] = useState([]);
  const [pliError, setPliError] = useState(null);
  const [pliLoading, setPliLoading] = useState(false);
  useEffect(() => {
    if (!Manager_Id || isNaN(Manager_Id)) {
      console.warn("Manager_Id is not valid:", Manager_Id);
      return;
    }

    const fetchPli = async () => {
      setPliLoading(true);
      setPliError(null);
      try {
        console.log("Fetching PLI for Manager ID:", Manager_Id);
        const response = await fetch(
          `http://localhost:8081/api/pli/${Manager_Id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          },
        );

        console.log("Response status:", response.status, response.statusText);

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
        console.log("PLI Data received:", data);
        console.log("PLI Data type:", typeof data);
        console.log("PLI Data keys:", Object.keys(data));
        console.log("PLI Data entries:", Object.entries(data));

        if (data && typeof data === "object") {
          setPliData(data);
          if (Object.keys(data).length === 0) {
            console.warn(
              "PLI data is empty - no employees found for this manager",
            );
            setPliError("No PLI data found for this manager");
          }
        } else {
          console.warn("Unexpected data format:", data);
          setPliData(null);
        }
      } catch (e) {
        console.error("Error fetching PLI:", e);
        setPliError(e.message || "Failed to fetch PLI data");
        setPliData(null);
      } finally {
        setPliLoading(false);
      }
    };

    fetchPli();
  }, [Manager_Id]);
  return (
    <div>
      <h1 className="bg-white flex items-center shadow-lg pl-40 text-3xl font-bold w-full h-15 gap-4">
        <ArrowLeft
          className="cursor-pointer"
          onClick={() => navigate("/dashboard/" + Manager_Id)}
        />
        Show PLI
      </h1>
      <div className="flex flex-col items-center justify-center mt-5">
        <div className="mt-8 w-full max-w-4xl border rounded-xl p-4 bg-gray-50">
          <h3 className="font-bold text-base mb-3">PLI Data</h3>
          {pliLoading && <p className="text-gray-600">Loading PLI data...</p>}
          {pliError && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-3">
              <p className="font-semibold">Error:</p>
              <p>{pliError}</p>
            </div>
          )}
          {!pliLoading &&
            !pliError &&
            pliData &&
            Object.keys(pliData).length > 0 && (
              <div className="overflow-x-auto">
                <table className="min-w-full bg-white border border-gray-300">
                  <thead>
                    <tr className="bg-gray-200">
                      <th className="px-4 py-2 border border-gray-300 text-left">
                        Emp ID
                      </th>
                      <th className="px-4 py-2 border border-gray-300 text-left">
                        Eligible Amount (USD)
                      </th>
                      <th className="px-4 py-2 border border-gray-300 text-left">
                        Payable Amount (USD)
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {Object.entries(pliData ?? {}).map(([empId, data]) => {
                      const eligibleAmount = data?.eligibleAmount;
                      const payableAmount = data?.finalPli;

                      const fmt = (v) =>
                        typeof v === "number"
                          ? v.toLocaleString("en-US", {
                              maximumFractionDigits: 2,
                            })
                          : (v ?? "-");

                      return (
                        <tr key={empId} className="hover:bg-gray-50">
                          <td className="px-4 py-2 border border-gray-300">
                            <button
                              type="button"
                              title="Click to get more details"
                              onClick={() => navigate(`/show-employee-pli/${manager_id}/${empId}`)}
                              className="text-blue-600 hover:underline cursor-pointer"
                            >
                              {empId}
                            </button>
                          </td>
                          <td className="px-4 py-2 border border-gray-300">
                            {fmt(eligibleAmount)}
                          </td>
                          <td className="px-4 py-2 border border-gray-300">
                            {fmt(payableAmount)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          {!pliLoading &&
            !pliError &&
            pliData &&
            Object.keys(pliData).length === 0 && (
              <p className="text-gray-600">
                No PLI data available for this manager.
              </p>
            )}
          {!pliLoading && !pliError && !pliData && (
            <p className="text-gray-600">No PLI data loaded yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShowPli;

