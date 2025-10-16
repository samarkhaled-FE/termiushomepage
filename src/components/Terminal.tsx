import { Monitor, Smartphone, Tablet } from 'lucide-react'

export default function Terminal() {
  return (
    <div className="bg-[#0a0e27] py-32">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6 shadow-2xl">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="ml-4 bg-green-500 text-white px-3 py-1 rounded text-xs">Production</span>
                  </div>
                  <div className="font-mono text-xs space-y-1">
                    <div className="text-gray-500">$ systemctl status nginx</div>
                    <div className="text-green-400">● nginx.service - A high performance web server</div>
                    <div className="text-gray-400 ml-4">Active: active (running)</div>
                    <div className="text-cyan-400 ml-4">Memory: 45.2M</div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700/50 p-4 shadow-xl">
                <div className="text-gray-400 text-xs mb-2">Dev Scheduler-2</div>
                <div className="font-mono text-xs">
                  <div className="text-green-400">$ npm run dev</div>
                  <div className="text-gray-500 mt-2">Server started</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700/50 p-4 shadow-xl">
                <div className="text-gray-400 text-xs mb-2">Load Balancer 03</div>
                <div className="font-mono text-xs">
                  <div className="text-cyan-400">$ htop</div>
                  <div className="text-gray-500 mt-2">CPU: 23%</div>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <h2 className="text-5xl font-bold text-white mb-8 leading-tight">
              Full-featured terminal to keep you productive
            </h2>

            <div className="mb-10">
              <h3 className="text-xl font-semibold text-white mb-4">
                Secure sync via Encrypted Vault
              </h3>
              <p className="text-gray-400 mb-6">
                Stay in sync across desktop, mobile, or tablet with seamless experience across all platforms.
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Monitor className="w-5 h-5 text-cyan-400" />
                  <span className="text-white">Windows</span>
                </div>
                <div className="flex items-center gap-3">
                  <Monitor className="w-5 h-5 text-cyan-400" />
                  <span className="text-white">Linux</span>
                </div>
                <div className="flex items-center gap-3">
                  <Monitor className="w-5 h-5 text-cyan-400" />
                  <span className="text-white">macOS</span>
                </div>
                <div className="flex items-center gap-3">
                  <Tablet className="w-5 h-5 text-cyan-400" />
                  <span className="text-white">iPadOS</span>
                </div>
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-cyan-400" />
                  <span className="text-white">iOS</span>
                </div>
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-cyan-400" />
                  <span className="text-white">Android</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
