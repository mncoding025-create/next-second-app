//rfc
import React from 'react'
import Link from 'next/link'

export default function openSanook() {
  return (
    <div>
      <Link href="https://www.sanook.com" 
        className="inline-block px-5 py-2.5 font-medium text-blue-600 border-2 border-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-200 shadow-sm hover:shadow"
      >
            
        Open Sanook
      </Link>
    </div>
  )
}
