import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "@fontsource-variable/space-grotesk"
import "./index.css"
import App from "./App.tsx"
import { LanguageProvider } from "./i18n/LanguageProvider.tsx"

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual"
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
)
