"use client";

import { LightbulbIcon } from "@nimbus-ds/icons";
import "../guide.css";
import "./api.css";

const resources = [
  { name: "Products", description: "Crear, leer, actualizar y eliminar productos", endpoints: 12 },
  { name: "Orders", description: "Gestionar órdenes de compra y fulfillment", endpoints: 8 },
  { name: "Customers", description: "Información de clientes y direcciones", endpoints: 7 },
  { name: "Categories", description: "Categorías de productos y jerarquía", endpoints: 6 },
  { name: "Coupons", description: "Descuentos y códigos promocionales", endpoints: 5 },
  { name: "Webhooks", description: "Suscripciones a eventos en tiempo real", endpoints: 4 },
];

export default function ApiReferencePage() {
  return (
    <div className="step-content">
      <div className="step-header">
        <span className="step-tag">Referencia</span>
        <h1 className="step-title">API Reference</h1>
        <p className="step-description">
          Documentación completa de todos los endpoints de la API de Tiendanube.
          Base URL: <code className="inline-code">https://api.tiendanube.com/v1/{"{store_id}"}</code>
        </p>
      </div>

      <div className="api-info-grid">
        <div className="api-info-card">
          <span className="api-info-label">AUTENTICACIÓN</span>
          <span className="api-info-value">Bearer Token</span>
        </div>
        <div className="api-info-card">
          <span className="api-info-label">FORMATO</span>
          <span className="api-info-value">JSON</span>
        </div>
        <div className="api-info-card">
          <span className="api-info-label">RATE LIMIT</span>
          <span className="api-info-value">2 req/s (burst 40)</span>
        </div>
      </div>

      <div className="resources-section">
        <h2 className="section-title">Recursos disponibles</h2>
        <div className="api-resources-grid">
          {resources.map((resource) => (
            <div 
              key={resource.name} 
              className="api-resource-card disabled"
            >
              <div className="api-resource-header">
                <span className="api-resource-name">{resource.name}</span>
                <span className="api-resource-count">{resource.endpoints} endpoints</span>
              </div>
              <p className="api-resource-desc">{resource.description}</p>
              <span className="api-resource-badge">Coming soon</span>
            </div>
          ))}
        </div>
      </div>

      <div className="info-box">
        <LightbulbIcon size={18} />
        <p>
          Para la documentación completa de cada endpoint, visitá la{" "}
          <a 
            href="https://tiendanube.github.io/api-documentation/intro" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            documentación oficial de la API
          </a>.
        </p>
      </div>
    </div>
  );
}
