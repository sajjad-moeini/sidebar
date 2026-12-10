
import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./index.css";
import "./App.css";

import AppRouter from "./router";
import Sidebar from "./components/sidebar";

function Root() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <BrowserRouter>
      <div className="flex min-h-screen site">
        <Sidebar
          isOpen={isOpen}
          setIsOpen={setIsOpen}
        />

        <main className="flex-1 min-w-0 overflow-x-hidden pt-16 md:pt-0">
          <AppRouter />
        </main>
      </div>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
  </StrictMode>
);
