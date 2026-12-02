import { StrictMode } from "react";
import { BrowserRouter } from "react-router-dom";
import { createRoot } from "react-dom/client";
import "./Index.css";
import App from "./App";
import { ClerkProvider } from "@clerk/react";
import { frFR } from "@clerk/localizations";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ClerkProvider localization={frFR} publishableKey={PUBLISHABLE_KEY} signInUrl="/login" signUpUrl="/sign-in">
      <App />
    </ClerkProvider>
  </BrowserRouter>,
);
