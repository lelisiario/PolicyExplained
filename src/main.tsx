import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import AuthProvider from "./context/AuthContext";
import TrackedProvider from "./context/TrackedContext";
import "./components/styles/index.css";

const root = ReactDOM.createRoot(document.getElementById("root")!);

root.render(
  <BrowserRouter>
    <AuthProvider>
      <TrackedProvider>
        <App />
      </TrackedProvider>
    </AuthProvider>
  </BrowserRouter>
);
