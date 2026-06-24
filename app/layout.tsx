import type { Metadata } from 'next'
import './globals.css'
import Sidebar from '@/components/Sidebar'
import MobileNav from '@/components/MobileNav'
import CosmicBadge from '@/components/CosmicBadge'
import { getSections } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'My Docs',
  description: 'A beautiful documentation site built with Cosmic',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const sections = await getSections()
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>📚</text></svg>"
        />
        <script src="/dashboard-console-capture.js" />
              <script defer src="https://insights.cosmicinsights.dev/script.js" data-project="6a3b62c21cb6e88b74abe712"></script>
      </head>
      <body>
        <div className="flex min-h-screen">
          <Sidebar sections={sections} />
          <div className="flex-1 lg:ml-72">
            <MobileNav sections={sections} />
            <main className="px-5 py-8 sm:px-8 lg:px-12 lg:py-12 max-w-5xl mx-auto">
              {children}
            </main>
          </div>
        </div>
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}