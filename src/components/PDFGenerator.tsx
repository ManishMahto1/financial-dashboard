// components/PDFGenerator.tsx

'use client';

import { generatePDF } from '@/lib/pdfGenerator';

export default function PDFGenerator() {
  /* const handleDownloadPDF = async () => {
    try {
      await generatePDF();
    } catch (error) { console.error('Error generating PDF:', error);
     
    }
  }; */
  const handleDownloadPDF = async () => {
  try {
    const response = await fetch('/api/pdf');
    if (!response.ok) throw new Error('Failed to fetch PDF');
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'financial-dashboard-report.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('Failed to generate PDF');
  }
};

  return (
    <button
      // *** KEY FIX: Added an ID to ignore this button during capture ***
      id="download-pdf-button"
      onClick={handleDownloadPDF}
      className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
      Download PDF Report
    </button>
  );
}