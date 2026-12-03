import { Routes, Route } from "react-router-dom";
import { NotePage } from "@/pages/ui";
import { MainPage } from "@/pages/ui";

import "./styles/global.scss";

export const App = () => {
  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/tasks/:id" element={<NotePage />} />
    </Routes>
  );
};


