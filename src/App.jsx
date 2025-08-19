import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import QuestionList from "./components/QuestionList";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />

      <Route path="/login" element={<Login />} />

      <Route
        path="/user"
        element={
          <ProtectedRoute role="user">
            <QuestionList />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}
