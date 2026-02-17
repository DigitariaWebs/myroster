// lib/tokens/colors.ts
// Système de tokens sémantiques pour les couleurs
export const colorTokens = {
  // Couleurs primaires basées sur le bleu de la capture
  primary: {
    50: '#e6f0ff',
    100: '#b3d1ff',
    200: '#80b3ff',
    300: '#4d94ff',
    400: '#1a75ff',
    500: '#0066cc', // Bleu principal
    600: '#0052a3',
    700: '#003d7a',
    800: '#002952',
    900: '#001429',
  },
  
  // Couleurs sémantiques
  semantic: {
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },
  
  // Échelle de gris
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
    950: '#030712',
  }
};

// Tokens sémantiques pour une utilisation cohérente
export const semanticColors = {
  // Texte
  text: {
    primary: 'text-gray-900 dark:text-gray-50',
    secondary: 'text-gray-600 dark:text-gray-400',
    tertiary: 'text-gray-400 dark:text-gray-500',
    inverse: 'text-white dark:text-gray-900',
  },
  
  // Surfaces
  surface: {
    base: 'bg-white dark:bg-gray-950',
    raised: 'bg-gray-50 dark:bg-gray-900',
    overlay: 'bg-white/90 dark:bg-gray-950/90 backdrop-blur-sm',
  },
  
  // Bordures et séparateurs
  border: {
    default: 'border-gray-200 dark:border-gray-800',
    focus: 'ring-blue-500 dark:ring-blue-400',
  },
  divider: {
    default: 'divide-gray-200 dark:divide-gray-800',
  },
  
  // Statuts
  status: {
    success: 'bg-green-500 text-white',
    warning: 'bg-yellow-500 text-white',
    error: 'bg-red-500 text-white',
    info: 'bg-blue-500 text-white',
  },
  
  // Accent (basé sur le bleu)
  accent: {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    secondary: 'bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-950 dark:text-blue-300',
    ghost: 'text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-950',
  }
};