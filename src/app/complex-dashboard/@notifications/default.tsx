
import { CardL } from '@/components/cardL'
import Link from 'next/link'
import React from 'react'

export default function Notifications() {
  return (
    
      <CardL>
        <div className='flex flex-col gap-4'>
          <div> <h1>Default Archive Notifications</h1></div>
            <div>
              <button><Link href="/complex-dashboard/archive/" 
                  className='px-4 py-2 rounded-md transition-all 
                  duration-200 bg-blue-500 text-white font-medium
                  hover:bg-blue-50 hover:text-blue-500'>Archived</Link>
              </button>
          </div>
        </div>
         
      </CardL>
    
  )
}
