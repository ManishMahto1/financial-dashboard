'use client'
import React from 'react'

export default function BottomCard({ title, buttonLabel, imgSrc, imgAlt, children } : any){
  return (
    <div className="border border-gray-300 rounded-md p-4 bg-white">
      <div className="flex justify-between items-center mb-2">
        <h4 className="text-xs font-semibold text-gray-700">{title}</h4>
        <button className="text-xs text-red-600 border border-red-600 rounded px-2 py-0.5 font-semibold hover:bg-red-600 hover:text-white transition">
          {buttonLabel}
        </button>
      </div>
      {children}
      <div className="flex justify-center">
        <img src={imgSrc} alt={imgAlt} className="object-contain" width={200} height={200} />
      </div>
    </div>
  )
}
