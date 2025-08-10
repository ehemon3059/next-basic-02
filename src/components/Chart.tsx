'use client'

import { useEffect, useRef } from 'react'
import Chart from 'chart.js/auto'

interface ChartProps {
  data: { month: string; sales: number }[]
}

export default function LineChart({ data }: ChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    const ctx = canvasRef.current.getContext('2d')
    if (!ctx) return

    const chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: data.map(item => item.month),
        datasets: [
          {
            label: 'Monthly Sales',
            data: data.map(item => item.sales),
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.2)',
            fill: true,
            tension: 0.4,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'top',
            labels: { color: '#1f2937' },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#1f2937' },
          },
          y: {
            grid: { color: '#e5e7eb' },
            ticks: { color: '#1f2937' },
          },
        },
      },
    })

    return () => chart.destroy()
  }, [data])

  return (
    <div className="w-full h-80">
      <canvas ref={canvasRef} />
    </div>
  )
}