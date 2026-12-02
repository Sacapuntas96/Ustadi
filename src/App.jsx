import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import GetHelp from "./pages/GetHelp";
import Listing from "./pages/Listing";
import Signin from "./pages/Signin";
import Contact from "./pages/Contact";
import ListingPage from "./pages/ListingPage";
import UserProfile from "./pages/UserProfile";
import { ClerkProvider, Show } from "@clerk/react";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/get-help" element={<GetHelp />} />
        <Route path="/listing" element={<Listing />} />
        <Route path="/sign-in" element={<Signin />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/listing-page" element={<ListingPage />} />
        <Route path="/user-profile" element={<UserProfile />} />
      </Routes>
    </>
  );
}

export default App;
