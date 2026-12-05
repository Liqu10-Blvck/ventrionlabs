import type { Locale } from "@/lib/i18n"

export type ContactCopy = {
  eyebrow: string
  title: string
  description: string
  directLabel: string
  responseSla: string
  emailLabel: string
  emailValue: string
  locationLabel: string
  locationValue: string
  scheduleLabel: string
  scheduleValue: string
  nameLabel: string
  namePlaceholder: string
  emailFieldLabel: string
  emailFieldPlaceholder: string
  companyLabel: string
  companyPlaceholder: string
  messageLabel: string
  messagePlaceholder: string
  submitIdle: string
  submitLoading: string
  toastSuccessTitle: string
  toastSuccessDescription: string
  toastErrorTitle: string
  toastErrorFallback: string
  validationName: string
  validationEmail: string
  validationMessage: string
}

type Dictionary = {
  metadata: {
    title: string
    description: string
    language: string
    ogLocale: string
  }
  navbar: {
    links: Array<{ label: string; href: string }>
    cta: string
    theme: string
    languageLabel: string
  }
  hero: {
    eyebrow: string
    title: string
    description: string
    primaryCta: string
    secondaryCta: string
    specs: Array<{ label: string; value: string }>
  }
  whatWeBuild: {
    eyebrow: string
    title: string
    description: string
    items: Array<{ title: string; description: string; scope: string }>
  }
  problem: {
    eyebrow: string
    title: string
    description: string
    items: Array<{ title: string; description: string }>
  }
  process: {
    eyebrow: string
    title: string
    description: string
    steps: Array<{ title: string; description: string; output: string }>
  }
  technology: {
    eyebrow: string
    title: string
    description: string
    capabilities: Array<{ title: string; description: string }>
    executionEyebrow: string
    executionTitle: string
    executionDescription: string
    signals: Array<{ label: string; detail: string }>
  }
  whyVentrion: {
    eyebrow: string
    title: string
    description: string
    items: Array<{ title: string; description: string }>
  }
  contact: ContactCopy
  footer: {
    company: string
    sections: string
    legal: string
    about: string
    philosophy: string
    useCases: string
    build: string
    problem: string
    process: string
    technology: string
    privacy: string
    terms: string
    legalNotice: string
    description: string
    rights: string
  }
}

export const landingDictionaries: Record<Locale, Dictionary> = {
  "es-cl": {
    metadata: {
      title: "Desarrollo de software, aplicaciones y arquitectura",
      description:
        "Ventrion Lab desarrolla aplicaciones web y móviles, diseña arquitectura de software y ayuda a empresas a ordenar sus procesos técnicos y operativos.",
      language: "es-CL",
      ogLocale: "es_CL",
    },
    navbar: {
      links: [
        { label: "Qué hacemos", href: "#soluciones" },
        { label: "Cómo trabajamos", href: "#proceso" },
        { label: "Tecnología", href: "#tecnologia" },
        { label: "Nosotros", href: "/nosotros" },
      ],
      cta: "Escribir",
      theme: "Tema",
      languageLabel: "Idioma",
    },
    hero: {
      eyebrow: "Santiago, Chile · Ventrion Lab",
      title: "Desarrollamos software web, aplicaciones móviles y ordenamos procesos de trabajo.",
      description:
        "Trabajamos con empresas que necesitan construir una herramienta a medida, corregir un sistema existente o poner orden en un proceso que hoy funciona entre planillas, correos y pasos manuales.",
      primaryCta: "Hablemos de tu proyecto",
      secondaryCta: "Ver qué hacemos",
      specs: [
        { label: "Software", value: "Aplicaciones web, apps móviles (iOS/Android) y paneles internos" },
        { label: "Arquitectura", value: "Bases de datos, APIs, integraciones y migración de sistemas" },
        { label: "Procesos", value: "Levantamiento y corrección de flujos operativos antes de programar" },
      ],
    },
    whatWeBuild: {
      eyebrow: "Qué hacemos",
      title: "Cuatro frentes concretos donde podemos ayudar.",
      description:
        "Desde definir cómo debería fluir una tarea entre personas hasta programar la aplicación y dejarla corriendo en producción.",
      items: [
        {
          title: "Aplicaciones web y móviles",
          description:
            "Plataformas web, sistemas de gestión interna y apps móviles para clientes o equipos en terreno (toma de pedidos, inventario, despachos, agenda o reportes).",
          scope: "Web / iOS / Android",
        },
        {
          title: "Arquitectura e integraciones",
          description:
            "Diseño de bases de datos, APIs, autenticación, roles de usuario y conexión con servicios externos como pasarelas de pago, facturación electrónica, ERP o correo.",
          scope: "Backend y datos",
        },
        {
          title: "Revisión y orden de procesos",
          description:
            "Antes de escribir código, revisamos cómo se hace el trabajo hoy: dónde se repiten pasos, qué información se pierde entre áreas y qué conviene simplificar incluso fuera del software.",
          scope: "Flujo operativo",
        },
        {
          title: "Rescate y evolución de sistemas",
          description:
            "Tomamos proyectos a medio terminar, sistemas lentos o planillas críticas para estabilizarlos, documentarlos y pasarlos a una base mantenible sin detener la operación.",
          scope: "Mantenimiento",
        },
      ],
    },
    problem: {
      eyebrow: "Casos habituales",
      title: "Problemas concretos que solemos resolver.",
      description:
        "Situaciones comunes en empresas que ya tienen movimiento y necesitan que su operación deje de depender de parches.",
      items: [
        {
          title: "Pedidos, stock o caja repartidos entre Excel y WhatsApp",
          description:
            "Unificamos el registro en una sola herramienta con historial de quién modificó cada dato y cierres diarios consistentes.",
        },
        {
          title: "Equipos en terreno sin herramienta móvil",
          description:
            "Construimos aplicaciones móviles simples para registrar visitas, entregas, fotos o firmas sin esperar a llegar a la oficina.",
        },
        {
          title: "Sistemas que nadie se atreve a tocar",
          description:
            "Auditamos el código y la base de datos, corregimos fallos críticos y dejamos un entorno ordenado para seguir haciendo cambios con seguridad.",
        },
        {
          title: "Áreas que trabajan a destiempo",
          description:
            "Mapeamos el recorrido completo de una orden o solicitud para definir responsables, estados claros y alertas automáticas.",
        },
      ],
    },
    process: {
      eyebrow: "Cómo trabajamos",
      title: "Sin vueltas: levantamiento, propuesta cerrada y entregas semanales.",
      description:
        "Evitamos contratos opacos y meses sin ver resultados. Cada etapa tiene entregables concretos que puedes revisar y probar.",
      steps: [
        {
          title: "Primera reunión técnica",
          description:
            "Nos cuentas qué necesitas o qué está fallando. Revisamos el proceso actual, los sistemas involucrados y las prioridades.",
          output: "Diagnóstico inicial",
        },
        {
          title: "Alcance y propuesta",
          description:
            "Entregamos un documento simple con lo que se va a hacer, qué queda fuera, el diseño de datos, plazos estimados y presupuesto.",
          output: "Propuesta por etapas",
        },
        {
          title: "Desarrollo visible",
          description:
            "Publicamos avances semanales en un entorno de prueba para que tú y tu equipo validen pantallas y flujos sobre software funcionando.",
          output: "Entregas en prueba",
        },
        {
          title: "Salida a producción",
          description:
            "Configuramos el despliegue, respaldos y accesos. El código queda en tu repositorio con documentación básica para operarlo.",
          output: "Código y documentación",
        },
      ],
    },
    technology: {
      eyebrow: "Tecnología",
      title: "Tecnología estándar, pensada para durar.",
      description:
        "Elegimos las herramientas según el problema y el presupuesto de cada proyecto, priorizando estabilidad, mantenimiento sencillo y libertad para evolucionar.",
      capabilities: [
        {
          title: "Aplicaciones web y móviles",
          description:
            "Interfaces rápidas y claras para escritorio y teléfono, preparadas para el uso diario del equipo o de tus clientes.",
        },
        {
          title: "Integraciones y datos",
          description:
            "Conexión ordenada con servicios externos, modelos de datos consistentes y reportes confiables.",
        },
        {
          title: "Seguridad y continuidad",
          description:
            "Control de acceso por rol, separación entre pruebas y producción, y respaldos periódicos.",
        },
        {
          title: "Infraestructura adecuada",
          description:
            "Despliegue en nube o en infraestructura propia del cliente según el volumen y las políticas de cada empresa.",
        },
      ],
      executionEyebrow: "En la práctica",
      executionTitle: "Qué incluye cada entrega",
      executionDescription:
        "Compromisos básicos presentes en cualquier proyecto que desarrollamos.",
      signals: [
        { label: "Propiedad del código", detail: "El código fuente y su historial quedan bajo tu cuenta" },
        { label: "Validación previa", detail: "Cada avance se revisa en un ambiente de prueba antes de publicar" },
        { label: "Permisos por rol", detail: "Accesos definidos según la responsabilidad de cada usuario" },
        { label: "Documentación de traspaso", detail: "Guía clara para operar y mantener el sistema sin ataduras" },
      ],
    },
    whyVentrion: {
      eyebrow: "Forma de trabajo",
      title: "Hablas directo con quien diseña y programa.",
      description:
        "No hay vendedores ni capas intermedias. Quien participa en la primera llamada es quien entiende el problema, arma la arquitectura y escribe el código.",
      items: [
        {
          title: "Alcance honesto",
          description:
            "Si tu problema se resuelve mejor ordenando un proceso o configurando una herramienta existente que programando desde cero, te lo decimos.",
        },
        {
          title: "Sin dependencias artificiales",
          description:
            "No retenemos dominios, bases de datos ni repositorios. Todo queda a nombre de tu empresa desde el día uno.",
        },
        {
          title: "Comunicación directa",
          description:
            "Avances concretos, plazos claros y aviso temprano si aparece un riesgo técnico o un cambio de alcance.",
        },
      ],
    },
    contact: {
      eyebrow: "Contacto",
      title: "Cuéntanos qué estás necesitando resolver.",
      description:
        "Puede ser una aplicación desde cero, un sistema que necesita orden o un proceso interno que hoy se traba. Escríbenos y coordinamos una conversación.",
      directLabel: "Respuesta",
      responseSla: "Dentro de 1 día hábil.",
      emailLabel: "Correo",
      emailValue: "contacto@ventrionlab.cl",
      locationLabel: "Ubicación",
      locationValue: "Santiago, Chile · Remoto en todo Chile y LATAM",
      scheduleLabel: "Horario",
      scheduleValue: "Lunes a viernes, 09:00 – 18:00 CLT",
      nameLabel: "Nombre",
      namePlaceholder: "Tu nombre",
      emailFieldLabel: "Correo",
      emailFieldPlaceholder: "nombre@empresa.cl",
      companyLabel: "Empresa (opcional)",
      companyPlaceholder: "Nombre de tu empresa",
      messageLabel: "Mensaje",
      messagePlaceholder:
        "Cuéntanos brevemente qué quieres construir, corregir u ordenar.",
      submitIdle: "Enviar mensaje",
      submitLoading: "Enviando...",
      toastSuccessTitle: "Mensaje enviado",
      toastSuccessDescription:
        "Lo revisaremos y te responderemos dentro de 1 día hábil.",
      toastErrorTitle: "No se pudo enviar el mensaje",
      toastErrorFallback:
        "Intenta nuevamente o escríbenos directo a contacto@ventrionlab.cl.",
      validationName: "Ingresa tu nombre (mínimo 2 caracteres).",
      validationEmail: "Ingresa un correo electrónico válido.",
      validationMessage: "Cuéntanos brevemente el contexto (mínimo 10 caracteres).",
    },
    footer: {
      company: "Estudio",
      sections: "Secciones",
      legal: "Legal",
      about: "Nosotros",
      philosophy: "Filosofía",
      useCases: "Casos de uso",
      build: "Qué hacemos",
      problem: "Casos habituales",
      process: "Cómo trabajamos",
      technology: "Tecnología",
      privacy: "Privacidad",
      terms: "Términos",
      legalNotice: "Aviso legal",
      description:
        "Desarrollo de software web y móvil, arquitectura e ingeniería de procesos desde Santiago de Chile.",
      rights: "© 2026 Ventrion Lab. Todos los derechos reservados.",
    },
  },
  en: {
    metadata: {
      title: "Software Development, Mobile Apps & Architecture",
      description:
        "Ventrion Lab builds web and mobile applications, designs software architecture, and helps companies fix broken technical and operational workflows.",
      language: "en",
      ogLocale: "en_US",
    },
    navbar: {
      links: [
        { label: "What we do", href: "#soluciones" },
        { label: "How we work", href: "#proceso" },
        { label: "Technology", href: "#tecnologia" },
        { label: "About", href: "/nosotros" },
      ],
      cta: "Write to us",
      theme: "Theme",
      languageLabel: "Language",
    },
    hero: {
      eyebrow: "Santiago, Chile · Ventrion Lab",
      title: "We build web software, mobile apps, and structured business workflows.",
      description:
        "We work with companies that need a tailored application, want to fix an existing system, or need to clean up a workflow currently held together by spreadsheets, messages, and manual steps.",
      primaryCta: "Discuss your project",
      secondaryCta: "See what we do",
      specs: [
        { label: "Software", value: "Web applications, mobile apps (iOS/Android), and internal panels" },
        { label: "Architecture", value: "Databases, APIs, integrations, and system migrations" },
        { label: "Workflows", value: "Reviewing and fixing operational bottlenecks before coding" },
      ],
    },
    whatWeBuild: {
      eyebrow: "What we do",
      title: "Four concrete areas where we step in.",
      description:
        "From mapping how work should move between people to writing the application and running it cleanly in production.",
      items: [
        {
          title: "Web & mobile applications",
          description:
            "Web platforms, internal management tools, and mobile apps for customers or field teams (orders, inventory, deliveries, scheduling, or reporting).",
          scope: "Web / iOS / Android",
        },
        {
          title: "Architecture & integrations",
          description:
            "Database design, APIs, authentication, user roles, and integrations with payment gateways, invoicing, ERPs, or email systems.",
          scope: "Backend & data",
        },
        {
          title: "Workflow review & structuring",
          description:
            "Before writing code, we review how work happens today: where steps are repeated, where information drops between teams, and what should be simplified even outside software.",
          scope: "Operations",
        },
        {
          title: "System rescue & maintenance",
          description:
            "We take unfinished projects, slow applications, or critical spreadsheets to stabilize, document, and move them onto a maintainable foundation.",
          scope: "Maintenance",
        },
      ],
    },
    problem: {
      eyebrow: "Common scenarios",
      title: "Concrete problems we regularly solve.",
      description:
        "Everyday situations in active businesses that need their operations to stop relying on quick workarounds.",
      items: [
        {
          title: "Orders, stock, or cash split across Excel and chat",
          description:
            "We bring records into a single system with clear change history and reliable daily reconciliation.",
        },
        {
          title: "Field teams without a mobile tool",
          description:
            "We build straightforward mobile apps to log visits, deliveries, photos, or signatures on the spot.",
        },
        {
          title: "Systems nobody dares to modify",
          description:
            "We audit code and databases, fix critical issues, and establish a clean setup so changes can ship safely.",
        },
        {
          title: "Teams working out of sync",
          description:
            "We map the full lifecycle of an order or request to define clear ownership, statuses, and automated notifications.",
        },
      ],
    },
    process: {
      eyebrow: "How we work",
      title: "Straightforward: discovery, clear proposal, weekly builds.",
      description:
        "No opaque contracts or months in the dark. Each stage produces working deliverables you can inspect and test.",
      steps: [
        {
          title: "Initial technical call",
          description:
            "You walk us through what you want to build or fix. We review current workflows, existing tools, and priorities.",
          output: "Initial assessment",
        },
        {
          title: "Scope & proposal",
          description:
            "We send a clear document outlining what is included, what is out of scope, data design, timeline, and cost.",
          output: "Staged proposal",
        },
        {
          title: "Visible development",
          description:
            "We ship weekly updates to a staging environment so your team validates screens and flows on working software.",
          output: "Staging builds",
        },
        {
          title: "Production rollout",
          description:
            "We configure deployment, backups, and access. The code stays in your repository with practical documentation.",
          output: "Code & docs",
        },
      ],
    },
    technology: {
      eyebrow: "Technology",
      title: "Standard technology, built to last.",
      description:
        "We choose tools based on each project's needs and budget, prioritizing stability, straightforward maintenance, and room to grow.",
      capabilities: [
        {
          title: "Web & mobile applications",
          description:
            "Fast, clear interfaces for desktop and mobile, built for daily use by your team or customers.",
        },
        {
          title: "Integrations & data",
          description:
            "Clean connections with external services, consistent data models, and dependable reporting.",
        },
        {
          title: "Security & continuity",
          description:
            "Role-based access control, separated testing and production environments, and scheduled backups.",
        },
        {
          title: "Right-sized infrastructure",
          description:
            "Deployment on cloud or client-owned infrastructure depending on usage volume and company policies.",
        },
      ],
      executionEyebrow: "In practice",
      executionTitle: "Included in every delivery",
      executionDescription:
        "Core commitments present in every project we build.",
      signals: [
        { label: "Code ownership", detail: "Source code and version history stay under your account" },
        { label: "Pre-release review", detail: "Every update is tested in a separate environment before launch" },
        { label: "Role permissions", detail: "Access tailored to each team member's responsibilities" },
        { label: "Handover documentation", detail: "Clear guides to run and maintain the system without lock-in" },
      ],
    },
    whyVentrion: {
      eyebrow: "How we operate",
      title: "You speak directly with the people designing and coding.",
      description:
        "No sales reps or handoff layers. The engineers on the first call are the ones designing the architecture and writing the code.",
      items: [
        {
          title: "Honest scope",
          description:
            "If fixing a workflow or configuring an existing tool makes more sense than custom code, we will tell you.",
        },
        {
          title: "No artificial lock-in",
          description:
            "We do not hold onto domains, databases, or repositories. Everything stays under your company's ownership from day one.",
        },
        {
          title: "Direct communication",
          description:
            "Clear progress updates, grounded timelines, and early heads-up whenever a technical risk appears.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Tell us what you need to build or fix.",
      description:
        "Whether it is a new application, an existing system that needs work, or an internal process that keeps stalling, send us a note.",
      directLabel: "Response",
      responseSla: "Within 1 business day.",
      emailLabel: "Email",
      emailValue: "contacto@ventrionlab.cl",
      locationLabel: "Location",
      locationValue: "Santiago, Chile · Remote across LATAM & US",
      scheduleLabel: "Hours",
      scheduleValue: "Monday to Friday, 09:00 – 18:00 CLT",
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailFieldLabel: "Email",
      emailFieldPlaceholder: "name@company.com",
      companyLabel: "Company (optional)",
      companyPlaceholder: "Company name",
      messageLabel: "Message",
      messagePlaceholder:
        "Briefly share what you want to build, fix, or organize.",
      submitIdle: "Send message",
      submitLoading: "Sending...",
      toastSuccessTitle: "Message sent",
      toastSuccessDescription:
        "We will review it and reply within 1 business day.",
      toastErrorTitle: "Could not send message",
      toastErrorFallback:
        "Please try again or write directly to contacto@ventrionlab.cl.",
      validationName: "Please enter your name (at least 2 characters).",
      validationEmail: "Please enter a valid email address.",
      validationMessage: "Please share a bit more context (at least 10 characters).",
    },
    footer: {
      company: "Studio",
      sections: "Sections",
      legal: "Legal",
      about: "About",
      philosophy: "Philosophy",
      useCases: "Use cases",
      build: "What we do",
      problem: "Common scenarios",
      process: "How we work",
      technology: "Technology",
      privacy: "Privacy",
      terms: "Terms",
      legalNotice: "Legal notice",
      description:
        "Web and mobile software development, architecture, and workflow engineering from Santiago, Chile.",
      rights: "© 2026 Ventrion Lab. All rights reserved.",
    },
  },
}

export function getLandingDictionary(locale: Locale) {
  return landingDictionaries[locale]
}
