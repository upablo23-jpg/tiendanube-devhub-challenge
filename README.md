# Tiendanube Developer Docs

Una documentación guiada para desarrolladores que quieren construir aplicaciones para el ecosistema de Tiendanube/Nuvemshop.

## 🎯 Objetivo

Transformar la experiencia de desarrollo de Tiendanube pasando de un "manual de referencia" a una experiencia guiada por **Jobs-to-be-Done**.

> "¿Qué querés construir hoy?"

## 🚀 Features

- **Guías paso a paso** para construir Admin Apps
- **Autenticación OAuth 2.0** explicada visualmente
- **Nimbus Design System** integrado para una UI consistente
- **API Reference** completa y navegable

## 🛠️ Stack

- **Next.js 14** - Framework React con App Router
- **Nimbus Design System** - UI Components de Tiendanube
- **TypeScript** - Type safety

## 📦 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/tiendanube-dev-docs.git
cd tiendanube-dev-docs

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── page.tsx              # Página principal con selector de journey
│   ├── getting-started/      # Guía de inicio
│   ├── authentication/       # OAuth 2.0 explicado
│   ├── admin-app/           # Tutorial Admin App con Nimbus
│   └── api-reference/       # Referencia de API
├── components/
│   ├── Sidebar.tsx          # Navegación lateral
│   ├── CodeBlock.tsx        # Bloques de código con syntax highlighting
│   └── Callout.tsx          # Callouts informativos
└── styles/
    └── globals.css          # Estilos globales
```

## 🎨 Design System

Este proyecto usa [Nimbus](https://nimbus.nuvemshop.com.br/), el Design System oficial de Tiendanube/Nuvemshop.

```bash
npm install @nimbus-ds/components @nimbus-ds/styles @nimbus-ds/icons
```

## 📚 Documentación de Referencia

- [API de Tiendanube](https://tiendanube.github.io/api-documentation/intro)
- [Nimbus Design System](https://nimbus.nuvemshop.com.br/)
- [Portal de Partners](https://partners.tiendanube.com)

## 📝 Licencia

MIT
