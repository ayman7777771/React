import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

import DiffuserAnn from './components/DiffuserAnn';
import AdminAnns from './components/AdminAnns';
import DetailAnn from './components/DetailAnn';
import UpdateAnn from './components/UpdateAnn';
import DeleteAnn from './components/DeleteAnn';
import Login from './components/Login';
import Register from './components/Register';
import Layout from './components/Layout'; 

function App() {
  const user = useSelector((state) => state.ads.userConnecter);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/" element={<Layout />}>
          
          <Route 
            path="diffuser" 
            element={user ? <DiffuserAnn /> : <Navigate to="/login" />} 
          />

          <Route 
            path="admin" 
            element={user ? <AdminAnns /> : <Navigate to="/login" />} 
          />

          <Route 
            path="details/:id" 
            element={user ? <DetailAnn /> : <Navigate to="/login" />} 
          />

          <Route 
            path="update/:id" 
            element={user ? <UpdateAnn /> : <Navigate to="/login" />} 
          />

          <Route 
            path="delete/:id" 
            element={user ? <DeleteAnn /> : <Navigate to="/login" />} 
          />
          
        </Route>
      </Routes>
    </Router>
  );
}

export default App;