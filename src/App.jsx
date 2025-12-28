import { AuthContext } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import { useContext } from "react";
import Login from "./pages/Login";
import { Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar'
import Home from './components/Home'
import AddFleet from './components/AddFleet';
import FleetList from './components/FleetList';

function App() {
  const { logout } = useContext(AuthContext);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Navbar />
            <Home />
          </>
        }
      />

      <Route
        path="/login"
        element={
          <>
            <Navbar />
            <Login />
          </>
        }
      />

      <Route
        path="/admin"
        element={
          <>
            <ProtectedRoute>
              <Navbar />
              <AddFleet />
              <FleetList />
              <button onClick={logout}>Logout</button>
            </ProtectedRoute>
          </>
        }
      />
    </Routes>
  );
}

export default App;
