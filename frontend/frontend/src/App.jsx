/**
 * ==========================================================
 * MACEVO
 * ----------------------------------------------------------
 * Fichier : App.jsx
 * Description : Point d'entrée de l'application React.
 * Version : 3.0.0
 * ==========================================================
 */

import AppRoutes from "./routes/AppRoutes";
import PwaInstallPrompt from "./components/PwaInstallPrompt";
import "./styles/Global.css";

function App() {
  return (
    <>
      <AppRoutes />
      <PwaInstallPrompt />
    </>
  );
}

export default App;
