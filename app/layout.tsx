import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Incident Response Generator — Playbooks from Past Incidents',
  description: 'Analyze past incident reports and generate standardized response playbooks with actionable checklists for DevOps and SRE teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d8d61a6b-14dd-4a77-a49b-c6c86c1a51e2"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
