export default function Home() {
  const features = [
    'AI-powered incident pattern analysis',
    'Auto-generated response playbooks',
    'Actionable checklists per incident type',
    'Upload reports via file or API',
    'Customizable response templates',
    'Unlimited playbook generation',
  ]

  const faqs = [
    {
      q: 'What incident report formats are supported?',
      a: 'You can upload plain text, Markdown, PDF, or JSON incident reports. We also support direct API integration with PagerDuty, OpsGenie, and Jira.'
    },
    {
      q: 'How does the AI generate playbooks?',
      a: 'Our AI analyzes patterns across your historical incidents, identifies common root causes and resolution steps, then synthesizes them into structured playbooks with prioritized checklists.'
    },
    {
      q: 'Can I customize the generated playbooks?',
      a: 'Yes. Every generated playbook is fully editable. You can adjust checklists, add team-specific steps, set escalation paths, and save custom templates for future use.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For DevOps &amp; SRE Teams
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Generate Incident Playbooks<br />
          <span className="text-[#58a6ff]">from Past Incidents</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Upload your incident reports and let AI extract patterns, identify root causes, and generate standardized response playbooks with actionable checklists — so your team responds faster next time.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start for $149/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-base"
          >
            Learn More
          </a>
        </div>
        <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left max-w-2xl mx-auto">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-[#8b949e]">
              <span className="text-[#58a6ff] mt-0.5">&#10003;</span>
              {f}
            </li>
          ))}
        </ul>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest mb-2">Pro Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$149<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-8">Everything you need to eliminate incident chaos</p>
          <ul className="text-left space-y-3 mb-8">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff]">&#10003;</span>
                {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started Now
          </a>
          <p className="text-xs text-[#8b949e] mt-4">Cancel anytime. No contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} Incident Response Generator. All rights reserved.
      </footer>
    </main>
  )
}
