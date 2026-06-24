import React, { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import axios from "axios";
import Sidebar from "../../components/AdminSidebar";
import { useAuth } from "../../context/Auth";
import LoadingSpinner from "../../components/LoadingSpinner";

const AllConferences = () => {
  const [conferences, setConferences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [auth] = useAuth();

  const isAdmin = auth?.user?.role === 1;

  useEffect(() => {
    const fetchConferences = async () => {
      try {
        const response = await axios.get("/api/conference/all-reg-conferences");
        const data = response.data;
        if (isAdmin) {
          setConferences(data);
        } else {
          setConferences(data.filter((c) => c.status === "approved"));
        }
      } catch (error) {
        console.error("Error fetching conferences:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchConferences();
  }, [isAdmin]);

  return (
    <Layout title={"ConfForum - All Conferences"}>
      <div className="relative flex min-h-screen bg-gray-50">
        {isAdmin && <Sidebar />}
        <div className="flex-1 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              {isAdmin ? "All Conferences" : "Conferences"}
            </h1>
            <p className="mt-2 text-gray-500 font-medium">
              Browse and apply to the latest academic gatherings worldwide.
            </p>
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : conferences.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
              <p className="text-gray-500 font-medium text-lg">No conferences found.</p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Conference</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Location</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Deadlines</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Action</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-100">
                    {conferences.map((conference, index) => {
                      const now = new Date();
                      const submissionDeadline = new Date(conference.submissionDeadline);
                      const isSubmissionClosed = submissionDeadline < now;

                      return (
                        <tr key={index} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="text-sm font-bold text-gray-900">{conference.acronym}</div>
                            <div className="text-sm text-gray-500">{conference.conferenceName}</div>
                            <div className="mt-2 flex flex-wrap gap-1">
                              {conference.topics?.filter(t => t && t.trim()).slice(0, 2).map((topic, i) => (
                                <span key={i} className="px-2 py-0.5 bg-teal-50 text-teal-700 rounded-md text-[10px] font-bold uppercase">
                                  {topic}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600 font-medium">
                            {conference.city}, {conference.country}
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-xs font-bold text-gray-400 uppercase">Submission</div>
                            <div className={`text-sm font-semibold ${isSubmissionClosed ? 'text-teal-500' : 'text-gray-900'}`}>
                              {conference.submissionDeadline?.slice(0, 10) || "-"}
                            </div>
                            <div className="text-xs font-bold text-gray-400 uppercase mt-1">Starts</div>
                            <div className="text-sm text-gray-600">{conference.startDate?.slice(0, 10) || "-"}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                              conference.status === "approved"
                                ? "bg-green-100 text-green-700"
                                : conference.status === "rejected"
                                ? "bg-teal-100 text-teal-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}>
                              {conference.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right whitespace-nowrap">
                            {isAdmin ? (
                              <button
                                onClick={() => (window.location.href = "/admindashboard/update-conference")}
                                className="inline-flex items-center px-4 py-2 bg-teal-50 text-teal-700 text-xs font-bold rounded-lg hover:bg-teal-100 transition-all"
                              >
                                Edit
                              </button>
                            ) : isSubmissionClosed ? (
                              <button
                                disabled
                                className="px-4 py-2 bg-gray-100 text-gray-400 text-xs font-bold rounded-lg cursor-not-allowed uppercase"
                              >
                                Closed
                              </button>
                            ) : (
                              <button
                                onClick={() => {
                                  if (!auth?.user) return (window.location.href = "/login");
                                  window.location.href = `/conference/${conference.acronym}/submit-paper/${conference._id}`;
                                }}
                                className="inline-flex items-center px-6 py-2 text-white text-xs font-bold rounded-lg transition-all shadow-md shadow-teal-900/20"
                                style={{ backgroundColor: "#4B707A" }}
                              >
                                Apply Now
                              </button>
                            )}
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
    </Layout>
  );
};

export default AllConferences;
