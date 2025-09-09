// app/page.tsx

import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import DashboardCards from '@/components/DashboardCards';
import StatsSection from '@/components/StatsSection';
import ChartsSection from '@/components/ChartsSection';
import PDFGenerator from '@/components/PDFGenerator';

export default function Home() {
  return (
    // *** KEY FIX: Added id="dashboard-content" to this div ***
    <div id="dashboard-content" className="min-h-screen bg-gray-50">
      <Header />
      <Navigation />
      <main className="p-4 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Financial Dashboard</h1>
     
          <PDFGenerator />
        </div>
        
        <DashboardCards />
        <StatsSection />
        <ChartsSection />
      </main>
    </div>
  );
}