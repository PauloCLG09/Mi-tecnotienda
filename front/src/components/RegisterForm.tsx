"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function RegisterForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    phone: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    phone: "",
  });

  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/");
    }
  }, [isAuthenticated, router]);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    let isValid = true;
    const newErrors = { name: "", email: "", password: "", address: "", phone: "" };

    if (!form.name) {
      newErrors.name = "El nombre es obligatorio";
      isValid = false;
    };

    if (!form.email) {
      newErrors.email = "El correo es obligatorio";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Correo no válido";
      isValid = false;
    };

    if (!form.password || form.password.length < 6) {
      newErrors.password = "La contraseña debe tener al menos 6 caracteres";
      isValid = false;
    };

    if (!form.address) {
      newErrors.address = "La dirección es obligatoria";
      isValid = false;
    };

    if (!form.phone) {
      newErrors.phone = "El número de teléfono es obligatorio";
      isValid = false;
    } else if (!/^\d{9}$/.test(form.phone)) {
      newErrors.phone = "Teléfono inválido (9 dígitos)";
      isValid = false;
    };

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
   


    if (validate()) {
      try {
        const res = await fetch("/api/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form)
        });

        const data = await res.json();

        if (res.ok) {
          toast.success("Registro exitoso, ya puedes iniciar sesión.");
          router.push("/login")
          setForm({ name: "", email: "", password: "", address: "", phone: "" });
        } else {
          toast.error(`Error: ${data.message || "No se pudo registrar."}`);
        }


      } catch (err) {
        toast.error("Error del servidor, intentar más tarde.");
      }

    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 border rounded space-y-4">
      <h2 className="text-2xl font-bold text-center">Registro de Usuario</h2>

      {[
        { name: "name", label: "Nombre completo", type: "text", autoComplete: "name" },
        { name: "email", label: "Correo electrónico", type: "email", autoComplete: "email" },
        { name: "password", label: "Contraseña", type: "password", autoComplete: "new-password" },
        { name: "address", label: "Dirección", type: "text", autoComplete: "street-address" },
        { name: "phone", label: "Teléfono", type: "tel", autoComplete: "tel" },
      ].map(({ name, label, type, autoComplete }) => (
        <div key={name}>
          <label htmlFor={name} className="block text-sm font-medium">{label}</label>
          <input
            id={name}
            type={type}
            name={name}
            autoComplete={autoComplete}
            value={form[name as keyof typeof form]}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          {errors[name as keyof typeof errors] && (
            <p className="text-red-500 text-sm">{errors[name as keyof typeof errors]}</p>
          )}
        </div>
      ))}

      <button
        type="submit"
        className="w-full p-2 bg-green-600 text-white rounded hover:bg-green-700"
      >
        Registrarse
      </button>
    </form>
  );

}
