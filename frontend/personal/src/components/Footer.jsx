import { useState, useEffect, useRef } from "react";

function Footer() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [particles, setParticles] = useState([]);
  const [scanlinePosition, setScanlinePosition] = useState(0);
  const [activeSocial, setActiveSocial] = useState(null);
  const footerRef = useRef(null);

  // Initialize floating particles
  useEffect(() => {
    const newParticles = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 1.5 + 0.5,
      speed: Math.random() * 0.2 + 0.05,
      opacity: Math.random() * 0.3 + 0.1,
    }));
    setParticles(newParticles);
  }, []);

  // Animate particles
  useEffect(() => {
    const interval = setInterval(() => {
      setParticles((prev) =>
        prev.map((particle) => ({
          ...particle,
          y: particle.y > 0 ? particle.y - particle.speed : 100,
          x: particle.x + Math.sin(Date.now() * 0.001 + particle.id) * 0.02,
        })),
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Animate scanline
  useEffect(() => {
    const interval = setInterval(() => {
      setScanlinePosition((prev) => (prev + 0.2) % 100);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  // Mouse tracking
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (footerRef.current) {
        const rect = footerRef.current.getBoundingClientRect();
        setMousePosition({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        });
      }
    };

    const footer = footerRef.current;
    if (footer) {
      footer.addEventListener("mousemove", handleMouseMove);
      footer.addEventListener("mouseenter", () => setIsHovering(true));
      footer.addEventListener("mouseleave", () => setIsHovering(false));
    }

    return () => {
      if (footer) {
        footer.removeEventListener("mousemove", handleMouseMove);
        footer.removeEventListener("mouseenter", () => setIsHovering(true));
        footer.removeEventListener("mouseleave", () => setIsHovering(false));
      }
    };
  }, []);

  const socialLinks = [
    {
      name: "LinkedIn",
      href: "#",
      color: "blue",
      gradient: "from-blue-500 to-blue-600",
      borderColor: "border-blue-500/50 hover:border-blue-400",
      textColor: "text-blue-400 group-hover:text-white",
      shadowColor: "hover:shadow-[0_0_25px_rgba(59,130,246,0.6)]",
      icon: (
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      ),
    },
    {
      name: "GitHub",
      href: "#",
      color: "indigo",
      gradient: "from-indigo-500 to-indigo-600",
      borderColor: "border-indigo-500/50 hover:border-indigo-400",
      textColor: "text-indigo-400 group-hover:text-white",
      shadowColor: "hover:shadow-[0_0_25px_rgba(129,140,248,0.6)]",
      icon: (
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      ),
    },
    {
      name: "YouTube",
      href: "#",
      color: "blue-600",
      gradient: "from-blue-600 to-blue-700",
      borderColor: "border-blue-600/50 hover:border-blue-500",
      textColor: "text-blue-500 group-hover:text-white",
      shadowColor: "hover:shadow-[0_0_25px_rgba(37,99,235,0.6)]",
      icon: (
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      ),
    },
  ];

  return (
    <footer
      ref={footerRef}
      className="bg-black border-t-2 border-blue-500/30 relative overflow-hidden"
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
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:40px_40px] transition-all duration-1000"
          style={{
            transform: isHovering ? "scale(1.02)" : "scale(1)",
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
              background: `radial-gradient(circle, rgba(59,130,246,${particle.opacity * 2}) 0%, transparent 70%)`,
              filter: `blur(${particle.size * 0.3}px)`,
            }}
          />
        ))}
      </div>

      {/* Interactive Radial Gradient */}
      <div
        className="absolute inset-0 transition-all duration-500"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(59,130,246,0.08) 0%, rgba(30,64,175,0.03) 50%, transparent 80%)`,
        }}
      />

      {/* Animated Scanning Line */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent transition-all duration-100"
          style={{ bottom: `${scanlinePosition}%` }}
        />
      </div>

      {/* Top Border Animation */}
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-pulse" />

      <div className="max-w-6xl mx-auto px-4 py-12 relative z-10">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Brand Section */}
          <div className="text-center md:text-left group cursor-pointer">
            <h3
              className="text-3xl font-bold text-blue-400 mb-3 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-blue-300 hover:via-blue-400 hover:to-indigo-400 transition-all duration-500 transform hover:scale-105"
              onMouseEnter={(e) => {
                e.target.style.textShadow = "0 0 20px rgba(59,130,246,0.8)";
              }}
              onMouseLeave={(e) => {
                e.target.style.textShadow = "none";
              }}
            >
              Doruk Aytekin
            </h3>
            <p className="text-blue-200/80 group-hover:text-blue-100 transition-colors duration-300 text-lg">
              Azure Cloud Engineer & DevOps Specialist
            </p>

            {/* Animated Underline */}
            <div className="w-0 group-hover:w-full h-0.5 bg-gradient-to-r from-blue-400 to-indigo-400 transition-all duration-500 mx-auto md:mx-0 mt-2" />

            {/* Status Indicator */}
            <div className="flex items-center justify-center md:justify-start mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2" />
              <span className="text-sm text-green-300">
                Available for Projects
              </span>
            </div>
          </div>

          {/* Social Links Section */}
          <div className="flex justify-center space-x-6">
            {socialLinks.map((social, index) => (
              <a
                key={social.name}
                href={social.href}
                className="group relative transform hover:scale-110 transition-all duration-300"
                onMouseEnter={() => setActiveSocial(index)}
                onMouseLeave={() => setActiveSocial(null)}
                onClick={(e) => {
                  e.preventDefault();
                  alert(`Connect with me on ${social.name}! 🚀`);
                }}
              >
                {/* Holographic Glow Effect */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${social.gradient} rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse`}
                />

                {/* Rotating Ring */}
                {activeSocial === index && (
                  <div className="absolute inset-0 rounded-full border-2 border-blue-400/50 animate-spin-slow" />
                )}

                <div
                  className={`relative bg-black/90 p-4 rounded-full border-2 ${social.borderColor} transition-all duration-300 transform hover:rotate-12 ${social.shadowColor} backdrop-blur-sm`}
                >
                  <svg
                    className={`w-6 h-6 ${social.textColor} transition-all duration-300`}
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {social.icon}
                  </svg>

                  {/* Connection Pulse */}
                  {activeSocial === index && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-ping" />
                  )}
                </div>

                {/* Tooltip */}
                {activeSocial === index && (
                  <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 px-3 py-1 bg-black/90 border border-blue-400/30 rounded-lg text-blue-200 text-sm whitespace-nowrap animate-fade-in">
                    {social.name}
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-2 h-2 bg-black rotate-45 border-r border-b border-blue-400/30" />
                  </div>
                )}
              </a>
            ))}
          </div>

          {/* Copyright Section */}
          <div className="text-center md:text-right group">
            <p className="text-blue-200/70 group-hover:text-blue-100 transition-all duration-300 mb-2">
              &copy; 2025 Doruk Aytekin. All rights reserved.
            </p>

            {/* Tech Badge */}
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-xs text-blue-300 opacity-0 group-hover:opacity-100 transition-all duration-300">
              <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
              <span>Built with React & Future Tech</span>
            </div>
          </div>
        </div>

        {/* Bottom Navigation Dots */}
        <div className="flex justify-center space-x-4 mt-8 pt-8 border-t border-blue-500/20">
          {["About", "Certificates", "Contact"].map((section, index) => (
            <button
              key={section}
              className="group flex items-center space-x-2 px-4 py-2 bg-black/50 border border-blue-500/20 rounded-full hover:border-blue-400/40 transition-all duration-300 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]"
              onClick={() => {
                document
                  .getElementById(section.toLowerCase())
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <div className="w-2 h-2 bg-blue-400 rounded-full group-hover:animate-pulse" />
              <span className="text-blue-200/80 group-hover:text-blue-100 transition-colors duration-300 text-sm">
                {section}
              </span>
            </button>
          ))}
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
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}</style>
    </footer>
  );
}

export default Footer;
