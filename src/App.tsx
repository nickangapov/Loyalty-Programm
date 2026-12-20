import { Routes, Route } from "react-router-dom";
import { Cart } from "./pages/Katalog/Cart/Cart";
import { Favorite } from "./pages/Katalog/Favorite/Favorite"
import { Applications } from "./pages/Applications/Applications";
import { Tasks } from "./pages/Tasks/Tasks";
import { About } from "./pages/About/About";
import { Loyalty } from "./pages/Loyalty";
import { Katalog } from "./pages/Katalog/Katalog";
import { RewardPage } from "./pages/RewardPage/RewardPage";
import { TaskPage } from "./pages/Tasks/TaskPage";
import { Context } from "./Context/Context";
import { OpsHistory } from "./pages/OpsHistory/OpsHistory";
import { Navigate } from 'react-router-dom';
import { useContext } from "react";
import { Login } from "./pages/Login/Login";
import { ProtectedRoute } from "./components/ProtectedRoute/ProtectedRoute";

function App() {
  const { isAuthenticated } = useContext(Context);
  console.log('Текущий путь:', location.pathname);
  return (
      <Routes>
        <Route path="/" element={<Navigate to="/loyalty" replace />} />
          <Route path="/login" element={
            isAuthenticated ? <Navigate to='/loyalty' replace /> : <Login />
          } />
        <Route element={<ProtectedRoute />}>
          <Route path="/loyalty" element={<Loyalty />}>
            <Route index element={<Katalog />} />
            <Route path="cart" element={<Cart />} />
            <Route path="favorite" element={<Favorite />} />
            <Route path="applications" element={<Applications />} />
            <Route path="rewards/:id" element={<RewardPage />} />
            <Route path="tasks" element={<Tasks />} />
            <Route path="tasks/:id" element={<TaskPage />} />
            <Route path="about" element={<About />} />
          </Route>

          <Route path="/loyalty/operation-history" element={<OpsHistory />} />
          <Route path="/loyalty/operation-history/:page" element={<OpsHistory />} />
        </Route>
      </Routes>
  );
}

export default App
