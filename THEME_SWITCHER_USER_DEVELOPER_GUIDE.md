# 🎨 Theme Switcher - User & Developer Guide

## 👤 FOR END USERS

### How to Use the Theme Switcher

1. **Locate the Theme Button**
   - Look in the top-right corner of the navbar (next to Logout)
   - You'll see a **palette icon (🎨)** with the label "Theme"

2. **Open the Theme Menu**
   - Click the palette icon to open the dropdown menu
   - Two theme options will appear:
     - **Lofi** - Clean, minimal design with neutral colors
     - **Corporate** - Professional design with structured layout and blue accents

3. **Select Your Theme**
   - Click on either "Lofi" or "Corporate" to apply it
   - The theme changes **instantly** - no page reload needed!

4. **Your Theme is Saved**
   - Your choice is automatically saved to your browser
   - When you return to BuildFlow, your theme preference will be restored

### Visual Differences

| Lofi | Corporate |
|------|-----------|
| Minimal, clean aesthetic | Professional, structured |
| Black buttons and accents | Blue buttons and accents |
| Neutral color palette | Organized with clear hierarchy |
| Best for: Simple, focused work | Best for: Formal presentations |

---

## 👨‍💻 FOR DEVELOPERS

### File Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── ThemeToggle.jsx        ← Theme switcher component
│   │   └── Layout.jsx             ← Navbar with ThemeToggle integrated
│   ├── main.jsx                   ← Theme initialization
│   └── pages/
│       ├── Login.jsx
│       ├── Dashboard.jsx
│       └── ... (other pages)
├── index.html                     ← Default data-theme="lofi"
└── tailwind.config.js             ← DaisyUI configured
```

### Component: ThemeToggle.jsx

```javascript
// Location: src/components/ThemeToggle.jsx
// Purpose: Dropdown menu for selecting between themes

import { useEffect, useState } from "react";

const THEMES = ["lofi", "corporate"];  // Add more themes here!
const DEFAULT_THEME = "lofi";

// Key Functions:
// - Loads theme from localStorage on component mount
// - Updates document.documentElement.setAttribute("data-theme", theme)
// - Saves selection to localStorage for persistence
// - Provides instant UI updates without page reload
```

### Integration Points

#### 1. In Layout.jsx
```javascript
import ThemeToggle from "./ThemeToggle";

// Inside navbar's RIGHT section:
<div className="flex items-center gap-3">
  <ThemeToggle />
  {/* Other navbar items */}
</div>
```

#### 2. In main.jsx
```javascript
// Runs before React renders to prevent theme flash
const initializeTheme = () => {
  const savedTheme = localStorage.getItem("theme") || "lofi";
  document.documentElement.setAttribute("data-theme", savedTheme);
};

initializeTheme();
```

### How Theme Persistence Works

```
User Action: Select "corporate"
    ↓
ThemeToggle.jsx: handleThemeChange() 
    ↓
localStorage.setItem("theme", "corporate")
    ↓
document.documentElement.setAttribute("data-theme", "corporate")
    ↓
DaisyUI CSS applies corporate theme colors
    ↓
Page refresh or new session
    ↓
main.jsx: initializeTheme() 
    ↓
localStorage.getItem("theme") → Returns "corporate"
    ↓
DaisyUI CSS applies corporate theme automatically
```

### Adding New Themes

1. **Edit `ThemeToggle.jsx`**:
   ```javascript
   const THEMES = ["lofi", "corporate", "cyberpunk", "dracula", "nord", "dark"];
   ```

2. **Component automatically generates radio buttons** for each theme!

3. **Test the new theme**:
   - Select it from the dropdown
   - Verify UI colors change appropriately
   - Refresh page to confirm persistence

**Available DaisyUI Themes**: https://daisyui.com/docs/themes/

### Data Flow Diagram

```
┌─────────────────────────────────────────────────────────┐
│                     ThemeToggle.jsx                      │
│  ┌────────────────────────────────────────────────────┐ │
│  │ THEMES = ["lofi", "corporate"]                     │ │
│  │ DEFAULT_THEME = "lofi"                             │ │
│  │                                                     │ │
│  │ useEffect:                                          │ │
│  │  - Load savedTheme from localStorage               │ │
│  │  - Apply to document.documentElement                │ │
│  │                                                     │ │
│  │ handleThemeChange:                                  │ │
│  │  - Save to localStorage                             │ │
│  │  - Apply to document.documentElement                │ │
│  │  - Update UI state                                  │ │
│  └────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
          ↓                                  ↓
    ┌─────────────┐                  ┌─────────────────┐
    │ localStorage│                  │DaisyUI CSS Rules│
    └─────────────┘                  └─────────────────┘
          ↓                                  ↓
    ┌──────────────────────────────────────────────────┐
    │  HTML Element: <html data-theme="corporate">   │
    └──────────────────────────────────────────────────┘
```

### Testing Checklist

- [ ] Theme toggle button visible in navbar on all protected pages
- [ ] Lofi theme applies correctly
- [ ] Corporate theme applies correctly
- [ ] Themes switch instantly without page reload
- [ ] Theme persists after page refresh
- [ ] Theme persists across browser sessions
- [ ] Dropdown is keyboard accessible
- [ ] Works on mobile/responsive
- [ ] No console errors

### Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Theme not persisting | Check localStorage is enabled in browser |
| Theme doesn't apply | Verify `data-theme` attribute on `<html>` element |
| Dropdown not working | Ensure DaisyUI is properly configured in tailwind.config.js |
| Flash of wrong theme | Verify initializeTheme() in main.jsx runs before render |

### Performance Notes

- **Theme switching**: O(1) - instant, no re-renders of other components
- **Storage**: ~20-30 bytes in localStorage (minimal impact)
- **Bundle size**: ~2KB for ThemeToggle.jsx (negligible)
- **Runtime**: ~1-2ms to apply theme on startup

### Future Enhancements

1. **Theme Transition Animation**
   ```css
   html {
     transition: background-color 0.3s ease;
   }
   ```

2. **System Preference Detection**
   ```javascript
   const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
   ```

3. **Theme Sync Across Tabs**
   ```javascript
   window.addEventListener('storage', (e) => {
     if (e.key === 'theme') {
       // Update theme in all tabs
     }
   });
   ```

4. **Time-Based Theme**
   ```javascript
   // Auto-switch theme based on time of day
   ```

---

## 📚 Resources

- **DaisyUI Documentation**: https://daisyui.com/
- **DaisyUI Themes**: https://daisyui.com/docs/themes/
- **Tailwind CSS**: https://tailwindcss.com/
- **React Hooks**: https://react.dev/reference/react/hooks

---

## 📞 Support

For questions or issues:
1. Check the test results in `THEME_SWITCHER_TEST_RESULTS.md`
2. Review the implementation in `THEME_SWITCHER_IMPLEMENTATION.md`
3. Check component code in `src/components/ThemeToggle.jsx`

---

**Happy theming! 🎨**
