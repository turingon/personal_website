import axios from "axios";
import { useEffect, useState, useRef } from "react";

function Certificates() {
  const [certificates, setCertificates] = useState([]);
  const [activeCard, setActiveCard] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [particles, setParticles] = useState([]);
  const [scanlinePosition, setScanlinePosition] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    axios
      .get("https://api.turingon.tech/certificates")
      .then((res) => setCertificates(res.data))
      .catch((err) => console.log(err));
  }, []);

  // Initialize floating particles
  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      speed: Math.random() * 0.3 + 0.1,
      opacity: Math.random() * 0.4 + 0.1,
    }));
    setParticles(newParticles);
  }, []);

  // Animate particles
  useEffect(() => {
    const interval = setInterval(() => {
      setParticles((prev) =>
        prev.map((particle) => ({
          ...particle,
          y: (particle.y + particle.speed) % 100,
          x: particle.x + Math.sin(Date.now() * 0.001 + particle.id) * 0.05,
        })),
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Animate scanline
  useEffect(() => {
    const interval = setInterval(() => {
      setScanlinePosition((prev) => (prev + 0.3) % 100);
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Mouse tracking
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setMousePosition({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        });
      }
    };

    const section = sectionRef.current;
    if (section) {
      section.addEventListener("mousemove", handleMouseMove);
      section.addEventListener("mouseenter", () => setIsHovering(true));
      section.addEventListener("mouseleave", () => setIsHovering(false));
    }

    return () => {
      if (section) {
        section.removeEventListener("mousemove", handleMouseMove);
        section.removeEventListener("mouseenter", () => setIsHovering(true));
        section.removeEventListener("mouseleave", () => setIsHovering(false));
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="certificates"
      className="relative bg-black py-20 overflow-hidden cursor-crosshair"
    >
      {/* Interactive Cursor Glow */}
      {isHovering && (
        <div
          className="absolute pointer-events-none z-20 w-40 h-40 rounded-full bg-blue-500/10 blur-2xl transition-all duration-300"
          style={{
            left: `${mousePosition.x}%`,
            top: `${mousePosition.y}%`,
            transform: "translate(-50%, -50%)",
          }}
        />
      )}

      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-15">
        <div
          className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:60px_60px] transition-all duration-1000"
          style={{
            transform: isHovering ? "scale(1.02) rotate(0.5deg)" : "scale(1)",
          }}
        />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full transition-all duration-100"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: particle.opacity,
              background: `radial-gradient(circle, rgba(59,130,246,${particle.opacity}) 0%, transparent 70%)`,
              filter: `blur(${particle.size * 0.3}px)`,
            }}
          />
        ))}
      </div>

      {/* Interactive Radial Gradient */}
      <div
        className="absolute inset-0 transition-all duration-500"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(59,130,246,0.15) 0%, rgba(30,64,175,0.08) 50%, transparent 80%)`,
        }}
      />

      {/* Animated Scanning Line */}
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent transition-all duration-100"
          style={{ top: `${scanlinePosition}%` }}
        />
      </div>

      {/* Floating Orbs */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-indigo-500/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-3/4 left-3/4 w-24 h-24 bg-blue-600/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2
            className="text-5xl font-bold text-white mb-6 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-blue-300 hover:via-blue-400 hover:to-indigo-400 transition-all duration-700 cursor-default transform hover:scale-105"
            onMouseEnter={(e) => {
              e.target.style.textShadow = "0 0 40px rgba(59,130,246,0.8)";
            }}
            onMouseLeave={(e) => {
              e.target.style.textShadow = "none";
            }}
          >
            Professional Certifications
          </h2>
          <div className="w-40 h-1 bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-500 mx-auto mb-8 shadow-[0_0_30px_rgba(59,130,246,0.8)] animate-pulse" />
          <div className="text-blue-200/80 text-lg animate-bounce">
            Verified Cloud & DevOps Expertise
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <div
              key={cert._id}
              className="group relative transform hover:scale-105 transition-all duration-500 cursor-pointer"
              onMouseEnter={() => setActiveCard(index)}
              onMouseLeave={() => setActiveCard(null)}
              onClick={() => setActiveCard(activeCard === index ? null : index)}
              style={{
                animationDelay: `${index * 200}ms`,
                animation: "fadeInUp 0.8s ease-out forwards",
              }}
            >
              {/* Holographic Glow Effect */}
              <div
                className={`absolute inset-0 bg-gradient-to-br from-blue-500/10 via-blue-600/10 to-indigo-500/10 rounded-xl blur opacity-0 group-hover:opacity-100 transition-all duration-500 ${activeCard === index ? "opacity-100 animate-pulse" : ""}`}
              />

              {/* Rotating Border Effect */}
              <div
                className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${activeCard === index ? "opacity-100" : ""}`}
              >
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/40 via-transparent to-indigo-500/40 animate-spin-slow" />
              </div>

              <div className="relative bg-black/95 rounded-xl p-6 border-2 border-blue-500/30 hover:border-blue-400/60 transition-all duration-500 hover:shadow-[0_0_50px_rgba(59,130,246,0.4)] backdrop-blur-sm transform hover:-translate-y-3">
                {/* Certificate Badge */}
                <div className="mb-6 relative">
                  <div className="relative group/icon">
                    <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-lg opacity-50 group-hover/icon:opacity-100 transition-opacity duration-300 animate-pulse" />
                    <div className="relative w-32 h-32 bg-gradient-to-br from-blue-600/20 to-indigo-600/20 rounded-full flex items-center justify-center mx-auto border-2 border-blue-500/40 hover:border-blue-400/60 transition-all duration-300 hover:shadow-[0_0_25px_rgba(59,130,246,0.5)]">
                      <div className="w-24 h-24 bg-black/80 rounded-full flex items-center justify-center border border-blue-400/30">
                        <img
                          className="w-20 h-20 rounded-full group-hover:scale-110 transition-transform duration-300 hover:drop-shadow-[0_0_15px_rgba(59,130,246,0.8)]"
                          src={cert.imageUrl}
                          alt={cert.name}
                          onError={(e) => {
                            e.target.src =
                              "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 24 24' fill='none' stroke='%233b82f6' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z'/%3E%3Cpolyline points='14,2 14,8 20,8'/%3E%3Cpath d='m10,13 2,2 4,-4'/%3E%3C/svg%3E";
                          }}
                        />
                      </div>

                      {/* Verification Badge */}
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center animate-pulse">
                        <div className="w-3 h-3 text-white">✓</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Certificate Info */}
                <h4 className="text-xl font-bold text-white mb-3 text-center group-hover:text-blue-300 transition-colors duration-300 hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.6)]">
                  {cert.name}
                </h4>

                <p className="text-blue-400 text-center mb-2 font-semibold group-hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.8)] transition-all duration-300">
                  {cert.issuer}
                </p>

                <p className="text-gray-400 text-center mb-6 group-hover:text-blue-200 transition-colors duration-300">
                  {new Date(cert.issueDate).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>

                {/* Expandable Details */}
                {activeCard === index && (
                  <div className="mb-4 p-3 bg-blue-500/10 rounded-lg text-sm text-blue-200 border border-blue-500/20 animate-fade-in">
                    <div className="flex items-center justify-between">
                      <span>
                        Status:{" "}
                        <span className="text-green-400 font-semibold">
                          Verified ✓
                        </span>
                      </span>
                      <span className="text-blue-300">ID: {cert._id}</span>
                    </div>
                  </div>
                )}

                {/* Interactive Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(cert.url, "_blank");
                  }}
                  type="button"
                  className="relative w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] border-2 border-blue-500/50 hover:border-blue-400 overflow-hidden group/btn"
                >
                  <span className="relative z-10 flex items-center justify-center space-x-2">
                    <span>View Certificate</span>
                    <span className="group-hover/btn:translate-x-1 transition-transform duration-300">
                      →
                    </span>
                  </span>

                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700" />

                  {/* Pulsing Border */}
                  <div className="absolute inset-0 rounded-lg border border-blue-400/50 animate-pulse opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
                </button>

                {/* Status Indicators */}
                <div className="absolute top-4 right-4 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                  <div
                    className="w-2 h-2 bg-green-400 rounded-full animate-pulse"
                    style={{ animationDelay: "0.5s" }}
                  />
                  <div
                    className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"
                    style={{ animationDelay: "1s" }}
                  />
                </div>

                {/* Data Streams */}
                <div className="absolute bottom-4 left-4 opacity-20 group-hover:opacity-50 transition-opacity duration-300">
                  <div className="flex space-x-1">
                    <div className="w-1 h-1 bg-blue-400 rounded-full animate-pulse" />
                    <div
                      className="w-1 h-1 bg-blue-500 rounded-full animate-pulse"
                      style={{ animationDelay: "0.2s" }}
                    />
                    <div
                      className="w-1 h-1 bg-indigo-400 rounded-full animate-pulse"
                      style={{ animationDelay: "0.4s" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Achievement Summary */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-6 px-8 py-4 bg-black/80 border-2 border-blue-500/30 rounded-full hover:border-blue-400/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] cursor-pointer group">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
              <span className="text-blue-200 group-hover:text-white transition-colors duration-300">
                {certificates.length} Active Certifications
              </span>
            </div>
            <div className="w-px h-6 bg-blue-500/30" />
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
              <span className="text-green-200 group-hover:text-white transition-colors duration-300">
                100% Verified
              </span>
            </div>
            <div className="w-px h-6 bg-blue-500/30" />
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-indigo-400 rounded-full animate-pulse" />
              <span className="text-indigo-200 group-hover:text-white transition-colors duration-300">
                Cloud Expert Level
              </span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-spin-slow {
          animation: spin-slow 30s linear infinite;
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
        .cursor-crosshair {
          cursor: crosshair;
        }
      `}</style>
    </section>
  );
}

export default Certificates;
