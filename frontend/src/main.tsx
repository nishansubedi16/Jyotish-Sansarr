import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import { AuthProvider } from "./store/AuthContext.tsx";
import { CartProvider } from "./store/CartContext.tsx";
import { PrefsProvider } from "./store/PrefsContext.tsx";
import { PremiumProvider } from "./store/PremiumContext.tsx";
import { UIProvider } from "./store/UIContext.tsx";
import "./styles/index.css";

// Order matters: Auth first, because Premium and UI need to know who is logged in.
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <PrefsProvider>
        <AuthProvider>
          <PremiumProvider>
            <CartProvider>
              <UIProvider>
                <App />
              </UIProvider>
            </CartProvider>
          </PremiumProvider>
        </AuthProvider>
      </PrefsProvider>
    </BrowserRouter>
  </StrictMode>,
);
