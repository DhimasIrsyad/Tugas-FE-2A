import React from "react";
import Heading from "../atoms/Heading";
import TextDescription from "../atoms/TextDescription";
import CategoryTabs from "../molecules/CategoryTabs";
import CourseCard from "../molecules/CourseCard";

// KUNCI UTAMA: Ambil data dari gudang konstanta
import { listKategori, sembilanCourses } from "../../constants/courseMockData";

const CourseSection = () => {
  return (
    <section className="max-w-5xl mx-auto px-4 md:px-6 py-6 font-sans">
      <Heading variant="section">Koleksi Video Pembelajaran Unggulan</Heading>
      <TextDescription variant="section">
        Jelajahi Dunia Pengetahuan Melalui Video Kami
      </TextDescription>

      <CategoryTabs categories={listKategori} />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {sembilanCourses.map((course, idx) => (
          <CourseCard key={idx} {...course} />
        ))}
      </div>
    </section>
  );
};

export default CourseSection;
