// "use client";

// import React, { useRef } from "react";
// import jsPDF from "jspdf";
// import html2canvas from "html2canvas";

// // --- 1. Deklarasi Interface ---
// interface ISubBab {
//   t: string;
//   c: string;
//   code?: string;
// }

// interface IBab {
//   nomor: string;
//   judul: string;
//   halaman: string;
//   sub: ISubBab[];
//   tabel?: { headers: string[]; rows: string[][] };
// }

// interface IMakalah {
//   judul: string;
//   penulis: string;
//   nim: string;
//   prodi: string;
//   kampus: string;
//   tahun: string;
//   konten: IBab[];
// }

// // --- 2. Data JSON Lengkap ---
// const DATA_MAKALAH: IMakalah = {
//   judul: "ANALISIS DAN IMPLEMENTASI PEMROGRAMAN BERORIENTASI OBJEK PADA PHP 8",
//   penulis: "ANDI SAPUTRA",
//   nim: "123456789",
//   prodi: "PROGRAM STUDI TEKNIK INFORMATIKA",
//   kampus: "UNIVERSITAS TEKNOLOGI INDONESIA",
//   tahun: "2026",
//   konten: [
//     {
//       nomor: "BAB I",
//       judul: "PENDAHULUAN",
//       halaman: "1",
//       sub: [
//         {
//           t: "1.1 Latar Belakang",
//           c: "Pemrograman Berorientasi Objek (OOP) adalah paradigma yang menggunakan 'objek' untuk memodelkan data dan perilaku. PHP 8 memperkenalkan fitur revolusioner yang mempermudah implementasi ini secara efisien."
//         }
//       ],
//       tabel: {
//         headers: ["Fitur", "Pemrograman Prosedural", "OOP (Object Oriented)"],
//         rows: [
//           ["Struktur", "Berbasis Fungsi/Prosedur", "Berbasis Class & Object"],
//           ["Keamanan", "Data Terbuka Bebas", "Data Terlindungi (Encapsulation)"],
//           ["Reusability", "Sulit Digunakan Kembali", "Sangat Mudah (Inheritance)"]
//         ]
//       }
//     },
//     {
//       nomor: "BAB II",
//       judul: "PEMBAHASAN (PILAR OOP)",
//       halaman: "2",
//       sub: [
//         {
//           t: "2.1 Encapsulation (Pengkapsulan)",
//           c: "Membungkus data dan metode ke dalam satu unit (class) serta membatasi akses dari luar menggunakan visibility modifier (private, protected, public).",
//           code: "class AkunBank {\n  private int $saldo = 0;\n  public function tambah(int $n) { $this->saldo += $n; }\n}"
//         },
//         {
//           t: "2.2 Inheritance (Pewarisan)",
//           c: "Memungkinkan sebuah class mewarisi sifat dari class induk untuk menghindari duplikasi kode.",
//           code: "class Hewan { public $hidup = true; }\nclass Kucing extends Hewan { public $suara = 'Meong'; }"
//         },
//         {
//           t: "2.3 Polymorphism",
//           c: "Kemampuan banyak objek merespon metode yang sama dengan cara yang berbeda melalui interface atau abstract class.",
//           code: "interface Bentuk { public function hitungArea(); }"
//         }
//       ]
//     },
//     {
//       nomor: "BAB III",
//       judul: "PENUTUP",
//       halaman: "4",
//       sub: [
//         {
//           t: "3.1 Kesimpulan",
//           c: "OOP pada PHP 8 memberikan struktur arsitektur perangkat lunak yang lebih kokoh, aman, dan mudah dikelola untuk sistem skala besar.",
//           code : "interface Bentuk { public function hitungArea(); }"
//         }
//       ]
//     }
//   ]
// };

// export default function MakalahGenerator() {
//   const coverRef = useRef<HTMLDivElement>(null);
//   const daftarIsiRef = useRef<HTMLDivElement>(null);
//   const babRefs = useRef<(HTMLDivElement | null)[]>([]);

//   const generatePDF = async () => {
//     const pdf = new jsPDF({ orientation: "p", unit: "mm", format: "a4", compress: true });

//     const renderPage = async (el: HTMLElement | null, isFirst = false) => {
//       if (!el) return;
//       const canvas = await html2canvas(el, { scale: 1.5, useCORS: true, backgroundColor: "#ffffff" });
//       const imgData = canvas.toDataURL("image/jpeg", 0.75); // JPEG untuk ukuran kecil
//       if (!isFirst) pdf.addPage();
//       pdf.addImage(imgData, "JPEG", 0, 0, 210, 297, undefined, "FAST");
//     };

//     try {
//       await renderPage(coverRef.current, true);
//       await renderPage(daftarIsiRef.current);
//       for (const ref of babRefs.current) { await renderPage(ref); }
//       pdf.save("Makalah_OOP_Lengkap.pdf");
//     } catch (e) { console.error(e); }
//   };

//   const a4Style: React.CSSProperties = {
//     width: "210mm", height: "297mm", padding: "40mm 30mm 30mm 40mm", // Margin 4433
//     backgroundColor: "white", fontFamily: "'Times New Roman', serif", color: "black",
//     lineHeight: "1.5", boxSizing: "border-box", overflow: "hidden"
//   };

//   return (
//     <div className="flex flex-col items-center bg-zinc-800 py-10 min-h-screen font-sans">
//       <div className="bg-white p-6 rounded-2xl shadow-2xl mb-10 text-center w-96">
//         <h2 className="text-xl font-black mb-4">PDF MAKALAH v3.0</h2>
//         <button onClick={generatePDF} className="bg-blue-600 hover:bg-blue-700 text-white w-full py-3 rounded-xl font-bold shadow-lg active:scale-95 transition-all">
//           DOWNLOAD PDF (RINGAN)
//         </button>
//       </div>

//       {/* --- TEMPLATE AREA (HIDDEN) --- */}
//       <div style={{ position: "absolute", left: "-9999px", top: 0 }}>
        
//         {/* COVER */}
//         <div ref={coverRef} style={a4Style}>
//           <div style={{ textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
//             <h1 style={{ fontSize: "16pt", fontWeight: "bold", textTransform: "uppercase" }}>{DATA_MAKALAH.judul}</h1>
//             <div>
//               <p>Oleh:</p>
//               <p style={{ fontWeight: "bold", fontSize: "14pt" }}>{DATA_MAKALAH.penulis}</p>
//               <p>NIM: {DATA_MAKALAH.nim}</p>
//             </div>
//             <div style={{ fontWeight: "bold", textTransform: "uppercase" }}>
//               {DATA_MAKALAH.prodi}<br/>{DATA_MAKALAH.kampus}<br/>{DATA_MAKALAH.tahun}
//             </div>
//           </div>
//         </div>

//         {/* DAFTAR ISI DENGAN TITIK-TITIK */}
//        <div ref={daftarIsiRef} style={a4Style}>
//   <h2 style={{ textAlign: "center", fontWeight: "bold", fontSize: "14pt", marginBottom: "30px" }}>
//     DAFTAR ISI
//   </h2>
  
//   <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
    
//     {/* 1. KATA PENGANTAR */}
//     <div style={{ display: "flex", alignItems: "baseline", width: "100%" }}>
//       <span style={{ fontWeight: "bold", flexShrink: 0 }}>KATA PENGANTAR</span>
      
//       {/* Trik Kunci: 
//           - Jangan beri 'height' pada div ini.
//           - Gunakan border-bottom.
//           - Gunakan margin-bottom negatif atau kecil untuk menurunkan/menaikkan posisi titik terhadap kaki huruf.
//       */}
//       <div style={{ 
//         flexGrow: 1, 
//         borderBottom: "1.5px dotted black", 
//         margin: "0 5px 2px 5px", /* Angka 2px ini mengatur jarak dari bawah huruf */
//       }}></div>
      
//       <span style={{ fontWeight: "bold", flexShrink: 0 }}>ii</span>
//     </div>

//     {/* 2. DAFTAR ISI */}
//     <div style={{ display: "flex", alignItems: "baseline", width: "100%", marginBottom: "10px" }}>
//       <span style={{ fontWeight: "bold", flexShrink: 0 }}>DAFTAR ISI</span>
//       <div style={{ flexGrow: 1, borderBottom: "1.5px dotted black", margin: "0 5px 2px 5px" }}></div>
//       <span style={{ fontWeight: "bold", flexShrink: 0 }}>iii</span>
//     </div>

//     {/* 3. LOOPING KONTEN BAB */}
//     {DATA_MAKALAH.konten.map((b, i) => (
//       <div key={i} style={{ marginBottom: "10px" }}>
//         {/* JUDUL BAB */}
//         <div style={{ display: "flex", alignItems: "baseline", width: "100%" }}>
//           <span style={{ fontWeight: "bold", textTransform: "uppercase", flexShrink: 0 }}>
//             {b.nomor} {b.judul}
//           </span>
//           <div style={{ 
//             flexGrow: 1, 
//             borderBottom: "2px dotted black", 
//             margin: "0 5px 2px 5px" 
//           }}></div>
//           <span style={{ fontWeight: "bold", flexShrink: 0 }}>{b.halaman}</span>
//         </div>

//         {/* SUB-BAB */}
//         {b.sub.map((s, si) => (
//           <div key={si} style={{ display: "flex", alignItems: "baseline", width: "100%", paddingLeft: "10mm", marginTop: "4px" }}>
//             <span style={{ fontSize: "11pt", flexShrink: 0 }}>{s.t}</span>
//             <div style={{ 
//               flexGrow: 1, 
//               borderBottom: "1px dotted black", 
//               margin: "0 5px 2px 5px" 
//             }}></div>
//             <span style={{ fontSize: "11pt", flexShrink: 0 }}>{b.halaman}</span>
//           </div>
//         ))}
//       </div>
//     ))}
//   </div>
// </div>

//         {/* KONTEN BAB */}
//         {DATA_MAKALAH.konten.map((b, index) => (
//           <div key={index} ref={(el) => { babRefs.current[index] = el; }} style={a4Style}>
//             <div style={{ textAlign: "center", marginBottom: "25px" }}>
//               <h2 style={{ fontWeight: "bold", fontSize: "14pt", margin: 0 }}>{b.nomor}</h2>
//               <h2 style={{ fontWeight: "bold", fontSize: "14pt", margin: 0, textTransform: "uppercase" }}>{b.judul}</h2>
//             </div>
//             {b.sub.map((s, si) => (
//               <div key={si} style={{ marginBottom: "20px" }}>
//                 <h3 style={{ fontWeight: "bold", fontSize: "12pt" }}>{s.t}</h3>
//                 <p style={{ textAlign: "justify", textIndent: "12mm", margin: 0 }}>{s.c}</p>
//                 {s.code && (
//                   <div style={{ backgroundColor: "#f4f4f4", padding: "10px", border: "1px solid #ccc", marginTop: "10px", fontFamily: "monospace", fontSize: "10pt", whiteSpace: "pre-wrap" }}>
//                     {s.code}
//                   </div>
//                 )}
//               </div>
//             ))}
//             {/* TABEL PERBANDINGAN JIKA ADA */}
//             {b.tabel && (
//               <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "15px", fontSize: "10pt" }}>
//                 <thead>
//                   <tr style={{ backgroundColor: "#eee" }}>
//                     {b.tabel.headers.map((h, hi) => (
//                       <th key={hi} style={{ border: "1px solid black", padding: "8px" }}>{h}</th>
//                     ))}
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {b.tabel.rows.map((row, ri) => (
//                     <tr key={ri}>
//                       {row.map((cell, ci) => (
//                         <td key={ci} style={{ border: "1px solid black", padding: "8px" }}>{cell}</td>
//                       ))}
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


// "use client";

// import React, { useRef, useState, useEffect } from "react";
// import jsPDF from "jspdf";
// import html2canvas from "html2canvas";

// // --- 1. Deklarasi Interface ---
// interface ISubBab {
//   t: string;
//   c: string;
//   code?: string;
// }

// interface IBab {
//   nomor: string;
//   judul: string;
//   halaman?: string; // Diubah jadi opsional agar bisa diisi otomatis oleh sistem
//   sub: ISubBab[];
//   tabel?: { headers: string[]; rows: string[][] };
// }

// interface IMakalah {
//   judul: string;
//   penulis: string;
//   nim: string;
//   prodi: string;
//   kampus: string;
//   tahun: string;
//   konten: IBab[];
// }

// // --- 2. Data Master (Halaman dikosongkan agar otomatis) ---
// const DATA_AWAL: IMakalah = {
//   judul: "ANALISIS DAN IMPLEMENTASI PEMROGRAMAN BERORIENTASI OBJEK PADA PHP 8",
//   penulis: "ANDI SAPUTRA",
//   nim: "123456789",
//   prodi: "PROGRAM STUDI TEKNIK INFORMATIKA",
//   kampus: "UNIVERSITAS TEKNOLOGI INDONESIA",
//   tahun: "2026",
//   konten: [
//     {
//       nomor: "BAB I",
//       judul: "PENDAHULUAN",
//       sub: [
//         {
//           t: "1.1 Latar Belakang",
//           c: "Pemrograman Berorientasi Objek (OOP) adalah paradigma yang menggunakan 'objek' untuk memodelkan data dan perilaku. PHP 8 memperkenalkan fitur revolusioner yang mempermudah implementasi ini secara efisien."
//         }
//       ],
//       tabel: {
//         headers: ["Fitur", "Pemrograman Prosedural", "OOP (Object Oriented)"],
//         rows: [
//           ["Struktur", "Berbasis Fungsi/Prosedur", "Berbasis Class & Object"],
//           ["Keamanan", "Data Terbuka Bebas", "Data Terlindungi (Encapsulation)"],
//           ["Reusability", "Sulit Digunakan Kembali", "Sangat Mudah (Inheritance)"]
//         ]
//       }
//     },
//     {
//       nomor: "BAB II",
//       judul: "PEMBAHASAN (PILAR OOP)",
//       sub: [
//         {
//           t: "2.1 Encapsulation (Pengkapsulan)",
//           c: "Membungkus data dan metode ke dalam satu unit (class) serta membatasi akses dari luar menggunakan visibility modifier (private, protected, public).",
//           code: "class AkunBank {\n  private int $saldo = 0;\n  public function tambah(int $n) { $this->saldo += $n; }\n}"
//         },
//         {
//           t: "2.2 Inheritance (Pewarisan)",
//           c: "Memungkinkan sebuah class mewarisi sifat dari class induk untuk menghindari duplikasi kode.",
//           code: "class Hewan { public $hidup = true; }\nclass Kucing extends Hewan { public $suara = 'Meong'; }"
//         }
//       ]
//     },
//     {
//       nomor: "BAB III",
//       judul: "PENUTUP",
//       sub: [
//         {
//           t: "3.1 Kesimpulan",
//           c: "OOP pada PHP 8 memberikan struktur arsitektur perangkat lunak yang lebih kokoh, aman, dan mudah dikelola untuk sistem skala besar.",
//           code : "interface Bentuk { public function hitungArea(); }"
//         }, {
//           t: "3.2 Kesimpulans",
//           c: "OOP pada PHP 8 memberikan struktur arsitektur perangkat lunak yang lebih kokoh, aman, dan mudah dikelola untuk sistem skala besar.",
//           code : "interface Bentuk { public function hitungArea(); }"
//         }, {
//           t: "3.3 Kesimpulana",
//           c: "OOP pada PHP 8 memberikan struktur arsitektur perangkat lunak yang lebih kokoh, aman, dan mudah dikelola untuk sistem skala besar.",
//           code : "interface Bentuk { public function hitungArea(); }"
//         }, {
//           t: "3.4 Kesimpulansss",
//           c: "OOP pada PHP 8 memberikan struktur arsitektur perangkat lunak yang lebih kokoh, aman, dan mudah dikelola untuk sistem skala besar.",
//           code : "interface Bentuk { public function hitungArea(); }"
//         },
//          {
//           t: "3.4 Kesimpulanw",
//           c: "OOP pada PHP 8 memberikan struktur arsitektur perangkat lunak yang lebih kokoh, aman, dan mudah dikelola untuk sistem skala besar.",
//           code : "interface Bentuk { public function hitungArea(); }"
//         }, {
//           t: "3.5 Kesimpulanw1",
//           c: "OOP pada PHP 8 memberikan struktur arsitektur perangkat lunak yang lebih kokoh, aman, dan mudah dikelola untuk sistem skala besar.",
//           code : "interface Bentuk { public function hitungArea(); }"
//         },
//          {
//           t: "3.6 Kesimpulanw2d",
//           c: "OOP pada PHP 8 memberikan struktur arsitektur perangkat lunak yang lebih kokoh, aman, dan mudah dikelola untuk sistem skala besar.",
//           code : "interface Bentuk { public function hitungArea(); }"
//         },{
//           t: "3.7 hKesimpulanw2dd",
//           c: "OOP pada PHP 8 memberikan struktur arsitektur perangkat lunak yang lebih kokoh, aman, dan mudah dikelola untuk sistem skala besar.",
//           code : "interface Bentuk { public function hitungArea(); }"
//         },{
//           t: "3.8 pKesimpulanwd2s",
//           c: "OOP pada PHP 8 memberikan struktur arsitektur perangkat lunak yang lebih kokoh, aman, dan mudah dikelola untuk sistem skala besar.",
//           code : "interface Bentuk { public function hitungArea(); }"
//         }
//       ]
//     },
//   ]
// };

// export default function MakalahGenerator() {
//   const [makalah, setMakalah] = useState<IMakalah>(DATA_AWAL);
//   const coverRef = useRef<HTMLDivElement>(null);
//   const daftarIsiRef = useRef<HTMLDivElement>(null);
//   const babRefs = useRef<(HTMLDivElement | null)[]>([]);

//   // --- LOGIKA PENOMORAN OTOMATIS (PERBAIKAN UTAMA) ---
//   useEffect(() => {
//     // Fungsi ini secara otomatis menghitung halaman berdasarkan index
//     const updateOtomatis = DATA_AWAL.konten.map((bab, index) => ({
//       ...bab,
//       halaman: (index + 1).toString() // Bab I = 1, Bab II = 2, dst.
//     }));

//     setMakalah(prev => ({ ...prev, konten: updateOtomatis }));
//   }, []); 

//   const generatePDF = async () => {
//     const pdf = new jsPDF({ orientation: "p", unit: "mm", format: "a4", compress: true });

//     const renderPage = async (el: HTMLElement | null, isFirst = false) => {
//       if (!el) return;
//       const canvas = await html2canvas(el, { scale: 2, useCORS: true, backgroundColor: "#ffffff" });
//       const imgData = canvas.toDataURL("image/jpeg", 0.8);
//       if (!isFirst) pdf.addPage();
//       pdf.addImage(imgData, "JPEG", 0, 0, 210, 297, undefined, "FAST");
//     };

//     try {
//       await renderPage(coverRef.current, true);
//       await renderPage(daftarIsiRef.current);
//       for (const ref of babRefs.current) { 
//         if(ref) await renderPage(ref); 
//       }
//       pdf.save(`Makalah_${makalah.penulis}.pdf`);
//     } catch (e) { 
//       console.error(e); 
//     }
//   };
// const a4Style: React.CSSProperties = {
//   width: "210mm",
//   minHeight: "297mm", // Pakai minHeight, BUKAN height
//   paddingTop: "40mm",    // Atas 4cm
//   paddingLeft: "40mm",   // Kiri 4cm
//   paddingBottom: "30mm", // Bawah 3cm
//   paddingRight: "30mm",  // Kanan 3cm
//   backgroundColor: "white",
//   boxSizing: "border-box",
//   display: "block",      // Gunakan block agar konten mengalir alami
//   fontFamily: "'Times New Roman', Times, serif",
//   lineHeight: "1.5",
//   color: "black",
//   pageBreakAfter: "always", // Pastikan bab baru mulai di kertas baru
// };

//   return (
//     <div className="flex flex-col items-center bg-zinc-800 py-10 min-h-screen font-sans">
//       <div className="bg-white p-6 rounded-2xl shadow-2xl mb-10 text-center w-96">
//         <h2 className="text-xl font-black mb-4">PDF MAKALAH v4.0</h2>
//         <button onClick={generatePDF} className="bg-indigo-600 hover:bg-indigo-700 text-white w-full py-3 rounded-xl font-bold shadow-lg active:scale-95 transition-all">
//           CETAK & UPDATE HALAMAN
//         </button>
//       </div>

//       <div style={{ position: "absolute", left: "-9999px", top: 0 }}>
        
//         {/* COVER */}
//         <div ref={coverRef} style={a4Style}>
//           <div style={{ textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
//             <h1 style={{ fontSize: "16pt", fontWeight: "bold", textTransform: "uppercase" }}>{makalah.judul}</h1>
//             <div>
//               <p>Oleh:</p>
//               <p style={{ fontWeight: "bold", fontSize: "14pt" }}>{makalah.penulis}</p>
//               <p>NIM: {makalah.nim}</p>
//             </div>
//             <div style={{ fontWeight: "bold", textTransform: "uppercase" }}>
//               {makalah.prodi}<br/>{makalah.kampus}<br/>{makalah.tahun}
//             </div>
//           </div>
//         </div>

//         {/* DAFTAR ISI (OTOMATIS MENGIKUTI STATE) */}
//         <div ref={daftarIsiRef} style={a4Style}>
//           <h2 style={{ textAlign: "center", fontWeight: "bold", fontSize: "14pt", marginBottom: "30px" }}>
//             DAFTAR ISI
//           </h2>
          
//           <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
//             <div style={{ display: "flex", alignItems: "baseline", width: "100%" }}>
//               <span style={{ fontWeight: "bold", flexShrink: 0 }}>KATA PENGANTAR</span>
//               <div style={{ flexGrow: 1, borderBottom: "1.5px dotted black", margin: "0 5px 2px 5px" }}></div>
//               <span style={{ fontWeight: "bold", flexShrink: 0 }}>ii</span>
//             </div>

//             <div style={{ display: "flex", alignItems: "baseline", width: "100%", marginBottom: "10px" }}>
//               <span style={{ fontWeight: "bold", flexShrink: 0 }}>DAFTAR ISI</span>
//               <div style={{ flexGrow: 1, borderBottom: "1.5px dotted black", margin: "0 5px 2px 5px" }}></div>
//               <span style={{ fontWeight: "bold", flexShrink: 0 }}>iii</span>
//             </div>

//             {makalah.konten.map((b, i) => (
//               <div key={i} style={{ marginBottom: "10px" }}>
//                 <div style={{ display: "flex", alignItems: "baseline", width: "100%" }}>
//                   <span style={{ fontWeight: "bold", textTransform: "uppercase", flexShrink: 0 }}>
//                     {b.nomor} {b.judul}
//                   </span>
//                   <div style={{ flexGrow: 1, borderBottom: "2px dotted black", margin: "0 5px 2px 5px" }}></div>
//                   <span style={{ fontWeight: "bold", flexShrink: 0 }}>{b.halaman}</span>
//                 </div>

//                 {b.sub.map((s, si) => (
//                   <div key={si} style={{ display: "flex", alignItems: "baseline", width: "100%", paddingLeft: "10mm", marginTop: "4px" }}>
//                     <span style={{ fontSize: "11pt", flexShrink: 0 }}>{s.t}</span>
//                     <div style={{ flexGrow: 1, borderBottom: "1px dotted black", margin: "0 5px 2px 5px" }}></div>
//                     <span style={{ fontSize: "11pt", flexShrink: 0 }}>{b.halaman}</span>
//                   </div>
//                 ))}
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* KONTEN BAB */}
       
// {makalah.konten.map((b, index) => (
//   <div 
//     key={index} 
//     ref={(el) => { if (el) babRefs.current[index] = el; }} 
//     style={a4Style}
//     className="page-container"
//   >
//     {/* ISI BAB */}
//     <div className="content-area" style={{ minHeight: "227mm" }}> 
//       {/* 227mm adalah sisa tinggi setelah dikurangi padding atas-bawah */}
      
//       <div style={{ textAlign: "center", marginBottom: "30px" }}>
//         <h2 style={{ fontWeight: "bold", fontSize: "14pt", margin: 0 }}>{b.nomor}</h2>
//         <h2 style={{ fontWeight: "bold", fontSize: "14pt", margin: 0, textTransform: "uppercase" }}>{b.judul}</h2>
//       </div>

//       {b.sub.map((s, si) => (
//         <div key={si} style={{ marginBottom: "20px" }}>
//           <h3 style={{ fontWeight: "bold", fontSize: "12pt" }}>{s.t}</h3>
//           <p style={{ textAlign: "justify", textIndent: "12mm", margin: 0 }}>{s.c}</p>
          
//           {s.code && (
//             <div style={{ backgroundColor: "#f4f4f4", padding: "10px", border: "1px solid #ccc", marginTop: "10px", fontFamily: "monospace", fontSize: "10pt", whiteSpace: "pre-wrap" }}>
//               {s.code}
//             </div>
//           )}
//         </div>
//       ))}
      
//       {/* Tabel */}
//       {b.tabel && (
//         <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "15px" }}>
//           {/* ... isi tabel ... */}
//         </table>
//       )}
//     </div>

//     {/* NOMOR HALAMAN */}
//     {/* Gunakan padding-top agar tidak menempel jika teks sampai ke bawah */}
//     <div style={{ 
//       textAlign: "center", 
//       fontSize: "12pt", 
//       marginTop: "20mm", 
//       width: "100%",
//       paddingBottom: "10mm" 
//     }}>
//       {b.halaman}
//     </div>
//   </div>
// ))}
//       </div>
//     </div>
//   );
// }
"use client";

import React, { useRef, useState, useEffect } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

// --- Interface ---
interface ISubBab { t: string; c: string; code?: string; }
interface IBab { nomor: string; judul: string; halaman?: string; sub: ISubBab[]; tabel?: { headers: string[]; rows: string[][] }; }
interface IMakalah { judul: string; penulis: string; nim: string; prodi: string; kampus: string; tahun: string; konten: IBab[]; }

const DATA_AWAL: IMakalah = {
  judul: "ANALISIS DAN IMPLEMENTASI PEMROGRAMAN BERORIENTASI OBJEK PADA PHP 8",
  penulis: "ANDI SAPUTRA",
  nim: "123456789",
  prodi: "PROGRAM STUDI TEKNIK INFORMATIKA",
  kampus: "UNIVERSITAS TEKNOLOGI INDONESIA",
  tahun: "2026",
  konten: [
    {
      nomor: "BAB I",
      judul: "PENDAHULUAN",
      sub: [{ t: "1.1 Latar Belakang", c: "Pemrograman Berorientasi Objek (OOP) adalah paradigma yang menggunakan 'objek' untuk memodelkan data dan perilaku. PHP 8 memperkenalkan fitur revolusioner yang mempermudah implementasi ini secara efisien." }],
      tabel: {
        headers: ["Fitur", "Prosedural", "OOP"],
        rows: [["Struktur", "Fungsi", "Class"], ["Keamanan", "Rendah", "Tinggi"]]
      }
    },
   {
  "nomor": "BAB II",
  "judul": "PEMBAHASAN (PILAR OOP)",
  "sub": [
    {
      "t": "2.1 Encapsulation (Pengkapsulan)",
      "c": "Encapsulation adalah teknik untuk membungkus data (properti) dan fungsi (metode) ke dalam satu unit class dan membatasi akses dari luar menggunakan access modifier (private, protected, public). Hal ini bertujuan untuk melindungi integritas data dari modifikasi yang tidak sengaja dan menyembunyikan detail kompleksitas internal.",
      "code": "class User { private $password; public function setPassword($p) { $this->password = password_hash($p, PASSWORD_DEFAULT); } }"
    },
    {
      "t": "2.2 Inheritance (Pewarisan)",
      "c": "Inheritance memungkinkan sebuah class (child) mewarisi sifat dan perilaku dari class lain (parent). Ini memfasilitasi 'reusability' kode, di mana pengembang tidak perlu menulis ulang logika yang sama untuk objek yang memiliki hubungan hierarki, cukup melakukan ekstensi pada class yang sudah ada.",
      "code": "class Pegawai { public $gaji; } class Manager extends Pegawai { public $tunjangan; }"
    },
    {
      "t": "2.3 Abstraction (Abstraksi)",
      "c": "Abstraction adalah proses penyederhanaan sistem dengan hanya menampilkan fungsi utama tanpa memperlihatkan detail implementasi teknisnya. Dalam pemrograman, ini dicapai melalui 'Abstract Class' atau 'Interface' yang berfungsi sebagai kerangka dasar atau kontrak yang wajib diikuti oleh class turunannya.",
      "code": "abstract class Database { abstract public function connect(); } class MySQL extends Database { public function connect() { return 'Koneksi MySQL...'; } }"
    },
    {
      "t": "2.4 Polymorphism (Banyak Bentuk)",
      "c": "Polymorphism memungkinkan satu metode memiliki banyak implementasi yang berbeda tergantung pada objek yang memanggilnya. Melalui 'Method Overriding', class anak dapat memberikan definisi khusus pada metode yang sudah didefinisikan di class induk, memberikan fleksibilitas tinggi pada struktur program.",
      "code": "interface Bentuk { public function luas(); } class Persegi implements Bentuk { public function luas() { return $s * $s; } }"
    },
    {
      "t": "2.5 Constructor dan Destructor",
      "c": "Constructor (__construct) adalah metode khusus yang otomatis dijalankan saat sebuah objek pertama kali dibuat, biasanya digunakan untuk inisialisasi nilai awal. Sebaliknya, Destructor (__destruct) dipanggil secara otomatis saat objek dihapus dari memori, berguna untuk membersihkan resource seperti menutup koneksi database.",
      "code": "class Koneksi { function __construct() { echo 'Koneksi dibuka'; } function __destruct() { echo 'Koneksi ditutup'; } }"
    },
    {
      "t": "2.6 Visibility Modifiers",
      "c": "Access modifiers menentukan tingkat visibilitas properti dan metode: 'Public' (dapat diakses dari mana saja), 'Protected' (hanya bisa diakses di dalam class itu sendiri dan turunannya), serta 'Private' (hanya dapat diakses di dalam class itu sendiri). Ini adalah dasar utama dari keamanan data dalam OOP.",
      "code": "public $nama; protected $id_karyawan; private $pin_keamanan;"
    }
  ]
},{
      nomor: "BAB III",
      judul: "PENUTUP",
      sub: [
        { t: "3.1 Kesimpulan", c: "OOP pada PHP 8 memberikan struktur arsitektur yang kokoh, aman, dan mudah dikelola untuk sistem skala besar. Konten ini akan otomatis mengisi halaman sesuai margin yang Anda tentukan." },
        { t: "3.2 Analisis Lanjutan", c: "Bagian ini ditambahkan untuk memastikan daftar isi merujuk pada data yang benar dan format halaman terpotong dengan sempurna sesuai standar 4-4-3-3." }
      ]
    }
  ]
};

export default function MakalahGenerator() {
  const [makalah] = useState<IMakalah>(DATA_AWAL);
  const printRef = useRef<HTMLDivElement>(null);

  const generatePDF = async () => {
    if (!printRef.current) return;

    const pdf = new jsPDF("p", "mm", "a4");
    const pages = printRef.current.querySelectorAll(".halaman-a4");

    for (let i = 0; i < pages.length; i++) {
      const canvas = await html2canvas(pages[i] as HTMLElement, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/jpeg", 1.0);
      if (i > 0) pdf.addPage();
      pdf.addImage(imgData, "JPEG", 0, 0, 210, 297);
    }

    pdf.save(`Makalah_${makalah.penulis}.pdf`);
  };

  // --- STYLE SESUAI RUMUSAN ANDA (4-4-3-3) ---
  const a4PageStyle: React.CSSProperties = {
    width: "210mm",
    height: "297mm",      // Kertas A4 dipotong per halaman
    paddingTop: "40mm",    // Atas 4cm
    paddingLeft: "40mm",   // Kiri 4cm
    paddingBottom: "30mm", // Bawah 3cm
    paddingRight: "30mm",  // Kanan 3cm
    backgroundColor: "white",
    boxSizing: "border-box",
    fontFamily: "'Times New Roman', serif",
    lineHeight: "1.5",
    color: "black",
    position: "relative",
    overflow: "hidden",    // Konten yang lebih akan terpotong (harus pindah halaman)
    marginBottom: "20px"   // Jarak antar kertas di layar
  };

  return (
    <div className="flex flex-col items-center bg-zinc-900 py-10 min-h-screen">
      <button 
        onClick={generatePDF} 
        className="mb-10 bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-3 rounded-xl font-bold shadow-lg"
      >
        CETAK PER HALAMAN (4-4-3-3)
      </button>

      {/* AREA RENDER */}
      <div ref={printRef} style={{ position: "absolute", left: "-9999px", top: 0 }}>
        
        {/* HALAMAN 1: COVER */}
        <div className="halaman-a4" style={a4PageStyle}>
          <div style={{ textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
            <h1 style={{ fontSize: "16pt", fontWeight: "bold", textTransform: "uppercase" }}>{makalah.judul}</h1>
            <div>
              <p>Oleh:</p>
              <p style={{ fontWeight: "bold", fontSize: "14pt" }}>{makalah.penulis}</p>
              <p>NIM: {makalah.nim}</p>
            </div>
            <div style={{ fontWeight: "bold", textTransform: "uppercase" }}>
              {makalah.prodi}<br/>{makalah.kampus}<br/>{makalah.tahun}
            </div>
          </div>
        </div>

        {/* HALAMAN 2: DAFTAR ISI */}
        <div className="halaman-a4" style={a4PageStyle}>
          <h2 style={{ textAlign: "center", fontWeight: "bold", fontSize: "14pt", marginBottom: "30px" }}>DAFTAR ISI</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {makalah.konten.map((b, i) => (
              <div key={i}>
                <div style={{ display: "flex", alignItems: "baseline" }}>
                  <span style={{ fontWeight: "bold", textTransform: "uppercase" }}>{b.nomor} {b.judul}</span>
                  <div style={{ flexGrow: 1, borderBottom: "1px dotted black", margin: "0 5px" }}></div>
                  <span style={{ fontWeight: "bold" }}>{i + 1}</span>
                </div>
                {b.sub.map((s, si) => (
                  <div key={si} style={{ display: "flex", alignItems: "baseline", paddingLeft: "10mm", marginTop: "5px" }}>
                    <span style={{ fontSize: "11pt" }}>{s.t}</span>
                    <div style={{ flexGrow: 1, borderBottom: "1px dotted black", margin: "0 5px" }}></div>
                    <span style={{ fontSize: "11pt" }}>{i + 1}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* HALAMAN 3 DAN SETERUSNYA: KONTEN BAB */}
        {makalah.konten.map((b, index) => (
          <div key={index} className="halaman-a4" style={a4PageStyle}>
            <div style={{ textAlign: "center", marginBottom: "30px" }}>
              <h2 style={{ fontWeight: "bold", fontSize: "14pt", margin: 0 }}>{b.nomor}</h2>
              <h2 style={{ fontWeight: "bold", fontSize: "14pt", margin: 0, textTransform: "uppercase" }}>{b.judul}</h2>
            </div>

            {b.sub.map((s, si) => (
              <div key={si} style={{ marginBottom: "20px" }}>
                <h3 style={{ fontWeight: "bold", fontSize: "12pt" }}>{s.t}</h3>
                <p style={{ textAlign: "justify", textIndent: "12mm", margin: 0 }}>{s.c}</p>
                {s.code && (
                  <pre style={{ backgroundColor: "#f4f4f4", padding: "10px", border: "1px solid #ccc", marginTop: "10px", fontFamily: "monospace", fontSize: "10pt", whiteSpace: "pre-wrap" }}>
                    {s.code}
                  </pre>
                )}
              </div>
            ))}

            {b.tabel && (
              <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "15px", fontSize: "11pt" }}>
                <thead>
                  <tr style={{ backgroundColor: "#f2f2f2" }}>
                    {b.tabel.headers.map((h, hi) => (
                      <th key={hi} style={{ border: "1px solid black", padding: "8px" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.tabel.rows.map((row, ri) => (
                    <tr key={ri}>
                      {row.map((cell, ci) => (
                        <td key={ci} style={{ border: "1px solid black", padding: "8px" }}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {/* Nomor Halaman di Bawah Tengah */}
            <div style={{ position: "absolute", bottom: "15mm", left: 0, right: 0, textAlign: "center" }}>
              {index + 1}
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}