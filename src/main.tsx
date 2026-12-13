import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CssBaseline, ThemeProvider } from "@mui/material";
import App from "./App";
import AuthProvider from "./context/AuthContext";
import TrackedProvider from "./context/TrackedContext";
import theme from "./theme";
import { I18nProvider } from "./i18n/I18nContext";
import "./components/styles/index.css";

const root = ReactDOM.createRoot(document.getElementById("root")!);

root.render(
  <I18nProvider>
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <BrowserRouter>
      <AuthProvider>
        <TrackedProvider>
          <App />
        </TrackedProvider>
      </AuthProvider>
    </BrowserRouter>
  </ThemeProvider>
  </I18nProvider>
);
