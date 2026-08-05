import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink } from "react-router";
import { activeReducer } from "../Store/slice";

const Navbar = () => {
  const active = useSelector((state) => state.counter.active);
  const dispatch = useDispatch();
  const [color, setColor] = useState(null);

  return (
    <div>
      <nav
        className={` ${active && "h-35"} bg-neutral-primary fixed bg-[#ffff]  left-0  w-full z-20 top-0 start-0 border-b border-default`}
      >
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
          <a
            href="https://flowbite.com/"
            className="flex items-center space-x-3 rtl:space-x-reverse"
          >
            <img
              src="https://flowbite.com/docs/images/logo.svg"
              className="h-7"
              alt="Flowbite Logo"
            />
            <span className="self-center text-xl text-heading font-semibold whitespace-nowrap">
              Flowbite
            </span>
          </a>
          <button
            onClick={() => dispatch(activeReducer(!active))}
            data-collapse-toggle="navbar-default"
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary"
            aria-controls="navbar-default"
            aria-expanded="false"
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className="w-6 h-6"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width={24}
              height={24}
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth={2}
                d="M5 7h14M5 12h14M5 17h14"
              />
            </svg>
          </button>
          <div
            className={`${
              active ? "block " : "hidden"
            } w-full md:block md:w-auto`}
            id="navbar-default"
          >
            <ul
              className={` ${active && "gap-5 overflow-y-auto overflow-scroll"} font-medium flex  p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft  px-1 md:px-0 justify-center flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary`}
            >
              <li
                onClick={() => setColor("list1")}
                className={`${color === "list1" ? "text-red-500" : "text-black"}`}
              >
                <NavLink to="/" end>
                  Home
                </NavLink>
              </li>

              <li
                onClick={() => setColor("list3")}
                className={`${color === "list3" ? "text-red-500" : "text-black"}`}
              >
                <NavLink to="product" end>
                  Product
                </NavLink>
              </li>
              <li
                onClick={() => setColor("list2")}
                className={`${color === "list2" ? "text-red-500" : "text-black"}`}
              >
                <NavLink to="about" end>
                  About
                </NavLink>
              </li>
              <li
                onClick={() => setColor("list4")}
                className={`${color === "list4" ? "text-red-500" : "text-black"}`}
              >
                <NavLink to="service" end>
                  Services
                </NavLink>
              </li>
              <li
                onClick={() => setColor("list5")}
                className={`${color === "list5" ? "text-red-500" : "text-black"}`}
              >
                <NavLink to="contact" end>
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
