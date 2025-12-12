"use client";

import { useState, useCallback, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { CodeIcon, ColorPaletteIcon, NotificationIcon, RocketIcon, FireIcon, CheckCircleIcon, MobileIcon, LightbulbIcon, ExclamationTriangleIcon, StarIcon } from "@nimbus-ds/icons";
import "../guide.css";

// Definir las tareas de cada sección
interface Task {
  id: string;
  title: string;
  description: string;
}

interface Step {
  id: string;
  title: string;
  description: string;
  tasks: Task[];
}

const steps: Step[] = [
  { 
    id: "intro", 
    title: "Introducción", 
    description: "Qué podés construir y cómo funciona el ecosistema",
    tasks: [] // Sin tareas - se completa automáticamente
  },
  { 
    id: "setup", 
    title: "Primeros pasos", 
    description: "Registrate como partner y obtené tus credenciales",
    tasks: [
      { id: "register", title: "Registrarte en el Partner Portal", description: "Crear tu cuenta de desarrollador" },
      { id: "create-app", title: "Crear tu aplicación", description: "Completar los datos básicos de tu app" },
      { id: "save-creds", title: "Guardar las credenciales", description: "Tener a mano client_id y client_secret" },
      { id: "dev-store", title: "Crear tienda de desarrollo", description: "Tener una tienda para probar" },
    ]
  },
  { 
    id: "auth", 
    title: "Autenticación", 
    description: "Configurá OAuth 2.0 y obtené tu access token",
    tasks: [
      { id: "auth-url", title: "Implementar URL de autorización", description: "Redirigir usuarios a autorizar" },
      { id: "handle-callback", title: "Manejar el callback", description: "Recibir el código de autorización" },
      { id: "exchange-token", title: "Intercambiar por access token", description: "POST a /authorize/token" },
      { id: "store-token", title: "Guardar el token", description: "Almacenar de forma segura" },
    ]
  },
  { 
    id: "first-call", 
    title: "Primera llamada", 
    description: "Hacé tu primera request a la API",
    tasks: [
      { id: "test-api", title: "Hacer tu primera llamada a la API", description: "GET /store con headers correctos" },
    ]
  },
  { 
    id: "nimbus", 
    title: "Nimbus UI", 
    description: "Conocé el Design System de Tiendanube",
    tasks: [] // Informativo - se completa automáticamente
  },
  { 
    id: "example-app", 
    title: "App funcional completa", 
    description: "Construí tu primera app funcional paso a paso",
    tasks: [
      { id: "clone-repo", title: "Clonar el repositorio", description: "Descargar el template oficial" },
      { id: "setup-env", title: "Configurar variables de entorno", description: "Crear archivos .env con credenciales" },
      { id: "install-deps", title: "Instalar dependencias", description: "Ejecutar yarn setup para API y frontend" },
      { id: "run-api", title: "Ejecutar la API", description: "Levantar el servidor backend" },
      { id: "run-frontend", title: "Ejecutar el frontend", description: "Levantar la aplicación React" },
      { id: "test-install", title: "Probar la instalación", description: "Instalar la app en tu tienda de prueba" },
    ]
  },
];

function TaskCheckbox({ 
  task, 
  completed, 
  onToggle 
}: { 
  task: Task; 
  completed: boolean; 
  onToggle: () => void;
}) {
  return (
    <div 
      className={`task-item ${completed ? 'completed' : ''}`}
      onClick={onToggle}
    >
      <div className="task-checkbox">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      </div>
      <div className="task-content">
        <h4>{task.title}</h4>
        <p>{task.description}</p>
      </div>
    </div>
  );
}

function StepIntro({ onNext }: { onNext: () => void }) {
  return (
    <div className="step-content">
      <div className="step-header">
        <span className="step-tag">Paso 1 de 5</span>
        <h1 className="step-title">Bienvenido al ecosistema de desarrollo de Tiendanube</h1>
        <p className="step-description">
          Antes de empezar a escribir código, es importante que entiendas qué podés construir 
          y cómo funciona nuestra plataforma para desarrolladores.
        </p>
      </div>

      {/* Qué vas a poder hacer */}
      <div className="intro-section">
        <h2 className="intro-section-title">¿Qué vas a poder hacer?</h2>
        <p className="intro-section-desc">
          Como desarrollador de Tiendanube, vas a tener acceso a herramientas que te permiten crear 
          aplicaciones que se integran con miles de tiendas en Latinoamérica.
        </p>
        <div className="capabilities-grid">
          <div className="capability-card">
            <div className="capability-icon blue">
              <CodeIcon size={24} />
            </div>
            <h4>Conectar con la API</h4>
            <p>Accedé a productos, órdenes, clientes, categorías y más recursos de las tiendas conectadas.</p>
          </div>
          <div className="capability-card">
            <div className="capability-icon green">
              <ColorPaletteIcon size={24} />
            </div>
            <h4>Crear interfaces nativas</h4>
            <p>Usá Nimbus, nuestro Design System, para que tu app se vea integrada al panel de admin.</p>
          </div>
          <div className="capability-card">
            <div className="capability-icon purple">
              <NotificationIcon size={24} />
            </div>
            <h4>Recibir eventos en tiempo real</h4>
            <p>Configurá webhooks para enterarte cuando algo pasa en la tienda (nueva orden, producto actualizado, etc).</p>
          </div>
          <div className="capability-card">
            <div className="capability-icon orange">
              <RocketIcon size={24} />
            </div>
            <h4>Publicar en el App Store</h4>
            <p>Una vez lista, publicá tu app en nuestro marketplace y llegá a miles de comercios.</p>
          </div>
        </div>
      </div>

      {/* Tipos de apps */}
      <div className="intro-section">
        <h2 className="intro-section-title">Tipos de aplicaciones</h2>
        <p className="intro-section-desc">
          Dependiendo de tu caso de uso, podés elegir entre dos tipos de apps:
        </p>
        <div className="options-grid">
          <div className="option-card">
            <div className="option-icon embedded">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
              </svg>
            </div>
            <h3 className="option-title">App Embebida</h3>
            <p className="option-desc">
              Se muestra dentro del panel de administración de Tiendanube, en un iframe. 
              El merchant la usa sin salir de su admin.
            </p>
            <ul className="option-features">
              <li>✓ Experiencia integrada al admin</li>
              <li>✓ Acceso a Nexo SDK</li>
              <li>✓ Ideal para uso frecuente</li>
            </ul>
          </div>

          <div className="option-card">
            <div className="option-icon external">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
            </div>
            <h3 className="option-title">App Externa</h3>
            <p className="option-desc">
              Tiene su propia interfaz y dominio. Se conecta a Tiendanube via API 
              pero la experiencia vive fuera del admin.
            </p>
            <ul className="option-features">
              <li>✓ Libertad total de diseño</li>
              <li>✓ Multi-tienda desde un solo lugar</li>
              <li>✓ Ideal para dashboards complejos</li>
            </ul>
          </div>
        </div>
      </div>

      {/* El proceso */}
      <div className="intro-section">
        <h2 className="intro-section-title">El proceso de desarrollo</h2>
        <p className="intro-section-desc">
          Esta guía te va a llevar paso a paso por todo el proceso:
        </p>
        <div className="process-steps">
          <div className="process-step">
            <div className="process-number">1</div>
            <div className="process-content">
              <strong>Primeros pasos</strong>
              <span>Registrate como partner y obtené tus credenciales</span>
            </div>
          </div>
          <div className="process-step">
            <div className="process-number">2</div>
            <div className="process-content">
              <strong>Autenticación</strong>
              <span>Configurá OAuth 2.0 y obtené tu access token</span>
            </div>
          </div>
          <div className="process-step">
            <div className="process-number">3</div>
            <div className="process-content">
              <strong>Primera llamada</strong>
              <span>Hacé tu primera request a la API</span>
            </div>
          </div>
          <div className="process-step">
            <div className="process-number">4</div>
            <div className="process-content">
              <strong>Nimbus UI</strong>
              <span>Conocé el Design System de Tiendanube</span>
            </div>
          </div>
          <div className="process-step">
            <div className="process-number">5</div>
            <div className="process-content">
              <strong>Construi una app funcional</strong>
              <span>Construí tu primera app paso a paso</span>
            </div>
          </div>
        </div>
      </div>

      <div className="info-box">
        <span>ℹ️</span>
        <p>Esta sección no tiene tareas. Al continuar, se marcará como completada automáticamente.</p>
      </div>

      <div className="step-actions">
        <button className="btn btn-primary" onClick={onNext}>
          Empezar con el registro
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

function StepSetup({ 
  onNext, 
  onPrev, 
  completedTasks, 
  onToggleTask 
}: { 
  onNext: () => void; 
  onPrev: () => void;
  completedTasks: Set<string>;
  onToggleTask: (taskId: string) => void;
}) {
  const stepTasks = steps[1].tasks;
  
  return (
    <div className="step-content">
      <div className="step-header">
        <span className="step-tag">Paso 2 de 5</span>
        <h1 className="step-title">Registrate como Partner y creá tu app</h1>
        <p className="step-description">
          Antes de poder conectarte con la API, necesitás una cuenta de Partner y crear tu aplicación 
          para obtener las credenciales necesarias. Marcá cada tarea cuando la completes.
        </p>
      </div>

      <div className="tasks-list">
        {/* Tarea 1: Registro */}
        <div className="task-section">
          <TaskCheckbox 
            task={stepTasks[0]} 
            completed={completedTasks.has(stepTasks[0].id)}
            onToggle={() => onToggleTask(stepTasks[0].id)}
          />
          {!completedTasks.has(stepTasks[0].id) && (
            <div className="task-details">
              <p>El Partner Portal es donde vas a administrar todas tus aplicaciones, ver métricas y gestionar tu cuenta como desarrollador.</p>
              <div className="portal-links">
                <a href="https://partners.nuvemshop.com.br" target="_blank" rel="noopener noreferrer" className="portal-link">
                  <span className="portal-flag">🇧🇷</span>
                  <div>
                    <strong>Brasil</strong>
                    <span>partners.nuvemshop.com.br</span>
                  </div>
                </a>
                <a href="https://partners.tiendanube.com" target="_blank" rel="noopener noreferrer" className="portal-link">
                  <span className="portal-flag">🇦🇷🇲🇽🇨🇴</span>
                  <div>
                    <strong>LATAM (Español)</strong>
                    <span>partners.tiendanube.com</span>
                  </div>
                </a>
              </div>
              <div className="info-box">
                <LightbulbIcon size={18} />
                <p>El registro es gratuito y te da acceso a crear tiendas de desarrollo ilimitadas para probar tus apps.</p>
              </div>
            </div>
          )}
        </div>

        {/* Tarea 2: Crear app */}
        <div className="task-section">
          <TaskCheckbox 
            task={stepTasks[1]} 
            completed={completedTasks.has(stepTasks[1].id)}
            onToggle={() => onToggleTask(stepTasks[1].id)}
          />
          {!completedTasks.has(stepTasks[1].id) && (
            <div className="task-details">
              <p>Una vez dentro del Partner Portal, andá a la sección <strong>&quot;Aplicaciones&quot;</strong> y hacé clic en <strong>&quot;Crear aplicación&quot;</strong>.</p>
              <div className="form-preview">
                <h4>Vas a necesitar completar:</h4>
                <div className="form-fields">
                  <div className="form-field">
                    <span className="field-name">Nombre de la app</span>
                    <span className="field-desc">El nombre que verán los merchants</span>
                  </div>
                  <div className="form-field">
                    <span className="field-name">Correo de contacto</span>
                    <span className="field-desc">Correo que se usará como User-Agent en las llamadas a la API</span>
                  </div>
                  <div className="form-field">
                    <span className="field-name">Distribución de la app</span>
                    <span className="field-desc">Cómo se va a distribuir la app (pública o privada)</span>
                  </div>
                  <div className="info-box">
                    <LightbulbIcon size={18} />
                    <p>Si estas probando tu primera app, podes seleccionar &quot;Para tus clientes&quot; de esa forma estara disponible para las tiendas que elijas.</p>
                  </div>
                </div>
              </div>
              <p>Todos estos datos podran ser editados más adelante desde la sección <strong>&quot;Datos básicos&quot;</strong>.</p>
            </div>
          )}
        </div>

        {/* Tarea 3: Credenciales */}
        <div className="task-section">
          <TaskCheckbox 
            task={stepTasks[2]} 
            completed={completedTasks.has(stepTasks[2].id)}
            onToggle={() => onToggleTask(stepTasks[2].id)}
          />
          {!completedTasks.has(stepTasks[2].id) && (
            <div className="task-details">
              <p>Al crear la app, vas a visualizar en la sección <strong>&quot;Llaves de acceso&quot;</strong> dos valores que necesitás para la autenticación:</p>
              <div className="credentials-preview">
                <div className="credential">
                  <code>client_id</code>
                  <span>Identificador público de tu app</span>
                </div>
                <div className="credential">
                  <code>client_secret</code>
                  <span>Clave secreta (¡nunca la expongas!)</span>
                </div>
              </div>
              <div className="warning-box">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <p><strong>Importante:</strong> Es recomendable almacenar el <code>client_secret</code> en un lugar seguro como variable de entorno o en un gestor de secrets.</p>
              </div>
            </div>
          )}
        </div>

        {/* Tarea 4: Tienda de prueba */}
        <div className="task-section">
          <TaskCheckbox 
            task={stepTasks[3]} 
            completed={completedTasks.has(stepTasks[3].id)}
            onToggle={() => onToggleTask(stepTasks[3].id)}
          />
          {!completedTasks.has(stepTasks[3].id) && (
            <div className="task-details">
              <p>Para probar tu app, necesitás una tienda. Como Partner, podés crear tiendas de desarrollo gratuitas:</p>
              <ol className="setup-list">
                <li>En el Partner Portal, andá a <strong>&quot;Tiendas&quot;</strong></li>
                <li>Hacé click en <strong>&quot;Crear tienda&quot;</strong></li>
                <li>Elegi la opcion <strong>&quot;Tienda demo&quot;</strong></li>
                <li>Completá los datos básicos (nombre, email, contraseña y país)</li>
                <li>¡Listo! Ya tenés una tienda para probar</li>
              </ol>
              <div className="info-box">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/>
                  <path d="M5 19l1 3 1-3 3-1-3-1-1-3-1 3-3 1 3 1z"/>
                  <path d="M19 5l.5 1.5L21 7l-1.5.5L19 9l-.5-1.5L17 7l1.5-.5L19 5z"/>
                </svg>
                <p>Tip: Podes clickear en el link &quot;Ingresa al administrador&quot; para visualizar la tienda, cargar algunos productos y crear órdenes de prueba para tener datos con los que testear tu app.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="step-actions">
        <button className="btn btn-secondary" onClick={onPrev}>Anterior</button>
        <button className="btn btn-primary" onClick={onNext}>
          Continuar con autenticación
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

function StepAuth({ 
  onNext, 
  onPrev,
  completedTasks,
  onToggleTask
}: { 
  onNext: () => void; 
  onPrev: () => void;
  completedTasks: Set<string>;
  onToggleTask: (taskId: string) => void;
}) {
  const [copied, setCopied] = useState(false);
  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const stepTasks = steps[2].tasks;

  const authUrl = `https://www.tiendanube.com/apps/{app_id}/authorize`;
  const tokenCode = `curl -X POST 'https://www.tiendanube.com/apps/authorize/token' \\
  -H 'Content-Type: application/x-www-form-urlencoded' \\
  -d 'client_id={app_id}' \\
  -d 'client_secret={app_secret}' \\
  -d 'grant_type=authorization_code' \\
  -d 'code={authorization_code}'`;

  return (
    <div className="step-content">
      <div className="step-header">
        <span className="step-tag">Paso 3 de 5</span>
        <h1 className="step-title">Configurá la autenticación OAuth 2.0</h1>
        <p className="step-description">
          Ahora que tenés tus credenciales, es momento de probar el flujo de autorización 
          para que los merchants puedan conectar sus tiendas con tu app.
        </p>
      </div>

      <div className="tasks-list">
        {/* Tarea 1: URL de autorización */}
        <div className="task-section">
          <TaskCheckbox 
            task={stepTasks[0]} 
            completed={completedTasks.has(stepTasks[0].id)}
            onToggle={() => onToggleTask(stepTasks[0].id)}
          />
          {!completedTasks.has(stepTasks[0].id) && (
            <div className="task-details">
              <p>Para probar el flujo de autorización, seguí estos pasos:</p>
              <ol className="setup-list">
                <li>Andá al <strong>Partner Portal</strong> y seleccioná tu aplicación</li>
                <li>En la sección <strong>&quot;Tienda demo&quot;</strong>, elegí tu tienda de prueba</li>
                <li>Hacé clic en <strong>&quot;Instalar aplicación&quot;</strong></li>
                <li>Vas a ser redirigido a la URL de autorización</li>
              </ol>
              <p style={{ marginTop: '1rem' }}>En definitiva, cuando un merchant quiere instalar tu app, es redirigido a esta misma URL:</p>
              <div className="code-block">
                <div className="code-header">
                  <span>URL de autorización</span>
                  <button className="copy-btn" onClick={() => copyCode(authUrl)}>
                    📋 {copied ? "Copiado!" : "Copiar"}
                  </button>
                </div>
                <pre><code>{authUrl}</code></pre>
              </div>
              <p className="flow-note">Donde <code>{"{app_id}"}</code> es tu <code>client_id</code>.</p>
            </div>
          )}
        </div>

        {/* Tarea 2: Manejar callback */}
        <div className="task-section">
          <TaskCheckbox 
            task={stepTasks[1]} 
            completed={completedTasks.has(stepTasks[1].id)}
            onToggle={() => onToggleTask(stepTasks[1].id)}
          />
          {!completedTasks.has(stepTasks[1].id) && (
            <div className="task-details">
              <p>Autorizá tu app, Tiendanube redirigirá a tu <code>Redirect URI</code> con un código:</p>
              <div className="code-block">
                <div className="code-header"><span>Redirect a tu app</span></div>
                <pre><code>https://tu-app.com/callback?code=abc123xyz</code></pre>
              </div>
              <p>Esta Redirect URI se configura desde la seccion  <strong>&quot;URLs&quot;</strong> en <strong>&quot;Datos basicos&quot;</strong> de tu app.</p>
              <div className="info-box">
                    <LightbulbIcon size={18} />
                    <p>A efectos de esta guia, no es necesario modificar este valor, podes utilizar la opcion por default que ya viene configurada.</p>
                  </div>
            </div>
          )}
        </div>

        {/* Tarea 3: Intercambiar token */}
        <div className="task-section">
          <TaskCheckbox 
            task={stepTasks[2]} 
            completed={completedTasks.has(stepTasks[2].id)}
            onToggle={() => onToggleTask(stepTasks[2].id)}
          />
          {!completedTasks.has(stepTasks[2].id) && (
            <div className="task-details">
              <p>Usando el code obtenido en el callback, hacé un POST para obtener el token:</p>
              <div className="code-block">
                <div className="code-header">
                  <span>cURL</span>
                  <button className="copy-btn" onClick={() => copyCode(tokenCode)}>
                    📋 {copied ? "Copiado!" : "Copiar"}
                  </button>
                </div>
                <pre><code>{tokenCode}</code></pre>
              </div>
            </div>
          )}
        </div>

        {/* Tarea 4: Guardar token */}
        <div className="task-section">
          <TaskCheckbox 
            task={stepTasks[3]} 
            completed={completedTasks.has(stepTasks[3].id)}
            onToggle={() => onToggleTask(stepTasks[3].id)}
          />
          {!completedTasks.has(stepTasks[3].id) && (
            <div className="task-details">
              <p>La respuesta incluye el token que vas a usar en todas las llamadas a la API para esta tienda:</p>
              <div className="code-block">
                <div className="code-header"><span>Respuesta</span></div>
                <pre><code>{`{
  "access_token": "abc123...",
  "token_type": "bearer",
  "scope": "read_products write_orders",
  "user_id": 123456
}`}</code></pre>
              </div>
              <div className="warning-box">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <p><strong>El token no expira</strong>, pero puede ser revocado por el merchant. Guardalo de forma segura asociado al <code>user_id</code> (que es el ID de la tienda).</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="step-actions">
        <button className="btn btn-secondary" onClick={onPrev}>Anterior</button>
        <button className="btn btn-primary" onClick={onNext}>
          Continuar
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

function StepFirstCall({ 
  onNext, 
  onPrev,
  completedTasks,
  onToggleTask
}: { 
  onNext: () => void; 
  onPrev: () => void;
  completedTasks: Set<string>;
  onToggleTask: (taskId: string) => void;
}) {
  const stepTasks = steps[3].tasks;
  
  const apiCode = `curl -X GET 'https://api.tiendanube.com/2025-03/{store_id}/store' \\
  -H 'Authentication: bearer {access_token}' \\
  -H 'User-Agent: MyApp (developer@example.com)'`;

  const responseCode = `{
  "id": 123456,
  "name": { "es": "Mi Tienda Demo" },
  "email": "tienda@example.com",
  "main_currency": "ARS",
  "main_language": "es",
  "plan_name": "Starter",
  "country": "AR"
}`;

  return (
    <div className="step-content">
      <div className="step-header">
        <span className="step-tag">Paso 4 de 5</span>
        <h1 className="step-title">Hacé tu primera llamada a la API</h1>
        <p className="step-description">
          Con tu access token listo, ya podés hacer requests a la API de Tiendanube.
        </p>
      </div>

      <div className="tasks-list">
        <div className="task-section">
          <TaskCheckbox 
            task={stepTasks[0]} 
            completed={completedTasks.has(stepTasks[0].id)}
            onToggle={() => onToggleTask(stepTasks[0].id)}
          />
          {!completedTasks.has(stepTasks[0].id) && (
            <div className="task-details">
              <div className="code-block large">
                <div className="code-header">
                  <span>GET /store</span>
                  <span className="method-tag get">GET</span>
                </div>
                <pre><code>{apiCode}</code></pre>
              </div>
              
              <div className="api-notes" style={{ marginTop: '1.5rem' }}>
                <p><strong>Headers obligatorios:</strong></p>
                <ul>
                  <li><code>Authentication: bearer {"{access_token}"}</code> - Tu token de acceso</li>
                  <li><code>User-Agent: MyApp (email@example.com)</code> - Nombre de tu app y email de contacto</li>
                </ul>
                <p style={{ marginTop: '1rem' }}><strong>Notas:</strong></p>
                <ul>
                  <li>Reemplazá <code>{"{store_id}"}</code> con el <code>user_id</code> que recibiste en la autenticación</li>
                  <li>La versión <code>2025-03</code> es la más reciente. También podés usar <code>v1</code> (legacy) o <code>unstable</code> para features en desarrollo</li>
                  <li>Rate limit: 40 requests iniciales, 2 req/segundo (leaky bucket)</li>
                </ul>
              </div>

              <div className="response-section" style={{ marginTop: '1.5rem' }}>
                <h4 className="response-title">Respuesta exitosa</h4>
                <div className="code-block">
                  <div className="code-header">
                    <span>JSON</span>
                    <span className="status-tag success">200 OK</span>
                  </div>
                  <pre><code>{responseCode}</code></pre>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="resources-box">
        <h4 className="resources-title">Recursos disponibles en la API</h4>
        <div className="resources-grid">
          {["Products", "Orders", "Customers", "Categories", "Coupons", "Webhooks"].map((r) => (
            <a key={r} href={`https://tiendanube.github.io/api-documentation/resources/${r.toLowerCase()}`} target="_blank" rel="noopener noreferrer" className="resource-link">{r} →</a>
          ))}
        </div>
      </div>

      <div className="step-actions">
        <button className="btn btn-secondary" onClick={onPrev}>Anterior</button>
        <button className="btn btn-primary" onClick={onNext}>
          Continuar
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

function StepNimbus({ 
  onNext,
  onPrev
}: { 
  onNext: () => void;
  onPrev: () => void;
}) {
  return (
    <div className="step-content">
      <div className="step-header">
        <span className="step-tag">Paso 5 de 5</span>
        <h1 className="step-title">Nimbus Design System</h1>
        <p className="step-description">
          Nimbus es el Design System oficial de Tiendanube/Nuvemshop. Te permite crear interfaces 
          consistentes, accesibles y profesionales que se integran perfectamente con el ecosistema.
        </p>
      </div>

      {/* ¿Qué es Nimbus? */}
      <div className="intro-section">
        <h2 className="intro-section-title">¿Qué es Nimbus?</h2>
        <p className="intro-section-desc">
          Nimbus es una colección de componentes React, tokens de diseño y guías que garantizan 
          una experiencia de usuario coherente en todas las aplicaciones del ecosistema Tiendanube.
        </p>
      </div>

      {/* Beneficios */}
      <div className="intro-section">
        <h2 className="intro-section-title">¿Por qué usar Nimbus?</h2>
        <div className="capabilities-grid">
          <div className="capability-card">
            <div className="capability-icon blue">
              <ColorPaletteIcon size={24} />
            </div>
            <h4>Consistencia visual</h4>
            <p>Tu app se verá nativa dentro del panel de administración, generando confianza en los merchants.</p>
          </div>
          <div className="capability-card">
            <div className="capability-icon green">
              <FireIcon size={24} />
            </div>
            <h4>Desarrollo más rápido</h4>
            <p>Componentes listos para usar: botones, formularios, tablas, modales y más. No reinventes la rueda.</p>
          </div>
          <div className="capability-card">
            <div className="capability-icon purple">
              <CheckCircleIcon size={24} />
            </div>
            <h4>Accesibilidad incluida</h4>
            <p>Todos los componentes siguen las mejores prácticas de accesibilidad (WCAG) out of the box.</p>
          </div>
          <div className="capability-card">
            <div className="capability-icon orange">
              <MobileIcon size={24} />
            </div>
            <h4>Responsive por defecto</h4>
            <p>Los componentes se adaptan automáticamente a diferentes tamaños de pantalla.</p>
          </div>
        </div>
      </div>

      {/* Componentes destacados */}
      <div className="intro-section">
        <h2 className="intro-section-title">Componentes disponibles</h2>
        <p className="intro-section-desc">
          Nimbus incluye más de 50 componentes organizados en categorías:
        </p>
        <div className="options-grid">
          <div className="option-card">
            <h3 className="option-title">Layout</h3>
            <p className="option-desc">Box, Stack, Sidebar, Page - Para estructurar tu interfaz</p>
          </div>
          <div className="option-card">
            <h3 className="option-title">Formularios</h3>
            <p className="option-desc">Input, Select, Checkbox, Radio, Toggle - Para capturar datos</p>
          </div>
          <div className="option-card">
            <h3 className="option-title">Feedback</h3>
            <p className="option-desc">Toast, Alert, Modal, Popover - Para comunicar estados</p>
          </div>
          <div className="option-card">
            <h3 className="option-title">Datos</h3>
            <p className="option-desc">Table, List, Card, Chip - Para mostrar información</p>
          </div>
        </div>
      </div>

      {/* Recursos */}
      <div className="intro-section">
        <h2 className="intro-section-title">Recursos</h2>
        <div className="nimbus-resources">
          <a href="https://nimbus.nuvemshop.com.br" target="_blank" rel="noopener noreferrer" className="nimbus-link">
            <div className="nimbus-link-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
              </svg>
            </div>
            <div>
              <strong>Documentación de Nimbus</strong>
              <span>Guías, ejemplos y referencia de API</span>
            </div>
          </a>
          <a href="https://www.figma.com/@nimbus" target="_blank" rel="noopener noreferrer" className="nimbus-link">
            <div className="nimbus-link-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z"/>
                <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z"/>
                <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z"/>
                <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z"/>
                <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z"/>
              </svg>
            </div>
            <div>
              <strong>Figma UI Kit</strong>
              <span>Diseñá prototipos antes de programar</span>
            </div>
          </a>
          <a href="https://github.com/TiendaNube/nimbus-design-system" target="_blank" rel="noopener noreferrer" className="nimbus-link">
            <div className="nimbus-link-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </div>
            <div>
              <strong>GitHub</strong>
              <span>Código fuente y ejemplos</span>
            </div>
          </a>
          <a href="https://www.npmjs.com/package/@nimbus-ds/components" target="_blank" rel="noopener noreferrer" className="nimbus-link">
            <div className="nimbus-link-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                <line x1="12" y1="22.08" x2="12" y2="12"/>
              </svg>
            </div>
            <div>
              <strong>NPM Package</strong>
              <span>@nimbus-ds/components</span>
            </div>
          </a>
        </div>
      </div>

      <div className="info-box">
        <span>ℹ️</span>
        <p>Esta sección es informativa. Al continuar, se marcará como completada automáticamente.</p>
      </div>

      <div className="step-actions">
        <button className="btn btn-secondary" onClick={onPrev}>Anterior</button>
        <button className="btn btn-primary" onClick={onNext}>
          Continuar con el ejemplo
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

function StepExampleApp({ 
  onPrev,
  totalProgress,
  completedTasks,
  onToggleTask
}: { 
  onPrev: () => void;
  totalProgress: number;
  completedTasks: Set<string>;
  onToggleTask: (taskId: string) => void;
}) {
  const router = useRouter();
  const [copied, setCopied] = useState<string | null>(null);
  const allTasksCompleted = totalProgress === 100;

  const copyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const stepTasks = steps[5].tasks;

  // Code snippets
  const cloneCommand = `git clone --recurse-submodules https://github.com/TiendaNube/tiendanube-app-native-template-node.git
cd tiendanube-app-native-template-node`;

  const envApiExample = `# api/.env

# Puerto donde corre el backend
PORT=8000

# URL de autenticación según tu región:
# LATAM: https://www.tiendanube.com/apps/authorize/token
# Brasil: https://www.nuvemshop.com.br/apps/authorize/token
TIENDANUBE_AUTENTICATION_URL=https://www.tiendanube.com/apps/authorize/token

# URL de la API según tu región:
# LATAM: https://api.tiendanube.com/v1
# Brasil: https://api.nuvemshop.com.br/v1
TIENDANUBE_API_URL=https://api.tiendanube.com/v1

# Configuración de tu app (del Partner Portal)
CLIENT_ID=tu_client_id_aqui
CLIENT_SECRET=tu_client_secret_aqui
CLIENT_EMAIL=tu_email@ejemplo.com

SECRET_KEY=tu_client_secret_aqui`;

  const envFrontendExample = `# frontend/.env
VITE_API_BASE_URL=http://localhost:8000
VITE_CLIENT_ID=tu_client_id_aqui`;


  const installApiCommand = `yarn setup:api`;
  const installFrontendCommand = `yarn setup:frontend`;

  const runApiCommand = `yarn start:api`;
  const runFrontendCommand = `yarn start:frontend`;

  return (
    <div className="step-content">
      <div className="step-header">
        <span className="step-tag success">Próximo nivel</span>
        <h1 className="step-title">Construí tu primera app con el template oficial</h1>
        <p className="step-description">
          Vamos a poner en práctica todo lo aprendido usando el template oficial de Tiendanube. 
          Este template incluye una API en Node.js y un frontend en React con Nimbus ya configurado.
        </p>
      </div>

      {/* Requisitos previos */}
      <div className="intro-section">
        <h2 className="intro-section-title">Requisitos previos</h2>
        <p className="intro-section-desc">
          Antes de empezar, asegurate de tener instalado:
        </p>
        <div className="capabilities-grid">
          <div className="capability-card">
            <div className="capability-icon blue">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                <path d="M2 17l10 5 10-5"/>
                <path d="M2 12l10 5 10-5"/>
              </svg>
            </div>
            <h4>Node.js 18+</h4>
            <p>Entorno de ejecución para JavaScript. <a href="https://nodejs.org" target="_blank" rel="noopener noreferrer">Descargar</a></p>
          </div>
          <div className="capability-card">
            <div className="capability-icon purple">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 6v6l4 2"/>
              </svg>
            </div>
            <h4>Yarn</h4>
            <p>Gestor de paquetes. Instalá con: <code>npm install -g yarn</code></p>
          </div>
          <div className="capability-card">
            <div className="capability-icon green">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </div>
            <h4>Credenciales</h4>
            <p>Tu <code>client_id</code> y <code>client_secret</code> del Partner Portal</p>
          </div>
          <div className="capability-card">
            <div className="capability-icon orange">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 3h18v18H3zM12 8v8M8 12h8"/>
              </svg>
            </div>
            <h4>Tienda de prueba</h4>
            <p>Una tienda demo creada desde el Partner Portal</p>
          </div>
        </div>
      </div>

      <div className="tasks-list">
        {/* Tarea 1: Clonar repositorio */}
        <div className="task-section">
          <TaskCheckbox 
            task={stepTasks[0]} 
            completed={completedTasks.has(stepTasks[0].id)}
            onToggle={() => onToggleTask(stepTasks[0].id)}
          />
          {!completedTasks.has(stepTasks[0].id) && (
            <div className="task-details">
              <p>El template oficial es un monorepo que incluye el backend (API) y frontend (React). Usá <code>--recurse-submodules</code> porque el frontend es un submódulo de Git.</p>
              <div className="code-block">
                <div className="code-header">
                  <span>Terminal</span>
                  <button className="copy-btn" onClick={() => copyCode(cloneCommand, 'clone')}>
                    📋 {copied === 'clone' ? "Copiado!" : "Copiar"}
                  </button>
                </div>
                <pre><code>{cloneCommand}</code></pre>
              </div>
              <div className="info-box">
                <span>📁</span>
                <p><strong>Estructura del proyecto:</strong> <code>api/</code> contiene el backend con autenticación OAuth y ejemplos de la API. <code>frontend/</code> contiene una app React con Nimbus lista para usar.</p>
              </div>
            </div>
          )}
        </div>

        {/* Tarea 2: Configurar variables de entorno */}
        <div className="task-section">
          <TaskCheckbox 
            task={stepTasks[1]} 
            completed={completedTasks.has(stepTasks[1].id)}
            onToggle={() => onToggleTask(stepTasks[1].id)}
          />
          {!completedTasks.has(stepTasks[1].id) && (
            <div className="task-details">
              <p>Creá los archivos de configuración con tus credenciales del Partner Portal:</p>
              
              <div className="code-block">
                <div className="code-header">
                  <span>api/.env</span>
                  <button className="copy-btn" onClick={() => copyCode(envApiExample, 'env-api')}>
                    📋 {copied === 'env-api' ? "Copiado!" : "Copiar"}
                  </button>
                </div>
                <pre><code>{envApiExample}</code></pre>
              </div>

              <div className="info-box" style={{ marginTop: '1rem' }}>
                <span>🌎</span>
                <p><strong>URLs por región:</strong> Si tu app es para <strong>Brasil</strong>, cambiá las URLs a <code>nuvemshop.com.br</code>. Para <strong>LATAM</strong> (Argentina, México, Colombia, Chile) usá <code>tiendanube.com</code>. El <code>SECRET_KEY</code> en desarrollo puede ser <code>THE_SECRET</code>, pero en producción debe ser tu <code>client_secret</code>.</p>
              </div>

              <div className="code-block" style={{ marginTop: '1rem' }}>
                <div className="code-header">
                  <span>frontend/.env</span>
                  <button className="copy-btn" onClick={() => copyCode(envFrontendExample, 'env-frontend')}>
                    📋 {copied === 'env-frontend' ? "Copiado!" : "Copiar"}
                  </button>
                </div>
                <pre><code>{envFrontendExample}</code></pre>
              </div>

              <div className="warning-box">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <p><strong>Importante:</strong> Nunca subas archivos <code>.env</code> a Git. Ya están incluidos en el <code>.gitignore</code> del template.</p>
              </div>
            </div>
          )}
        </div>

        {/* Tarea 3: Instalar dependencias */}
        <div className="task-section">
          <TaskCheckbox 
            task={stepTasks[2]} 
            completed={completedTasks.has(stepTasks[2].id)}
            onToggle={() => onToggleTask(stepTasks[2].id)}
          />
          {!completedTasks.has(stepTasks[2].id) && (
            <div className="task-details">
              <p>Instalá las dependencias del backend y frontend desde la raíz del proyecto:</p>
              
              <div className="code-block">
                <div className="code-header">
                  <span>Instalar dependencias de la API</span>
                  <button className="copy-btn" onClick={() => copyCode(installApiCommand, 'install-api')}>
                    📋 {copied === 'install-api' ? "Copiado!" : "Copiar"}
                  </button>
                </div>
                <pre><code>{installApiCommand}</code></pre>
              </div>

              <div className="code-block" style={{ marginTop: '1rem' }}>
                <div className="code-header">
                  <span>Instalar dependencias del Frontend</span>
                  <button className="copy-btn" onClick={() => copyCode(installFrontendCommand, 'install-frontend')}>
                    📋 {copied === 'install-frontend' ? "Copiado!" : "Copiar"}
                  </button>
                </div>
                <pre><code>{installFrontendCommand}</code></pre>
              </div>

              <div className="info-box">
                <span>⏱️</span>
                <p>Este proceso puede tomar unos minutos dependiendo de tu conexión a internet.</p>
              </div>
            </div>
          )}
        </div>

        {/* Tarea 4: Ejecutar la API */}
        <div className="task-section">
          <TaskCheckbox 
            task={stepTasks[3]} 
            completed={completedTasks.has(stepTasks[3].id)}
            onToggle={() => onToggleTask(stepTasks[3].id)}
          />
          {!completedTasks.has(stepTasks[3].id) && (
            <div className="task-details">
              <p>Abrí una terminal y ejecutá el servidor backend:</p>
              
              <div className="code-block">
                <div className="code-header">
                  <span>Terminal 1 - Backend</span>
                  <button className="copy-btn" onClick={() => copyCode(runApiCommand, 'run-api')}>
                    📋 {copied === 'run-api' ? "Copiado!" : "Copiar"}
                  </button>
                </div>
                <pre><code>{runApiCommand}</code></pre>
              </div>

              <div className="api-notes" style={{ marginTop: '1rem' }}>
                <p><strong>La API incluye:</strong></p>
                <ul>
                  <li>Flujo de autenticación OAuth 2.0 completo</li>
                  <li>Integración con la API de productos de Tiendanube</li>
                  <li>Ejemplos de CRUD (crear, leer, actualizar, eliminar)</li>
                  <li>Manejo de tokens y sesiones</li>
                </ul>
              </div>

              <div className="info-box">
                <span>🔌</span>
                <p>La API se ejecutará en <code>http://localhost:8000</code> por defecto. Dejá esta terminal corriendo.</p>
              </div>
            </div>
          )}
        </div>

        {/* Tarea 5: Ejecutar el frontend */}
        <div className="task-section">
          <TaskCheckbox 
            task={stepTasks[4]} 
            completed={completedTasks.has(stepTasks[4].id)}
            onToggle={() => onToggleTask(stepTasks[4].id)}
          />
          {!completedTasks.has(stepTasks[4].id) && (
            <div className="task-details">
              <p>Abrí <strong>otra terminal</strong> y ejecutá el frontend:</p>
              
              <div className="code-block">
                <div className="code-header">
                  <span>Terminal 2 - Frontend</span>
                  <button className="copy-btn" onClick={() => copyCode(runFrontendCommand, 'run-frontend')}>
                    📋 {copied === 'run-frontend' ? "Copiado!" : "Copiar"}
                  </button>
                </div>
                <pre><code>{runFrontendCommand}</code></pre>
              </div>

              <div className="api-notes" style={{ marginTop: '1rem' }}>
                <p><strong>El frontend incluye:</strong></p>
                <ul>
                  <li>Componentes de Nimbus Design System</li>
                  <li>Integración con Nexo SDK para apps embebidas</li>
                  <li>Ejemplo de listado y gestión de productos</li>
                  <li>Responsive y listo para producción</li>
                </ul>
              </div>

              <div className="info-box">
                <span>🌐</span>
                <p>El frontend se ejecutará en <code>http://localhost:5173</code>. Podés cambiar el puerto con <code>yarn start:frontend --port 3000</code></p>
              </div>
            </div>
          )}
        </div>

        {/* Tarea 6: Probar la instalación */}
        <div className="task-section">
          <TaskCheckbox 
            task={stepTasks[5]} 
            completed={completedTasks.has(stepTasks[5].id)}
            onToggle={() => onToggleTask(stepTasks[5].id)}
          />
          {!completedTasks.has(stepTasks[5].id) && (
            <div className="task-details">
              <p>Ahora vamos a instalar la app en tu tienda de prueba para verla en acción:</p>
              
              <ol className="setup-list">
                <li>Andá al <strong>Partner Portal</strong> y seleccioná tu aplicación</li>
                <li>En la sección <strong>&quot;Datos básicos&quot;</strong>:
                  <ul style={{ marginTop: '0.5rem', marginLeft: '1rem' }}>
                    <li>Tildá el checkbox <strong>&quot;Integrar en el administrador de tiendas&quot;</strong></li>
                    <li>Completá el <strong>&quot;Nombre de visualización&quot;</strong> (el nombre que verá el merchant en el menú)</li>
                  </ul>
                </li>
                <li>En la sección <strong>&quot;URLs&quot;</strong>, configurá:
                  <ul style={{ marginTop: '0.5rem', marginLeft: '1rem' }}>
                    <li><code>URL de la app</code>: <code>http://localhost:5173</code></li>
                    <li><code>URL de redirección</code>: <code>http://localhost:8000/auth/install</code></li>
                  </ul>
                </li>
                <li>Guardá los cambios</li>
                <li>Creá una <strong>nueva tienda demo</strong> desde la sección &quot;Tiendas&quot; del Partner Portal (ya que la app se instaló previamente en otra tienda durante los pasos de autenticación)</li>
                <li>Volvé a tu aplicación, seleccioná la nueva tienda en <strong>&quot;Tienda demo&quot;</strong> y hacé clic en <strong>&quot;Instalar aplicación&quot;</strong>. Asegurate de que la tienda demo sea la misma que la que elegiste en el paso de autenticación.</li>                <li>Autorizá la app cuando te lo pida</li>
                <li>¡Listo! Vas a ver la app funcionando dentro del admin de tu tienda</li>
              </ol>

              <div className="warning-box">
                <ExclamationTriangleIcon size={18} />
                <p><strong>Nota:</strong> Al instalar la app, es posible que veas una pantalla con el JSON del token de acceso. Esto es un comportamiento conocido del template que estamos trabajando en mejorar. Simplemente volvé al admin de tu tienda y vas a encontrar la app en el menú lateral, en la sección <strong>&quot;Potenciar → Aplicaciones&quot;</strong>.</p>
              </div>

              <div className="info-box">
                <LightbulbIcon size={18} />
                <p><strong>Alternativa:</strong> Si preferís usar la tienda creada en los primeros pasos, podés desinstalar la app desde el admin de esa tienda (Configuración → Aplicaciones) y volver a instalarla.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Qué sigue */}
      <div className="intro-section">
        <h2 className="intro-section-title">¿Qué sigue?</h2>
        <p className="intro-section-desc">
          Ahora que tenés la app funcionando, podés explorar el código y personalizarla:
        </p>
        <div className="nimbus-resources">
          <a href="https://github.com/TiendaNube/tiendanube-app-native-template-node" target="_blank" rel="noopener noreferrer" className="nimbus-link">
            <div className="nimbus-link-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </div>
            <div>
              <strong>Repositorio del Template</strong>
              <span>Código fuente y documentación</span>
            </div>
          </a>
          <a href="https://tiendanube.github.io/api-documentation/intro" target="_blank" rel="noopener noreferrer" className="nimbus-link">
            <div className="nimbus-link-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
              </svg>
            </div>
            <div>
              <strong>Documentación de la API</strong>
              <span>Todos los recursos disponibles</span>
            </div>
          </a>
          <a href="https://nimbus.nuvemshop.com.br" target="_blank" rel="noopener noreferrer" className="nimbus-link">
            <div className="nimbus-link-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="13.5" cy="6.5" r="0.5" fill="currentColor"/>
                <circle cx="17.5" cy="10.5" r="0.5" fill="currentColor"/>
                <circle cx="8.5" cy="7.5" r="0.5" fill="currentColor"/>
                <circle cx="6.5" cy="12.5" r="0.5" fill="currentColor"/>
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.555C21.965 6.012 17.461 2 12 2z"/>
              </svg>
            </div>
            <div>
              <strong>Nimbus Design System</strong>
              <span>Componentes y guías de diseño</span>
            </div>
          </a>
          <a href="https://github.com/TiendaNube/nexo" target="_blank" rel="noopener noreferrer" className="nimbus-link">
            <div className="nimbus-link-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
              </svg>
            </div>
            <div>
              <strong>Nexo SDK</strong>
              <span>Comunicación con el admin</span>
            </div>
          </a>
        </div>
      </div>

      {allTasksCompleted && (
        <div className="completion-box">
          <span className="completion-icon"><RocketIcon size={24} /></span>
          <div className="completion-content">
            <h4>¡Felicitaciones!</h4>
            <p>Completaste todas las secciones de la guía. Ya tenés los conocimientos base para desarrollar tu Admin App para Tiendanube. ¡Es hora de crear algo increíble!</p>
          </div>
        </div>
      )}

      <div className="next-steps">
        <h4>Próximos pasos sugeridos</h4>
        <ul>
          <li>Modificá el frontend para adaptarlo a tu caso de uso</li>
          <li>Agregá nuevos endpoints en la API según lo que necesites</li>
          <li>Configurá <a href="https://tiendanube.github.io/api-documentation/resources/webhook" target="_blank" rel="noopener noreferrer">webhooks</a> para eventos en tiempo real</li>
          <li>Cuando tu app esté lista, publicala en el <a href="https://partners.tiendanube.com" target="_blank" rel="noopener noreferrer">App Store</a></li>
        </ul>
      </div>

      <div className="step-actions">
        <button className="btn btn-secondary" onClick={onPrev}>Anterior</button>
        <button className="btn btn-primary" onClick={() => router.push("/")}>
          Volver al inicio
        </button>
      </div>
    </div>
  );
}

// Celebration Modal Component
function CelebrationModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="celebration-overlay" onClick={onClose}>
      <div className="celebration-confetti">
        {[...Array(50)].map((_, i) => (
          <div key={i} className={`confetti confetti-${i % 6}`} style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${3 + Math.random() * 2}s`
          }} />
        ))}
      </div>
      <div className="celebration-modal" onClick={(e) => e.stopPropagation()}>
        <div className="celebration-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        </div>
        <div className="celebration-stars">
          <span className="star star-1"><StarIcon size={16} /></span>
          <span className="star star-2"><StarIcon size={20} /></span>
          <span className="star star-3"><StarIcon size={16} /></span>
        </div>
        <h2 className="celebration-title">¡Felicitaciones!</h2>
        <p className="celebration-subtitle">Completaste la guía de Admin App</p>
        <div className="celebration-content">
          <p>
            Ya tenés los conocimientos fundamentales para desarrollar aplicaciones 
            increíbles para el ecosistema Tiendanube.
          </p>
          <div className="celebration-next">
            <h4>¿Qué sigue?</h4>
            <p>
              Explorá en profundidad el <strong>boilerplate oficial</strong> de Tiendanube. 
              Ahí vas a encontrar patrones avanzados, mejores prácticas y todo lo necesario 
              para construir apps robustas y escalables.
            </p>
          </div>
        </div>
        <div className="celebration-actions">
          <a 
            href="https://github.com/TiendaNube/tiendanube-app-native-template-node" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-primary celebration-btn"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            Explorar el boilerplate
          </a>
          <button className="btn btn-secondary" onClick={onClose}>
            Seguir explorando
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminAppGuide() {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());
  const [completedStepsWithoutTasks, setCompletedStepsWithoutTasks] = useState<Set<number>>(new Set());
  const [showCelebration, setShowCelebration] = useState(false);
  const [hasShownCelebration, setHasShownCelebration] = useState(false);

  // Calcular el progreso total
  const { totalTasks, totalCompleted, progressPercent, stepProgress } = useMemo(() => {
    // Contar total de tareas
    const allTasks = steps.flatMap(s => s.tasks);
    const totalTasks = allTasks.length + steps.filter(s => s.tasks.length === 0).length; // +1 por cada step sin tareas
    
    // Contar completadas
    const tasksDone = allTasks.filter(t => completedTasks.has(t.id)).length;
    const stepsWithoutTasksDone = completedStepsWithoutTasks.size;
    const totalCompleted = tasksDone + stepsWithoutTasksDone;
    
    // Calcular progreso por step
    const stepProgress = steps.map((step, index) => {
      if (step.tasks.length === 0) {
        return completedStepsWithoutTasks.has(index) ? 100 : 0;
      }
      const completed = step.tasks.filter(t => completedTasks.has(t.id)).length;
      return Math.round((completed / step.tasks.length) * 100);
    });
    
    return {
      totalTasks,
      totalCompleted,
      progressPercent: Math.round((totalCompleted / totalTasks) * 100),
      stepProgress
    };
  }, [completedTasks, completedStepsWithoutTasks]);

  // Mostrar celebración cuando se completa el 100%
  useEffect(() => {
    if (progressPercent === 100 && !hasShownCelebration) {
      setShowCelebration(true);
      setHasShownCelebration(true);
    }
  }, [progressPercent, hasShownCelebration]);

  const handleToggleTask = useCallback((taskId: string) => {
    setCompletedTasks(prev => {
      const next = new Set(prev);
      if (next.has(taskId)) {
        next.delete(taskId);
      } else {
        next.add(taskId);
      }
      return next;
    });
  }, []);

  const handleStepChange = useCallback((newStep: number) => {
    // Si estamos saliendo de un step sin tareas, marcarlo como completado
    if (steps[currentStep].tasks.length === 0 && newStep > currentStep) {
      setCompletedStepsWithoutTasks(prev => {
        const arr = Array.from(prev);
        arr.push(currentStep);
        return new Set(arr);
      });
    }
    setCurrentStep(newStep);
    
    // Scroll al inicio de la página
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentStep]);

  const renderStep = () => {
    const props = { completedTasks, onToggleTask: handleToggleTask };
    switch (currentStep) {
      case 0: return <StepIntro onNext={() => handleStepChange(1)} />;
      case 1: return <StepSetup onNext={() => handleStepChange(2)} onPrev={() => handleStepChange(0)} {...props} />;
      case 2: return <StepAuth onNext={() => handleStepChange(3)} onPrev={() => handleStepChange(1)} {...props} />;
      case 3: return <StepFirstCall onNext={() => handleStepChange(4)} onPrev={() => handleStepChange(2)} {...props} />;
      case 4: return <StepNimbus onNext={() => handleStepChange(5)} onPrev={() => handleStepChange(3)} />;
      case 5: return <StepExampleApp onPrev={() => handleStepChange(4)} totalProgress={progressPercent} {...props} />;
      default: return <StepIntro onNext={() => handleStepChange(1)} />;
    }
  };

  return (
    <>
      {showCelebration && (
        <CelebrationModal onClose={() => setShowCelebration(false)} />
      )}
      <div className="guide-layout">
      <aside className="guide-sidebar">
        <div className="sidebar-header">
          <img 
            src="/tiendanube-logo.png" 
            alt="Tiendanube" 
            width="24" 
            height="21"
            style={{ objectFit: 'contain' }}
          />
          <span className="sidebar-title">Crear una Admin App</span>
        </div>
        
        {/* Progress Bar Global */}
        <div className="progress-container">
          <div className="progress-label">
            <span>Progreso</span>
            <strong>{progressPercent}%</strong>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
        
        {/* Sección 1: Primeros pasos */}
        <div className="sidebar-section first">
          <div className="sidebar-section-header">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
            </svg>
            <span>Primeros pasos creando una app</span>
          </div>
          <nav className="sidebar-nav">
            {steps.slice(0, 5).map((step, index) => {
              const isActive = index === currentStep;
              const isCompleted = stepProgress[index] === 100;
              
              return (
                <button 
                  key={step.id}
                  onClick={() => handleStepChange(index)}
                  className={`nav-item ${isActive ? "active" : ""} ${isCompleted ? "completed" : ""}`}
                >
                  <div className="nav-indicator">
                    {isCompleted ? (
                      <span className="check-icon">✓</span>
                    ) : (
                      <span className="step-number">{index + 1}</span>
                    )}
                  </div>
                  <div className="nav-content">
                    <span className={`nav-title ${isActive ? "active" : ""}`}>{step.title}</span>
                    <span className="nav-desc">{step.description}</span>
                    {step.tasks.length > 0 && (
                      <div className="nav-progress">
                        <div 
                          className="nav-progress-fill" 
                          style={{ width: `${stepProgress[index]}%` }}
                        />
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sección 2: Próximo nivel */}
        <div className="sidebar-section">
          <div className="sidebar-section-header">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
            <span>Próximo nivel</span>
          </div>
          <nav className="sidebar-nav">
            {steps.slice(5).map((step, index) => {
              const actualIndex = index + 5;
              const isActive = actualIndex === currentStep;
              const isCompleted = stepProgress[actualIndex] === 100;
              
              return (
                <button 
                  key={step.id}
                  onClick={() => handleStepChange(actualIndex)}
                  className={`nav-item ${isActive ? "active" : ""} ${isCompleted ? "completed" : ""}`}
                >
                  <div className="nav-indicator">
                    {isCompleted ? (
                      <span className="check-icon">✓</span>
                    ) : (
                      <span className="step-number">{actualIndex + 1}</span>
                    )}
                  </div>
                  <div className="nav-content">
                    <span className={`nav-title ${isActive ? "active" : ""}`}>{step.title}</span>
                    <span className="nav-desc">{step.description}</span>
                    {step.tasks.length > 0 && (
                      <div className="nav-progress">
                        <div 
                          className="nav-progress-fill" 
                          style={{ width: `${stepProgress[actualIndex]}%` }}
                        />
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Guías y Recursos */}
        <div className="sidebar-section">
          <div className="sidebar-section-header">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
            </svg>
            <span>Guías y recursos</span>
          </div>
          <nav className="sidebar-resources">
            <a href="/guides/authentication" className="resource-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              <span>Autenticación</span>
            </a>
            <div className="resource-link disabled">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              <span>Webhooks</span>
              <span className="resource-badge">Coming soon</span>
            </div>
            <div className="resource-link disabled">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                <line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
              <span>Buenas prácticas</span>
              <span className="resource-badge">Coming soon</span>
            </div>
          </nav>
        </div>
      </aside>

      <main className="guide-main">
        {renderStep()}
      </main>
    </div>
    </>
  );
}
