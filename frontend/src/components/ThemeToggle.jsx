import { useEffect, useState } from "react";

// ⚠️ IMPORTANT: These themes MUST exactly match the @plugin declaration in index.css
// Currently registered: lofi --default, corporate, dark --prefersdark, nord
const THEMES = [
  // ── Light Themes ──────────────────────────────────────────
  { name: "lofi",      label: "Lofi",      group: "Light", swatch: "#ffffff" },
  { name: "corporate", label: "Corporate", group: "Light", swatch: "#e8f0fe" },
  // ── Dark Themes ───────────────────────────────────────────
  { name: "dark",      label: "Dark",      group: "Dark",  swatch: "#1d232a" },
  { name: "nord",      label: "Nord",      group: "Dark",  swatch: "#2e3440" },
];

const VALID_THEME_NAMES = new Set(THEMES.map((t) => t.name));
const DEFAULT_THEME = "lofi";

/** Reads saved theme; falls back to DEFAULT_THEME if the value is no longer valid. */
function getSavedTheme() {
  const saved = localStorage.getItem("theme");
  return saved && VALID_THEME_NAMES.has(saved) ? saved : DEFAULT_THEME;
}

function ThemeToggle() {
  const [currentTheme, setCurrentTheme] = useState(getSavedTheme);
  const [isOpen, setIsOpen] = useState(false);

  // Apply saved theme on first mount
  useEffect(() => {
    const theme = getSavedTheme();
    setCurrentTheme(theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, []);

  // Handle theme selection
  const handleThemeChange = (themeName) => {
    if (!VALID_THEME_NAMES.has(themeName)) return; // guard: ignore unknown themes
    setCurrentTheme(themeName);
    localStorage.setItem("theme", themeName);
    document.documentElement.setAttribute("data-theme", themeName);
    setIsOpen(false);
  };

  const lightThemes = THEMES.filter((t) => t.group === "Light");
  const darkThemes  = THEMES.filter((t) => t.group === "Dark");

  const activeTheme = THEMES.find((t) => t.name === currentTheme);

  return (
    <div className="relative" onBlur={() => setTimeout(() => setIsOpen(false), 150)}>
      {/* Trigger button */}
      <button
        id="theme-toggle-btn"
        className="btn btn-ghost btn-sm gap-2"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Toggle theme"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        {/* Color swatch of active theme */}
        <span
          className="inline-block w-3 h-3 rounded-full border border-base-content/30"
          style={{ backgroundColor: activeTheme?.swatch }}
        />
        <span className="hidden md:inline text-xs font-medium">
          {activeTheme?.label ?? "Theme"}
        </span>
        <svg
          className={`w-3 h-3 opacity-60 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown panel */}
      {isOpen && (
        <ul
          role="listbox"
          aria-label="Select theme"
          className="absolute right-0 z-50 mt-1 w-52 rounded-box bg-base-100 shadow-lg border border-base-300 p-1.5 text-sm"
        >
          {/* ── Light ──────────────────────────── */}
          <li className="px-2 pt-1 pb-0.5 text-[10px] font-bold uppercase tracking-widest opacity-50 select-none">
            ☀️ Light
          </li>
          {lightThemes.map((theme) => (
            <li key={theme.name} role="option" aria-selected={currentTheme === theme.name}>
              <button
                id={`theme-option-${theme.name}`}
                className={`w-full flex items-center gap-2.5 px-2 py-1.5 rounded-lg cursor-pointer text-left transition-colors duration-150
                  ${currentTheme === theme.name
                    ? "bg-primary text-primary-content font-semibold"
                    : "hover:bg-base-200"}`}
                onClick={() => handleThemeChange(theme.name)}
              >
                <span
                  className="w-4 h-4 rounded-full border border-base-content/20 flex-shrink-0"
                  style={{ backgroundColor: theme.swatch }}
                />
                {theme.label}
                {currentTheme === theme.name && (
                  <svg className="ml-auto w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>
            </li>
          ))}

          {/* ── Divider ────────────────────────── */}
          <li className="my-1 border-t border-base-300" role="separator" />

          {/* ── Dark ───────────────────────────── */}
          <li className="px-2 pt-0.5 pb-0.5 text-[10px] font-bold uppercase tracking-widest opacity-50 select-none">
            🌙 Dark
          </li>
          {darkThemes.map((theme) => (
            <li key={theme.name} role="option" aria-selected={currentTheme === theme.name}>
              <button
                id={`theme-option-${theme.name}`}
                className={`w-full flex items-center gap-2.5 px-2 py-1.5 rounded-lg cursor-pointer text-left transition-colors duration-150
                  ${currentTheme === theme.name
                    ? "bg-primary text-primary-content font-semibold"
                    : "hover:bg-base-200"}`}
                onClick={() => handleThemeChange(theme.name)}
              >
                <span
                  className="w-4 h-4 rounded-full border border-base-content/20 flex-shrink-0"
                  style={{ backgroundColor: theme.swatch }}
                />
                {theme.label}
                {currentTheme === theme.name && (
                  <svg className="ml-auto w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ThemeToggle;

