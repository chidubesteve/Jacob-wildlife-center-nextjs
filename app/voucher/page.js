"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { useRouter } from "next/navigation";

function VoucherContent() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Logged in as:
              </p>
              <p className="font-semibold text-gray-900 dark:text-white">
                {user?.email}
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Voucher Card */}
        <div className="bg-linear-to-br from-green-500 to-green-700 rounded-lg shadow-2xl p-8 text-white print:shadow-none">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-2">
              🦁 Jacob Wildlife Centre
            </h1>
            <p className="text-green-100">Subscriber Discount Voucher</p>
          </div>

          <div className="bg-white/10 backdrop-blur-xs rounded-lg p-6 mb-6">
            <div className="text-center">
              <p className="text-6xl font-bold mb-4">20% OFF</p>
              <p className="text-xl mb-2">Entry Admission</p>
              <p className="text-sm text-green-100">Valid for one visit</p>
            </div>
          </div>

          <div className="border-t border-white/20 pt-6">
            <h3 className="font-semibold mb-3">Terms & Conditions:</h3>
            <ul className="text-sm space-y-2 text-green-100">
              <li>• Valid for one person per voucher</li>
              <li>• Must be presented at reception</li>
              <li>• Cannot be combined with other offers</li>
              <li>• Valid for 30 days from print date</li>
            </ul>
          </div>

          <div className="mt-6 text-center">
            <p className="text-xs text-green-100">
              Voucher Code: {user?.uid?.substring(0, 8).toUpperCase()}
            </p>
            <p className="text-xs text-green-100 mt-1">
              Issued: {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* Print Button */}
        <div className="mt-6 text-center print:hidden">
          <button
            onClick={handlePrint}
            className="bg-white dark:bg-gray-800 text-green-600 dark:text-green-400 px-8 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition"
          >
            🖨️ Print Voucher
          </button>
        </div>

        <div className="mt-6 text-center print:hidden">
          <Link
            href="/"
            className="text-gray-600 dark:text-gray-400 hover:underline text-sm"
          >
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function VoucherPage() {
  return (
    <ProtectedRoute>
      <VoucherContent />
    </ProtectedRoute>
  );
}
