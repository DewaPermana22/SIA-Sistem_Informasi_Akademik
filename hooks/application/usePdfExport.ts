import { useState, useCallback } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface PDFExportOptions {
    filename?: string;
    scale?: number;
    format?: 'a4' | 'letter';
    orientation?: 'portrait' | 'landscape';
    onSuccess?: () => void;
    onError?: (error: Error) => void;
}

interface UsePDFExportReturn {
    isExporting: boolean;
    exportToPDF: (elementId: string, options?: PDFExportOptions) => Promise<void>;
    error: Error | null;
}

export const usePDFExport = (): UsePDFExportReturn => {
    const [isExporting, setIsExporting] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    /**
     * Convert oklch/oklab colors to rgb for html2canvas compatibility
     */
    const convertModernColorsToRGB = (element: HTMLElement) => {
        const allElements = element.querySelectorAll('*');
        const originalStyles: Array<{ element: HTMLElement; property: string; value: string }> = [];

        allElements.forEach((el) => {
            const htmlEl = el as HTMLElement;
            const computedStyle = window.getComputedStyle(htmlEl);

            // Properties yang perlu di-check
            const colorProperties = [
                'color',
                'backgroundColor',
                'borderColor',
                'borderTopColor',
                'borderRightColor',
                'borderBottomColor',
                'borderLeftColor',
                'outlineColor'
            ];

            colorProperties.forEach((property) => {
                const value = computedStyle.getPropertyValue(property);
                
                if (value && (value.includes('oklch') || value.includes('oklab'))) {
                    // Simpan original value
                    originalStyles.push({
                        element: htmlEl,
                        property,
                        value: htmlEl.style.getPropertyValue(property)
                    });

                    // Set ke computed RGB value
                    const rgbValue = computedStyle.getPropertyValue(property);
                    htmlEl.style.setProperty(property, rgbValue, 'important');
                }
            });

            // Handle background-image dengan gradient
            const bgImage = computedStyle.backgroundImage;
            if (bgImage && bgImage !== 'none' && (bgImage.includes('oklch') || bgImage.includes('oklab'))) {
                originalStyles.push({
                    element: htmlEl,
                    property: 'background-image',
                    value: htmlEl.style.backgroundImage
                });

                // Untuk gradient, kita replace dengan solid color atau remove
                htmlEl.style.setProperty('background-image', 'none', 'important');
                
                // Set background color fallback jika ada
                const bgColor = computedStyle.backgroundColor;
                if (bgColor && bgColor !== 'transparent') {
                    htmlEl.style.setProperty('background-color', bgColor, 'important');
                }
            }
        });

        return originalStyles;
    };

    /**
     * Restore original styles
     */
    const restoreOriginalStyles = (
        originalStyles: Array<{ element: HTMLElement; property: string; value: string }>
    ) => {
        originalStyles.forEach(({ element, property, value }) => {
            if (value) {
                element.style.setProperty(property, value);
            } else {
                element.style.removeProperty(property);
            }
        });
    };

    const exportToPDF = useCallback(async (
        elementId: string,
        options: PDFExportOptions = {}
    ) => {
        const {
            filename = 'document.pdf',
            scale = 2,
            format = 'a4',
            orientation = 'portrait',
            onSuccess,
            onError
        } = options;

        setIsExporting(true);
        setError(null);

        let originalStyles: Array<{ element: HTMLElement; property: string; value: string }> = [];

        try {
            const contentElement = document.getElementById(elementId);
            
            if (!contentElement) {
                throw new Error(`Element with id "${elementId}" not found`);
            }

            // Tambahkan class print-mode untuk styling khusus
            contentElement.classList.add('print-mode');

            // Convert modern colors to RGB
            originalStyles = convertModernColorsToRGB(contentElement);

            // Wait for any pending renders
            await new Promise(resolve => setTimeout(resolve, 100));

            // Capture element sebagai canvas
            const canvas = await html2canvas(contentElement, {
                scale,
                useCORS: true,
                allowTaint: true,
                logging: false,
                backgroundColor: '#ffffff',
                windowWidth: contentElement.scrollWidth,
                windowHeight: contentElement.scrollHeight,
                onclone: (clonedDoc) => {
                    const clonedElement = clonedDoc.getElementById(elementId);
                    if (clonedElement) {
                        // Ensure print-mode styles are applied
                        clonedElement.classList.add('print-mode');
                    }
                }
            });

            // Restore original styles
            restoreOriginalStyles(originalStyles);
            contentElement.classList.remove('print-mode');

            // Inisialisasi jsPDF
            const pdf = new jsPDF({
                orientation,
                unit: 'mm',
                format
            });

            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            const imgWidth = canvas.width;
            const imgHeight = canvas.height;
            
            // Hitung ratio untuk fit ke page
            const ratio = Math.min(
                (pdfWidth - 20) / imgWidth, // 20mm margin total
                (pdfHeight - 20) / imgHeight
            );

            const imgX = (pdfWidth - imgWidth * ratio) / 2;
            const imgY = 10; // 10mm margin top

            // Convert canvas ke image data
            const imgData = canvas.toDataURL('image/png', 1.0);

            // Tambahkan image ke PDF
            pdf.addImage(
                imgData,
                'PNG',
                imgX,
                imgY,
                imgWidth * ratio,
                imgHeight * ratio
            );

            // Save PDF
            pdf.save(filename);

            if (onSuccess) {
                onSuccess();
            }
        } catch (err) {
            // Restore styles on error
            if (originalStyles.length > 0) {
                restoreOriginalStyles(originalStyles);
            }

            const contentElement = document.getElementById(elementId);
            if (contentElement) {
                contentElement.classList.remove('print-mode');
            }

            const error = err instanceof Error ? err : new Error('Failed to export PDF');
            setError(error);
            
            if (onError) {
                onError(error);
            }
            
            console.error('PDF Export Error:', error);
        } finally {
            setIsExporting(false);
        }
    }, []);

    return {
        isExporting,
        exportToPDF,
        error
    };
};