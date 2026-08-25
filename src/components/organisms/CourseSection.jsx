import React, { useState } from "react";
import Heading from "../atoms/Heading";
import TextDescription from "../atoms/TextDescription";
import CategoryTabs from "../molecules/CategoryTabs";
import CourseCard from "../molecules/CourseCard";
import Button from "../atoms/Button";
import { listKategori } from "../../constants/courseMockData";

const CourseSection = ({
  courses,
  isAdminMode,
  onAddCourse,
  onUpdateCourse,
  onDeleteCourse,
}) => {
  const [courseInput, setCourseInput] = useState({
    title: "",
    desc: "",
    price: "Rp 145.000",
  });
  const [editIndex, setEditIndex] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!courseInput.title.trim()) return;

    if (editIndex !== null) {
      onUpdateCourse(editIndex, courseInput);
      setEditIndex(null);
    } else {
      onAddCourse(courseInput);
    }
    setCourseInput({ title: "", desc: "", price: "Rp 145.000" });
  };

  return (
    <section className="max-w-5xl mx-auto px-4 md:px-6 py-6 font-sans">
      <Heading variant="section">Koleksi Video Pembelajaran Unggulan</Heading>
      <TextDescription variant="section">
        Jelajahi Dunia Pengetahuan Melalui Video Kami
      </TextDescription>

      <CategoryTabs categories={listKategori} />

      {/* PANEL FORM INPUT CRUD HOMEPAGE */}
      {isAdminMode && (
        <form
          onSubmit={handleSubmit}
          className="mb-6 bg-white p-4 rounded-xl border-2 border-dashed border-green-400 space-y-3 text-left"
        >
          <h4 className="text-xs font-bold text-green-600 uppercase tracking-wider">
            {editIndex !== null
              ? "📝 Edit Data Kursus Homepage"
              : "✨ Tambah Kursus Baru ke Homepage"}
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-gray-500">
                Judul Kursus
              </label>
              <input
                type="text"
                placeholder="Judul Kursus"
                value={courseInput.title}
                onChange={(e) =>
                  setCourseInput({ ...courseInput, title: e.target.value })
                }
                className="p-2 border border-gray-300 rounded-lg text-xs bg-white text-gray-800 focus:outline-none focus:border-green-500"
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-gray-500">
                Deskripsi Kursus
              </label>
              <input
                type="text"
                placeholder="Deskripsi Singkat"
                value={courseInput.desc}
                onChange={(e) =>
                  setCourseInput({ ...courseInput, desc: e.target.value })
                }
                className="p-2 border border-gray-300 rounded-lg text-xs bg-white text-gray-800 focus:outline-none focus:border-green-500"
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-gray-500">
                Harga Kursus
              </label>
              <input
                type="text"
                placeholder="Harga (Contoh: Rp 200.000)"
                value={courseInput.price}
                onChange={(e) =>
                  setCourseInput({ ...courseInput, price: e.target.value })
                }
                className="p-2 border border-gray-300 rounded-lg text-xs bg-white text-gray-800 focus:outline-none focus:border-green-500"
                required
              />
            </div>
          </div>
          <div className="text-right flex justify-end gap-2 items-center">
            {editIndex !== null && (
              <button
                type="button"
                onClick={() => {
                  setEditIndex(null);
                  setCourseInput({ title: "", desc: "", price: "Rp 145.000" });
                }}
                className="text-xs font-semibold text-gray-500 hover:underline mr-2"
              >
                Batal
              </button>
            )}
            <Button
              type="submit"
              variant="success"
              className="!w-auto px-4 !h-8 text-xs"
            >
              {editIndex !== null
                ? "Simpan Perubahan"
                : "Masukkan ke Daftar Grid"}
            </Button>
          </div>
        </form>
      )}

      {/* GRID DAFTAR KARTU UTAMA */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {courses.map((course, idx) => (
          <div key={idx} className="relative group">
            <CourseCard {...course} />

            {/* ACTION UPDATE & DELETE DI ATAS KARTU KELAS BERDASARKAN INDEKS */}
            {isAdminMode && (
              <div className="absolute inset-x-0 bottom-0 bg-black/85 p-2 flex justify-around text-xs font-bold rounded-b-xl z-30 opacity-100 transition-opacity">
                <button
                  type="button"
                  onClick={() => {
                    setEditIndex(idx);
                    setCourseInput({
                      title: course.title,
                      desc: course.desc,
                      price: course.price,
                    });
                  }}
                  className="text-yellow-400 hover:underline cursor-pointer"
                >
                  📝 Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteCourse(idx)}
                  className="text-red-400 hover:underline cursor-pointer"
                >
                  ❌ Hapus
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default CourseSection;
