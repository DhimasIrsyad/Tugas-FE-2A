import React from "react";
import Heading from "../atoms/Heading";
import TextDescription from "../atoms/TextDescription";
import Button from "../atoms/Button";
import InputField from "../molecules/InputField";
import logoGoogle from "../../assets/brands/logo-google.png";
import flagId from "../../assets/brands/flag-id.png";

const RegisterFormCard = ({ onNavigate }) => {
  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    onNavigate("login");
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 w-full max-w-[400px] text-center font-sans flex flex-col items-center">
      <Heading className="!text-center !w-full text-gray-950 text-xl md:text-2xl font-bold mb-0.5 block">
        Pendaftaran Akun
      </Heading>

      <TextDescription className="!text-center !w-full text-gray-400 mb-5 text-xs md:text-sm block">
        Yuk, daftarkan akunmu sekarang juga!
      </TextDescription>

      <form onSubmit={handleRegisterSubmit} className="w-full flex flex-col">
        <InputField label="Nama Lengkap" placeholder="Nama Anda" required />
        <InputField
          label="E-Mail"
          type="email"
          placeholder="contoh@email.com"
          required
        />

        {/* MEMANGGIL MOLEKUL UTAMA: Menyisipkan boks bendera asli tanpa membuat file baru */}
        <InputField
          label="No. HP"
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          placeholder="812345678"
          required
          onInput={(e) => {
            e.target.value = e.target.value.replace(/[^0-9]/g, "");
          }}
        >
          {/* Sisa potongan kode bendera kustom Anda dimasukkan sebagai anak */}
          <div className="flex items-center shrink-0 border-r border-gray-200 pr-2 mr-1 h-5 select-none">
            <img
              src={flagId}
              alt="ID"
              className="w-4 h-3 object-contain mr-1.5"
            />
            <select
              className="appearance-none bg-transparent text-xs font-semibold text-gray-800 focus:outline-none cursor-pointer pr-1"
              defaultValue="+62"
            >
              <option value="+62">+62</option>
            </select>
          </div>
        </InputField>

        <InputField
          label="Kata Sandi"
          type="password"
          placeholder="••••••••"
          required
        />
        <InputField
          label="Konfirmasi Kata Sandi"
          type="password"
          placeholder="••••••••"
          required
        />

        <div className="space-y-3 pt-3 w-full">
          <Button type="submit" variant="success">
            Daftar
          </Button>
          <Button
            type="button"
            variant="subtle"
            onClick={() => onNavigate("login")}
          >
            Masuk
          </Button>
        </div>
      </form>

      <div className="relative my-4 w-full">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-100"></div>
        </div>
        <div className="relative text-[10px] text-gray-400 bg-white px-3 inline-block">
          atau
        </div>
      </div>

      <Button
        type="button"
        className="!w-full border border-gray-200 bg-white hover:bg-gray-50 !text-gray-600 flex items-center justify-center gap-2"
      >
        <img
          src={logoGoogle}
          alt="Google"
          className="w-3.5 h-3.5 object-contain"
        />
        <span>Daftar dengan Google</span>
      </Button>
    </div>
  );
};

export default RegisterFormCard;
