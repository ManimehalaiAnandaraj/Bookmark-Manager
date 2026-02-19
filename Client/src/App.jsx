import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import Login from "./pages/Login";
import Home from "./pages/Home";
 import Signup from "./pages/Signup";

function App() {
  const { user } = useContext(AuthContext);

  return (
    <BrowserRouter>   

<Routes>
  <Route
    path="/"
    element={user ? <Navigate to="/dashboard" /> : <Login />}
  />
  <Route path="/signup" element={<Signup />} />
  <Route
    path="/dashboard"
    element={user ? <Home /> : <Navigate to="/" />}
  />
</Routes>

    </BrowserRouter>
  );
}

export default App;
