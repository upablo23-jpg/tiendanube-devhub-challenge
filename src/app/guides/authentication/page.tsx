"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LightbulbIcon } from "@nimbus-ds/icons";
import "./authentication.css";

export default function AuthenticationGuide() {
  const router = useRouter();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Code examples
  const authUrlExample = `https://www.tiendanube.com/apps/{app_id}/authorize?state=csrf-code`;
  
  const callbackExample = `https://tu-app.com/callback?code=abc123xyz&state=csrf-code`;
  
  const tokenRequestCurl = `curl -d '{
  "client_id": "123",
  "client_secret": "tu_client_secret",
  "grant_type": "authorization_code",
  "code": "abc123xyz"
}' \\
-H 'Content-Type: application/json' \\
-X POST "https://www.tiendanube.com/apps/authorize/token"`;

  const tokenResponse = `{
  "access_token": "61181d08b7e328d256736hdcb671c3ce50b8af5",
  "token_type": "bearer",
  "scope": "read_orders,write_products",
  "user_id": "789"
}`;

  const apiRequestExample = `curl -X GET 'https://api.tiendanube.com/v1/{store_id}/products' \\
  -H 'Authentication: bearer {access_token}' \\
  -H 'User-Agent: MiApp (developer@example.com)'`;

  return (
    <div className="auth-guide">
      {/* Header */}
      <div className="auth-header">
        <button className="back-button" onClick={() => router.push("/")}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Volver al inicio
        </button>
        
        <div className="auth-title-section">
          <span className="auth-badge">Guía</span>
          <h1 className="auth-title">Autenticación y Autorización</h1>
          <p className="auth-subtitle">
            Entendé cómo funciona OAuth 2.0 en Tiendanube para conectar tu app con las tiendas de los merchants.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="auth-content">

        {/* Conceptos clave */}
        <section className="auth-section">
          <h2>Autenticación vs Autorización</h2>
          <p>
            Antes de empezar, es importante entender la diferencia entre estos dos conceptos que 
            suelen confundirse:
          </p>
          
          <div className="concepts-grid">
            <div className="concept-card">
              <div className="concept-header">
                <div className="concept-icon authn">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                </div>
                <h3>Autenticación</h3>
              </div>
              <p className="concept-question">¿Quién sos?</p>
              <p className="concept-desc">
                Es el proceso de verificar la <strong>identidad</strong> de un usuario o sistema. 
                Responde a la pregunta: &quot;¿Sos quien decís ser?&quot;
              </p>
              <div className="concept-example">
                <span>Ejemplo:</span>
                <p>Cuando el merchant inicia sesión en Tiendanube con su email y contraseña.</p>
              </div>
            </div>

            <div className="concept-card">
              <div className="concept-header">
                <div className="concept-icon authz">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    <polyline points="9 12 11 14 15 10"/>
                  </svg>
                </div>
                <h3>Autorización</h3>
              </div>
              <p className="concept-question">¿Qué podés hacer?</p>
              <p className="concept-desc">
                Es el proceso de determinar qué <strong>permisos</strong> tiene un usuario o app. 
                Responde a la pregunta: &quot;¿Tenés permiso para hacer esto?&quot;
              </p>
              <div className="concept-example">
                <span>Ejemplo:</span>
                <p>Cuando el merchant autoriza a tu app a leer sus productos y órdenes.</p>
              </div>
            </div>
          </div>

          <div className="note-box" style={{ marginTop: '1.5rem' }}>
            <span>ℹ️</span>
            <p>
              En OAuth 2.0, primero ocurre la <strong>autenticación</strong> (el merchant se loguea en Tiendanube) 
              y luego la <strong>autorización</strong> (el merchant le da permisos a tu app). Tu app recibe un 
              <code>access_token</code> que representa ambas cosas: la identidad de la tienda y los permisos otorgados.
            </p>
          </div>
        </section>
        
        {/* Introducción */}
        <section className="auth-section">
          <h2>¿Cómo funciona OAuth 2.0?</h2>
          <p>
            Tiendanube utiliza <strong>OAuth 2.0</strong> con el flujo de &quot;authorization code&quot; para permitir 
            que tu aplicación acceda a los datos de las tiendas de forma segura. Esto significa que:
          </p>
          <ul className="feature-list">
            <li>
              <span className="feature-icon">🔐</span>
              <div>
                <strong>El merchant autoriza tu app</strong>
                <p>El usuario decide qué permisos otorgar a tu aplicación</p>
              </div>
            </li>
            <li>
              <span className="feature-icon">🎫</span>
              <div>
                <strong>Recibís un token de acceso</strong>
                <p>Este token te permite hacer llamadas a la API en nombre del merchant</p>
              </div>
            </li>
            <li>
              <span className="feature-icon">♾️</span>
              <div>
                <strong>El token no expira</strong>
                <p>Solo se invalida si el merchant desinstala la app o si generás uno nuevo</p>
              </div>
            </li>
          </ul>
        </section>

        {/* Flujo de autorización */}
        <section className="auth-section">
          <h2>Flujo de autorización paso a paso</h2>
          
          <div className="flow-diagram">
            <div className="flow-step">
              <div className="flow-number">1</div>
              <div className="flow-content">
                <h4>El merchant inicia la instalación</h4>
                <p>
                  Desde el panel de Tiendanube o desde tu sitio, el merchant hace clic en &quot;Instalar&quot; 
                  y es redirigido a la URL de autorización:
                </p>
                <div className="code-block">
                  <div className="code-header">
                    <span>URL de autorización</span>
                    <button className="copy-btn" onClick={() => copyCode(authUrlExample, 'auth-url')}>
                      {copiedId === 'auth-url' ? '✓ Copiado' : '📋 Copiar'}
                    </button>
                  </div>
                  <pre><code>{authUrlExample}</code></pre>
                </div>
                <div className="tip-box">
                  <LightbulbIcon size={18} />
                  <p>El parámetro <code>state</code> es opcional pero recomendado para protección contra CSRF. Usá un hash de la sesión del usuario.</p>
                </div>
              </div>
            </div>

            <div className="flow-step">
              <div className="flow-number">2</div>
              <div className="flow-content">
                <h4>El merchant autoriza los permisos</h4>
                <p>
                  Tiendanube muestra una pantalla donde el merchant puede ver qué permisos (scopes) 
                  solicita tu app y decide si autorizarla.
                </p>
                <div className="note-box">
                  <span>ℹ️</span>
                  <p>Si el merchant ya autorizó tu app anteriormente, este paso se omite automáticamente.</p>
                </div>
              </div>
            </div>

            <div className="flow-step">
              <div className="flow-number">3</div>
              <div className="flow-content">
                <h4>Redirección con código de autorización</h4>
                <p>
                  Si el merchant acepta, es redirigido a tu <strong>URL de redirección</strong> con un 
                  código temporal:
                </p>
                <div className="code-block">
                  <div className="code-header">
                    <span>Redirect a tu app</span>
                  </div>
                  <pre><code>{callbackExample}</code></pre>
                </div>
                <div className="warning-box">
                  <span>⚠️</span>
                  <p>El código de autorización <strong>expira en 5 minutos</strong>. Debés intercambiarlo por un token inmediatamente.</p>
                </div>
              </div>
            </div>

            <div className="flow-step">
              <div className="flow-number">4</div>
              <div className="flow-content">
                <h4>Intercambiar código por access token</h4>
                <p>
                  Tu servidor hace un POST a la URL de token con tus credenciales y el código recibido:
                </p>
                <div className="code-block">
                  <div className="code-header">
                    <span>POST - Obtener token</span>
                    <button className="copy-btn" onClick={() => copyCode(tokenRequestCurl, 'token-req')}>
                      {copiedId === 'token-req' ? '✓ Copiado' : '📋 Copiar'}
                    </button>
                  </div>
                  <pre><code>{tokenRequestCurl}</code></pre>
                </div>
                <p style={{ marginTop: '1rem' }}>La respuesta incluye el token y el ID de la tienda:</p>
                <div className="code-block">
                  <div className="code-header">
                    <span>Respuesta</span>
                    <span className="status-badge success">200 OK</span>
                  </div>
                  <pre><code>{tokenResponse}</code></pre>
                </div>
              </div>
            </div>

            <div className="flow-step">
              <div className="flow-number">5</div>
              <div className="flow-content">
                <h4>Usar el token para llamar a la API</h4>
                <p>
                  Con el <code>access_token</code> y el <code>user_id</code> (ID de la tienda), ya podés 
                  hacer llamadas a la API:
                </p>
                <div className="code-block">
                  <div className="code-header">
                    <span>Ejemplo de request</span>
                    <button className="copy-btn" onClick={() => copyCode(apiRequestExample, 'api-req')}>
                      {copiedId === 'api-req' ? '✓ Copiado' : '📋 Copiar'}
                    </button>
                  </div>
                  <pre><code>{apiRequestExample}</code></pre>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Scopes */}
        <section className="auth-section">
          <h2>Scopes (Permisos)</h2>
          <p>
            Los scopes definen qué recursos puede acceder tu app. Pedí solo los que realmente necesitás.
            Si pedís un scope de escritura (<code>write_*</code>), el de lectura está implícito.
          </p>
          
          <div className="scopes-table">
            <div className="scope-row header">
              <span>Scope</span>
              <span>Recursos</span>
            </div>
            <div className="scope-row">
              <code>read_products / write_products</code>
              <span>Productos, Variantes, Imágenes, Categorías</span>
            </div>
            <div className="scope-row">
              <code>read_orders / write_orders</code>
              <span>Órdenes de compra</span>
            </div>
            <div className="scope-row">
              <code>read_customers / write_customers</code>
              <span>Clientes</span>
            </div>
            <div className="scope-row">
              <code>read_coupons / write_coupons</code>
              <span>Cupones de descuento</span>
            </div>
            <div className="scope-row">
              <code>read_content / write_content</code>
              <span>Páginas de contenido</span>
            </div>
            <div className="scope-row">
              <code>write_scripts</code>
              <span>Scripts (solo escritura)</span>
            </div>
            <div className="scope-row">
              <code>write_shipping</code>
              <span>Métodos de envío (solo escritura)</span>
            </div>
          </div>

          <div className="tip-box" style={{ marginTop: '1rem' }}>
            <LightbulbIcon size={18} />
            <p>Los webhooks que podés registrar dependen de los scopes que tengas. Por ejemplo, para webhooks de órdenes necesitás <code>read_orders</code>.</p>
          </div>
        </section>

        {/* URLs importantes */}
        <section className="auth-section">
          <h2>URLs por región</h2>
          <p>
            Dependiendo de si tu app es para Brasil o LATAM, usá las URLs correspondientes:
          </p>
          
          <div className="regions-grid">
            <div className="region-card">
              <h4>🇦🇷 🇲🇽 🇨🇴 🇨🇱 LATAM</h4>
              <div className="region-urls">
                <div className="url-item">
                  <span>Autorización:</span>
                  <code>tiendanube.com/apps/authorize</code>
                </div>
                <div className="url-item">
                  <span>Token:</span>
                  <code>tiendanube.com/apps/authorize/token</code>
                </div>
                <div className="url-item">
                  <span>API:</span>
                  <code>api.tiendanube.com</code>
                </div>
              </div>
            </div>
            <div className="region-card">
              <h4>🇧🇷 Brasil</h4>
              <div className="region-urls">
                <div className="url-item">
                  <span>Autorização:</span>
                  <code>nuvemshop.com.br/apps/authorize</code>
                </div>
                <div className="url-item">
                  <span>Token:</span>
                  <code>nuvemshop.com.br/apps/authorize/token</code>
                </div>
                <div className="url-item">
                  <span>API:</span>
                  <code>api.nuvemshop.com.br</code>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="auth-cta">
          <h3>¿Listo para implementar?</h3>
          <p>Seguí nuestra guía paso a paso para crear tu primera Admin App</p>
          <button className="cta-button" onClick={() => router.push('/admin-app')}>
            Empezar el tutorial
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </section>

      </div>
    </div>
  );
}

