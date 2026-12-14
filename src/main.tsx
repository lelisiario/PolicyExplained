import { ReactNode, useMemo } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import rtlPlugin from "stylis-plugin-rtl";
import App from "./App";
import AuthProvider from "./context/AuthContext";
import TrackedProvider from "./context/TrackedContext";
import theme from "./theme";
import { I18nProvider, useI18n } from "./i18n/I18nContext";
import "./components/styles/index.css";

// Arabic reads right to left. MUI mirrors its own components when the theme
// direction is "rtl", and the stylis RTL plugin flips the left/right styles we
// wrote ourselves (like the colored edge on bill cards).
const ltrCache = createCache({ key: "mui" });
const rtlCache = createCache({ key: "muirtl", stylisPlugins: [rtlPlugin] });

function DirectionalTheme({ children }: { children: ReactNode }) {
  const { dir } = useI18n();
  const directionalTheme = useMemo(() => createTheme(theme, { direction: dir }), [dir]);
  return (
    <CacheProvider value={dir === "rtl" ? rtlCache : ltrCache}>
      <ThemeProvider theme={directionalTheme}>{children}</ThemeProvider>
    </CacheProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root")!);

root.render(
  <I18nProvider>
    <DirectionalTheme>
      <CssBaseline />
      <BrowserRouter>
        <AuthProvider>
          <TrackedProvider>
            <App />
          </TrackedProvider>
        </AuthProvider>
      </BrowserRouter>
    </DirectionalTheme>
  </I18nProvider>
);
