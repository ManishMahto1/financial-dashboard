'use client';

import { useState, useEffect } from 'react';
import { 
  ShoppingCart, 
  MapPin, 
  XCircle, 
  Hand, 
  TrendingUp,
  FileText
} from 'lucide-react';
import { fetchStats } from '@/lib/api';

interface StatItem {
  icon: React.ReactNode;
  label: string;
  count: number;
  amount: string;
  color: string;
  bgColor: string;
}

export default function StatsSection() {
  const [activeTab, setActiveTab] = useState('3 Days');
  const [stats, setStats] = useState<StatItem[]>([]);
  const [loading, setLoading] = useState(true);

  const tabs = ['3 Days', '7 Days', '10 Days', '30 Days'];

  useEffect(() => {
    const loadStats = async () => {
      try {
        setLoading(true);
        const data = await fetchStats(activeTab);
        
        const statsData: StatItem[] = [
          { 
            icon: <ShoppingCart size={20} className="hover:scale-110 transition-transform" />, 
            label: 'Purchases', 
            count: data.rangeData.Purchases,
            amount: data.transactions[0].amount,
            color: 'text-blue-600',
            bgColor: 'bg-blue-100'
          },
          { 
            icon: <MapPin size={20} className="hover:scale-110 transition-transform" />, 
            label: 'Redemptions', 
            count: data.rangeData.Redemptions,
            amount: data.transactions[1].amount,
            color: 'text-green-600',
            bgColor: 'bg-green-100'
          },
          { 
            icon: <XCircle size={20} className="hover:scale-110 transition-transform" />, 
            label: 'Rej. Transactions', 
            count: data.rangeData['Rejected Transactions'],
            amount: data.transactions[2].amount,
            color: 'text-red-600',
            bgColor: 'bg-red-100'
          },
          { 
            icon: <Hand size={20} className="hover:scale-110 transition-transform" />, 
            label: 'SIP Rejections', 
            count: data.rangeData['SIP Rejections'],
            amount: data.transactions[3].amount,
            color: 'text-orange-600',
            bgColor: 'bg-orange-100'
          },
          { 
            icon: <TrendingUp size={20} className="hover:scale-110 transition-transform" />, 
            label: 'New SIP', 
            count: data.rangeData['New SIP'],
            amount: data.transactions[4].amount,
            color: 'text-purple-600',
            bgColor: 'bg-purple-100'
          }
        ];
        
        setStats(statsData);
      } catch (error) {
        console.error('Error loading stats:', error);
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, [activeTab]);

  if (loading) {
    return (
      <section className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm mb-6">
        <div className="flex flex-wrap justify-between items-center mb-5">
          <div className="flex space-x-2 mb-3 md:mb-0">
            {tabs.map(tab => (
              <div key={tab} className="px-3 py-1.5 rounded bg-gray-200 animate-pulse w-16 h-8"></div>
            ))}
          </div>
          <div className="w-24 h-8 bg-gray-200 rounded animate-pulse"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="flex items-center p-4 border border-gray-200 rounded-lg animate-pulse">
              <div className="w-10 h-10 bg-gray-200 rounded-full mr-3"></div>
              <div>
                <div className="h-4 bg-gray-200 rounded w-16 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-12"></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm mb-6">
      <div className="flex flex-wrap justify-between items-center mb-5">
        <div className="flex space-x-2 mb-3 md:mb-0">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded text-xs font-semibold transition-all duration-200 ${
                activeTab === tab 
                  ? 'bg-red-100 text-red-600 ring-2 ring-red-200 shadow-sm' 
                  : 'text-gray-600 hover:text-red-600 hover:bg-gray-100 hover:shadow-sm'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        
        <button className="flex items-center text-xs text-red-600 border border-red-600 rounded px-3 py-1.5 font-semibold hover:bg-red-600 hover:text-white transition-colors hover:shadow-md">
          <FileText size={14} className="mr-1" />
          View Report
        </button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="flex items-center p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all duration-200 hover:-translate-y-1">
            <div className={`p-3 rounded-full ${stat.bgColor} ${stat.color} mr-3`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">
                {stat.count} <span className="font-normal">{stat.label}</span>
              </p>
              <p className="text-xs text-gray-500 mt-1">{stat.amount}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}