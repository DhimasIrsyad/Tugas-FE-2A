import React, { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Homepage from "./pages/Homepage";
import Profile from "./pages/Profile";

// IMPOR DATA ASLI PROYEK ANDA
import { sembilanCourses as initialCourses } from "./constants/courseMockData";

const defaultAvatar = "https://unsplash.com";

function App() {
  const [page, setPage] = useState("home");

  // State Profil User Tunggal
  const [currentUser, setCurrentUser] = useState({
    name: "Jennie Ruby Jane",
    email: "rubyjane@gmail.com",
    gender: "Perempuan",
    phone: "81234567890",
    password: "howyoulikethat",
    confirmPassword: "howyoulikethat",
    avatarUrl: defaultAvatar,
  });

  // State Array Object Course untuk CRUD Homepage
  const [courses, setCourses] = useState(initialCourses);

  const handleUpdateProfile = (updatedData) => {
    setCurrentUser((prev) => ({ ...prev, ...updatedData }));
  };

  // CRUD ACTION 1: Create (Tambah Kursus Baru)
  const handleAddCourse = (newCourse) => {
    setCourses((prev) => [
      {
        image: "https://unsplash.com",
        avatar: defaultAvatar,
        instructor: currentUser.name,
        role: "Senior Instructor",
        rating: "5.0 (1)",
        price: "Rp 150.000",
        ...newCourse,
      },
      ...prev,
    ]);
  };

  // CRUD ACTION 2: Update (Edit Kursus Berdasarkan Indeks Posisi)
  const handleUpdateCourse = (indexToUpdate, updatedCourse) => {
    setCourses((prev) =>
      prev.map((c, idx) =>
        idx === indexToUpdate ? { ...c, ...updatedCourse } : c,
      ),
    );
  };

  // CRUD ACTION 3: Delete (Hapus Kursus Berdasarkan Indeks Posisi)
  const handleDeleteCourse = (indexToDelete) => {
    const konfirmasi = window.confirm(
      "Apakah Anda yakin ingin menghapus kelas ini?",
    );
    if (konfirmasi) {
      setCourses((prev) => prev.filter((_, idx) => idx !== indexToDelete));
    }
  };

  return (
    <div>
      {page === "home" && (
        <Homepage
          onNavigate={setPage}
          courses={courses}
          onAddCourse={handleAddCourse}
          onUpdateCourse={handleUpdateCourse}
          onDeleteCourse={handleDeleteCourse}
        />
      )}
      {page === "login" && <Login onNavigate={setPage} />}
      {page === "register" && <Register onNavigate={setPage} />}
      {page === "profile" && (
        <Profile
          onNavigate={setPage}
          currentUser={currentUser}
          onUpdateProfile={handleUpdateProfile}
        />
      )}
    </div>
  );
}

export default App;
