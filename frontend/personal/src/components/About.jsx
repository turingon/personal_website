import { useState, useEffect, useRef } from "react";

function About() {
  const [activeFeature, setActiveFeature] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [particles, setParticles] = useState([]);
  const [scanlinePosition, setScanlinePosition] = useState(0);
  const sectionRef = useRef(null);

  const featureClasses = {
    cyan: {
      gradient:
        "from-blue-400/20 to-blue-600/20 border-blue-400/40 hover:border-blue-300/60",
      text: "text-blue-300",
      glow: "hover:drop-shadow-[0_0_15px_rgba(59,130,246,0.8)]",
      shadow: "hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]",
      details:
        "Azure cloud infrastructure, serverless computing, container orchestration",
    },
    blue: {
      gradient:
        "from-blue-500/20 to-blue-700/20 border-blue-500/40 hover:border-blue-400/60",
      text: "text-blue-400",
      glow: "hover:drop-shadow-[0_0_15px_rgba(96,165,250,0.8)]",
      shadow: "hover:shadow-[0_0_30px_rgba(96,165,250,0.4)]",
      details: "CI/CD pipelines, Infrastructure as Code, Kubernetes automation",
    },
    purple: {
      gradient:
        "from-blue-600/20 to-indigo-700/20 border-blue-600/40 hover:border-indigo-400/60",
      text: "text-indigo-300",
      glow: "hover:drop-shadow-[0_0_15px_rgba(129,140,248,0.8)]",
      shadow: "hover:shadow-[0_0_30px_rgba(129,140,248,0.4)]",
      details: "High-performance applications, DirectX, OpenGL, game engines",
    },
    indigo: {
      gradient:
        "from-indigo-500/20 to-blue-800/20 border-indigo-500/40 hover:border-blue-400/60",
      text: "text-indigo-400",
      glow: "hover:drop-shadow-[0_0_15px_rgba(165,180,252,0.8)]",
      shadow: "hover:shadow-[0_0_30px_rgba(165,180,252,0.4)]",
      details: "Full-stack development, mobile apps, web applications, APIs",
    },
  };

  const features = [
    { title: "Cloud", subtitle: "Azure Expert", color: "cyan" },
    { title: "DevOps", subtitle: "Automation", color: "blue" },
    { title: "C++", subtitle: "Graphics", color: "purple" },
    { title: "Apps", subtitle: "Development", color: "indigo" },
  ];

  // Initialize floating particles
  useEffect(() => {
    const newParticles = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 0.5 + 0.1,
      opacity: Math.random() * 0.5 + 0.2,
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
          x: particle.x + Math.sin(Date.now() * 0.001 + particle.id) * 0.1,
        })),
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Animate scanline
  useEffect(() => {
    const interval = setInterval(() => {
      setScanlinePosition((prev) => (prev + 0.5) % 100);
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
      id="about"
      className="relative bg-black py-20 overflow-hidden cursor-crosshair"
    >
      {/* Interactive Cursor Glow */}
      {isHovering && (
        <div
          className="absolute pointer-events-none z-20 w-32 h-32 rounded-full bg-blue-500/10 blur-xl transition-all duration-300"
          style={{
            left: `${mousePosition.x}%`,
            top: `${mousePosition.y}%`,
            transform: "translate(-50%, -50%)",
          }}
        />
      )}

      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:50px_50px] transition-all duration-1000"
          style={{
            transform: isHovering ? "scale(1.05)" : "scale(1)",
          }}
        />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-1 h-1 bg-blue-400 rounded-full transition-all duration-100"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              opacity: particle.opacity,
              transform: `scale(${particle.size})`,
              filter: `blur(${particle.size * 0.5}px)`,
            }}
          />
        ))}
      </div>

      {/* Interactive Radial Gradient */}
      <div
        className="absolute inset-0 transition-all duration-500"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(59,130,246,0.2) 0%, rgba(30,64,175,0.1) 40%, transparent 70%)`,
        }}
      />

      {/* Animated Scanning Line */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent transition-all duration-100"
          style={{ top: `${scanlinePosition}%` }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2
            className="text-5xl font-bold text-white mb-6 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-blue-300 hover:via-blue-400 hover:to-indigo-400 transition-all duration-700 cursor-default transform hover:scale-105 animate-pulse"
            onMouseEnter={(e) => {
              e.target.style.textShadow = "0 0 30px rgba(59,130,246,0.8)";
            }}
            onMouseLeave={(e) => {
              e.target.style.textShadow = "none";
            }}
          >
            Cloud & DevOps Engineer
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-500 mx-auto mb-8 shadow-[0_0_30px_rgba(59,130,246,0.8)] animate-pulse" />
          <div className="text-blue-200/80 text-lg animate-bounce">
            Specialized in Azure Cloud Solutions & DevOps Automation
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Interactive Bio Section */}
          <div
            className="group relative cursor-pointer"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-indigo-600/20 rounded-xl blur-sm opacity-50 group-hover:opacity-100 transition-all duration-500 animate-pulse" />
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-blue-600/10 rounded-xl group-hover:animate-spin-slow" />

            <div className="relative bg-black/90 p-8 rounded-xl border-2 border-blue-500/30 hover:border-blue-400/60 transition-all duration-500 hover:shadow-[0_0_40px_rgba(59,130,246,0.4)] backdrop-blur-sm transform hover:scale-[1.02] hover:-translate-y-2">
              {/* Interactive Circuit Pattern */}
              <div
                className="absolute top-4 right-4 w-8 h-8 opacity-20 group-hover:opacity-60 transition-all duration-300 cursor-pointer"
                onClick={() =>
                  alert("System Status: All cloud services operational! ☁️")
                }
              >
                <div className="w-full h-px bg-blue-400 absolute top-2 animate-pulse" />
                <div className="w-px h-full bg-blue-400 absolute right-2 animate-pulse" />
                <div className="w-2 h-2 bg-blue-400 rounded-full absolute top-1 right-1 animate-ping" />
              </div>

              <p className="text-lg text-gray-300 leading-relaxed group-hover:text-blue-100 transition-all duration-500 relative z-10">
                I'm a{" "}
                <span
                  className="text-blue-400 font-semibold cursor-pointer hover:glow-text"
                  onMouseEnter={(e) =>
                    (e.target.style.textShadow =
                      "0 0 10px rgba(59,130,246,0.8)")
                  }
                >
                  Azure Cloud Engineer
                </span>{" "}
                and{" "}
                <span
                  className="text-indigo-400 font-semibold cursor-pointer hover:glow-text"
                  onMouseEnter={(e) =>
                    (e.target.style.textShadow =
                      "0 0 10px rgba(129,140,248,0.8)")
                  }
                >
                  DevOps Specialist
                </span>{" "}
                with a passion for developing scalable applications and
                implementing cutting-edge cloud infrastructure. I specialize in
                automation, CI/CD pipelines, and creating robust cloud solutions
                that drive digital transformation.
              </p>

              {/* Animated Data Stream */}
              <div className="absolute bottom-2 left-2 opacity-20 group-hover:opacity-50 transition-opacity duration-300">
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

          {/* Interactive Feature Cards */}
          <div className="grid grid-cols-2 gap-4">
            {features.map((item, index) => (
              <div
                key={index}
                className="group relative transform hover:scale-110 transition-all duration-500 cursor-pointer"
                onClick={() =>
                  setActiveFeature(activeFeature === index ? null : index)
                }
                onMouseEnter={() => setActiveFeature(index)}
                onMouseLeave={() => setActiveFeature(null)}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Holographic Background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${featureClasses[item.color].gradient} rounded-lg blur opacity-30 group-hover:opacity-100 transition-all duration-500 ${activeFeature === index ? "animate-pulse" : ""}`}
                />

                {/* Interactive Rotating Border */}
                <div
                  className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${activeFeature === index ? "opacity-100" : ""}`}
                >
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/50 via-transparent to-indigo-500/50 animate-spin-slow" />
                </div>

                <div
                  className={`relative bg-black/95 p-6 rounded-lg text-center border-2 ${featureClasses[item.color].gradient} transition-all duration-500 ${featureClasses[item.color].shadow} backdrop-blur-sm hover:backdrop-blur-md`}
                >
                  {/* Interactive Tech Icon */}
                  <div
                    className="absolute top-2 right-2 opacity-20 group-hover:opacity-60 transition-opacity duration-300 cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      alert(`${item.title} systems: Online and optimized! 🚀`);
                    }}
                  >
                    <div className="w-3 h-3 border border-blue-400 rounded-sm animate-pulse" />
                  </div>

                  <h3
                    className={`text-xl font-bold ${featureClasses[item.color].text} mb-2 ${featureClasses[item.color].glow} transition-all duration-500 ${activeFeature === index ? "animate-pulse" : ""}`}
                  >
                    {item.title}
                  </h3>
                  <p className="text-gray-400 group-hover:text-blue-200 transition-all duration-500 transform group-hover:translate-y-[-2px]">
                    {item.subtitle}
                  </p>

                  {/* Expandable Details */}
                  {activeFeature === index && (
                    <div className="mt-3 p-2 bg-blue-500/10 rounded text-xs text-blue-200 border border-blue-500/20 animate-fade-in">
                      {featureClasses[item.color].details}
                    </div>
                  )}

                  {/* Interactive Status Indicator */}
                  <div
                    className={`absolute bottom-2 left-2 transition-opacity duration-300 cursor-pointer ${activeFeature === index ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      alert(
                        `${item.title} status: Active and running smoothly! ✅`,
                      );
                    }}
                  >
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-ping" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Achievement Badge */}
        <div className="mt-16 text-center">
          <div
            className="inline-flex items-center space-x-4 px-6 py-3 bg-black/80 border border-blue-500/30 rounded-full hover:border-blue-400/50 transition-all duration-300 hover:shadow-[0_0_25px_rgba(59,130,246,0.3)] cursor-pointer group"
            onClick={() =>
              alert(
                "Certifications verified! Azure Expert + DevOps Master + Cloud Architect 🏆",
              )
            }
          >
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
            <span className="text-blue-200 group-hover:text-white transition-colors duration-300">
              Azure Certified • DevOps Expert • Cloud Architect
            </span>
            <div
              className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"
              style={{ animationDelay: "0.5s" }}
            />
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
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
        .cursor-crosshair {
          cursor: crosshair;
        }

        .glow-text {
          transition: text-shadow 0.3s ease;
        }
      `}</style>
    </section>
  );
}

export default About;
