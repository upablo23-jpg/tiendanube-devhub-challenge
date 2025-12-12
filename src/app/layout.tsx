import "@nimbus-ds/styles/dist/index.css";
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tiendanube DevHub - Build Admin Apps",
  description: "Guía completa para desarrolladores que quieren construir aplicaciones para el ecosistema Tiendanube",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="layout">
          <header className="header">
            <div className="header-content">
              <a href="/" className="logo">
                <div className="logo-icon">
                  <img 
                    src="/tiendanube-logo.png" 
                    alt="Tiendanube" 
                    width="38" 
                    height="34"
                    style={{ objectFit: 'contain' }}
                  />
                </div>
                <span className="logo-text">DevHub</span>
                <span className="logo-badge">Beta</span>
              </a>
              
              <nav className="nav">
                <a href="https://tiendanube.github.io/api-documentation/intro" target="_blank" rel="noopener noreferrer" className="nav-link">
                  Docs actuales
                </a>
                <a href="https://nimbus.nuvemshop.com.br" target="_blank" rel="noopener noreferrer" className="nav-link">
                  Nimbus
                </a>
                <a href="https://github.com/tiendanube" target="_blank" rel="noopener noreferrer" className="nav-link">
                  GitHub
                </a>
              </nav>
            </div>
          </header>
          
          <main className="main">
            {children}
          </main>
          
          <footer className="footer">
            <div className="footer-content">
              <span className="footer-text">
                Tiendanube DevHub © 2024 • Construido con
              </span>
              <a href="https://nimbus.nuvemshop.com.br" target="_blank" rel="noopener noreferrer" className="footer-link">
                Nimbus Design System
              </a>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
