import { Routes, Route } from "react-router-dom";
import { MainPage, NotePage } from "@/pages";

import "./global.scss";

export const App = () => {
  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/notes/:id" element={<NotePage />} />
    </Routes>
  );
};


