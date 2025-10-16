import { useState } from 'react'

export default function Faq() {
  const faqs = [
    {
      q: 'What is Termius and how is it different from other SSH clients?',
      a: `Termius is a modern SSH client designed for productivity and collaboration. Termius allows you and your team to collaborate in encrypted cloud vaults and connect with just one click from any device.`
    },
    {
      q: 'Is Termius free to use? Do I need an account?',
      a: `Termius is free to use with the Starter plan, which includes core SSH features. A paid subscription unlocks secure sync across devices, AI features, and team collaboration.`
    },
    {
      q: 'Is it safe to store passwords and SSH keys in Termius?',
      a: `Absolutely. All data saved in your vaults, such as passwords and SSH keys, is encrypted locally on your device and protected by your encryption password.`
    },
    {
      q: 'Can I use Termius offline?',
      a: `Yes. Termius is built with an offline-first approach. Your data is stored locally and fully accessible without the internet.`
    },
    {
      q: 'Does Termius support file transfer and port forwarding?',
      a: `Yes. Termius includes SFTP for file transfers and supports SSH port forwarding (local, remote, dynamic).`
    }
  ]

  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-20" style={{ background: '#050B19' }}>
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-semibold text-center mb-8" style={{ color: '#F7FBFF' }}>
          Frequently Asked Questions
        </h2>

        <div className="rounded-2xl border border-gray-700/40 p-4" style={{ background: '#0C1120' }}>
          {faqs.map((item, idx) => (
            <div key={idx} className="border-b last:border-b-0 border-gray-700/30">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full text-left flex items-center justify-between py-4 px-4"
              >
                <span className="font-medium" style={{ color: '#F7FBFF' }}>{item.q}</span>
                <span className="text-gray-400">{openIndex === idx ? '−' : '+'}</span>
              </button>

              {openIndex === idx && (
                <div className="px-4 pb-4" style={{ color: '#818599' }}>
                  <p className="text-sm leading-relaxed">{item.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
