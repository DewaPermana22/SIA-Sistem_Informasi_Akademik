export interface PDFExportOptions {
  filename?: string;
  scale?: number;
  format?: "a4" | "letter";
  orientation?: "portrait" | "landscape";
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

export interface UsePDFExportReturn {
  isExporting: boolean;
  exportToPDF: (elementId: string, options?: PDFExportOptions) => Promise<void>;
  error: Error | null;
}
