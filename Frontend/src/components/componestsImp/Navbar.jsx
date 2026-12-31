import React, { useState } from "react";
import { LogOut, ShoppingCart } from "lucide-react";
import Cartbar from "./Cartbar";

import { SidebarTrigger } from "@/components/ui/sidebar";

import { useAuth } from "../../auth/useAuth";
import { showErrorToast } from "../../helper/toast.helper.js";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // This state is ONLY for Cartbar
  const [isCartOpen, setIsCartOpen] = useState(false);

  const book = useSelector((state) => state.cart.value) || [];
  const n = book.length;
  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch {
      showErrorToast("Unable to sign out. Please try again.");
    }
  };

  return (
    <header className="w-full sticky top-0 z-50 bg-slate-900 border-b border-slate-800 shadow-md">

      {/* ==============================
          CART SIDEBAR
      =============================== */}

      <Cartbar
        isOpen={isCartOpen}
        onOpenChange={setIsCartOpen}
      />

      <div
        className="
          max-w-7xl
          mx-auto
          flex
          flex-col
          sm:flex-row
          sm:items-center
          sm:justify-between
          px-3
          sm:px-5
          py-2
          sm:py-0
          h-auto
          sm:h-16
          gap-2
          sm:gap-4
        "
      >

        {/* ==============================
            LEFT SIDE
        =============================== */}

        <div className="flex items-center justify-between w-full sm:w-auto h-12 sm:h-auto">

          <div className="flex items-center gap-2">

            {/* SHADCN SIDEBAR BUTTON */}

            <SidebarTrigger
              className="
                text-white
                hover:bg-slate-800
                hover:text-orange-500
              "
            />

            {/* LOGO */}

            <h1
              className="
                text-2xl
                sm:text-3xl
                font-black
                tracking-tighter
                text-transparent
                bg-clip-text
                bg-gradient-to-r
                from-orange-700
                to-amber-600
              "
            >
              Bookify
            </h1>

          </div>


          {/* ==============================
              MOBILE RIGHT SIDE
          =============================== */}

          <div className="flex sm:hidden items-center gap-4">

            {/* CART */}

            <div
              onClick={() => setIsCartOpen(true)}
              className="relative cursor-pointer"
            >
              <ShoppingCart
                color="white"
                size={24}
              />

              {n > 0 && (
                <div
                  className="
                    absolute
                    -top-1
                    -right-2
                    flex
                    items-center
                    justify-center
                    bg-red-600
                    text-white
                    text-[9px]
                    w-4
                    h-4
                    rounded-full
                  "
                >
                  {n}
                </div>
              )}
            </div>


            {/* USER */}

            <div
              className="
                flex
                items-center
                min-w-[70px]
                justify-end
              "
            >
              {user ? (
                <button
                  onClick={handleLogout}
                  aria-label="Sign out"
                  className="flex items-center gap-1 rounded-lg bg-zinc-800 px-2 py-1.5 text-xs font-semibold text-white hover:bg-zinc-700"
                >
                  <LogOut size={14} />
                  Sign out
                </button>
              ) : (
                <button onClick={() => navigate("/signin")} className="px-3 py-1.5 text-xs font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-lg active:scale-95">
                  Sign In
                </button>
              )}
            </div>

          </div>
        </div>


        {/* ==============================
            DESKTOP RIGHT SIDE
        =============================== */}

        <div
          className="
            hidden
            sm:flex
            items-center
            gap-5
            order-3
          "
        >

          {/* CART */}

          <div
            onClick={() => setIsCartOpen(true)}
            className="relative cursor-pointer"
          >
            <ShoppingCart
              color="white"
              size={24}
            />

            {n > 0 && (
              <div
                className="
                  absolute
                  -top-1
                  -right-2
                  flex
                  items-center
                  justify-center
                  bg-red-600
                  text-white
                  text-[9px]
                  w-4
                  h-4
                  rounded-full
                "
              >
                {n}
              </div>
            )}
          </div>


          {/* USER */}

          <div
            className="
              flex
              items-center
              min-w-[80px]
              justify-end
            "
          >
            {user ? (
              <button
                onClick={handleLogout}
                aria-label="Sign out"
                className="flex items-center gap-2 rounded-lg bg-zinc-800 px-3 py-2 text-xs font-semibold text-white hover:bg-zinc-700"
              >
                <span className="max-w-32 truncate">{user.name}</span>
                <LogOut size={15} />
              </button>
            ) : (
              <button
                onClick={() => navigate("/signin")}
                className="
                  px-3
                  py-1.5
                  text-xs
                  font-semibold
                  text-white
                  bg-purple-600
                  hover:bg-purple-700
                  rounded-lg
                  active:scale-95
                "
              >
                Sign In
              </button>
            )}
          </div>

        </div>

      </div>
    </header>
  );
};

export default Navbar;