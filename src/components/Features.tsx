import { MousePointer, Home, Shield } from 'lucide-react'

export default function Features() {
  return (
    <div className="bg-[#0a0e27] py-32">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-5xl font-bold text-white mb-8 leading-tight">
              Full-featured terminal to keep you productive
            </h2>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-cyan-500/20 p-3 rounded-lg">
                  <MousePointer className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">Connect with one click</h3>
                  <p className="text-gray-400">
                    No more re-searching IPs, ports, or passwords. Everything is saved so you can connect faster.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-cyan-500/20 p-3 rounded-lg">
                  <Home className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">Remote your Workspace</h3>
                  <p className="text-gray-400">
                    Access your servers from anywhere, on any device, with seamless synchronization.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-cyan-500/20 p-3 rounded-lg">
                  <Shield className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">Secure sync via Encrypted Vault</h3>
                  <p className="text-gray-400">
                    End-to-end encrypted vaults for all your infrastructure to keep your team in sync.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6 shadow-2xl">
              <div className="flex items-center gap-2 mb-4 border-b border-gray-700 pb-4">
                <span className="bg-cyan-500 text-white px-3 py-1 rounded text-sm font-medium">Vaults</span>
                <span className="text-gray-400 px-3 py-1 rounded text-sm">SFTP</span>
                <span className="text-gray-400 px-3 py-1 rounded text-sm">Production</span>
              </div>

              <div className="space-y-3">
                {[
                  { name: 'Dev Environment', color: 'bg-purple-500', ip: 'dev.prod' },
                  { name: 'Production Server', color: 'bg-orange-500', ip: '192.168.1.100' },
                  { name: 'Staging Server', color: 'bg-pink-500', ip: '192.168.1.101' },
                  { name: 'Database Primary', color: 'bg-blue-500', ip: 'db.primary.com' },
                  { name: 'Load Balancer', color: 'bg-cyan-500', ip: '10.0.0.50' },
                  { name: 'Web Server 01', color: 'bg-green-500', ip: 'web1.cluster' }
                ].map((server, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 bg-gray-800/50 p-4 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer"
                  >
                    <div className={`${server.color} w-10 h-10 rounded-lg flex items-center justify-center text-white text-sm font-bold`}>
                      {server.name[0]}
                    </div>
                    <div className="flex-1">
                      <div className="text-white font-medium">{server.name}</div>
                      <div className="text-gray-400 text-sm">{server.ip}</div>
                    </div>
                    <div className="text-cyan-400">→</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
