import React from "react";

export default function AltKategoriSayfa({ baslik }) {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>{baslik} Alt Kategorisi</h2>
      <p>Burada {baslik} ile ilgili içerik olacak...</p>
    </div>
  );
}