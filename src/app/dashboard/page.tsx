import { getSalesData } from './actions'
import Chart from '@/components/Chart'

export default async function DashboardPage() {
  const salesData = await getSalesData()

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
        Sales Overview
      </h2>
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
        <p className="mb-2">Total Sales: ${salesData.totalSales}</p>
        <Chart data={salesData.monthlySales} />
      </div>
    </main>
  )
}