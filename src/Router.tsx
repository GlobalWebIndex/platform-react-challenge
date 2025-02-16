import React from 'react';
import Cats from '@/pages/Cats/Cats';
import CatProfile from '@pages/Cats/CatProfile';
import FavoriteCats from '@pages/Cats/FavoriteCats';
import NotFound from '@/pages/NotFound/NotFound';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const Router: React.FC = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Cats />} />
      <Route path="/cat/:id" element={<CatProfile />} />
      <Route path="/favorites" element={<FavoriteCats />} />
      <Route path="/*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default Router;
