
import React from "react";
import "./App.css";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

// Layouts
import VisitorLayout from "./layout/VisitorLayout";
import UserLayout from "./layout/UserLayout";
import AdminLayout from "./layout/AdminLayout";

// Visitor Pages
import Home from "./pages/Visitor/Home";
import About from "./pages/Visitor/About";
import Contact from "./pages/Visitor/Contact";
import ExplorePrompts from "./pages/Visitor/ExplorePrompts";
import Categories from "./pages/Visitor/Categories";
import PromptDetails from "./pages/Visitor/PromptDetails";
import Login from "./pages/Visitor/Login";
import Register from "./pages/Visitor/Register";

// User Pages
import UserDashboard from "./pages/user/UserDashboard";
import MyProfile from "./pages/user/MyProfile";
import EditProfile from "./pages/user/EditProfile";
import AddPrompt from "./pages/user/AddPrompt";
import MyPrompts from "./pages/user/MyPrompts";
import EditPrompt from "./pages/user/EditPrompt";
import Favorites from "./pages/user/Favorites";
import SearchPrompts from "./pages/user/SearchPrompts";
import Comments from "./pages/user/Comments";
import SharePrompt from "./pages/user/SharePrompt";
import ProtectedRoute from "./components/ProtectedRoute";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProfile from "./pages/admin/AdminProfile";
import ManageUsers from "./pages/admin/ManageUsers";
import ManagePrompts from "./pages/admin/ManagePrompts";
import AdminMessages from "./pages/admin/AdminMessages";

// Category Pages
import AddCategory from "./pages/admin/ManageCategory/AddCategories";
import EditCategory from "./pages/admin/ManageCategory/EditCategory";
import ViewCategory from "./pages/admin/ManageCategory/ViewCategory";

// Tag Pages
import AddTag from "./pages/admin/ManageTags/AddTag";
import EditTag from "./pages/admin/ManageTags/EditTag";
import ViewTag from "./pages/admin/ManageTags/ViewTag";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Visitor Routes */}
        <Route element={<VisitorLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/explore" element={<ExplorePrompts />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/prompt/:id" element={<PromptDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* User Routes */}
        <Route element={<ProtectedRoute allowedRoles={["user", "admin"]} />}>
        <Route element={<UserLayout />}>
          <Route path="/user/dashboard" element={<UserDashboard />} />
          <Route path="/user/profile" element={<MyProfile />} />
          <Route path="/user/edit-profile" element={<EditProfile />} />
          <Route path="/user/add-prompt" element={<AddPrompt />} />
          <Route path="/user/my-prompts" element={<MyPrompts />} />
          <Route path="/user/edit-prompt/:id" element={<EditPrompt />} />
          <Route path="/user/favorites" element={<Favorites />} />
          <Route path="/user/search" element={<SearchPrompts />} />
          <Route path="/user/comments" element={<Comments />} />
          <Route path="/share-prompt" element={<SharePrompt />} />
        </Route>
        </Route>

        {/* Admin Routes */}
        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/profile" element={<AdminProfile />} />
          <Route path="/admin/users" element={<ManageUsers />} />
          <Route path="/admin/prompts" element={<ManagePrompts />} />
          <Route path="/admin/messages" element={<AdminMessages />} />

          {/* Category Routes */}
          <Route path="/admin/categories" element={<ViewCategory />} />
          <Route path="/admin/categories/add" element={<AddCategory />} />
          <Route path="/admin/categories/edit/:id" element={<EditCategory />} />

          {/* Tag Routes */}
          <Route path="/admin/tags" element={<ViewTag />} />
          <Route path="/admin/tags/add" element={<AddTag />} />
          <Route path="/admin/tags/edit/:id" element={<EditTag />} />

        </Route>
        </Route>

        <Route path="*" element={<h1>Page not found</h1>} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;





