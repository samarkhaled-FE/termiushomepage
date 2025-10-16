import { Zap, UserCheck, Clock } from 'lucide-react'

export default function Multiplayer() {
  return (
    <div className="bg-[#0a0e27] py-32">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid md:grid-cols-2 gap-20 items-start">
          <div>
            <h2 className="text-5xl font-bold text-white mb-8 leading-tight">
              Terminal multiplayer
            </h2>

            <p className="text-xl text-gray-400 mb-8">
              Collaborate in the terminal in real-time using the multiplayer sessions. Troubleshoot code, onboard new teammates, or guide teammates through your workflow.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Zap className="w-6 h-6 text-cyan-400 mt-1" />
                <div>
                  <h3 className="text-white font-semibold mb-1">Quick handoff</h3>
                  <p className="text-gray-400 text-sm">
                    Share control instantly without complex setup
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <UserCheck className="w-6 h-6 text-cyan-400 mt-1" />
                <div>
                  <h3 className="text-white font-semibold mb-1">No setup required</h3>
                  <p className="text-gray-400 text-sm">
                    Jump into collaborative sessions immediately
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-cyan-400 mt-1" />
                <div>
                  <h3 className="text-white font-semibold mb-1">One person can type at a time</h3>
                  <p className="text-gray-400 text-sm">
                    Organized collaboration without conflicts
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6">
              <div className="font-mono text-sm">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-cyan-400">●</span>
                  <span className="text-white">Active session</span>
                </div>
                <div className="space-y-2">
                  <div className="text-green-400">$ docker ps</div>
                  <div className="text-gray-400 text-xs">
                    CONTAINER ID   IMAGE          STATUS<br />
                    a1b2c3d4e5f6   nginx:latest   Up 2 hours<br />
                    f6e5d4c3b2a1   redis:alpine   Up 3 hours<br />
                    b2a1f6e5d4c3   postgres:14    Up 5 hours
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">Session logs</h3>
              <p className="text-gray-400 mb-6">
                Make your team view the latest terminal sessions on any host, regardless of who connected, for easier task handovers, collaboration, and audits.
              </p>

              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6">
                <div className="space-y-3">
                  {[
                    { name: 'Sarah Chen', action: 'Dev Resources', time: '2 min ago', avatar: '🔮' },
                    { name: 'GitHub', action: 'DevSecOps', time: '15 min ago', avatar: '🔶' },
                    { name: 'Mike Johnson', action: 'Web Server', time: '1 hour ago', avatar: '🔷' },
                    { name: 'Yesterday', action: '', time: '', avatar: '' },
                    { name: 'Emily Davis', action: 'Database Primary', time: 'Yesterday', avatar: '🔸' }
                  ].map((log, index) => (
                    <div
                      key={index}
                      className={`flex items-center gap-4 p-4 rounded-lg ${
                        log.action ? 'hover:bg-gray-800/50 cursor-pointer' : ''
                      } transition-colors`}
                    >
                      {log.avatar && (
                        <>
                          <div className="w-10 h-10 flex items-center justify-center text-xl">
                            {log.avatar}
                          </div>
                          <div className="flex-1">
                            <div className="text-white font-medium text-sm">{log.name}</div>
                            <div className="text-gray-400 text-xs">{log.action}</div>
                          </div>
                          <div className="text-gray-500 text-xs">{log.time}</div>
                        </>
                      )}
                      {!log.avatar && (
                        <div className="text-gray-500 text-sm font-medium">{log.name}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
