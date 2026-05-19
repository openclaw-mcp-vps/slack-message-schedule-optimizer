import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SlackOptimizer – Send Messages When Recipients Are Most Active',
  description: 'Analyze team activity patterns and schedule Slack messages for optimal engagement. Perfect for remote team leads and project managers.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1d470c0f-f5e2-4aee-b93e-d26587025c07"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
