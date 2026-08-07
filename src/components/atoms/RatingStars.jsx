import React from "react";

const RatingStars = ({ rating }) => {
  // 1. Memisahkan teks rating menjadi angka murni dan ulasan di dalam kurung
  // Kita asumsikan format props rating yang dikirim adalah string "3.5 (86)"
  // Kita akan bersihkan tanda kurung bawaan jika ada agar tidak dobel
  const cleanRating = rating.replace(/[()]/g, ""); // Menghapus kurung lama jika terbawa dari data
  const [score, count] = cleanRating.split(" "); // Memisahkan menjadi ["3.5", "86"]

  return (
    <div className="flex items-center gap-1.5 text-[10px] font-medium font-sans">
      {/* Deretan bintang emas */}
      <span className="text-amber-400 text-xs tracking-tighter">★★★★★</span>

      {/* PERBAIKAN MUTLAK: Skor 3.5 di luar, dan ulasan 86 di dalam kurung */}
      <span className="text-gray-800 font-bold">{score}</span>
      <span className="text-gray-400 font-medium">({count})</span>
    </div>
  );
};

export default RatingStars;
