import React from "react";
import Navbar from "../components/organisms/Navbar";
import HeroBanner from "../components/organisms/HeroBanner";
import CourseSection from "../components/organisms/CourseSection"; // Memanggil organism baru
import NewsletterBlock from "../components/organisms/NewsletterBlock";
import Footer from "../components/organisms/Footer";

const Homepage = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#fffdf3] text-gray-800 font-sans">
      <Navbar onNavigate={onNavigate} />
      <HeroBanner />

      {/* Panggil komponen grid course yang sudah rapi atomic di sini */}
      <CourseSection />

      <NewsletterBlock />
      <Footer />
    </div>
  );
};

export default Homepage;
