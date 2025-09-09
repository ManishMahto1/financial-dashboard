'use client'
import React from 'react'
interface Props { title:string; mainLabel:string; mainValue:any; mainUnit?:string; trendValue?:string; trendPercent?:string; trendUp?:boolean }
export default function Card({ title, mainLabel, mainValue, mainUnit, trendValue, trendPercent, trendUp=true }: Props){
  return (
    <div className="border rounded p-4 bg-white">
      <div className="flex justify-between items-center">
        <h3 className="text-sm text-gray-600 font-semibold">{title}</h3>
        <button className="text-xs text-red-600 border border-red-600 rounded px-2 py-0.5">View Report</button>
      </div>
      <div className="mt-3">
        <p className="text-3xl font-bold">{mainLabel} <span className="text-gray-700">{mainValue} {mainUnit}</span></p>
        <p className={`text-xs font-semibold mt-1 ${trendUp? 'text-green-600':'text-red-600'}`}>{trendPercent} {trendValue}</p>
      </div>
    </div>
  )
}
