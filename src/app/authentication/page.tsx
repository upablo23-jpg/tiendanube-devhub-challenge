"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AuthenticationPage() {
  const router = useRouter();
  
  useEffect(() => {
    router.push("/admin-app");
  }, [router]);

  return (
    <div style={{ 
      display: "flex", 
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center", 
      minHeight: "50vh",
      gap: "1rem"
    }}>
      <div className="spinner" />
      <p style={{ color: "#94A3B8" }}>Redirigiendo a la guía de Admin App...</p>
      <style jsx>{`
        .spinner {
          width: 32px;
          height: 32px;
          border: 3px solid rgba(44, 110, 203, 0.2);
          border-top-color: #2C6ECB;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
