import React, { useEffect, useRef } from 'react';
import ePub from 'epubjs';

function EpubViewer({ fileUrl, fileKey, isNightMode }) {
  const viewerRef = useRef(null);

  useEffect(() => {
    let book;
    if (viewerRef.current) {
      viewerRef.current.innerHTML = "";
      
      book = ePub(fileUrl);

      const rendition = book.renderTo(viewerRef.current, {
        width: "100%",
        height: "100%",
      });

      // Baca lokasi tersimpan
      const savedLocation = localStorage.getItem(fileKey); 
    rendition.display(savedLocation || undefined);

    rendition.on('relocated', (location) => {
      // Ganti fileUrl dengan fileKey
      localStorage.setItem(fileKey, location.start.cfi); 
    });

      // (Sisa kode untuk tema tidak berubah)
      rendition.themes.register("light", { body: { color: "#000", background: "#fff" } });
      rendition.themes.register("dark", { body: { color: "#e0e0e0", background: "#121212" } });
      const theme = isNightMode ? "dark" : "light";
      rendition.themes.select(theme);
    }
    
    return () => {
      if (book) book.destroy();
    };
  }, [fileUrl, fileKey]);  // useEffect ini sekarang bergantung pada fileUrl

  // ...
  // (Anda bisa menghapus state dan tombol navigasi/scrolling dari sini jika mau, 
  // karena fitur ini berfokus pada menyimpan progres)
  // ...

  return (
    <div>
      <div ref={viewerRef} style={{ height: '80vh', border: '1px solid #ccc' }}></div>
    </div>
  );
}

export default EpubViewer;