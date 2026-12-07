import "@fontsource-variable/inter"
import "@fontsource-variable/manrope"
import "./design-system/index.css"
import "./studio/scenarios/b2b-workspace/workspace.css"
import "./studio/scenarios/b2c-social/social.css"
import "./studio/scenarios/deck-studio/deck-scenario.css"
import "./studio/scenarios/search-hub/search-scenario.css"
import "./studio/studio.css"
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { StudioApp } from "./studio/StudioApp"

createRoot(document.getElementById("root")!).render(<StrictMode><StudioApp /></StrictMode>)
