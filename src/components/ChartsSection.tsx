'use client';

import dynamic from 'next/dynamic';

// Dynamically import charts to avoid SSR issues
const ClientsChart = dynamic(() => import('./ClientsChart'), { ssr: false });
const SIPBusinessChart = dynamic(() => import('./SIPBusinessChart'), { ssr: false });
const MonthlyMISChart = dynamic(() => import('./MonthlyMISChart'), { ssr: false });

export default function ChartsSection() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Clients Chart */}
      <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-sm font-semibold text-gray-700">CLIENTS</h4>
          <button className="text-xs text-red-600 border border-red-600 rounded px-3 py-1 font-semibold hover:bg-red-600 hover:text-white transition-colors">
            Download Report
          </button>
        </div>
        <div className="mb-3 flex flex-wrap gap-2 text-xs text-gray-600">
          <span className="flex items-center">
            <span className="w-3 h-3 rounded-full bg-yellow-500 mr-1"></span>
            Online
          </span>
          <span className="flex items-center">
            <span className="w-3 h-3 rounded-full bg-green-600 mr-1"></span>
            New
          </span>
          <span className="flex items-center">
            <span className="w-3 h-3 rounded-full bg-red-600 mr-1"></span>
            Active
          </span>
          <span className="flex items-center">
            <span className="w-3 h-3 rounded-full bg-red-900 mr-1"></span>
            InActive
          </span>
        </div>
        <ClientsChart />
      </div>

      {/* SIP Business Chart */}
      <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-sm font-semibold text-gray-700">SIP BUSINESS CHART</h4>
          <button className="text-xs text-red-600 border border-red-600 rounded px-3 py-1 font-semibold hover:bg-red-600 hover:text-white transition-colors">
            View Report
          </button>
        </div>
        <SIPBusinessChart />
      </div>

      {/* Monthly MIS Chart */}
      <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-sm font-semibold text-gray-700">MONTHLY MIS</h4>
          <button className="text-xs text-red-600 border border-red-600 rounded px-3 py-1 font-semibold hover:bg-red-600 hover:text-white transition-colors">
            View Report
          </button>
        </div>
        <MonthlyMISChart />
      </div>
    </section>
  );
}