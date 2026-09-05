import Admin from "./Pages/admindashboard";
import SignIn from "./Pages/sign-in";
import Login from "./Pages/login";
import Home from "./Pages/homepage";
import User from "./Pages/user-dashboard";
import Menu from "./components/userMenu";
import Orders from "./components/userOrders";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/sign-in" element={<SignIn />} />

        <Route path="/login" element={<Login />} />

        {/* USER DASHBOARD */}
        <Route
          path="/user"
          element={
            <ProtectedRoute allowedRole="client">
              <User />
            </ProtectedRoute>
          }
        >
          <Route index element={<Menu/>}/>
          <Route path="orders" element={<Orders/>}/>
          
        </Route>

        {/* ADMIN DASHBOARD */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRole="admin">
              <Admin />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

function ProtectedRoute({ allowedRole, children }) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (user.role !== allowedRole) {
    return <Navigate to="/login" />;
  }

  return children;
}

export default App;
