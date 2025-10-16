import { Star, Users } from 'lucide-react'

export default function TrustBadges() {
  return (
    <div className="bg-[#0a0e27] py-20">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 text-cyan-400 mb-4">
            <Users className="w-5 h-5" />
            <span className="text-sm font-medium">Trusted by 2,000,000+ Engineers</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700/50 p-6 text-center">
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <div className="text-2xl font-bold text-white mb-1">4.5</div>
            <div className="text-sm text-gray-400">Based on 10K reviews</div>
          </div>

          <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700/50 p-6 text-center">
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <div className="text-2xl font-bold text-white mb-1">4.5</div>
            <div className="text-sm text-gray-400">Based on 22K reviews</div>
          </div>

          <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700/50 p-6 text-center">
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <div className="text-2xl font-bold text-white mb-1">4.4</div>
            <div className="text-sm text-gray-400">Based on 5K reviews</div>
          </div>

          <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700/50 p-6 text-center">
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-red-400 text-red-400" />
              ))}
            </div>
            <div className="text-2xl font-bold text-white mb-1">4.8</div>
            <div className="text-sm text-gray-400">Based on 2K reviews</div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-12 opacity-30">
          <div className="text-2xl font-bold text-gray-500">ORACLE</div>
          <div className="text-2xl font-bold text-gray-500">VALVE</div>
          <div className="text-2xl font-bold text-gray-500">CISCO</div>
          <div className="text-2xl font-bold text-gray-500">amazon</div>
          <div className="text-2xl font-bold text-gray-500">IBM</div>
        </div>
      </div>
    </div>
  )
}
