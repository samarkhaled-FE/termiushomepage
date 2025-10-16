// Inline Termius logo will be used from Footer for consistent branding

export default function Hero() {
  return (
  <div className="relative min-h-[120vh] overflow-hidden animated-hero-bg">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20"></div>

        <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div aria-hidden="true" className="w-28 h-auto flex-shrink-0" dangerouslySetInnerHTML={{ __html: `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 30" fill="none"><g fill="#fff"><path d="M 46.176 10.211 L 43.848 10.211 L 43.848 11.303 C 43.848 12.089 43.42 12.686 42.53 12.686 L 42.102 12.686 L 42.102 14.957 L 43.608 14.957 L 43.608 18.594 C 43.608 20.285 44.687 21.326 46.45 21.326 C 47.271 21.326 47.699 21.138 47.802 21.087 L 47.802 18.936 C 47.648 18.97 47.391 19.021 47.117 19.021 C 46.553 19.021 46.176 18.833 46.176 18.133 L 46.176 14.957 L 47.836 14.957 L 47.836 12.686 L 46.176 12.686 Z M 51.568 15.914 L 54.974 15.914 C 54.94 15.265 54.495 14.479 53.262 14.479 C 52.167 14.479 51.619 15.282 51.568 15.914 Z M 55.162 18.116 L 57.336 18.731 C 56.925 20.199 55.573 21.429 53.416 21.429 C 51.071 21.429 48.983 19.755 48.983 16.904 C 48.983 14.172 51.02 12.43 53.228 12.43 C 55.864 12.43 57.49 14.052 57.49 16.784 C 57.49 17.143 57.456 17.536 57.439 17.587 L 51.516 17.587 C 51.567 18.543 52.44 19.226 53.45 19.226 C 54.392 19.226 54.922 18.782 55.162 18.116 Z M 64.576 12.686 C 64.405 12.635 64.148 12.601 63.892 12.601 C 63.207 12.601 62.128 12.874 61.683 13.83 L 61.683 12.686 L 59.167 12.686 L 59.167 21.173 L 61.769 21.173 L 61.769 17.467 C 61.769 15.777 62.71 15.162 63.755 15.162 C 64.011 15.162 64.285 15.179 64.576 15.248 Z M 68.668 21.173 L 68.668 16.289 C 68.668 15.521 69.165 14.821 70.072 14.821 C 71.013 14.821 71.441 15.453 71.441 16.255 L 71.441 21.173 L 74.009 21.173 L 74.009 16.272 C 74.009 15.521 74.505 14.821 75.429 14.821 C 76.354 14.821 76.782 15.453 76.782 16.255 L 76.782 21.173 L 79.298 21.173 L 79.298 15.674 C 79.298 13.369 77.757 12.43 76.149 12.43 C 75.002 12.43 74.18 12.806 73.512 13.762 C 73.084 12.926 72.211 12.43 70.996 12.43 C 70.072 12.43 68.976 12.908 68.549 13.66 L 68.549 12.686 L 66.067 12.686 L 66.067 21.173 Z M 84.089 21.173 L 84.089 12.686 L 81.487 12.686 L 81.487 21.173 Z M 81.265 10.091 C 81.265 10.928 81.95 11.611 82.771 11.611 C 83.627 11.611 84.312 10.928 84.312 10.091 C 84.312 9.255 83.627 8.572 82.771 8.572 C 81.95 8.572 81.265 9.255 81.265 10.091 Z M 91.86 21.173 L 94.359 21.173 C 94.343 21.036 94.274 20.421 94.274 19.653 L 94.274 12.686 L 91.672 12.686 L 91.672 17.519 C 91.672 18.372 91.124 18.97 90.251 18.97 C 89.327 18.97 88.882 18.321 88.882 17.502 L 88.882 12.686 L 86.28 12.686 L 86.28 18.048 C 86.28 19.858 87.444 21.36 89.515 21.36 C 90.372 21.36 91.347 21.053 91.792 20.319 C 91.792 20.541 91.826 21.019 91.86 21.173 Z M 95.867 18.765 C 95.935 19.704 96.791 21.429 99.461 21.429 C 101.738 21.429 102.85 20.011 102.85 18.56 C 102.85 17.314 101.994 16.255 100.231 15.896 L 99.102 15.674 C 98.725 15.606 98.434 15.401 98.434 15.043 C 98.434 14.599 98.862 14.309 99.358 14.309 C 100.145 14.309 100.505 14.787 100.574 15.35 L 102.73 14.957 C 102.644 13.967 101.789 12.43 99.324 12.43 C 97.424 12.43 96.055 13.694 96.055 15.248 C 96.055 16.443 96.773 17.467 98.588 17.86 L 99.563 18.082 C 100.197 18.219 100.402 18.475 100.402 18.782 C 100.402 19.158 100.077 19.516 99.409 19.516 C 98.52 19.516 98.109 18.953 98.075 18.372 Z"/><path d="M 26.113 25.795 C 31.117 25.795 35.186 21.736 35.186 16.745 C 35.186 14.259 34.126 11.842 32.316 10.141 C 32.277 5.331 28.343 1.431 23.512 1.431 C 22.109 1.431 20.743 1.761 19.507 2.392 C 17.882 0.86 15.733 0 13.467 0 C 8.74 0 4.873 3.733 4.672 8.4 C 1.807 9.997 0 13.028 0 16.342 C 0 21.358 4.089 25.437 9.118 25.437 C 9.356 25.437 9.594 25.428 9.832 25.41 C 11.511 28.229 14.583 30 17.907 30 C 21.086 30 24.017 28.407 25.747 25.788 C 25.869 25.793 25.991 25.795 26.113 25.795 Z M 17.907 27.612 C 15.214 27.612 12.736 26.044 11.582 23.612 L 11.191 22.789 L 10.292 22.947 C 9.907 23.015 9.512 23.049 9.118 23.049 C 5.411 23.049 2.394 20.039 2.394 16.342 C 2.394 13.703 3.948 11.307 6.361 10.223 L 7.103 9.89 L 7.065 9.079 C 7.06 8.98 7.058 8.88 7.058 8.782 C 7.058 5.258 9.934 2.388 13.467 2.388 C 15.369 2.388 17.151 3.217 18.375 4.67 L 19.065 5.488 L 19.956 4.894 C 21.014 4.19 22.24 3.82 23.512 3.82 C 27.045 3.82 29.922 6.689 29.922 10.213 C 29.922 10.34 29.918 10.469 29.91 10.595 L 29.873 11.204 L 30.345 11.591 C 31.876 12.846 32.792 14.775 32.792 16.745 C 32.792 20.417 29.795 23.407 26.113 23.407 C 25.829 23.407 25.541 23.388 25.257 23.352 L 24.444 23.248 L 24.053 23.966 C 22.824 26.218 20.475 27.612 17.907 27.612 Z M 22.455 18.057 L 22.478 18.047 C 22.789 17.913 22.901 17.796 22.901 17.472 L 22.901 17.066 C 22.901 16.708 22.694 16.478 22.357 16.478 L 22.339 16.478 L 22.271 16.493 C 21.518 16.757 20.777 16.891 20.07 16.891 C 19.365 16.891 18.67 16.758 18.004 16.496 L 17.984 16.488 L 17.909 16.478 C 17.572 16.478 17.366 16.708 17.366 17.066 L 17.366 17.472 C 17.366 17.777 17.481 17.915 17.749 18.031 L 17.778 18.043 L 17.808 18.055 C 18.536 18.366 19.298 18.524 20.071 18.524 C 20.841 18.524 21.642 18.367 22.455 18.057 Z M 12.073 14.715 C 12.073 14.387 12.244 14.207 12.472 14.159 L 14.673 13.582 L 12.467 13.005 C 12.238 12.945 12.073 12.765 12.073 12.45 L 12.073 11.758 C 12.073 11.455 12.255 11.325 12.464 11.325 C 12.531 11.325 12.601 11.34 12.67 11.366 L 16.598 12.634 C 16.897 12.733 17.061 12.972 17.061 13.299 L 17.061 13.866 C 17.061 14.193 16.897 14.432 16.598 14.531 L 12.662 15.802 C 12.595 15.821 12.536 15.831 12.478 15.831 C 12.232 15.831 12.073 15.654 12.073 15.397 Z"/></g></svg>
          ` }} />
          </div>

        <div className="hidden md:flex items-center gap-8 text-sm">
          <button className="text-gray-300 hover:text-white transition-colors">Product</button>
          <button className="text-gray-300 hover:text-white transition-colors">Pricing</button>
          <button className="text-gray-300 hover:text-white transition-colors">Security</button>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-gray-300 hover:text-white transition-colors">Log in</button>
          <button className="bg-white text-[#0a0e27] px-4 py-2 rounded-md font-medium hover:bg-gray-100 transition-colors">
            Sign up
          </button>
        </div>
      </nav>

  <div className="relative z-10 max-w-7xl mx-auto px-8 pt-36 pb-40">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(7593deg, rgba(90,94,115,1) -23%, rgba(237,241,242,1) 62%)' }}>
              Modern SSH Client
            </span>
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(7593deg, rgba(90,94,115,1) -23%, rgba(237,241,242,1) 62%)' }}>
              Built for Productivity and Collaboration
            </span>
          </p>

          <a href="https://account.termius.com/signup" target="_blank" rel="noopener" className="inline-flex items-center gap-3 mx-auto px-6 py-3 rounded-lg text-white font-medium" style={{ background: 'linear-gradient(283deg, rgb(39,183,182) 0%, rgb(71,151,248) 100%)' }}>
            <span>Start Connecting</span>
          </a>

          <div className="flex items-center justify-center gap-3 mt-16 text-gray-100 text-sm">
            {/* macOS */}
            <div className="flex items-center gap-2 bg-gray-800/80 rounded px-3 py-1">
              <span className="w-5 h-5 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M16.365 1.43c0 1.14-.93 2.07-2.07 2.07-.04 0-.08 0-.12-.01-.17-1.09.95-2.08 2.07-2.06.08 0 .12 0 .12 0zm2.13 3.56c-1.14-.07-2.1.65-2.65.65-.56 0-1.42-.63-2.34-.61-.96.01-1.85.56-2.34 1.43-1 .17-3.02 1.18-3.99 3.5-.85 2.04-.22 5.08.67 6.75.45.85.98 1.8 1.68 1.77.67-.03.92-.43 1.72-.43.8 0 1.02.43 1.72.43.7 0 1.18-.87 1.62-1.72.51-.99.72-1.94.73-1.99-.02-.01-1.41-.54-1.43-2.13-.01-1.34 1.09-1.97 1.14-2 .62-.44 1.51-.5 2.15-.19.51.25.76.7.76 1.13 0 .45-.18.89-.54 1.25-.3.3-.41.45-.41.7 0 .23.13.38.41.67.26.28.54.7.54 1.18 0 .47-.16.97-.48 1.38-.29.37-.76.81-1.48.81-.37 0-.75-.13-1.09-.26-.34-.13-.66-.25-1.01-.25-.36 0-.7.13-1.05.26-.34.13-.7.27-1.09.27-.7 0-1.16-.43-1.45-.8-.32-.41-.48-.91-.48-1.38 0-.48.28-.9.54-1.18.28-.29.41-.44.41-.67 0-.25-.11-.4-.41-.7-.36-.36-.54-.8-.54-1.25 0-.43.25-.88.76-1.13.64-.31 1.53-.25 2.15.19.05.03 1.15.66 1.14 2-.02 1.59-1.41 2.12-1.43 2.13.01.05.22 1 .73 1.99.44.85.92 1.72 1.62 1.72.7 0 .92-.43 1.72-.43.8 0 1.05.4 1.72.43.7.03 1.23-.92 1.68-1.77.89-1.67 1.52-4.71.67-6.75-.97-2.32-2.99-3.33-3.99-3.5zm-4.5 15.13c.36 0 .7.13 1.05.26.34.13.7.27 1.09.27.7 0 1.16-.43 1.45-.8.32-.41.48-.91.48-1.38 0-.48-.28-.9-.54-1.18-.28-.29-.41-.44-.41-.67 0-.25.11-.4.41-.7.36-.36.54-.8.54-1.25 0-.43-.25-.88-.76-1.13-.64-.31-1.53-.25-2.15.19-.05.03-1.15.66-1.14 2 .02 1.59 1.41 2.12 1.43 2.13-.01.05-.22 1-.73 1.99-.44.85-.92 1.72-1.62 1.72-.7 0-.92-.43-1.72-.43-.8 0-1.05.4-1.72.43-.7.03-1.23-.92-1.68-1.77-.89-1.67-1.52-4.71-.67-6.75.97-2.32 2.99-3.33 3.99-3.5.49-.87 1.38-1.42 2.34-1.43.92-.02 1.78.61 2.34.61.55 0 1.51-.72 2.65-.65 1 .17 3.02 1.18 3.99 3.5.85 2.04.22 5.08-.67 6.75-.45.85-.98 1.8-1.68 1.77-.67-.03-.92-.43-1.72-.43-.8 0-1.02.43-1.72.43-.7 0-1.18-.87-1.62-1.72-.51-.99-.72-1.94-.73-1.99.02-.01 1.41-.54 1.43-2.13.01-1.34-1.09-1.97-1.14-2-.62-.44-1.51-.5-2.15-.19-.51.25-.76.7-.76 1.13 0 .45.18.89.54 1.25.3.3.41.45.41.7 0 .23-.13.38-.41.67-.26.28-.54.7-.54 1.18 0 .47.16.97.48 1.38.29.37.76.81 1.48.81.37 0 .75-.13 1.09-.26.34-.13.66-.25 1.01-.25z"/></svg>
              </span>
              <span>macOS</span>
            </div>
            {/* Windows */}
            <div className="flex items-center gap-2 bg-gray-800/80 rounded px-3 py-1">
              <span className="w-5 h-5 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M2 4.5l8.5-1.2v8.2H2V4.5zm9.5-1.3l10.5-1.5v11H11.5V3.2zm10.5 12.1v10.5l-10.5-1.5V15.3h10.5zm-11.5 9.2L2 19.5v-6.2h8.5v8.2z"/></svg>
              </span>
              <span>Windows</span>
            </div>
            {/* Linux */}
            <div className="flex items-center gap-2 bg-gray-800/80 rounded px-3 py-1">
              <span className="w-5 h-5 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12 2C7.03 2 3 6.03 3 11c0 3.87 2.69 7.16 6.44 7.88.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.62.57-3.17-1.26-3.17-1.26-.45-1.15-1.1-1.46-1.1-1.46-.9-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.09-.24-4.29-1.04-4.29-4.62 0-1.02.36-1.85.95-2.5-.1-.24-.41-1.22.09-2.54 0 0 .78-.25 2.55.95A8.8 8.8 0 0112 6.8c.79.004 1.59.11 2.34.32 1.77-1.2 2.55-.95 2.55-.95.5 1.32.19 2.3.09 2.54.59.65.95 1.48.95 2.5 0 3.59-2.2 4.38-4.3 4.61.36.31.68.92.68 1.85 0 1.33-.01 2.41-.01 2.74 0 .27.18.58.69.48C18.31 18.16 21 14.87 21 11c0-4.97-4.03-9-9-9z"/></svg>
              </span>
              <span>Linux</span>
            </div>
            {/* iOS */}
            <div className="flex items-center gap-2 bg-gray-800/80 rounded px-3 py-1">
              <span className="w-5 h-5 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M17.5 2c-1.38 0-2.5 1.12-2.5 2.5S16.12 7 17.5 7 20 5.88 20 4.5 18.88 2 17.5 2zm-7.5 2C7.12 4 6 5.12 6 6.5S7.12 9 8.5 9 11 7.88 11 6.5 9.88 4 8.5 4zm7.5 2c-.83 0-1.5.67-1.5 1.5S15.17 9 16 9s1.5-.67 1.5-1.5S16.83 6 16 6zm-7.5 2c-.83 0-1.5.67-1.5 1.5S7.67 11 8.5 11s1.5-.67 1.5-1.5S9.33 8 8.5 8zm7.5 2c-.83 0-1.5.67-1.5 1.5S15.17 13 16 13s1.5-.67 1.5-1.5S16.83 10 16 10zm-7.5 2c-.83 0-1.5.67-1.5 1.5S7.67 15 8.5 15s1.5-.67 1.5-1.5S9.33 12 8.5 12zm7.5 2c-.83 0-1.5.67-1.5 1.5S15.17 17 16 17s1.5-.67 1.5-1.5S16.83 14 16 14zm-7.5 2c-.83 0-1.5.67-1.5 1.5S7.67 19 8.5 19s1.5-.67 1.5-1.5S9.33 16 8.5 16zm7.5 2c-.83 0-1.5.67-1.5 1.5S15.17 21 16 21s1.5-.67 1.5-1.5S16.83 18 16 18z"/></svg>
              </span>
              <span>iOS</span>
            </div>
            {/* Android */}
            <div className="flex items-center gap-2 bg-gray-800/80 rounded px-3 py-1">
              <span className="w-5 h-5 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M17.6 9.48l1.43-2.48c.13-.23.05-.52-.18-.65a.5.5 0 00-.65.18l-1.44 2.5A7.97 7.97 0 0012 8c-1.13 0-2.2.23-3.16.65l-1.44-2.5a.5.5 0 00-.65-.18c-.23.13-.31.42-.18.65l1.43 2.48A7.98 7.98 0 004 13.5c0 2.21 1.79 4 4 4h8c2.21 0 4-1.79 4-4 0-1.7-1.07-3.15-2.4-4.02zM7 17c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1zm10 0c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1z"/></svg>
              </span>
              <span>Android</span>
            </div>
          </div>
        </div>

        <div className="mt-20 relative">
          <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6 shadow-2xl max-w-4xl mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="ml-4 text-gray-400 text-sm">Terminal</span>
              <span className="ml-auto bg-green-500/20 text-green-400 px-3 py-1 rounded text-xs">
                ● Connected
              </span>
            </div>

            <div className="font-mono text-sm space-y-2">
              <div className="text-gray-500">$ ssh user@server.com</div>
              <div className="text-green-400">Welcome to Ubuntu 22.04 LTS</div>
              <div className="text-gray-400">Last login: Mon Oct 12 14:23:45 2025</div>
              <div className="text-gray-500 mt-4">$ ls -la</div>
              <div className="text-blue-400">drwxr-xr-x  5 user group  4096 Oct 12 14:20 .</div>
              <div className="text-blue-400">drwxr-xr-x  3 user group  4096 Oct 10 09:15 ..</div>
              <div className="text-green-400">-rw-r--r--  1 user group   220 Oct  8 12:30 config.json</div>
              <div className="text-green-400">-rwxr-xr-x  1 user group  8192 Oct 12 14:15 deploy.sh</div>
              <div className="flex items-center gap-2 mt-4">
                <span className="text-gray-500">$</span>
                <span className="w-2 h-4 bg-cyan-400 animate-pulse"></span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0e27] to-transparent"></div>
    </div>
  )
}
