import React from "react";
import BotzupLogo from "@/assets/botzup.png";

const LogoPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-600">
      <div className="bg-white p-6 md:p-10 rounded-3xl shadow-2xl scale-125 transform transition-all hover:scale-150 duration-500 flex items-center justify-center">
        <img
          src={BotzupLogo}
          alt="Botzup Logo"
          className="max-w-md w-full h-auto object-contain"
        />
      </div>
    </div>
  );
};

export default LogoPage;

