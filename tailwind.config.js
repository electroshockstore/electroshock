// tailwind.config.js - Sistema de Diseño Coherente + OPTIMIZADO

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  // OPTIMIZACIÓN: Purge agresivo en producción.
  // Solo utilities REALES de Tailwind que deben sobrevivir al purge aunque
  // el escaneo las pase por alto. Las clases `*-enter` / `animate-*` custom
  // viven como CSS plano en styles/index.css (el safelist no las afecta).
  safelist: [
    // Skeletons/loaders: animación crítica de carga
    'animate-pulse',
  ],
  theme: {
    extend: {
      // Tipografía coherente
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        // Fase A cyberpunk: mono para datos fríos (precios, SKU, specs, timers)
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
        // Migración Tailwind de `.landing-mono` (styles legacy): Roboto Mono
        // para eyebrows/labels del landing (fuente cargada en index.html).
        landing: ["'Roboto Mono'", 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },

      fontSize: {
        'display': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'h1': ['2.5rem', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '600' }],
        'h2': ['2rem', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '600' }],
        'h3': ['1.5rem', { lineHeight: '1.4', letterSpacing: '0', fontWeight: '500' }],
        'body': ['1rem', { lineHeight: '1.6', letterSpacing: '0', fontWeight: '400' }],
        'caption': ['0.875rem', { lineHeight: '1.5', letterSpacing: '0.01em', fontWeight: '400' }],
        'small': ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.02em', fontWeight: '400' }],
        // Fluid typography
        'fluid-hero': 'clamp(2rem, 5vw + 0.5rem, 4.5rem)',
        'fluid-xl': 'clamp(1.5rem, 4vw + 0.5rem, 3rem)',
        'fluid-lg': 'clamp(1.25rem, 3vw + 0.5rem, 2rem)',
      },
      
      // Espaciado coherente basado en múltiplos de 4
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      
      // Scales personalizadas
      scale: {
        '85': '0.85',
        '92': '0.92',
        '105': '1.05',
        '110': '1.10',
        '115': '1.15',
        '120': '1.20',
      },
      
      // Bordes redondeados - Estilo Apple High-Round
      borderRadius: {
        'xs': '0.25rem',    // 4px
        'sm': '0.5rem',     // 8px
        'md': '0.75rem',    // 12px
        'lg': '1rem',       // 16px - Cards pequeñas
        'xl': '1.25rem',    // 20px - Cards de producto, Sidebar (Nivel I)
        '2xl': '1.5rem',    // 24px - Dashboard Cards grandes (Nivel I+)
        '3xl': '2rem',      // 32px
        'full': '9999px',   // Píldora total - Botones, Filtros, Inputs (Nivel II)
      },
      
      // Sistema de sombras - Estilo Apple (elevación fuerte)
      boxShadow: {
        // Sombras Apple High-Round
        'card': '0 8px 20px rgba(0, 0, 0, 0.1)',            // Cards en reposo - más fuerte
        'card-hover': '0 12px 30px rgba(0, 0, 0, 0.15)',    // Cards hover - elevación clara
        'button': '0 4px 12px rgba(37, 99, 235, 0.25)',     // Botones primarios
        'button-hover': '0 6px 16px rgba(37, 99, 235, 0.35)', // Botones hover
        'widget': '0 10px 25px rgba(0, 0, 0, 0.12)',        // Dashboard widgets
        'widget-hover': '0 15px 35px rgba(0, 0, 0, 0.18)',  // Dashboard widgets hover
        
        // Sombras legacy (mantener compatibilidad)
        'float-sm': '0 4px 12px rgba(0, 0, 0, 0.08)',
        'float': '0 8px 24px rgba(0, 0, 0, 0.12)',
        'float-lg': '0 16px 40px rgba(0, 0, 0, 0.16)',
        'float-xl': '0 24px 64px rgba(0, 0, 0, 0.20)',
        'inner-soft': 'inset 0 2px 4px rgba(0, 0, 0, 0.08)',
        'glow': '0 0 20px rgba(0, 122, 255, 0.3)',
        'glow-lg': '0 0 40px rgba(0, 122, 255, 0.4)',
      },
      
      // Gradientes personalizados
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #003B99 0%, #7D2FE6 50%, #E82387 100%)',
        'gradient-brand-hover': 'linear-gradient(135deg, #002B79 0%, #6D1FD6 50%, #D81377 100%)',
      },
      
      // Paleta de colores coherente
      colors: {
        // Colores de superficie más contrastantes
        surface: {
          25: '#FDFDFD',   // Blanco casi puro para cards
          50: '#F8F9FA',   // Fondo principal más claro
          100: '#F1F3F4',  // Fondo secundario
          200: '#E8EAED',  // Bordes suaves
          300: '#DADCE0',  // Separadores
          400: '#BDC1C6',  // Elementos deshabilitados
          500: '#9AA0A6',  // Texto secundario
          600: '#80868B',  // Texto terciario
          700: '#5F6368',  // Texto principal
          800: '#3C4043',  // Texto enfático
          900: '#202124',  // Texto máximo contraste
        },
        
        // Fondo más oscuro para mejor contraste
        background: {
          primary: '#F0F2F5',    // Fondo principal más oscuro
          secondary: '#E4E6EA',  // Fondo secundario
          tertiary: '#FFFFFF',   // Fondo de cards
        },
        
        // Color primario (azul sistema)
        primary: {
          50: '#EBF8FF',
          100: '#BEE3F8',
          200: '#90CDF4',
          300: '#63B3ED',
          400: '#4299E1',
          500: '#007AFF',  // Color principal
          600: '#0056CC',
          700: '#2C5282',
          800: '#2A4365',
          900: '#1A365D',
        },
        
        // Fase A cyberpunk: paleta cerrada (fondo + superficie + 2 acentos)
        // Lima canónica #c8f519 (la de FlashSale/logo): un solo lima en todo el sistema
        cyber: {
          bg: '#0A0A0F',
          surface: '#121218',
          line: 'rgba(255, 255, 255, 0.08)',
          cyan: '#00E5FF',
          lime: '#c8f519',
        },

        // Colores semánticos
        success: {
          50: '#F0FDF4',
          500: '#34C759',
          600: '#16A34A',
        },
        warning: {
          50: '#FFFBEB',
          500: '#FF9500',
          600: '#D97706',
        },
        error: {
          50: '#FEF2F2',
          500: '#FF3B30',
          600: '#DC2626',
        },
      },
      // Animaciones coherentes y premium
      animation: {
        'float': 'float 6s var(--ease-in-out-soft) infinite',
        'fadeIn': 'fadeIn 0.3s var(--ease-out-expo)',
        'slideIn': 'slideIn 0.4s var(--ease-out-expo)',
        'slide-up': 'slideUp 0.3s var(--ease-out-expo)',
        'scale-in': 'scaleIn 0.2s var(--ease-out-expo)',
        // Migración Tailwind de `.category-image-reveal` (styles legacy).
        // (No usar arbitrary `animate-[...]`: el parser v3 no acepta `ms`
        // ni decimales en la duración de animaciones arbitrary.)
        'category-fade-in': 'category-fade-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        // Migración Tailwind de transiciones de entrada (styles legacy).
        // Patrón: `animate-x` + `motion-reduce:animate-none`.
        'bot-enter': 'headerBotEnter 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) 0.8s backwards',
        'search-enter': 'searchResultsEnter 0.2s ease-out',
        'modal-enter': 'modalScaleEnter 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'page-enter': 'pageTransition 0.25s ease-out',
        'card-enter': 'productCardReveal 0.4s ease-out backwards',
        'pulse-dot': 'pulse-dot 2s infinite',
        'badge-pulse': 'hero-badge-pulse 1.5s ease-in-out infinite',
        'marker-glow': 'marker-glow 2s ease-in-out infinite',
        'drift': 'drift 18s ease-in-out infinite',
        'drift-reverse': 'drift 22s ease-in-out infinite reverse',
        // Migración Tailwind del icono 3D de Puntos de Retiro (styles legacy).
        'icon-spin': 'hero-icon-spin 14s linear infinite',
        'icon-spin-rev': 'hero-icon-spin 22s linear infinite reverse',
        'icon-float-1': 'hero-icon-float 4s ease-in-out infinite',
        'icon-float-2': 'hero-icon-float 5s ease-in-out infinite 0.6s',
        'icon-float-3': 'hero-icon-float 4.6s ease-in-out infinite 0.3s',
        'icon-float-4': 'hero-icon-float 5.4s ease-in-out infinite 0.9s',
        'question-bounce': 'hero-question-bounce 1.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        // Migración Tailwind de `.category-image-reveal` (styles legacy).
        // Se usa vía `animate-category-fade-in`.
        'category-fade-in': {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-10px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        // Migración Tailwind de transiciones de entrada (styles legacy).
        headerBotEnter: {
          from: { opacity: '0', transform: 'translateY(-10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        searchResultsEnter: {
          from: { opacity: '0', transform: 'translateY(-10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        modalScaleEnter: {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        pageTransition: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        productCardReveal: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(1.1)' },
        },
        'hero-badge-pulse': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.2', transform: 'scale(0.8)' },
        },
        // Contenido del keyframe `pulse` default de Tailwind, con nombre
        // propio para no depender de que `animate-pulse` siga en uso.
        'marker-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        // Versión efectiva (última en cascada) de los 3 `@keyframes drift`
        // duplicados del legacy.
        drift: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -20px) scale(1.05)' },
          '66%': { transform: 'translate(-20px, 15px) scale(0.97)' },
        },
        // Migración Tailwind del icono 3D de Puntos de Retiro (styles legacy).
        'hero-icon-spin': {
          to: { transform: 'translate(-50%, -50%) rotate(360deg)' },
        },
        'hero-icon-float': {
          '0%, 100%': { transform: 'translateY(0)', opacity: '0.45' },
          '50%': { transform: 'translateY(-8px)', opacity: '1' },
        },
        'hero-question-bounce': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '25%': { transform: 'translateY(-8px) rotate(-3deg)' },
          '50%': { transform: 'translateY(0) rotate(0deg)' },
          '75%': { transform: 'translateY(-4px) rotate(3deg)' },
        },
      },
      
      // Transiciones coherentes - Sistema de Diseño
      transitionDuration: {
        'fast': '200ms',      // Transiciones rápidas (hover, focus)
        'normal': '300ms',    // Transiciones normales (cards, modales)
        'slow': '500ms',      // Transiciones lentas (animaciones complejas)
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'bounce': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        // Migración Tailwind de `.cubic-bezier-smooth` (styles legacy).
        // (No usar `ease-[cubic-bezier(...)]`: el parser v3 no acepta
        // paréntesis en arbitrary de `ease-*`.)
        'emphasized': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      
      // Backdrop blur coherente
      backdropBlur: {
        'soft': '8px',
        'medium': '16px',
        'strong': '24px',
      },
    },
  },
  darkMode: "class",
  plugins: [
    function({ addBase, addUtilities, addVariant }) {
      // Gate de performance: `.perf-low &` / `.is-low-end &` (clases que
      // pone usePerformanceOptimization en <html>). Migración Tailwind del
      // sistema mi-press/mi-lift (antes CSS plano en styles/index.css).
      // Uso: `perf-low:transition-none`, `perf-low:transform-none`.
      addVariant('perf-low', ['.perf-low &', '.is-low-end &']);
      // Tema claro brutalista de Puntos de Retiro (`.pr-light` en el wrapper
      // de la página). Migración Tailwind de los overrides `.pr-light x`.
      // Uso: `bg-[...] pr-light:bg-[...]` (default oscuro + variante clara).
      addVariant('pr-light', ['.pr-light &']);
      addBase({
        // Reset y base coherente
        '*': {
          'box-sizing': 'border-box',
        },
        'html': {
          'scroll-behavior': 'smooth',
          // ⚡ OPTIMIZACIÓN: Scroll más suave y natural
          'scroll-padding-top': '0px',
        },
        'body': {
          'font-family': 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          'font-feature-settings': '"cv02", "cv03", "cv04", "cv11"',
          'color': '#212121',
          'background-color': '#FAFAFA',
          // ⚡ OPTIMIZACIÓN: Mejor rendering de scroll
          '-webkit-font-smoothing': 'antialiased',
          '-moz-osx-font-smoothing': 'grayscale',
        },
        
        // ⚡ OPTIMIZACIÓN: Scrollbar personalizada más suave
        '::-webkit-scrollbar': {
          width: '8px',
          height: '8px',
        },
        '::-webkit-scrollbar-track': {
          backgroundColor: 'transparent',
        },
        '::-webkit-scrollbar-thumb': {
          backgroundColor: '#D1D5DB',
          borderRadius: '4px',
          transition: 'background-color 0.2s ease',
        },
        '::-webkit-scrollbar-thumb:hover': {
          backgroundColor: '#9CA3AF',
        },
        
        // ⚡ OPTIMIZACIÓN: Smooth scroll para Firefox
        '*': {
          'scrollbar-width': 'thin',
          'scrollbar-color': '#D1D5DB transparent',
        },
      });
      
      addUtilities({
        // ===== SISTEMA DE DISEÑO APPLE HIGH-ROUND =====

        '.pill': {
          'display': 'inline-flex',
          'align-items': 'center',
          'gap': '0.375rem',
          'border-radius': '9999px',
          'font-weight': '700',
          'white-space': 'nowrap',
          'box-shadow': 'inset 0 1px 0 rgba(255,255,255,0.25)',
        },

        '.pill-gradient': {
          'background': 'linear-gradient(135deg, #003B99 0%, #7D2FE6 50%, #E82387 100%)',
          'color': '#ffffff',
          'box-shadow': '0 8px 20px -6px rgba(125,47,230,0.5), inset 0 1px 0 rgba(255,255,255,0.35)',
        },

        '.pill-lime': {
          'background-color': '#c8f519',
          'color': '#09090d',
          'box-shadow': '0 4px 14px -4px rgba(200,245,25,0.5), inset 0 1px 0 rgba(255,255,255,0.4)',
        },

        '.glass': {
          'background-color': 'rgba(255,255,255,0.72)',
          'backdrop-filter': 'blur(16px)',
          '-webkit-backdrop-filter': 'blur(16px)',
          'border': '1px solid rgba(255,255,255,0.65)',
          'box-shadow': '0 12px 32px -12px rgba(15,23,42,0.18), inset 0 1px 0 rgba(255,255,255,0.8)',
        },

        '.tnum': {
          'font-variant-numeric': 'tabular-nums',
        },
        
        // Card estándar - Estilo Apple
        '.design-card': {
          'background-color': '#FFFFFF',
          'border': 'none',
          'border-radius': '1.25rem',  // 20px - Alto redondeo
          'box-shadow': '0 8px 20px rgba(0, 0, 0, 0.1)',
          'padding': '1.25rem',        // 20px - Espaciado generoso
          'transition': 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
        },
        
        '.design-card:hover': {
          'box-shadow': '0 12px 30px rgba(0, 0, 0, 0.15)',
          'transform': 'translateY(-3px)',
        },
        
        // Widget de Dashboard - Redondeo extra alto
        '.design-widget': {
          'background-color': '#FFFFFF',
          'border': 'none',
          'border-radius': '1.5rem',   // 24px - Widgets grandes
          'box-shadow': '0 10px 25px rgba(0, 0, 0, 0.12)',
          'padding': '1.5rem',         // 24px
          'transition': 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
        },
        
        '.design-widget:hover': {
          'box-shadow': '0 15px 35px rgba(0, 0, 0, 0.18)',
          'transform': 'translateY(-3px)',
        },
        
        // Componentes base flotantes (legacy - mantener compatibilidad)
        '.card-float': {
          'background-color': '#FFFFFF',
          'border': '1px solid rgba(218, 220, 224, 0.6)',
          'border-radius': '1.5rem',
          'box-shadow': '0 8px 24px rgba(0, 0, 0, 0.12), 0 4px 8px rgba(0, 0, 0, 0.08)',
        },
        
        '.card-float-hover': {
          'transition': 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        },
        
        '.card-float-hover:hover': {
          'transform': 'translateY(-4px)',
          'box-shadow': '0 16px 40px rgba(0, 0, 0, 0.16), 0 8px 16px rgba(0, 0, 0, 0.12)',
        },
        
        '.glass-surface': {
          'background-color': 'rgba(255, 255, 255, 0.95)',
          'backdrop-filter': 'blur(20px)',
          'border': '1px solid rgba(218, 220, 224, 0.8)',
        },
        
        '.text-hierarchy-1': {
          'font-size': '2.5rem',
          'line-height': '1.2',
          'font-weight': '600',
          'letter-spacing': '-0.01em',
          'color': '#212121',
        },
        
        '.text-hierarchy-2': {
          'font-size': '2rem',
          'line-height': '1.3',
          'font-weight': '600',
          'letter-spacing': '-0.01em',
          'color': '#212121',
        },
        
        '.text-hierarchy-3': {
          'font-size': '1.5rem',
          'line-height': '1.4',
          'font-weight': '500',
          'color': '#424242',
        },
        
        '.text-body': {
          'font-size': '1rem',
          'line-height': '1.6',
          'color': '#616161',
        },
        
        '.text-caption': {
          'font-size': '0.875rem',
          'line-height': '1.5',
          'color': '#757575',
        },
        
        // ===== SISTEMA DE TÍTULOS COMPLETO =====
        
        // H1 - Títulos principales con gradiente (ej: "Gestión de Stock", "Movimientos")
        '.title-h1': {
          'font-size': '2.5rem',
          'line-height': '1.2',
          'font-weight': '700',
          'letter-spacing': '-0.01em',
          'background': 'linear-gradient(135deg, #003B99 0%, #7D2FE6 50%, #E82387 100%)',
          'background-clip': 'text',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'color': 'transparent',
        },
        
        // H2 - Subtítulos importantes (ej: "Historial de Movimientos", "Total Productos")
        '.title-h2': {
          'font-size': '1.75rem',
          'line-height': '1.3',
          'font-weight': '600',
          'letter-spacing': '-0.01em',
          'color': '#1f2937',
        },
        
        // H3 - Secciones (ej: títulos de cards, secciones de tabla)
        '.title-h3': {
          'font-size': '1.25rem',
          'line-height': '1.4',
          'font-weight': '600',
          'letter-spacing': '0',
          'color': '#374151',
        },
        
        // H4 - Subsecciones menores
        '.title-h4': {
          'font-size': '1.125rem',
          'line-height': '1.5',
          'font-weight': '500',
          'letter-spacing': '0',
          'color': '#4b5563',
        },
        
        // ===== SISTEMA DE BOTONES APPLE HIGH-ROUND =====
        
        // Botón primario (acción principal) - Píldora total
        '.design-btn-primary': {
          'background-color': '#2563EB',  // blue-600
          'color': '#ffffff',
          'padding': '0.75rem 1.5rem',    // py-3 px-6 - Más generoso
          'border-radius': '9999px',      // Píldora total
          'font-weight': '600',
          'font-size': '0.875rem',
          'display': 'inline-flex',
          'align-items': 'center',
          'gap': '0.5rem',
          'box-shadow': '0 4px 12px rgba(37, 99, 235, 0.25)',
          'transition': 'all 200ms cubic-bezier(0.4, 0, 0.2, 1)',
          'border': 'none',
          'cursor': 'pointer',
        },
        
        '.design-btn-primary:hover': {
          'background-color': '#1D4ED8',  // blue-700
          'box-shadow': '0 6px 16px rgba(37, 99, 235, 0.35)',
          'transform': 'translateY(-1px)',
        },
        
        // Botón secundario (acción secundaria) - Píldora total
        '.design-btn-secondary': {
          'background-color': '#FFFFFF',
          'color': '#374151',             // gray-700
          'padding': '0.75rem 1.5rem',
          'border-radius': '9999px',      // Píldora total
          'font-weight': '500',
          'font-size': '0.875rem',
          'display': 'inline-flex',
          'align-items': 'center',
          'gap': '0.5rem',
          'border': '1px solid #E5E7EB',  // gray-200
          'box-shadow': '0 2px 8px rgba(0, 0, 0, 0.06)',
          'transition': 'all 200ms cubic-bezier(0.4, 0, 0.2, 1)',
          'cursor': 'pointer',
        },
        
        '.design-btn-secondary:hover': {
          'background-color': '#F9FAFB',  // gray-50
          'box-shadow': '0 4px 12px rgba(0, 0, 0, 0.1)',
          'transform': 'translateY(-1px)',
        },
        
        // Botón deshabilitado - Píldora total
        '.design-btn-disabled': {
          'background-color': '#F3F4F6',  // gray-100
          'color': '#9CA3AF',             // gray-400
          'padding': '0.75rem 1.5rem',
          'border-radius': '9999px',      // Píldora total
          'font-weight': '600',
          'font-size': '0.875rem',
          'border': 'none',
          'cursor': 'not-allowed',
        },
        
        // ===== BOTONES CON GRADIENTE (LEGACY) =====
        
        // Botón principal con gradiente
        '.btn-primary': {
          'background': 'linear-gradient(135deg, #003B99 0%, #7D2FE6 50%, #E82387 100%)',
          'color': '#ffffff',
          'padding': '0.75rem 2rem',
          'border-radius': '1rem',
          'font-weight': '600',
          'font-size': '0.875rem',
          'display': 'inline-flex',
          'align-items': 'center',
          'gap': '0.5rem',
          'box-shadow': '0 4px 12px rgba(125, 47, 230, 0.3)',
          'transition': 'all 0.3s ease',
          'border': 'none',
          'cursor': 'pointer',
        },
        
        '.btn-primary:hover': {
          'background': 'linear-gradient(135deg, #002B79 0%, #6D1FD6 50%, #D81377 100%)',
          'transform': 'translateY(-2px)',
          'box-shadow': '0 8px 25px rgba(125, 47, 230, 0.4)',
        },
        
        // Botón secundario (legacy)
        '.btn-secondary': {
          'background': '#ffffff',
          'color': '#374151',
          'padding': '0.75rem 2rem',
          'border-radius': '1rem',
          'font-weight': '500',
          'font-size': '0.875rem',
          'display': 'inline-flex',
          'align-items': 'center',
          'gap': '0.5rem',
          'box-shadow': '0 2px 8px rgba(0, 0, 0, 0.1)',
          'border': '1px solid #e5e7eb',
          'transition': 'all 0.3s ease',
          'cursor': 'pointer',
        },
        
        '.btn-secondary:hover': {
          'background': '#f9fafb',
          'transform': 'translateY(-1px)',
          'box-shadow': '0 4px 12px rgba(0, 0, 0, 0.15)',
        },
        
        // ===== SISTEMA DE ICONOS CON GRADIENTE =====
        
        // Contenedor de icono con gradiente
        '.icon-gradient': {
          'width': '4rem',
          'height': '4rem',
          'background': 'linear-gradient(135deg, #003B99 0%, #7D2FE6 50%, #E82387 100%)',
          'border-radius': '1rem',
          'display': 'flex',
          'align-items': 'center',
          'justify-content': 'center',
          'box-shadow': '0 8px 24px rgba(125, 47, 230, 0.3)',
        },
        
        // Icono pequeño con gradiente
        '.icon-gradient-sm': {
          'width': '2.5rem',
          'height': '2.5rem',
          'background': 'linear-gradient(135deg, #003B99 0%, #7D2FE6 50%, #E82387 100%)',
          'border-radius': '0.75rem',
          'display': 'flex',
          'align-items': 'center',
          'justify-content': 'center',
          'box-shadow': '0 4px 12px rgba(125, 47, 230, 0.25)',
        },
        
        // ===== PASTILLAS DE ESTADO APPLE HIGH-ROUND =====
        
        // Disponible (verde profesional) - Píldora total
        '.design-badge-available': {
          'background-color': '#ECFDF5',  // emerald-50
          'color': '#047857',             // emerald-700
          'border': 'none',
          'padding': '0.5rem 1rem',
          'border-radius': '9999px',      // Píldora total
          'font-weight': '600',
          'font-size': '0.75rem',
          'display': 'inline-flex',
          'align-items': 'center',
          'gap': '0.375rem',
          'box-shadow': '0 2px 6px rgba(16, 185, 129, 0.15)',
        },
        
        // Stock Bajo (naranja corporativo) - Píldora total
        '.design-badge-low': {
          'background-color': '#FFF7ED',  // orange-50
          'color': '#C2410C',             // orange-700
          'border': 'none',
          'padding': '0.5rem 1rem',
          'border-radius': '9999px',      // Píldora total
          'font-weight': '600',
          'font-size': '0.75rem',
          'display': 'inline-flex',
          'align-items': 'center',
          'gap': '0.375rem',
          'box-shadow': '0 2px 6px rgba(249, 115, 22, 0.15)',
        },
        
        // Sin Stock (rojo suave) - Píldora total
        '.design-badge-out': {
          'background-color': '#FEF2F2',  // red-50
          'color': '#B91C1C',             // red-700
          'border': 'none',
          'padding': '0.5rem 1rem',
          'border-radius': '9999px',      // Píldora total
          'font-weight': '600',
          'font-size': '0.75rem',
          'display': 'inline-flex',
          'align-items': 'center',
          'gap': '0.375rem',
          'box-shadow': '0 2px 6px rgba(239, 68, 68, 0.15)',
        },
        
        // ===== ELEMENTOS DESTACADOS =====
        
        // Texto destacado con gradiente (para nombres importantes)
        '.text-highlight': {
          'background': 'linear-gradient(135deg, #003B99 0%, #7D2FE6 50%, #E82387 100%)',
          'background-clip': 'text',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'color': 'transparent',
          'font-weight': '600',
        },
        
        // Badge/chip con gradiente
        '.badge-gradient': {
          'background': 'linear-gradient(135deg, #003B99 0%, #7D2FE6 50%, #E82387 100%)',
          'color': '#ffffff',
          'padding': '0.25rem 0.75rem',
          'border-radius': '9999px',
          'font-size': '0.75rem',
          'font-weight': '500',
          'display': 'inline-flex',
          'align-items': 'center',
        },
        
        // Reducir animaciones si el usuario prefiere menos movimiento
        '@media (prefers-reduced-motion: reduce)': {
          '*': {
            'animation-duration': '0.01ms !important',
            'animation-iteration-count': '1 !important',
            'transition-duration': '0.01ms !important',
          },
        },
        
        // ===== FONDO CATÁLOGO REUTILIZABLE - TODO EN UNO =====
        // Incluye: Gradiente de fondo + Grid pattern + Mesh blobs decorativos
        // USADO EN: CatalogLayout.jsx (Catálogo), ManualMode/index.jsx (PC Builder)
        '.catalog-bg': {
          'position': 'relative',
          'background': 'linear-gradient(to bottom right, #eff6ff, #faf5ff, #fdf2f8)',
          'background-image': `
            linear-gradient(rgba(251,146,60,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(251,146,60,0.06) 1px, transparent 1px),
            linear-gradient(to bottom right, #eff6ff, #faf5ff, #fdf2f8)
          `,
          'background-size': '60px 60px, 60px 60px, 100% 100%',
          'overflow': 'clip',
        },
        
        // Mesh blob superior izquierdo (azul)
        '.catalog-bg::before': {
          'content': '""',
          'position': 'absolute',
          'top': '-40%',
          'left': '-5%',
          'width': '40%',
          'height': '40%',
          'background': 'radial-gradient(circle, rgba(191, 219, 254, 0.5) 0%, transparent 70%)',
          'filter': 'blur(60px)',
          'border-radius': '50%',
          'pointer-events': 'none',
          'z-index': '0',
        },
        
        // Mesh blob inferior derecho (púrpura)
        '.catalog-bg::after': {
          'content': '""',
          'position': 'absolute',
          'top': '20%',
          'right': '-5%',
          'width': '35%',
          'height': '35%',
          'background': 'radial-gradient(circle, rgba(233, 213, 255, 0.4) 0%, transparent 70%)',
          'filter': 'blur(60px)',
          'border-radius': '50%',
          'pointer-events': 'none',
          'z-index': '0',
        },
      });
    }
  ]
}
