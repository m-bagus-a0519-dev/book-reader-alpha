import React, { useState, useEffect } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// Konfigurasi worker
pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.js";

function PDFViewer({ fileUrl, fileKey }) { 
  const [numPages, setNumPages] = useState(null);
  const [isScrollingView, setScrollingView] = useState(false);

  // State untuk halaman, membaca dari localStorage saat pertama kali
  const [pageNumber, setPageNumber] = useState(() => {
    // Gunakan fileKey
    const savedPage = localStorage.getItem(fileKey); 
    return savedPage ? Number(savedPage) : 1;
  });

  useEffect(() => {
    if (fileKey) {
      // Gunakan fileKey
      localStorage.setItem(fileKey, pageNumber);
    }
  }, [pageNumber, fileKey]);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  return (
    <div className="pdf-viewer-container">
      {/* Tombol untuk mengubah mode scrolling */}
      <button onClick={() => setScrollingView(!isScrollingView)}>
        {isScrollingView ? 'Mode Per Halaman' : 'Mode Scrolling'}
      </button>

      <div className="pdf-document" style={{ overflow: isScrollingView ? 'auto' : 'hidden', height: '80vh' }}>
        <Document file={fileUrl} onLoadSuccess={onDocumentLoadSuccess}>
          {isScrollingView ? (
            // Jika mode scrolling, tampilkan semua halaman
            Array.from(new Array(numPages || 0), (el, index) => (
              <Page key={`page_${index + 1}`} pageNumber={index + 1} />
            ))
          ) : (
            // Jika mode per halaman, tampilkan satu halaman
            <Page pageNumber={pageNumber} />
          )}
        </Document>
      </div>

      {/* Sembunyikan navigasi di mode scrolling */}
      {!isScrollingView && numPages && (
        <div className="pdf-controls">
          <button disabled={pageNumber <= 1} onClick={() => setPageNumber(pageNumber - 1)}>
            Sebelumnya
          </button>
          <span>
            Halaman {pageNumber} dari {numPages}
          </span>
          <button disabled={pageNumber >= numPages} onClick={() => setPageNumber(pageNumber + 1)}>
            Berikutnya
          </button>
        </div>
      )}
    </div>
  );
}

export default PDFViewer;