// Hero Component
// Hero Component
function Hero() {
  return (
    <div className="bg-gradient-to-br from-black via-gray-900 to-slate-900 min-h-screen flex items-center relative overflow-hidden">
      {/* Advanced animated background elements */}
      <div className="absolute inset-0">
        {/* Floating orbs with enhanced animations */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-400/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-blue-600/10 rounded-full blur-2xl animate-bounce delay-500"></div>

        {/* Animated grid pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/5 to-transparent animate-pulse"></div>
          <div
            className="absolute inset-0 bg-repeat opacity-30"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23059ff5' stroke-width='0.5'%3E%3Cpath d='m0 40 40-40M0 0l40 40'/%3E%3C/g%3E%3C/svg%3E")`,
            }}
          ></div>
        </div>

        {/* Floating particles */}
        <div className="absolute top-10 right-20 w-2 h-2 bg-blue-400 rounded-full animate-ping delay-300"></div>
        <div className="absolute bottom-32 left-16 w-3 h-3 bg-cyan-500 rounded-full animate-ping delay-700"></div>
        <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-blue-300 rounded-full animate-ping delay-1000"></div>
      </div>

      {/* Scanning line effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-pulse opacity-60"></div>
        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse delay-500 opacity-60"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 animate-fade-in">
            Hi, I'm{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-600 drop-shadow-[0_0_30px_rgba(59,130,246,0.8)] animate-pulse">
              Doruk Aytekin
            </span>
          </h1>
          <div className="mb-8">
            <p className="text-xl md:text-2xl text-gray-200 mb-2 hover:text-blue-300 transition-all duration-500 transform hover:scale-105">
              Cloud & DevOps Engineer
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-4">
              <span className="px-3 py-1 bg-blue-900/30 border border-blue-500/50 rounded-full text-blue-300 text-sm hover:bg-blue-800/40 hover:border-blue-400 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                Azure
              </span>
              <span className="px-3 py-1 bg-cyan-900/30 border border-cyan-500/50 rounded-full text-cyan-300 text-sm hover:bg-cyan-800/40 hover:border-cyan-400 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                Kubernetes
              </span>
              <span className="px-3 py-1 bg-blue-900/30 border border-blue-500/50 rounded-full text-blue-300 text-sm hover:bg-blue-800/40 hover:border-blue-400 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                Docker
              </span>
              <span className="px-3 py-1 bg-cyan-900/30 border border-cyan-500/50 rounded-full text-cyan-300 text-sm hover:bg-cyan-800/40 hover:border-cyan-400 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                CI/CD
              </span>
            </div>
          </div>

          <div className="flex justify-center md:justify-start space-x-6">
            <a href="#" className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full blur-lg opacity-60 group-hover:opacity-100 transition-all duration-300 group-hover:blur-xl animate-pulse"></div>
              <div className="relative bg-black/80 p-4 rounded-full border border-blue-500/50 hover:border-blue-400 transition-all duration-300 transform hover:scale-110 hover:rotate-3 hover:shadow-[0_0_40px_rgba(59,130,246,0.8)] backdrop-blur-sm">
                <svg
                  className="w-6 h-6 text-blue-400 group-hover:text-white group-hover:rotate-12 transition-all duration-300"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </div>
            </a>
            <a href="#" className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-slate-600 to-blue-500 rounded-full blur-lg opacity-60 group-hover:opacity-100 transition-all duration-300 group-hover:blur-xl animate-pulse delay-200"></div>
              <div className="relative bg-black/80 p-4 rounded-full border border-slate-600/50 hover:border-blue-400 transition-all duration-300 transform hover:scale-110 hover:rotate-3 hover:shadow-[0_0_40px_rgba(100,116,139,0.8)] backdrop-blur-sm">
                <svg
                  className="w-6 h-6 text-slate-400 group-hover:text-white group-hover:rotate-12 transition-all duration-300"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </div>
            </a>
            <a href="#" className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full blur-lg opacity-60 group-hover:opacity-100 transition-all duration-300 group-hover:blur-xl animate-pulse delay-400"></div>
              <div className="relative bg-black/80 p-4 rounded-full border border-blue-600/50 hover:border-blue-400 transition-all duration-300 transform hover:scale-110 hover:rotate-3 hover:shadow-[0_0_40px_rgba(37,99,235,0.8)] backdrop-blur-sm">
                <svg
                  className="w-6 h-6 text-blue-400 group-hover:text-white group-hover:rotate-12 transition-all duration-300"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </div>
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="relative group">
            {/* Outer rotating ring */}
            <div className="absolute inset-0 rounded-full border-2 border-blue-500/30 animate-spin w-80 h-80 sm:w-96 sm:h-96"></div>
            <div className="absolute inset-4 rounded-full border border-cyan-400/20 animate-ping"></div>

            {/* Glowing background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-cyan-400/10 to-blue-700/20 rounded-full blur-2xl opacity-60 group-hover:opacity-90 animate-pulse transition-all duration-700"></div>

            {/* Main container */}
            <div className="relative w-60 h-60 sm:w-80 sm:h-80 bg-gradient-to-br from-black via-gray-900/80 to-slate-900/60 rounded-full shadow-2xl flex items-center justify-center border-2 border-blue-500/40 hover:border-blue-400/70 transition-all duration-500 hover:shadow-[0_0_60px_rgba(59,130,246,0.6)] backdrop-blur-sm group-hover:scale-105 group-hover:rotate-2">
              {/* Inner glowing ring */}
              <div className="absolute inset-4 rounded-full border border-cyan-400/30 group-hover:border-cyan-300/50 transition-all duration-300 animate-pulse"></div>

              {/* Logo container */}
              <div className="w-52 h-52 sm:w-72 sm:h-72 bg-black/90 rounded-full flex items-center justify-center border-2 border-blue-500/30 hover:border-blue-400/50 transition-all duration-300 hover:shadow-[inset_0_0_30px_rgba(59,130,246,0.2)] backdrop-blur-xl group-hover:scale-95">
                <img
                  className="rounded-full transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-3"
                  src="/logo.png"
                  alt="logo"
                />
              </div>

              {/* Floating tech icons around the image */}
              <div
                className="absolute inset-0 animate-spin"
                style={{ animationDuration: "20s" }}
              >
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-400 rounded-full animate-ping"></div>
                <div className="absolute top-1/2 -right-2 transform -translate-y-1/2 w-3 h-3 bg-cyan-400 rounded-full animate-ping delay-1000"></div>
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full animate-ping delay-500"></div>
                <div className="absolute top-1/2 -left-2 transform -translate-y-1/2 w-3 h-3 bg-cyan-500 rounded-full animate-ping delay-1500"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom tech indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-4 opacity-60">
        <div className="w-2 h-8 bg-blue-500/50 animate-pulse"></div>
        <div className="w-2 h-6 bg-cyan-400/50 animate-pulse delay-200"></div>
        <div className="w-2 h-10 bg-blue-600/50 animate-pulse delay-400"></div>
        <div className="w-2 h-4 bg-cyan-500/50 animate-pulse delay-600"></div>
        <div className="w-2 h-7 bg-blue-400/50 animate-pulse delay-800"></div>
      </div>
    </div>
  );
}

export default Hero;
