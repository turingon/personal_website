import { useState, useEffect, useRef } from "react";

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeNavItem, setActiveNavItem] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isScrolled, setIsScrolled] = useState(false);
  const [particles, setParticles] = useState([]);
  const headerRef = useRef(null);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Initialize floating particles
  useEffect(() => {
    const newParticles = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 1 + 0.5,
      speed: Math.random() * 0.1 + 0.05,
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
          x: (particle.x + particle.speed) % 100,
          y: particle.y + Math.sin(Date.now() * 0.001 + particle.id) * 0.02,
        })),
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mouse tracking
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (headerRef.current) {
        const rect = headerRef.current.getBoundingClientRect();
        setMousePosition({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        });
      }
    };

    const header = headerRef.current;
    if (header) {
      header.addEventListener("mousemove", handleMouseMove);
    }

    return () => {
      if (header) {
        header.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, []);

  const socialLinks = [
    {
      name: "LinkedIn",
      href: "#",
      gradient: "from-blue-500 to-blue-600",
      borderColor: "border-blue-500/50 hover:border-blue-400",
      textColor: "text-blue-400 group-hover:text-white",
      shadowColor: "hover:shadow-[0_0_20px_rgba(59,130,246,0.6)]",
      icon: (
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      ),
    },
    {
      name: "GitHub",
      href: "#",
      gradient: "from-indigo-500 to-indigo-600",
      borderColor: "border-indigo-500/50 hover:border-indigo-400",
      textColor: "text-indigo-400 group-hover:text-white",
      shadowColor: "hover:shadow-[0_0_20px_rgba(129,140,248,0.6)]",
      icon: (
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      ),
    },
    {
      name: "YouTube",
      href: "#",
      gradient: "from-blue-600 to-blue-700",
      borderColor: "border-blue-600/50 hover:border-blue-500",
      textColor: "text-blue-500 group-hover:text-white",
      shadowColor: "hover:shadow-[0_0_20px_rgba(37,99,235,0.6)]",
      icon: (
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      ),
    },
  ];

  return (
    <>
      <div
        ref={headerRef}
        className={`bg-black/95 backdrop-blur-md shadow-2xl sticky top-0 z-50 border-b-2 transition-all duration-500 overflow-hidden ${
          isScrolled
            ? "border-blue-400/50 shadow-[0_4px_30px_rgba(59,130,246,0.3)]"
            : "border-blue-500/30"
        }`}
      >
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

        {/* Interactive Background Gradient */}
        <div
          className="absolute inset-0 transition-all duration-300 opacity-30"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(59,130,246,0.1) 0%, transparent 50%)`,
          }}
        />

        {/* Animated Border Lines */}
        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-pulse" />

        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center relative z-10">
          {/* Brand Logo */}
          <div
            className="text-3xl font-bold text-blue-400 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-blue-300 hover:via-blue-400 hover:to-indigo-400 transition-all duration-500 cursor-pointer transform hover:scale-105 relative group"
            onMouseEnter={(e) => {
              e.target.style.textShadow = "0 0 25px rgba(59,130,246,0.8)";
            }}
            onMouseLeave={(e) => {
              e.target.style.textShadow = "none";
            }}
          >
            Doruk Aytekin
            {/* Brand Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-indigo-400/20 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            {/* Status Indicator */}
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute inset-0 bg-green-400 rounded-full animate-ping" />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {["About", "Certificates", "Projects", "Blog"].map(
              (item, index) => (
                <a
                  key={item}
                  href={
                    item === "Projects" || item === "Blog"
                      ? `/${item.toLowerCase()}`
                      : `#${item.toLowerCase()}`
                  }
                  className="relative text-blue-200/80 hover:text-blue-300 transition-all duration-300 cursor-pointer group transform hover:scale-105"
                  onMouseEnter={() => setActiveNavItem(index)}
                  onMouseLeave={() => setActiveNavItem(null)}
                >
                  {item}

                  {/* Animated Underline */}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-indigo-500 group-hover:w-full transition-all duration-300 shadow-[0_0_10px_rgba(59,130,246,0.6)]" />

                  {/* Hover Glow Effect */}
                  {activeNavItem === index && (
                    <div className="absolute inset-0 bg-blue-500/10 rounded-lg blur-sm -z-10 animate-pulse" />
                  )}

                  {/* Active Indicator */}
                  {activeNavItem === index && (
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-400 rounded-full animate-pulse" />
                  )}
                </a>
              ),
            )}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="relative text-blue-200 hover:text-blue-300 transition-all duration-300 p-2 rounded-lg border border-blue-500/30 hover:border-blue-400/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)] backdrop-blur-sm group"
            >
              {/* Button Glow Effect */}
              <div className="absolute inset-0 bg-blue-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <svg
                className={`w-6 h-6 transition-all duration-300 relative z-10 ${
                  isMobileMenuOpen ? "rotate-180 scale-110" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black/90 backdrop-blur-md z-40 transition-all duration-500 md:hidden ${
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={closeMobileMenu}
      >
        {/* Overlay Particles */}
        {isMobileMenuOpen && (
          <div className="absolute inset-0">
            {Array.from({ length: 20 }, (_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-ping"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Mobile Menu Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-black/95 border-l-2 border-blue-500/30 backdrop-blur-md z-50 transform transition-all duration-500 ease-in-out md:hidden overflow-hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Menu Background Effects */}
        <div className="absolute inset-0">
          {/* Animated Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.05)_1px,transparent_1px)] bg-[size:30px_30px] opacity-50" />

          {/* Gradient Orbs */}
          <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
          <div
            className="absolute bottom-1/4 left-1/4 w-24 h-24 bg-indigo-500/10 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "1s" }}
          />
        </div>

        <div className="p-6 pt-20 relative z-10">
          {/* Menu Header */}
          <div className="mb-8 text-center">
            <div className="text-blue-400 font-bold text-xl mb-2">
              Navigation
            </div>
            <div className="w-16 h-0.5 bg-gradient-to-r from-blue-400 to-indigo-400 mx-auto animate-pulse" />
          </div>

          <nav className="space-y-6">
            {["About", "Certificates", "Projects", "Blog"].map(
              (item, index) => (
                <a
                  key={item}
                  href={
                    item === "Projects" || item === "Blog"
                      ? `/${item.toLowerCase()}`
                      : `#${item.toLowerCase()}`
                  }
                  onClick={closeMobileMenu}
                  className="block relative text-xl text-blue-200/80 hover:text-blue-300 transition-all duration-300 py-4 px-6 rounded-xl hover:bg-blue-500/10 border-2 border-transparent hover:border-blue-500/30 transform hover:scale-105 hover:translate-x-2 group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center justify-between">
                    <span className="relative z-10">{item}</span>
                    <div className="w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 animate-pulse transition-opacity duration-300" />
                  </div>

                  {/* Menu Item Glow */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />

                  {/* Border Animation */}
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-indigo-400 group-hover:w-full transition-all duration-500" />
                </a>
              ),
            )}
          </nav>

          {/* Social Links Section */}
          <div className="mt-12 pt-8 border-t-2 border-blue-500/20">
            <p className="text-blue-200/60 text-sm mb-6 text-center">
              Connect with me
            </p>
            <div className="flex justify-center space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="group relative transform hover:scale-110 transition-all duration-300"
                  onClick={(e) => {
                    e.preventDefault();
                    alert(`Connect with me on ${social.name}! 🚀`);
                  }}
                >
                  {/* Social Link Glow */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${social.gradient} rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />

                  <div
                    className={`relative bg-black/90 p-3 rounded-full border-2 ${social.borderColor} transition-all duration-300 ${social.shadowColor} backdrop-blur-sm`}
                  >
                    <svg
                      className={`w-5 h-5 ${social.textColor} transition-all duration-300`}
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      {social.icon}
                    </svg>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Close Instructions */}
          <div className="mt-8 pt-6 border-t border-blue-500/10 text-center">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-xs text-blue-300">
              <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
              <span>Tap anywhere outside to close</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out forwards;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}

export default Header;
