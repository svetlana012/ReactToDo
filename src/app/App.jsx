import { Routes, Route } from "react-router-dom";
import { MainPage, NotePage } from "@/pages";

import "./styles/global.scss";

export const App = () => {
  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/tasks/:id" element={<NotePage />} />
    </Routes>
  );
};


