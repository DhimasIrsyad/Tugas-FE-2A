import React, { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Homepage from "./pages/Homepage";

function App() {
  // State untuk melacak halaman aktif: 'home', 'login', atau 'register'
  const [page, setPage] = useState("home");

  return (
    <div>
      {page === "home" && <Homepage onNavigate={setPage} />}
      {page === "login" && <Login onNavigate={setPage} />}
      {page === "register" && <Register onNavigate={setPage} />}
    </div>
  );
}

export default App;
