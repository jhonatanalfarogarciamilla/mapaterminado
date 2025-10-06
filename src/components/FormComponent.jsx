import React, { useState } from "react";
import { UserIcon, MailIcon, LockClosedIcon } from "@heroicons/react/outline";

const FormComponent = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 bg-[#c4e2b4] rounded shadow-md flex flex-col gap-4"
    >
      <div className="flex items-center gap-2">
        <UserIcon className="h-6 w-6 text-[#FF9E00]" />
        <input
          type="text"
          name="username"
          placeholder="Nombre de usuario"
          value={formData.username}
          onChange={handleChange}
          className="p-2 border border-[#FF9E00] rounded w-full"
        />
      </div>
      <div className="flex items-center gap-2">
        <MailIcon className="h-6 w-6 text-[#FF9E00]" />
        <input
          type="email"
          name="email"
          placeholder="Correo electrónico"
          value={formData.email}
          onChange={handleChange}
          className="p-2 border border-[#FF9E00] rounded w-full"
        />
      </div>
      <div className="flex items-center gap-2">
        <LockClosedIcon className="h-6 w-6 text-[#FF9E00]" />
        <input
          type="password"
          name="password"
          placeholder="Contraseña"
          value={formData.password}
          onChange={handleChange}
          className="p-2 border border-[#FF9E00] rounded w-full"
        />
      </div>
      <button
        type="submit"
        className="bg-[#FF9E00] text-white p-2 rounded hover:bg-[#c4e2b4] hover:text-[#FF9E00]"
      >
        Enviar
      </button>
    </form>
  );
};

export default FormComponent;
