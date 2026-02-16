import React, { useRef, useState } from 'react';
import Papa from 'papaparse';
import { ArrowLeft, Download, Upload, FileUp } from 'lucide-react';
import { useNavigate, useParams } from 'react-router';

const BulkUpload = () => {
  const navigate = useNavigate();
  const { manager_id } = useParams();
  const ManagerID = Number(manager_id);

  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  const fileRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragging, setDragging] = useState(false);


  const toStr = (v) => (v ?? "").toString().trim();

  const toNumberStrict = (v) => {
    const s = toStr(v);
    if (s === "") return null;
    if (!/^[+-]?\d+(\.\d+)?$/.test(s)) return null;
    const n = Number(s);
    return Number.isFinite(n) ? n : null;
  };

  const isValidEmail = (v) => {
    const s = toStr(v);
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
  };


  const REQUIRED_HEADERS = [
    "Employee ID",
    "Employee Name",
    "Grade",
    "Employment Type",
    "CTC",
    "Fixed Pay",
    "Variable Pay",
    "Emp Status",
    "Email",
    "Dept ID",
    "Project ID",
  ];


  const parseRowToEmployee = (row, managerId) => {
    const employeeID = row["Employee ID"];
    const employeeName = row["Employee Name"];
    const grade = row["Grade"];
    const employmentType = row["Employment Type"];
    const ctc = row["CTC"];
    const fixedPay = row["Fixed Pay"];
    const variablePay = row["Variable Pay"];
    const empStatus = row["Emp Status"];
    const email = row["Email"];
    const deptId = row["Dept ID"];
    const projectId = row["Project ID"];


    const empIdNum = toNumberStrict(employeeID);
    const baseCtcNum = toNumberStrict(ctc);
    const fixedPayNum = toNumberStrict(fixedPay);
    const variablePayNum = toNumberStrict(variablePay);
    const deptIdNum = toNumberStrict(deptId);
    const projectIdNum = toNumberStrict(projectId);
    const managerIdNum = toNumberStrict(managerId);

    if (empIdNum === null) return null;
    if (!toStr(employeeName)) return null;
    if (!toStr(grade)) return null;
    if (!toStr(employmentType)) return null;
    if (baseCtcNum === null) return null;
    if (fixedPayNum === null) return null;
    if (variablePayNum === null) return null;
    if (!toStr(empStatus)) return null;
    if (!isValidEmail(email)) return null;
    if (deptIdNum === null) return null;
    if (projectIdNum === null) return null;
    if (managerIdNum === null) return null;


    return {
      empId: empIdNum,
      empName: toStr(employeeName),
      grade: toStr(grade),
      employmentType: toStr(employmentType),
      baseCtc: baseCtcNum,
      fixedPay: fixedPayNum,
      variablePay: variablePayNum,
      empStatus: toStr(empStatus),
      email: toStr(email),

      department: { deptId: deptIdNum },
      project: { projectId: projectIdNum },
      manager: { managerId: managerIdNum },

      changedBy: `Manager-${managerIdNum}`,
    };
  };
  async function uploadData() {
    console.log("sending data:", data);
    try {
      const response = await fetch("http://localhost:8081/api/employees/bulk", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });
      if (response.ok) {
        navigate("/dashboard/" + ManagerID);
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
  }

  const parseFile = (file) => {
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,

      transformHeader: (h) => h.trim(),
      complete: (result) => {
        const rows = Array.isArray(result.data) ? result.data : [];
        const headers = result?.meta?.fields || [];

        const hasAllHeaders = REQUIRED_HEADERS.every((h) => headers.includes(h));
        if (!hasAllHeaders) {
          const missing = REQUIRED_HEADERS.filter((h) => !headers.includes(h));
          setError(`Invalid CSV format. Missing header(s): ${missing.join(", ")}`);
          setData(null);
          return;
        }

        const valid = [];
        const skippedRows = [];

        rows.forEach((row, idx) => {
          // skip totally empty rows (defensive)
          const allEmpty = REQUIRED_HEADERS.every((h) => !toStr(row[h]));
          if (allEmpty) return;

          const obj = parseRowToEmployee(row, ManagerID);
          if (obj) valid.push(obj);
          else skippedRows.push(idx + 2);
        });

        setData(valid);

        if (skippedRows.length > 0) {
          setError(
            `Parsed ${valid.length} row(s). Skipped ${skippedRows.length} invalid row(s) at CSV line(s): ${skippedRows.slice(0, 15).join(", ")}${skippedRows.length > 15 ? ", ..." : ""}`
          );
        } else {
          setError("");
        }
      },
    });
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    setSelectedFile(file || null);
    parseFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    const dt = new DataTransfer();
    dt.items.add(file);
    if (fileRef.current) fileRef.current.files = dt.files;

    setSelectedFile(file);
    parseFile(file);
  };

  return (
    <div>
      <h1 className="bg-white flex items-center shadow-lg pl-40 text-3xl font-bold w-full h-15 gap-4">
        <ArrowLeft className="cursor-pointer" onClick={() => navigate('/dashboard/' + ManagerID)} />
        Bulk Employee Upload
      </h1>

      <div className="max-w-5xl mx-auto px-6 mt-6">

        <div className="flex items-start justify-between gap-4 rounded-xl border-2 border-dashed p-4 border-zinc-500">
          <div>
            <p className="text-lg font-semibold">Get Started with Template</p>
            <p className="text-sm text-gray-500">
              Download our CSV template to ensure your data is formatted correctly
            </p>
          </div>

          <button className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white shadow hover:bg-zinc-800">
            <Download className="h-4 w-4" />
            Download Template
          </button>
        </div>

        <div className="mt-6">
          <p className="text-sm font-semibold text-gray-700 mb-2">Choose File</p>
          <input
            ref={fileRef}
            type="file"
            accept=".csv"
            onChange={handleFileUpload}
            className="hidden"
          />

          <div
            onClick={() => fileRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            className={`rounded-xl border-2 border-dashed p-10 text-center cursor-pointer transition
              ${dragging ? 'border-zinc-500 bg-zinc-50' : 'border-gray-300 bg-white'}
            `}
          >
            <div className="mx-auto flex w-full max-w-md flex-col items-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100">
                <FileUp className="h-6 w-6 text-gray-600" />
              </div>

              <p className="text-sm font-medium text-gray-800">
                Click to upload or drag and drop
              </p>
              <p className="mt-1 text-xs text-gray-500">CSV (max 5 MB)</p>

              {selectedFile && (
                <p className="mt-3 text-xs text-gray-600">
                  Selected: <span className="font-medium">{selectedFile.name}</span>
                </p>
              )}
            </div>
          </div>
          <button
            disabled={!selectedFile}
            className={`mt-5 w-full rounded-lg py-3 font-medium inline-flex items-center justify-center gap-2
              ${selectedFile
                ? 'bg-zinc-900 text-white hover:bg-zinc-800'
                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }
             cursor-pointer`  } onClick={uploadData}
          >
            <Upload className="h-4 w-4" />
            Upload
          </button>

          {error && <div className="text-red-500 mt-4">{error}</div>}

         <div className="mt-6">
  <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
    {/* Header */}
    <div className="px-5 py-4 border-b border-gray-200">
      <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
        CSV Format Example
      </h2>
      <p className="text-sm text-gray-600 mt-1">
        Upload your CSV in this exact column order.
      </p>
    </div>

  
    <div className="w-full overflow-x-auto">
      <table className="min-w-[1100px] w-full text-sm">
        <thead className="bg-gray-50 sticky top-0 z-10">
          <tr className="text-left text-gray-700">
            {[
              "Employee ID",
              "Employee Name",
              "Grade",
              "Employment Type",
              "CTC",
              "Fixed Pay",
              "Variable Pay",
              "Emp Status",
              "Email",
              "Dept ID",
              "Project ID",
            ].map((h) => (
              <th
                key={h}
                className="px-4 py-3 font-semibold border-b border-gray-200 whitespace-nowrap"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          <tr className="hover:bg-gray-50 transition-colors">
            <td className="px-4 py-3 whitespace-nowrap font-medium text-gray-900">
              502
            </td>
            <td className="px-4 py-3 whitespace-nowrap text-gray-800">Raj</td>
            <td className="px-4 py-3 whitespace-nowrap text-gray-800">G3</td>
            <td className="px-4 py-3 whitespace-nowrap text-gray-800">
              Full-Time
            </td>
            <td className="px-4 py-3 whitespace-nowrap text-gray-800">
              680000
            </td>
            <td className="px-4 py-3 whitespace-nowrap text-gray-800">
              540000
            </td>
            <td className="px-4 py-3 whitespace-nowrap text-gray-800">
              140000
            </td>
            <td className="px-4 py-3 whitespace-nowrap">
              <span className="inline-flex items-center rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700 ring-1 ring-inset ring-green-200">
                Active
              </span>
            </td>
            <td className="px-4 py-3 whitespace-nowrap text-gray-800">
              raj.502@example.com
            </td>
            <td className="px-4 py-3 whitespace-nowrap text-gray-800">2</td>
            <td className="px-4 py-3 whitespace-nowrap text-gray-800">201</td>
          </tr>
        </tbody>
      </table>
    </div>

   
    <div className="px-5 py-3 bg-gray-50 border-t border-gray-200 text-xs text-gray-600">
      Tip: On smaller screens, scroll horizontally to view all columns.
    </div>
  </div>
</div>


          {data && (
            <div className="mt-6">
              <h2 className="text-xl font-semibold mb-4">Uploaded Data</h2>
              <table className="min-w-full">
                <thead>
                  <tr>
                    <th className="py-2 px-4 border">EmpID</th>
                    <th className="py-2 px-4 border">EmpName</th>
                    <th className="py-2 px-4 border">Grade</th>
                    <th className="py-2 px-4 border">Client</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((row, index) => (
                    <tr key={index}>
                      <td className="py-2 px-4 border">{row.EmpID}</td>
                      <td className="py-2 px-4 border">{row.EmpName}</td>
                      <td className="py-2 px-4 border">{row.Grade}</td>
                      <td className="py-2 px-4 border">{row.Client}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BulkUpload;

