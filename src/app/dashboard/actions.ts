'use server'

export async function getSalesData() {
  // Simulated API fetch (replace with actual API call in production)
  const rawData = [
    { month: 'Jan', sales: 120 },
    { month: 'Feb', sales: 190 },
    { month: 'Mar', sales: 300 },
    { month: 'Apr', sales: 500 },
    { month: 'May', sales: 200 },
    { month: 'Jun', sales: 300 },
  ]

  // Calculate total sales
  const totalSales = rawData.reduce((sum, item) => sum + item.sales, 0)

  return {
    totalSales,
    monthlySales: rawData,
  }
}