"use client";
import React, { useEffect, useState } from "react";
import { getCookie } from "cookies-next";
import { useRouter } from "next/navigation";
import { Utilizator } from "../../types/Utilizator";
import EditProfileForm from "./components/EditProfileForm";
import ChangePasswordForm from "./components/ChangePasswordForm";

/**
 * Edit Profile Page
 * 
 * This page allows authenticated users to edit their profile information.
 * It includes fields for: First Name, Last Name, Phone, Email, and Address.
 * 
 * Features:
 * - Authentication check (redirects to login if not authenticated)
 * - Pre-fills form with current user data
 * - Validation on all fields
 * - Updates data via API call to /api/user (PUT)
 * - Success/error message display
 * - Auto-redirect to account page after successful update
 */
export default function EditProfilePage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [userData, setUserData] = useState<Utilizator | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  const fetchUserData = async () => {
    try {
      setLoading(true);
      setError("");

      const userId = getCookie("userId");

      if (!userId) {
        setError(
          "Nu am putut găsi ID-ul utilizatorului. Te rugăm să te autentifici din nou."
        );
        localStorage.removeItem("isAuthenticated");
        router.push("/Autentificare");
        return;
      }

      const response = await fetch(`/api/user?id=${userId}`);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.error || "Eroare la încărcarea datelor utilizatorului"
        );
      }

      const data = await response.json();
      setUserData(data);
    } catch (err: any) {
      // console.error("Error fetching user data:", err);
      setError(err.message || "A apărut o eroare la încărcarea datelor.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (typeof window === "undefined") return;

    const auth = localStorage.getItem("isAuthenticated");
    if (auth !== "true") {
      router.push("/Autentificare");
      setIsAuthenticated(false);
      return;
    }

    setIsAuthenticated(true);
    fetchUserData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  if (isAuthenticated === null || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-600 mb-4"></div>
          <p className="text-gray-700 text-lg font-medium">
            Se încarcă datele...
          </p>
        </div>
      </div>
    );
  }

  if (isAuthenticated === false) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-100 flex items-center justify-center">
        <div className="text-center text-gray-700 text-lg">
          Redirecționare către autentificare...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-100 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border border-white/50 p-8">
          <div className="text-center">
            <div className="text-red-500 text-5xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Eroare</h2>
            <p className="text-gray-700 mb-6">{error}</p>
            <button
              onClick={() => router.push("/Autentificare")}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              Înapoi la autentificare
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 animate-fade-in-up">
          <h1 className="text-5xl font-serif font-black mb-3 bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 bg-clip-text text-transparent">
            Editare Profil
          </h1>
          <p className="text-gray-600 text-lg">
            Actualizează-ți informațiile personale
          </p>
        </div>

        {userData && (
          <EditProfileForm
            userData={userData}
            onUpdateSuccess={() => {
              // Refresh user data after successful update
              fetchUserData();
            }}
          />
        )}

        <ChangePasswordForm />
      </div>
    </div>
  );
}
