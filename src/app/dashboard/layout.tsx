import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Dashboard | Sales Analytics',
  description: 'Sales dashboard with data visualization',
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Sales Dashboard
          </h1>
        </div>
      </header>
      {children}
    </>
  )
}