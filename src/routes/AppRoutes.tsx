import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LayoutPage from "../layout/LayoutPage";
import HomePage from "../pages/HomePage";
import CreateNotePage from "../pages/CreateNotePage";
import ExpiredPage from "../pages/ExpiredPage";
import ViewNotePage from "../pages/ViewNotePage";
import NotFoundPage from "../pages/NotFoundPage";

const AppRoutes: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<LayoutPage />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/create" element={<CreateNotePage />} />
          <Route path="/note/:id" element={<ViewNotePage />} />
          <Route path="/expired" element={<ExpiredPage />} />
          <Route path="/*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
