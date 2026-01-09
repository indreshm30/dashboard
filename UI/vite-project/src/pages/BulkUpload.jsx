import React, { useRef, useState } from 'react';
import Papa from 'papaparse';
import { ArrowLeft, Download, Upload, FileUp } from 'lucide-react';
import { useNavigate } from 'react-router';

const BulkUpload = () => {
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  const fileRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragging, setDragging] = useState(false);

  const parseFile = (file) => {
    if (!file) return;

    Papa.parse(file, {
      complete: (result) => {
        console.log('Parsed CSV result:', result);
        setData(result.data);

        const requiredHeaders = ['EmpID', 'EmpName', 'Grade', 'Client'];
        const headers = result?.meta?.fields || [];
        const isValid = requiredHeaders.every((h) => headers.includes(h));

        if (!isValid) {
          setError('Invalid CSV format. Please use the provided template.');
        } else {
          setError('');
        }
      },
      header: true,
      skipEmptyLines: true,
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
        <ArrowLeft className="cursor-pointer" onClick={() => navigate('/dashboard')} />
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
              ${
                selectedFile
                  ? 'bg-zinc-900 text-white hover:bg-zinc-800'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }
            `}
          >
            <Upload className="h-4 w-4" />
            Upload
          </button>

          {error && <div className="text-red-500 mt-4">{error}</div>}

          <div className="bg-gray-100 p-4 rounded-lg shadow-lg mt-6">
            <h2 className="text-xl font-semibold mb-4">CSV Format Example</h2>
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
                <tr>
                  <td className="py-2 px-4 border">100</td>
                  <td className="py-2 px-4 border">Raj</td>
                  <td className="py-2 px-4 border">G3</td>
                  <td className="py-2 px-4 border">Amazon</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 border">101</td>
                  <td className="py-2 px-4 border">Sarah</td>
                  <td className="py-2 px-4 border">G2</td>
                  <td className="py-2 px-4 border">Google</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 border">102</td>
                  <td className="py-2 px-4 border">Mike</td>
                  <td className="py-2 px-4 border">G4</td>
                  <td className="py-2 px-4 border">Microsoft</td>
                </tr>
              </tbody>
            </table>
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
