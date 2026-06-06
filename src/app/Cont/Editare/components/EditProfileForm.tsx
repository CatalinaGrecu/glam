"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Utilizator } from "../../../types/Utilizator";
import { getCookie } from "cookies-next";

// Message Alert Component for displaying success/error messages
interface MessageAlertProps {
  type: "success" | "error";
  message: string;
  onClose: () => void;
}

function MessageAlert({ type, message, onClose }: MessageAlertProps) {
  return (
    <div
      className={`mb-6 p-4 rounded-xl border-2 ${
        type === "success"
          ? "bg-green-50 border-green-300 text-green-800"
          : "bg-red-50 border-red-300 text-red-800"
      } animate-fade-in flex items-center justify-between`}
    >
      <div className="flex items-center">
        <span className="text-2xl mr-3">
          {type === "success" ? "✅" : "⚠️"}
        </span>
        <p className="font-medium">{message}</p>
      </div>
      <button
        onClick={onClose}
        className="text-gray-500 hover:text-gray-700 transition-colors"
        aria-label="Close message"
      >
        ✕
      </button>
    </div>
  );
}

// Form Data Interface - only profile fields
interface ProfileFormData {
  Nume: string;
  Prenume: string;
  Telefon: string;
  email: string;
  Adresa: string;
}

interface EditProfileFormProps {
  userData: Utilizator;
  onUpdateSuccess?: () => void;
}

export default function EditProfileForm({
  userData,
  onUpdateSuccess,
}: EditProfileFormProps) {
  const router = useRouter();
  
  // Form state with only profile data fields
  const [formData, setFormData] = useState<ProfileFormData>({
    Nume: userData.Nume,
    Prenume: userData.Prenume,
    Telefon: userData.Telefon,
    email: userData.email,
    Adresa: userData.Adresa,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Validation function
  const validateForm = (): { isValid: boolean; error?: string } => {
    // Check required fields
    if (!formData.Prenume.trim()) {
      return { isValid: false, error: "Prenumele este obligatoriu." };
    }

    if (!formData.Nume.trim()) {
      return { isValid: false, error: "Numele este obligatoriu." };
    }

    if (!formData.Telefon.trim()) {
      return { isValid: false, error: "Numărul de telefon este obligatoriu." };
    }

    // Validate phone format (Romanian phone numbers)
    const phoneRegex = /^(\+40|0)?[0-9]{9}$/;
    if (!phoneRegex.test(formData.Telefon.replace(/\s/g, ""))) {
      setMessage({
        type: "error",
        text: "Te rugăm să introduci un număr de telefon valid (ex: 0712345678).",
      });
      return { isValid: false, error: "Formatul numărului de telefon este invalid." };
    }

    if (!formData.email.trim()) {
      return { isValid: false, error: "Adresa de email este obligatorie." };
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return { isValid: false, error: "Te rugăm să introduci o adresă de email validă." };
    }

    return { isValid: true };
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    // Validate form data
    const validation = validateForm();
    if (!validation.isValid) {
      setMessage({
        type: "error",
        text: validation.error || "Te rugăm să verifici datele introduse.",
      });
      setLoading(false);
      return;
    }

    try {
      const userId = getCookie("userId");

      if (!userId) {
        throw new Error("Nu am putut găsi ID-ul utilizatorului.");
      }

      // Prepare update data for API call
      const updateData = {
        IdUtilizator: Number(userId),
        Nume: formData.Nume.trim(),
        Prenume: formData.Prenume.trim(),
        Telefon: formData.Telefon.trim(),
        email: formData.email.trim(),
        Adresa: formData.Adresa.trim(),
      };

      console.log("Submitting profile update:", updateData);

      // Send update request to API
      const response = await fetch("/api/user", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updateData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.error || "Eroare la actualizarea profilului."
        );
      }

      const result = await response.json();
      console.log("Profile updated successfully:", result);

      // Show success message
      setMessage({
        type: "success",
        text: "Profilul a fost actualizat cu succes! Vei fi redirecționat în curând...",
      });

      // Call success callback if provided
      if (onUpdateSuccess) {
        onUpdateSuccess();
      }

      // Redirect to account page after 2 seconds
      setTimeout(() => {
        router.push("/Cont");
      }, 2000);
    } catch (err: any) {
      console.error("Error updating profile:", err);
      setMessage({
        type: "error",
        text: err.message || "A apărut o eroare la actualizarea profilului.",
      });
    } finally {
      setLoading(false);
    }
  };

  // Handle cancel button
  // Handle cancel button
  const handleCancel = () => {
    router.push("/Cont");
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border border-white/50 p-8 animate-fade-in-up">
      {/* Display success or error messages */}
      {message && (
        <MessageAlert
          type={message.type}
          message={message.text}
          onClose={() => setMessage(null)}
        />
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-purple-200 flex items-center">
            <span className="mr-2">👤</span>
            Informații Personale
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="Prenume"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Prenume <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="Prenume"
                name="Prenume"
                value={formData.Prenume}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-300 bg-white/50"
                placeholder="Prenumele tău"
              />
            </div>
            <div>
              <label
                htmlFor="Nume"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Nume <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="Nume"
                name="Nume"
                value={formData.Nume}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-300 bg-white/50"
                placeholder="Numele tău"
              />
            </div>
          </div>
        </div>

        {/* Contact Information Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-pink-200 flex items-center">
            <span className="mr-2">📞</span>
            Informații de Contact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="Telefon"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Telefon <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                id="Telefon"
                name="Telefon"
                value={formData.Telefon}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-pink-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition-all duration-300 bg-white/50"
                placeholder="07XX XXX XXX"
              />
              <p className="text-xs text-gray-500 mt-1">
                Format: 0712345678 sau +40712345678
              </p>
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-pink-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition-all duration-300 bg-white/50"
                placeholder="email@exemplu.com"
              />
              <p className="text-xs text-gray-500 mt-1">
                Adresa ta de email principală
              </p>
            </div>
          </div>
        </div>

        {/* Address Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-rose-200 flex items-center">
            <span className="mr-2">🏠</span>
            Adresă de Livrare
          </h2>
          <div>
            <label
              htmlFor="Adresa"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Adresa Completă
            </label>
            <textarea
              id="Adresa"
              name="Adresa"
              value={formData.Adresa}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-3 rounded-xl border-2 border-rose-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 transition-all duration-300 bg-white/50 resize-none"
              placeholder="Strada, Număr, Bloc, Scară, Apartament, Oraș, Județ, Cod Poștal"
            />
            <p className="text-xs text-gray-500 mt-1">
              Include toate detaliile pentru livrare corectă
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-6">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold py-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Se salvează...
              </span>
            ) : (
              "💾 Salvează Modificările"
            )}
          </button>
          <button
            type="button"
            onClick={handleCancel}
            disabled={loading}
            className="flex-1 bg-gray-200 text-gray-700 font-bold py-4 rounded-full shadow-lg hover:shadow-xl hover:bg-gray-300 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            ❌ Anulează
          </button>
        </div>

        {/* Info Note */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
          <p className="text-sm text-blue-800">
            <span className="font-semibold">📝 Notă:</span> Toate câmpurile marcate cu{" "}
            <span className="text-red-500 font-bold">*</span> sunt obligatorii.
            Asigură-te că informațiile introduse sunt corecte pentru a primi comenzile la adresa corectă.
          </p>
        </div>
      </form>
    </div>
  );
}
