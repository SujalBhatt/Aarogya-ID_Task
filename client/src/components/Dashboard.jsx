import React, { useState, useEffect } from "react";
import axios from "axios";
import { FiRefreshCw, FiCalendar } from "react-icons/fi";
import { MdArrowDropDown } from "react-icons/md";
import Sidebar from "./Sidebar";

// Environment variable for backend URL (fallback to localhost:4000)
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

const statusStyle = {
  Pending: "bg-yellow-100 text-yellow-800",
  Completed: "bg-green-100 text-green-800",
  Rejected: "bg-red-100 text-red-800",
};

// Helper function to truncate execution ID
const truncateExecutionId = (id) => {
  if (!id) return "...";
  return id.substring(0, 8) + "...";
};

export default function Dashboard() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [documentDetails, setDocumentDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  // Fetch documents from API
  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(`${API_BASE_URL}/api/documents`);
        setDocuments(response.data);
      } catch (err) {
        setError("Failed to fetch documents. Please try again.");
        console.error("Error fetching documents:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDocuments();
  }, []);

  // Fetch document details
  const handleViewDocument = async (documentId) => {
    try {
      setDetailsLoading(true);
      setError(null);
      const response = await axios.get(`${API_BASE_URL}/api/documents/${documentId}`);
      setDocumentDetails(response.data);
      setSelectedDocument(documentId);
    } catch (err) {
      setError("Failed to fetch document details. Please try again.");
      console.error("Error fetching document details:", err);
    } finally {
      setDetailsLoading(false);
    }
  };

  // Calculate overview statistics
  const pendingCount = documents.filter(doc => doc.reviewStatus === "Pending").length;
  const completedCount = documents.filter(doc => doc.reviewStatus === "Completed").length;
  const rejectedCount = documents.filter(doc => doc.reviewStatus === "Rejected").length;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8f9fb] px-6 py-8 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading documents...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#f8f9fb] px-6 py-8 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-2xl mb-4">⚠️</div>
          <p className="text-red-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Sidebar />
      <div className="min-h-screen bg-[#f8f9fb] pl-16 md:pl-20 px-2 sm:px-4 md:px-8 py-4 md:py-8 text-xs sm:text-sm md:text-base text-gray-900 font-inter">
        {/* Header */}
        <div className="mb-4">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-semibold">Monitor</h1>
            <div>
              <select className="border border-gray-200 rounded-xl px-5 py-3 text-gray-500 text-base font-medium bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 appearance-none min-w-[220px]">
                <option value="">Select workflow</option>
                {/* Add more options here as needed */}
              </select>
            </div>
          </div>
          <hr className="my-3 border-gray-200" />
          <div className="flex justify-between items-center mt-1">
            <p className="text-gray-400">Document AI / <span className="text-red-500 font-medium">Review</span></p>
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button className="px-4 py-2 bg-white text-gray-900 font-semibold rounded-md shadow-sm">
                Dashboard
              </button>
              <button className="px-4 py-2 text-gray-600 hover:text-gray-900">
                Table
              </button>
            </div>
          </div>
          <p className="text-lg font-bold text-gray-900 mt-2">Executions overview</p>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm px-6 py-4 flex justify-between items-center">
            <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs rounded-full ${statusStyle["Pending"]}`}>● Pending</span>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-semibold">{pendingCount}</span>
              <span className="text-xs text-gray-500">Files queued</span>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm px-6 py-4 flex justify-between items-center">
            <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs rounded-full ${statusStyle["Completed"]}`}>● Completed</span>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-semibold">{completedCount}</span>
              <span className="text-xs text-gray-500">Files succeeded</span>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm px-6 py-4 flex justify-between items-center">
            <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs rounded-full ${statusStyle["Rejected"]}`}>● Rejected</span>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-semibold">{rejectedCount}</span>
              <span className="text-xs text-gray-500">Files failed</span>
            </div>
          </div>
        </div>

        {/* Execution Table Card */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm font-inter text-sm">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <div className="text-[17px] font-semibold text-gray-900">
              Executions table <span className="text-gray-400 font-normal">Production | ID</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              Last updated <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md">Thu, 15 Feb 2024 at 8:13 CST</span>
              <button className="text-gray-600 hover:text-black">
                <FiRefreshCw size={16} />
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-xs text-gray-500 bg-[#f9fafb]">
                  <th className="py-3 px-4 font-medium">Execution ID</th>
                  <th className="py-3 px-4 font-medium">File Name</th>
                  <th className="py-3 px-4 font-medium">File Type</th>
                  <th className="py-3 px-4 font-medium">
                    <div className="flex items-center gap-1">
                      <FiCalendar className="text-gray-400" /> Start Time
                    </div>
                  </th>
                  <th className="py-3 px-4 font-medium">
                    <div className="flex items-center gap-1">
                      <FiCalendar className="text-gray-400" /> End Time
                    </div>
                  </th>
                  <th className="py-3 px-4 font-medium">
                    <div className="flex items-center gap-1">
                      Review Status <MdArrowDropDown size={16} />
                    </div>
                  </th>
                  <th className="py-3 px-4 font-medium">
                    <div className="flex items-center gap-1">
                      Environment <MdArrowDropDown size={16} />
                    </div>
                  </th>
                  <th className="py-3 px-4 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {documents.map((item, i) => (
                  <tr
                    key={item.id || i}
                    className="border-t border-gray-100 hover:bg-gray-50 transition"
                  >
                    <td className="py-3 px-4 text-gray-800">{truncateExecutionId(item.id)}</td>
                    <td className="py-3 px-4 text-gray-800">
                      {item.fileName}
                    </td>
                    <td className="py-3 px-4 font-medium text-gray-900">
                      {item.fileType}
                    </td>
                    <td className="py-3 px-4 text-gray-800">
                      <div className="flex flex-col">
                        <span className="text-xs text-gray-500">Thu, 15 Feb 2024</span>
                        <span className="text-gray-800 text-sm font-medium">{item.startTime.split(' ').slice(-1)[0]}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-800">
                      <div className="flex flex-col">
                        <span className="text-xs text-gray-500">Thu, 15 Feb 2024</span>
                        <span className="text-gray-800 text-sm font-medium">{item.endTime ? item.endTime.split(' ').slice(-1)[0] : "..."}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs rounded-full ${statusStyle[item.reviewStatus]}`}>
                        ● {item.reviewStatus}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {item.environment === "Dev" ? (
                        <span className="inline-block px-3 py-1 text-xs rounded-full bg-white border border-gray-300 text-gray-500 font-medium">
                          {item.environment}
                        </span>
                      ) : (
                        <span className="inline-block px-3 py-1 text-xs rounded-full bg-gray-900 text-white font-medium">
                          {item.environment}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleViewDocument(item.id)}
                        className="text-xs px-3 py-1 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center mt-6">
            <div className="flex gap-2 text-sm">
              <button className="px-3 py-1 border border-gray-300 rounded-lg text-gray-700">Previous</button>
              {[1, 2, 3, "...", 8, 9, 10].map((n, i) => (
                <button
                  key={i}
                  className={`px-3 py-1 border border-gray-300 rounded-lg ${
                    n === 1 ? "bg-gray-100 font-semibold" : ""
                  }`}
                >
                  {n}
                </button>
              ))}
              <button className="px-3 py-1 border border-gray-300 rounded-lg text-gray-700">Next</button>
            </div>
          </div>
        </div>

        {/* Document Details Modal */}
        {selectedDocument && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
            <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
              <button
                className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 text-2xl"
                onClick={() => {
                  setSelectedDocument(null);
                  setDocumentDetails(null);
                }}
                aria-label="Close"
              >
                &times;
              </button>
              
              {detailsLoading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading document details...</p>
                </div>
              ) : documentDetails ? (
                <div>
                  <h2 className="text-xl font-semibold mb-4">Document Details</h2>
                  <div className="space-y-3">
                    {Object.entries(documentDetails).map(([key, value]) => (
                      <div key={key} className="flex justify-between items-center border-b pb-2">
                        <span className="font-medium text-gray-700">{key}:</span>
                        {key.toLowerCase() === "reviewstatus" ? (
                          <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs rounded-full ${statusStyle[value]}`}>
                            ● {value}
                          </span>
                        ) : (
                          <span className="text-gray-900">{value}</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-600">No details available</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
} 