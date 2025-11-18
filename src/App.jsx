import React from 'react';
import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from './components/Home';
import Login from './pages/Login';
import MyAccount from './pages/MyAccount';

function App() {
  return (
    <Routes>

      <Route path="/login" element={<Login />} />
      <Route path="/sign-up" element={<Login />} />

      <Route
        path="/profile"
        element={
            <MyAccount />
        }
      />

      <Route
        path="/"
        element={
          <MainLayout>
            <Home />
          </MainLayout>
        }
      />

      <Route
        path="/search"
        element={
          <MainLayout>
            <Home />
          </MainLayout>
        }
      />

    </Routes>
  );
}

export default App;
