import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import HomePage from "./pages/HomePage";
import SearchPage from "./pages/SearchPage";
import ShelfPage from "./pages/ShelfPage";
import BookPage from "./pages/BookPage";
import PublicShelfPage from "./pages/PublicShelfPage";
import ProfilePage from "./pages/ProfilePage";
import AdminPage from "./pages/AdminPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ForgotPage from "./pages/ForgotPage";
import ResetPage from "./pages/ResetPage";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/index.html" element={<HomePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/search.html" element={<SearchPage />} />
          <Route path="/shelf" element={<ShelfPage />} />
          <Route path="/shelf.html" element={<ShelfPage />} />
          <Route path="/book" element={<BookPage />} />
          <Route path="/book.html" element={<BookPage />} />
          <Route path="/public" element={<PublicShelfPage />} />
          <Route path="/public.html" element={<PublicShelfPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/profile.html" element={<ProfilePage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/admin.html" element={<AdminPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/login.html" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/signup.html" element={<SignupPage />} />
          <Route path="/forgot" element={<ForgotPage />} />
          <Route path="/forgot.html" element={<ForgotPage />} />
          <Route path="/reset" element={<ResetPage />} />
          <Route path="/reset.html" element={<ResetPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
