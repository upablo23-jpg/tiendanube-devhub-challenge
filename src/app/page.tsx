"use client";

import { useRouter } from "next/navigation";
import { Box, Text, Card } from "@nimbus-ds/components";
import "./home.css";

export default function Home() {
  const router = useRouter();

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="hero-badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
            <span>Nueva experiencia de documentación</span>
          </div>
          
          <h1 className="hero-title">
            ¿Qué querés
            <span className="gradient-text"> construir hoy</span>?
          </h1>
          
          <p className="hero-subtitle">
            Te guiamos paso a paso para que desarrolles aplicaciones y temas 
            increíbles para el ecosistema Tiendanube.
          </p>
        </div>
      </section>

      {/* Jobs to be Done Cards */}
      <section className="jobs-section">
        <div className="jobs-grid">
          <button className="job-card job-card-app" onClick={() => router.push('/admin-app')}>
            <div className="job-card-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="16 18 22 12 16 6"/>
                <polyline points="8 6 2 12 8 18"/>
              </svg>
            </div>
            <div className="job-card-content">
              <h2 className="job-card-title">Quiero crear una Admin App</h2>
              <p className="job-card-desc">
                Integrá tus servicios con nuestra API, creá apps embebidas o externas 
                y llegá a miles de comercios.
              </p>
            </div>
            <div className="job-card-features">
              <span className="feature-tag">API REST</span>
              <span className="feature-tag">OAuth 2.0</span>
              <span className="feature-tag">Nimbus UI</span>
            </div>
            <div className="job-card-arrow">→</div>
          </button>

          <div className="job-card job-card-theme job-card-disabled">
            <div className="job-card-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 19l7-7 3 3-7 7-3-3z"/>
                <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>
                <path d="M2 2l7.586 7.586"/>
                <circle cx="11" cy="11" r="2"/>
              </svg>
            </div>
            <div className="job-card-content">
              <h2 className="job-card-title">Quiero crear un Theme</h2>
              <p className="job-card-desc">
                Diseñá experiencias únicas de ecommerce con nuestro motor de templates
                y publicá en el marketplace.
              </p>
            </div>
            <div className="job-card-features">
              <span className="feature-tag">Liquid</span>
              <span className="feature-tag">Responsive</span>
              <span className="feature-tag">Customizable</span>
            </div>
            <div className="job-card-badge">Coming soon</div>
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="quick-links">
        <h3 className="section-title">Accesos rápidos</h3>
        
        <div className="links-grid">
          <a href="/api-reference" className="link-card">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
            </svg>
            <div>
              <span className="link-title">Referencia de API</span>
              <span className="link-desc">Endpoints, recursos y ejemplos</span>
            </div>
          </a>
          
          <a href="/admin-app" className="link-card">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            <div>
              <span className="link-title">Autenticación</span>
              <span className="link-desc">OAuth 2.0 y credenciales</span>
            </div>
          </a>
          
          <div className="link-card disabled">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
            </svg>
            <div>
              <span className="link-title">Templates de Apps</span>
              <span className="link-desc">Empezá con código listo</span>
            </div>
            <span className="link-badge">Coming soon</span>
          </div>
        </div>
      </section>
    </div>
  );
}
