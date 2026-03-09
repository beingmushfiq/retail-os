# Blast OS Theme System

This project features a comprehensive, multi-themed UI redesign supporting Light and Dark modes across all storefronts and the admin dashboard.

## Architecture

The theme system is built on **React Context** and **Tailwind CSS v4**'s advanced CSS variable system.

### Key Components

- **`ThemeProvider.jsx`**: Manages the `theme` state (`light` | `dark`), persists it to `localStorage`, and toggles the `.dark` class on the root element.
- **`ThemeContext.jsx`**: Provides `theme` and `toggleTheme()` to all downstream components.
- **`index.css`**: Defines the theme tokens using CSS variables within `@theme` blocks.

## Storefront Themes

Each storefront template uses a unique aesthetic mapped to standardized HSL tokens (`--background`, `--foreground`, `--primary`, etc.):

1.  **Electronics (Cyber)**: High-tech with neon cyan/purple accents. Glassmorphism panels.
2.  **Fashion (Editorial)**: Elegant cream/rose palettes in light mode, charcoal in dark mode. Playfair Display typography.
3.  **Minimal (Pure)**: Stark black-on-white or white-on-black high-contrast design. Bold, uppercase typography.

## Usage in Components

Use the `useTheme` hook to access the current state:

```jsx
import { useTheme } from '../context/ThemeContext';

const MyComponent = () => {
    const { theme, toggleTheme } = useTheme();
    return (
        <button onClick={toggleTheme}>
            Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>
    );
};
```

Apply theme-aware styles using Tailwind classes:

```html
<div className="bg-background text-foreground border-primary">
    <!-- Content adapts automatically -->
</div>
```

---
*Blast OS UI Team*
