import { Shield, Users, Share2 } from 'lucide-react'

export default function Teams() {
  return (
    <div className="bg-[#0a0e27] py-32">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-5xl font-bold text-white mb-8 leading-tight">
              Built for modern teams
            </h2>

            <p className="text-xl text-gray-400 mb-12">
              Vault is your team's single source of truth for all infrastructure. Your team will be more productive collaborating and sharing securely in Termius!
            </p>

            <div className="grid gap-6">
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700/50 p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-cyan-500/20 p-3 rounded-lg">
                    <Shield className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-2">Single source of truth</h3>
                    <p className="text-gray-400 text-sm">
                      End-to-end encrypted vaults for all your infrastructure to keep your team in sync.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700/50 p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-cyan-500/20 p-3 rounded-lg">
                    <Users className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-2">Granular permissions</h3>
                    <p className="text-gray-400 text-sm">
                      Organize your data and separate access to it using multiple vaults.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700/50 p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-cyan-500/20 p-3 rounded-lg">
                    <Share2 className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-2">Secure sharing</h3>
                    <p className="text-gray-400 text-sm">
                      Ensure secure sharing of your team's data using encrypted vaults within Termius.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700/50 shadow-2xl overflow-hidden">
              <div className="p-6 border-b border-gray-700">
                <div className="flex items-center gap-2">
                  <span className="text-cyan-400">●</span>
                  <span className="text-white font-medium">All vaults</span>
                </div>
              </div>

              <div className="flex">
                <div className="w-48 bg-gray-900/50 border-r border-gray-700 p-4 space-y-2">
                  {['Personal', 'DevOps', 'Production'].map((item, index) => (
                    <div
                      key={index}
                      className={`px-3 py-2 rounded text-sm ${
                        index === 2 ? 'bg-cyan-500/20 text-cyan-400' : 'text-gray-400 hover:text-white'
                      } cursor-pointer transition-colors`}
                    >
                      {item}
                    </div>
                  ))}
                </div>

                <div className="flex-1 p-6">
                  <div className="mb-4 text-gray-400 text-sm">Hosts</div>
                  <div className="space-y-3">
                    {[
                      { name: 'Dev Environment', icon: '🔮', team: 'dev_prod' },
                      { name: 'Production Server', icon: '🔶', team: '192.168.1.100' },
                      { name: 'Web Server us-1', icon: '🔷', team: 'web_prod' },
                      { name: 'Database Primary', icon: '🔸', team: 'db_primary' },
                      { name: 'Load Balancer [3]', icon: '🔹', team: '10.0.0.50' },
                      { name: 'Dev Studio', icon: '🔺', team: 'dev_studio' }
                    ].map((server, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800/50 transition-colors cursor-pointer"
                      >
                        <div className="w-8 h-8 flex items-center justify-center text-xl">
                          {server.icon}
                        </div>
                        <div className="flex-1">
                          <div className="text-white text-sm font-medium">{server.name}</div>
                          <div className="text-gray-500 text-xs">{server.team}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="absolute top-4 right-4 flex gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full border-2 border-white"></div>
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full border-2 border-white -ml-3"></div>
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-teal-500 rounded-full border-2 border-white -ml-3"></div>
                <div className="w-10 h-10 bg-gray-700 rounded-full border-2 border-white -ml-3 flex items-center justify-center text-white text-xs">
                  +5
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
