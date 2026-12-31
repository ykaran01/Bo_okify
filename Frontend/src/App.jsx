import React from "react";
import { ToastContainer } from "react-toastify";
import { Routes, Route } from "react-router-dom";

import {
  SidebarProvider,
} from "@/components/ui/sidebar";

import Signin from "./Login/Signin.jsx";
import Signup from "./Login/Signup.jsx";

import Home from "./components/componestsImp/Home.jsx";
import Bookprofile from "./components/componestsImp/Bookprofile.jsx";

import Adminpanel from "./components/componestsImp/Adminfolder/Adminpanel.jsx";
import Pending from "./components/componestsImp/Adminfolder/Pending.jsx";
import Addproduct from "./components/componestsImp/Adminfolder/Addproduct.jsx";
import Category from "./components/componestsImp/Adminfolder/Category.jsx";
import ListingProducts from "./components/componestsImp/Adminfolder/ListingProducts.jsx";

import SidebarLayout from "./components/ui/SidebarLayout.jsx";
import AdminSidebarLayout from "./components/componestsImp/Adminfolder/AdminSidebarLayout.jsx";

import Dialogbox from "./components/ui/Dialogbox.jsx";
import { RequireAdmin, RequireAuth } from "./auth/AuthGuard.jsx";

const App = () => {
  return (
    <div>
      <ToastContainer />

      <Routes>

        {/* =====================================
            USER SIDE
        ====================================== */}

        <Route
          element={
            <SidebarProvider defaultOpen={false}>
              <SidebarLayout />
            </SidebarProvider>
          }
        >
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/book/:id"
            element={<Bookprofile />}
          />
        </Route>


        {/* =====================================
            AUTH
        ====================================== */}

        <Route
          path="/signin"
          element={<Signin />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />


        {/* =====================================
            ADMIN SIDE
        ====================================== */}

        <Route
          element={
            <RequireAdmin>
              <AdminSidebarLayout />
            </RequireAdmin>
          }
        >
          <Route
            path="/admin"
            element={<Adminpanel />}
          />

          <Route
            path="/pending"
            element={<Pending />}
          />

          <Route
            path="/add"
            element={<Addproduct />}
          />

          <Route
            path="/category"
            element={<Category />}
          />

          <Route
            path="/products"
            element={<ListingProducts />}
          />
        </Route>


        {/* =====================================
            DIALOG
        ====================================== */}

        <Route
          path="/dialog"
          element={
            <RequireAuth>
              <Dialogbox />
            </RequireAuth>
          }
        />

      </Routes>
    </div>
  );
};

export default App;