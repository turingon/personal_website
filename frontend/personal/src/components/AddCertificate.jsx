import React, { useState, useEffect } from "react";
import axios from "axios";

function AddCertificate() {
  const [certs, setCerts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    issuer: "",
    issueDate: "",
    url: "",
    imageUrl: "",
  });

  useEffect(() => {
    fetchCerts();
  }, []);

  const fetchCerts = async () => {
    try {
      const res = await axios.get("https://api.turingon.tech/certificates");
      setCerts(res.data);
    } catch (err) {
      console.error("Error fetching certificates:", err);
    }
  };

  const deleteCert = async (certId, certName) => {
    if (!window.confirm(`Are you sure you want to delete "${certName}"?`)) {
      return;
    }

    try {
      const response = await axios.delete(
        `https://api.turingon.tech/certificates/${certId}`,
      );
      fetchCerts();
      alert("Certificate deleted successfully!");
    } catch (err) {
      if (err.response) {
        alert(`Error: ${err.response.data.error || err.response.statusText}`);
      } else {
        alert("Network error. Is the server running?");
      }
    }
  };

  const addCert = async () => {
    try {
      if (
        !form.name ||
        !form.issuer ||
        !form.issueDate ||
        !form.url ||
        !form.imageUrl
      ) {
        alert("Please fill in all fields");
        return;
      }

      const response = await axios.post(
        "https://api.turingon.tech/certificates",
        form,
      );

      setForm({ name: "", issuer: "", issueDate: "", url: "", imageUrl: "" });
      fetchCerts();
      alert("Certificate added successfully!");
    } catch (err) {
      if (err.response) {
        alert(`Error: ${err.response.data.error || err.response.statusText}`);
      } else {
        alert("Network error. Is the server running?");
      }
    }
  };

  return (
    <div className="bg-gradient-to-br from-black via-gray-950 to-blue-950/40 min-h-screen relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 py-8 relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-6 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-cyan-400 hover:to-blue-500 transition-all duration-500 hover:drop-shadow-[0_0_20px_rgba(6,182,212,0.8)]">
            Certificates Admin
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto shadow-[0_0_20px_rgba(6,182,212,0.8)]"></div>
        </div>

        {/* Start Form */}
        <div className="group relative mb-12">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-xl blur opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
          <div className="relative bg-black/80 p-8 rounded-xl border border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] backdrop-blur-sm">
            <h2 className="text-3xl font-bold text-white mb-8 text-center hover:text-cyan-300 transition-colors duration-300">
              Add New Certificate
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="group/input relative">
                <input
                  type="text"
                  placeholder="Certificate Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full p-4 bg-black/60 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none focus:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all duration-300 backdrop-blur-sm hover:border-cyan-400/50"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-lg opacity-0 group-hover/input:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>

              <div className="group/input relative">
                <input
                  type="text"
                  placeholder="Issuer (e.g., Microsoft, AWS)"
                  value={form.issuer}
                  onChange={(e) => setForm({ ...form, issuer: e.target.value })}
                  className="w-full p-4 bg-black/60 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none focus:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all duration-300 backdrop-blur-sm hover:border-cyan-400/50"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-lg opacity-0 group-hover/input:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>

              <div className="group/input relative">
                <input
                  type="date"
                  value={form.issueDate}
                  onChange={(e) =>
                    setForm({ ...form, issueDate: e.target.value })
                  }
                  className="w-full p-4 bg-black/60 border border-cyan-500/30 rounded-lg text-white focus:border-cyan-400 focus:outline-none focus:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all duration-300 backdrop-blur-sm hover:border-cyan-400/50"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-lg opacity-0 group-hover/input:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>

              <div className="group/input relative">
                <input
                  type="url"
                  placeholder="Certificate URL"
                  value={form.url}
                  onChange={(e) => setForm({ ...form, url: e.target.value })}
                  className="w-full p-4 bg-black/60 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none focus:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all duration-300 backdrop-blur-sm hover:border-cyan-400/50"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-lg opacity-0 group-hover/input:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>

              <div className="md:col-span-2 group/input relative">
                <input
                  type="url"
                  placeholder="Image URL"
                  value={form.imageUrl}
                  onChange={(e) =>
                    setForm({ ...form, imageUrl: e.target.value })
                  }
                  className="w-full p-4 bg-black/60 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none focus:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all duration-300 backdrop-blur-sm hover:border-cyan-400/50"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-lg opacity-0 group-hover/input:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <button
                onClick={addCert}
                className="relative bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] border border-cyan-500/50 hover:border-cyan-400 overflow-hidden group/btn"
              >
                <span className="relative z-10 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  Add Certificate
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700"></div>
              </button>
            </div>
          </div>
        </div>
        {/* Finish Form */}

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center hover:text-cyan-300 transition-colors duration-300">
            Current Certificates ({certs.length})
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certs.map((cert) => (
            <div key={cert._id} className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10 rounded-xl blur opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              <div className="relative bg-black/90 rounded-xl p-6 border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(6,182,212,0.4)] backdrop-blur-sm transform hover:scale-105 hover:-translate-y-2">
                <button
                  onClick={() => deleteCert(cert._id, cert.name)}
                  className="absolute top-4 right-4 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white rounded-full w-8 h-8 flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:shadow-[0_0_20px_rgba(239,68,68,0.6)] border border-red-500/50 hover:border-red-400 group/delete z-10"
                  title="Delete certificate"
                >
                  <svg
                    className="w-4 h-4 group-hover/delete:rotate-90 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>

                <div className="mb-4">
                  <div className="relative group/icon">
                    <div className="absolute inset-0 rounded-full blur opacity-50 group-hover/icon:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative w-24 h-24 bg-gradient-to-br from-cyan-600/20 to-blue-600/20 rounded-full flex items-center justify-center mb-4 mx-auto border border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300 overflow-hidden">
                      <img
                        className="w-16 h-16 object-contain group-hover:scale-110 transition-transform duration-300"
                        src={cert.imageUrl}
                        alt={cert.name}
                        onError={(e) => {
                          e.target.style.display = "none";
                          e.target.nextSibling.style.display = "flex";
                        }}
                      />
                      <div className="hidden w-16 h-16 items-center justify-center text-cyan-400">
                        <svg
                          className="w-8 h-8"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                <h4 className="text-xl font-bold text-white mb-2 text-center group-hover:text-cyan-300 transition-colors duration-300">
                  {cert.name}
                </h4>
                <p className="text-cyan-400 text-center mb-2 group-hover:drop-shadow-[0_0_10px_rgba(6,182,212,0.8)] transition-all duration-300">
                  {cert.issuer}
                </p>
                <p className="text-gray-400 text-center mb-4 group-hover:text-gray-300 transition-colors duration-300">
                  {new Date(cert.issueDate).toLocaleDateString()}
                </p>

                <button
                  onClick={() => window.open(cert.url, "_blank")}
                  type="button"
                  className="relative w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] border border-cyan-500/50 hover:border-cyan-400 overflow-hidden group/btn mb-3"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    <svg
                      className="w-4 h-4 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                    View Certificate
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700"></div>
                </button>
              </div>
            </div>
          ))}
        </div>

        {certs.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-2xl font-bold text-white mb-4 hover:text-cyan-300 transition-colors duration-300">
              No Certificates Yet
            </h3>
            <p className="text-gray-400 hover:text-gray-300 transition-colors duration-300">
              Add your first certificate using the form above
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AddCertificate;
