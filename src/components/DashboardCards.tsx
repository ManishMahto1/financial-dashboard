'use client';

import { useState, useEffect } from 'react';
import { fetchStats } from '@/lib/api';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface CardData {
  title: string;
  mainLabel: string;
  mainValue: string;
  mainUnit: string;
  trendValue: string;
  trendPercent: string;
  trendUp: boolean;
}

export default function DashboardCards() {
  const [aumData, setAumData] = useState<CardData | null>(null);
  const [sipData, setSipData] = useState<CardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const stats = await fetchStats();
        
        setAumData({
          title: "Current",
          mainLabel: "AUM",
          mainValue: stats.aum.value.toFixed(2),
          mainUnit: stats.aum.unit,
          trendValue: "MoM",
          trendPercent: `${stats.aum.isPositive ? '+' : ''}${stats.aum.change.toFixed(2)}%`,
          trendUp: stats.aum.isPositive
        });

        setSipData({
          title: "Current",
          mainLabel: "SIP",
          mainValue: stats.sip.value.toFixed(2),
          mainUnit: stats.sip.unit,
          trendValue: "MoM",
          trendPercent: `${stats.sip.isPositive ? '+' : ''}${stats.sip.change.toFixed(2)}%`,
          trendUp: stats.sip.isPositive
        });
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {[1, 2].map((i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="h-8 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        ))}
      </section>
    );
  }

  if (!aumData || !sipData) return <div>Error loading data</div>;

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
      {/* AUM Card */}
      <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-semibold text-gray-600">{aumData.title}</h3>
          <button className="text-xs text-red-600 border border-red-600 rounded px-3 py-1 font-semibold hover:bg-red-600 hover:text-white transition-colors">
            View Report
          </button>
        </div>
        <div className="mb-2">
          <p className="text-3xl font-bold text-gray-900">
            {aumData.mainLabel}{" "}
            <span className="text-gray-800">{aumData.mainValue}</span>{" "}
            <span className="text-gray-600 text-lg font-normal">{aumData.mainUnit}</span>
          </p>
          <p className={`text-sm font-semibold flex items-center mt-1 ${aumData.trendUp ? "text-green-600" : "text-red-600"}`}>
            {aumData.trendUp ? (
              <TrendingUp size={16} className="mr-1" />
            ) : (
              <TrendingDown size={16} className="mr-1" />
            )}
            {aumData.trendPercent} {aumData.trendValue}
          </p>
        </div>
        <div className="text-xs text-green-600 font-semibold cursor-pointer hover:underline inline-flex items-center">
          View Trend
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* SIP Card */}
      <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-semibold text-gray-600">{sipData.title}</h3>
          <button className="text-xs text-red-600 border border-red-600 rounded px-3 py-1 font-semibold hover:bg-red-600 hover:text-white transition-colors">
            View Report
          </button>
        </div>
        <div className="mb-2">
          <p className="text-3xl font-bold text-gray-900">
            {sipData.mainLabel}{" "}
            <span className="text-gray-800">{sipData.mainValue}</span>{" "}
            <span className="text-gray-600 text-lg font-normal">{sipData.mainUnit}</span>
          </p>
          <p className={`text-sm font-semibold flex items-center mt-1 ${sipData.trendUp ? "text-green-600" : "text-red-600"}`}>
            {sipData.trendUp ? (
              <TrendingUp size={16} className="mr-1" />
            ) : (
              <TrendingDown size={16} className="mr-1" />
            )}
            {sipData.trendPercent} {sipData.trendValue}
          </p>
        </div>
        <div className="text-xs text-green-600 font-semibold cursor-pointer hover:underline inline-flex items-center">
          View Trend
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </section>
  );
}