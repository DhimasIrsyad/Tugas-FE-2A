import React, { useState } from "react";
import Navbar from "../components/organisms/Navbar";
import HeroBanner from "../components/organisms/HeroBanner";
import CourseSection from "../components/organisms/CourseSection";
import NewsletterBlock from "../components/organisms/NewsletterBlock";
import Footer from "../components/organisms/Footer";

const Homepage = ({
  onNavigate,
  courses,
  onAddCourse,
  onUpdateCourse,
  onDeleteCourse,
}) => {
  // State rahasia untuk memunculkan panel admin CRUD di homepage tanpa merusak figma
  const [isAdminMode, setIsAdminMode] = useState(false);

  return (
    <div className="min-h-screen bg-[#fffdf3] text-gray-800 font-sans">
      <Navbar onNavigate={onNavigate} />
      <HeroBanner />

      {/* Tombol Rahasia Penyelamat Tugas Kuliah */}
      <div className="max-w-5xl mx-auto px-4 md:px-6 text-right">
        <button
          onClick={() => setIsAdminMode(!isAdminMode)}
          className={`text-xs font-bold px-3 py-1.5 rounded-lg border transition-all ${isAdminMode ? "bg-red-500 text-white border-red-500" : "bg-white text-gray-700 border-gray-300"}`}
        >
          {isAdminMode
            ? "🔒 Matikan Mode CRUD"
            : "🛠️ Aktifkan Mode CRUD (Tugas)"}
        </button>
      </div>

      {/* Alirkan fungsi CRUD ke dalam Section Course */}
      <CourseSection
        courses={courses}
        isAdminMode={isAdminMode}
        onAddCourse={onAddCourse}
        onUpdateCourse={onUpdateCourse}
        onDeleteCourse={onDeleteCourse}
      />

      <NewsletterBlock />
      <Footer />
    </div>
  );
};

export default Homepage;
