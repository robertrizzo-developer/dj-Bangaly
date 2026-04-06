import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "@fontsource-variable/cormorant-garamond"
import "@fontsource-variable/cormorant-garamond/wght-italic.css"
import "./index.css"
import App from "./App.tsx"
import { LanguageProvider } from "./i18n/LanguageProvider.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
)
