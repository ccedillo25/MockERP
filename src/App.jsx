import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import { modules } from './modules/registry';
import { ERPProvider } from './context/ERPContext';

function App() {
  return (
    <ERPProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            {modules.map(module => (
              <Route
                key={module.id}
                path={module.path}
                element={module.element}
              />
            ))}
          </Route>
        </Routes>
      </BrowserRouter>
    </ERPProvider>
  );
}

export default App;
