import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// This function finds and temporarily replaces oklch colors before capture.
const temporarilyFixUnsupportedColors = () => {
  const originalStyles = new Map<HTMLElement, { [key: string]: string }>();
  const allElements = document.querySelectorAll('*') as NodeListOf<HTMLElement>;

  // A helper function to get a generic fallback
  const getFallbackColor = (prop: string) => {
    if (prop.includes('background')) return '#ffffff'; // Default to white for backgrounds
    if (prop.includes('border')) return '#d1d5db'; // Default to gray for borders
    return '#000000'; // Default to black for text
  };

  allElements.forEach(el => {
    const computed = getComputedStyle(el);
    const originalElementStyles: { [key: string]: string } = {};

    const checkAndFix = (cssProperty: 'backgroundColor' | 'color' | 'borderColor') => {
      const styleValue = computed[cssProperty];
      if (typeof styleValue === 'string' && styleValue.includes('oklch')) {
        originalElementStyles[cssProperty] = el.style[cssProperty];
        el.style[cssProperty] = getFallbackColor(cssProperty);
      }
    };
    
    checkAndFix('backgroundColor');
    checkAndFix('color');
    checkAndFix('borderColor');
    
    if (Object.keys(originalElementStyles).length > 0) {
      originalStyles.set(el, originalElementStyles);
    }
  });

  // Return a function to restore the original styles
  return () => {
    originalStyles.forEach((styles, el) => {
      Object.entries(styles).forEach(([property, value]) => {
        el.style[property as 'backgroundColor' | 'color' | 'borderColor'] = value;
      });
    });
  };
};

// Main PDF generation function
export const generatePDF = async () => {
  const contentElement = document.getElementById('dashboard-content');
  if (!contentElement) {
    console.error("Dashboard content element with ID 'dashboard-content' not found.");
    alert('Could not find content to generate PDF.');
    return;
  }

  // Create a loading indicator
  const loadingIndicator = document.createElement('div');
  loadingIndicator.style.position = 'fixed';
  loadingIndicator.style.top = '50%';
  loadingIndicator.style.left = '50%';
  loadingIndicator.style.transform = 'translate(-50%, -50%)';
  loadingIndicator.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
  loadingIndicator.style.color = 'white';
  loadingIndicator.style.padding = '20px';
  loadingIndicator.style.borderRadius = '5px';
  loadingIndicator.style.zIndex = '10000';
  loadingIndicator.textContent = 'Generating PDF...';
  document.body.appendChild(loadingIndicator);
  
  // Apply the fix for unsupported colors
  const restoreOriginalStyles = temporarilyFixUnsupportedColors();

  try {
    // Store original styles to restore later
    const originalElementStyles = {
      position: contentElement.style.position,
      left: contentElement.style.left,
      top: contentElement.style.top,
      width: contentElement.style.width,
      backgroundColor: contentElement.style.backgroundColor,
      overflow: document.body.style.overflow,
    };

    // Prepare element for capture
    contentElement.style.position = 'absolute';
    contentElement.style.left = '0';
    contentElement.style.top = '0';
    contentElement.style.width = '100%';
    contentElement.style.backgroundColor = '#ffffff';
    document.body.style.overflow = 'hidden';

    // Give the browser a moment to apply the style changes
    await new Promise(resolve => setTimeout(resolve, 100));

    const canvas = await html2canvas(contentElement as HTMLElement, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      allowTaint: true,
      ignoreElements: (element) => {
        return element.tagName === 'SCRIPT' || element.tagName === 'STYLE';
      }
    });

    // Restore original styles
    contentElement.style.position = originalElementStyles.position;
    contentElement.style.left = originalElementStyles.left;
    contentElement.style.top = originalElementStyles.top;
    contentElement.style.width = originalElementStyles.width;
    contentElement.style.backgroundColor = originalElementStyles.backgroundColor;
    document.body.style.overflow = originalElementStyles.overflow;

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    
    // Add additional pages if content is longer than one page
    let heightLeft = pdfHeight;
    let position = 0;
    
    while (heightLeft >= pdf.internal.pageSize.getHeight()) {
      position = heightLeft - pdf.internal.pageSize.getHeight();
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, -position, pdfWidth, pdfHeight);
      heightLeft -= pdf.internal.pageSize.getHeight();
    }

    const date = new Date().toISOString().split('T')[0];
    pdf.save(`financial-dashboard-${date}.pdf`);

  } catch (error) {
    console.error('Error during PDF generation:', error);
    alert('An error occurred while generating the PDF. Please try again.');
  } finally {
    // IMPORTANT: RESTORE ORIGINAL STYLES
    restoreOriginalStyles();
    
    // Remove loading indicator
    if (document.body.contains(loadingIndicator)) {
      document.body.removeChild(loadingIndicator);
    }
  }
};