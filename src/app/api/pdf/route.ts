//api/pdf/route.ts

import { NextRequest, NextResponse } from 'next/server';
import puppeteer from 'puppeteer';

export async function GET(request: NextRequest) {
  try {
    // Get the URL from query parameters or use a default
    const { searchParams } = new URL(request.url);
    const url = searchParams.get('url') || `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/`;
    
    // Launch puppeteer
    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();
    
    // Navigate to the page
    await page.goto(url, { waitUntil: 'networkidle0' });
    
    // Generate PDF
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '20px',
        right: '20px',
        bottom: '20px',
        left: '20px'
      }
    });
    
    await browser.close();
    
    // Convert Uint8Array to Buffer for NextResponse
    const pdfResponse = new NextResponse(Buffer.from(pdfBuffer), {
      status: 200,
      headers: new Headers({
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="financial-dashboard-report.pdf"',
        'Content-Length': pdfBuffer.length.toString(),
      }),
    });
    
    return pdfResponse;
  } catch (error) {
    console.error('Error generating PDF:', error);
    return NextResponse.json(
      { error: 'Failed to generate PDF' },
      { status: 500 }
    );
  }
}