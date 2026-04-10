import React from "react";
import { CiDeliveryTruck } from "react-icons/ci";
import { GrMapLocation } from "react-icons/gr";
import { MdLiveHelp } from "react-icons/md";
import { TbPasswordMobilePhone } from "react-icons/tb";
import { IoLogOutOutline } from "react-icons/io5";

import {
  FaMotorcycle,
  FaRegCreditCard,
  FaTasks,
  FaUsers,
} from "react-icons/fa";
import { Link, NavLink, Outlet } from "react-router";
import useRole from "../hooks/useRole";
import { RiEBikeFill } from "react-icons/ri";
import { SiGoogletasks } from "react-icons/si";
import logoImg from "../assets/logo.png";
import useAuth from "../hooks/useAuth";

const DashboardLayout = () => {
  const { role } = useRole();
      const { logOut } = useAuth();

    const handleLogOut = () => {
        logOut()
            .then()
            .catch(error => {
                console.log(error)
            })
    }
  return (
    <div className="drawer lg:drawer-open max-w-7xl mx-auto ">
      <input
        id="my-drawer-4"
        type="checkbox"
        className="drawer-toggle"
        defaultChecked
      />

      <div className="drawer-content">
        {/* Navbar */}
        <nav className="navbar w-full bg-base-200">
          <label
            htmlFor="my-drawer-4"
            aria-label="open sidebar"
            className="btn btn-square btn-ghost"
          >
            {/* Sidebar toggle icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2"
              fill="none"
              stroke="currentColor"
              className="my-1.5 inline-block size-4"
            >
              <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"></path>
              <path d="M9 4v16"></path>
              <path d="M14 10l2 2l-2 2"></path>
            </svg>
          </label>
          <div className="px-4">Zap Shift Dashboard</div>
        </nav>

        {/* Page content here */}
        <div className="p-8">
          <Outlet></Outlet>
        </div>
      </div>

      <div className="drawer-side is-drawer-close:overflow-visible">
        <label
          htmlFor="my-drawer-4"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>

        <div className="flex min-h-full flex-col items-start bg-base-200 is-drawer-close:w-24 is-drawer-open:w-64">
          {/* Sidebar content here */}
          <ul className="menu w-full grow">
            {/* List item */}
            <li>
              <Link to="/" className="flex items-end">
                <img src={logoImg} alt="" />
                <h3 className="text-3xl font-bold -ms-4.5 is-drawer-close:hidden">
                  PMS
                </h3>
              </Link>
            </li>
            <li className="border-t"></li>
            <li className="mt-2 uppercase"> Menu</li>
            <li>
              <Link
                to="/dashboard"
                className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                data-tip="Homepage"
              >
                {/* Home icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2"
                  fill="none"
                  stroke="currentColor"
                  className="my-1.5 inline-block size-4"
                >
                  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path>
                  <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                </svg>
                <span className="is-drawer-close:hidden">Home page</span>
              </Link>
            </li>

            {/* our dashboard links */}
            <li>
              <NavLink
                className={({ isActive }) =>
                  `is-drawer-close:tooltip is-drawer-close:tooltip-right my-3 ${
                    isActive ? " bg-[#CAEB66] font-bold" : ""
                  }`
                }
                data-tip="MyParcels"
                to="/dashboard/my-parcels"
              >
                <CiDeliveryTruck />
                <span className="is-drawer-close:hidden">My Parcels</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) =>
                  `is-drawer-close:tooltip is-drawer-close:tooltip-right ${
                    isActive ? " bg-[#CAEB66] font-bold" : ""
                  }`
                }
                data-tip="Payment History"
                to="/dashboard/payment-history"
              >
                <FaRegCreditCard />
                <span className="is-drawer-close:hidden">Payment History</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) =>
                  `is-drawer-close:tooltip is-drawer-close:tooltip-right mt-3 ${
                    isActive ? " bg-[#CAEB66] font-bold" : ""
                  }`
                }
                data-tip="Parcel Track"
                to="/dashboard/parcel-track"
              >
                <FaRegCreditCard />
                <span className="is-drawer-close:hidden">Track Parcel</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) =>
                  `is-drawer-close:tooltip is-drawer-close:tooltip-right my-3 ${
                    isActive ? " bg-[#CAEB66] font-bold" : ""
                  }`
                }
                data-tip="Coverage Areas"
                to="/dashboard/coverage"
              >
                <GrMapLocation />
                <span className="is-drawer-close:hidden">Coverage Areas</span>
              </NavLink>
            </li>
            {role === "rider" && (
              <>
                <li>
                  <NavLink
                    className={({ isActive }) =>
                      `is-drawer-close:tooltip is-drawer-close:tooltip-right ${
                        isActive ? " bg-[#CAEB66] font-bold" : ""
                      }`
                    }
                    data-tip="Assigned Deliveries"
                    to="/dashboard/assigned-deliveries"
                  >
                    <FaTasks />
                    <span className="is-drawer-close:hidden">
                      Assigned Deliveries
                    </span>
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    className={({ isActive }) =>
                      `is-drawer-close:tooltip is-drawer-close:tooltip-right my-3 ${
                        isActive ? " bg-[#CAEB66] font-bold" : ""
                      }`
                    }
                    data-tip="Completed Deliveries"
                    to="/dashboard/completed-deliveries"
                  >
                    <SiGoogletasks />
                    <span className="is-drawer-close:hidden">
                      Completed Deliveries
                    </span>
                  </NavLink>
                </li>
              </>
            )}

            {/* admin only links */}
            {role === "admin" && (
              <>
                <li>
                  <NavLink
                    className={({ isActive }) =>
                      `is-drawer-close:tooltip is-drawer-close:tooltip-right  ${
                        isActive ? " bg-[#CAEB66] font-bold" : ""
                      }`
                    }
                    data-tip="All Parcels"
                    to="/dashboard/all-parcels"
                  >
                    <FaMotorcycle />
                    <span className="is-drawer-close:hidden">All Parcels</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    className={({ isActive }) =>
                      `is-drawer-close:tooltip is-drawer-close:tooltip-right my-3 ${
                        isActive ? " bg-[#CAEB66] font-bold" : ""
                      }`
                    }
                    data-tip="Approve Riders"
                    to="/dashboard/approve-riders"
                  >
                    <FaMotorcycle />
                    <span className="is-drawer-close:hidden">
                      Approve Riders
                    </span>
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    className={({ isActive }) =>
                      `is-drawer-close:tooltip is-drawer-close:tooltip-right  ${
                        isActive ? " bg-[#CAEB66] font-bold" : ""
                      }`
                    }
                    data-tip="Assign Riders"
                    to="/dashboard/assign-riders"
                  >
                    <RiEBikeFill />
                    <span className="is-drawer-close:hidden">
                      Assign Riders
                    </span>
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    className={({ isActive }) =>
                      `is-drawer-close:tooltip is-drawer-close:tooltip-right my-3 ${
                        isActive ? " bg-[#CAEB66] font-bold" : ""
                      }`
                    }
                    data-tip="Users Management"
                    to="/dashboard/users-management"
                  >
                    <FaUsers></FaUsers>
                    <span className="is-drawer-close:hidden">
                      Users Management
                    </span>
                  </NavLink>
                </li>
              </>
            )}
            <li className="uppercase">Generals</li>
            {/* List item */}
            <li>
              <button
                className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                data-tip="Settings"
              >
                {/* Settings icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2"
                  fill="none"
                  stroke="currentColor"
                  className="my-1.5 inline-block size-4"
                >
                  <path d="M20 7h-9"></path>
                  <path d="M14 17H5"></path>
                  <circle cx="17" cy="17" r="3"></circle>
                  <circle cx="7" cy="7" r="3"></circle>
                </svg>
                <span className="is-drawer-close:hidden">Settings</span>
              </button>
            </li>
            <li>
              <NavLink
                className={({ isActive }) =>
                  `is-drawer-close:tooltip is-drawer-close:tooltip-right ${
                    isActive ? " bg-[#CAEB66] font-bold" : ""
                  }`
                }
                data-tip="Help"
                to="/"
              >
                <MdLiveHelp size={15} />
                <span className="is-drawer-close:hidden">Help</span>
              </NavLink>
            </li>

            <li>
              <NavLink
                className={({ isActive }) =>
                  `is-drawer-close:tooltip is-drawer-close:tooltip-right ${
                    isActive ? " bg-[#CAEB66] font-bold" : ""
                  }`
                }
                data-tip="Change Password"
                to="/"
              >
                <TbPasswordMobilePhone />
                <span className="is-drawer-close:hidden">Change Password</span>
              </NavLink>
            </li>
            <li>
              <NavLink
              onClick={handleLogOut}
                className={({ isActive }) =>
                  `is-drawer-close:tooltip is-drawer-close:tooltip-right ${
                    isActive ? " bg-[#CAEB66] font-bold" : ""
                  }`
                }
                data-tip="Log out"
                to="/"
              >
                <IoLogOutOutline />
                <span className="is-drawer-close:hidden">Logout</span>
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
