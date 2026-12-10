import {  Routes, Route } from "react-router-dom";

import Home from "./pages/home";
import Profile from "./pages/profile";
import Settings from "./pages/settings";
import App from "./App";

const AppRouter = () => {
  return (
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/home" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
  );
};

export default AppRouter;