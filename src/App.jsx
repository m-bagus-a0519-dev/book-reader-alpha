import React, { useState } from 'react';
import PDFViewer from './PDFViewer'; // <-- Pastikan ini ada
import EpubViewer from './EpubViewer'; // <-- Pastikan ini ada
import './App.css';

function App() {
  const [isNightMode, setIsNightMode] = useState(false);
  const [showPdf, setShowPdf] = useState(true);
    const [currentFile, setCurrentFile] = useState(null); 

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Buat kunci unik yang konsisten
      const fileKey = `${file.name}-${file.size}`;
      
      // Simpan URL dan kunci ke dalam state
      setCurrentFile({
        url: URL.createObjectURL(file),
        key: fileKey 
      });
      
      if (file.type === "application/pdf") {
        setShowPdf(true);
      } else if (file.type === "application/epub+zip") {
        setShowPdf(false);
      }
    }
  };

  return (
    <div className={`App ${isNightMode ? 'night-mode' : ''}`}>
      <header className="App-header">
        <h1>Ebook Reader</h1>
        <div className="controls-group">
          <input type="file" onChange={handleFileChange} accept=".pdf,.epub" />
          <button onClick={() => setIsNightMode(!isNightMode)}>
            {isNightMode ? '☀️ Mode Terang' : '🌙 Mode Malam'}
          </button>
        </div>
      </header>
      <main>
      {currentFile ? (
        showPdf 
          ? <PDFViewer fileUrl={currentFile.url} fileKey={currentFile.key} /> 
          : <EpubViewer fileUrl={currentFile.url} fileKey={currentFile.key} isNightMode={isNightMode} />
      ) : (
        <p>Silakan unggah file PDF atau EPUB untuk memulai.</p>
      )}
    </main>
    </div>
  );
}

export default App;