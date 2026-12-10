import { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  User,
  Settings,
  LayoutDashboard,
  Menu,
  X,
  ChevronLeft,
} from "lucide-react";

const links = [
  { title: "Dashboard", path: "/", icon: LayoutDashboard },
  { title: "Home", path: "/home", icon: Home },
  { title: "Profile", path: "/profile", icon: User },
  { title: "Settings", path: "/settings", icon: Settings },
];

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
}

const Sidebar = ({ isOpen, setIsOpen }: SidebarProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const expanded = isOpen || mobileOpen;
  const sidebarContent = (
    <div className="flex flex-col h-full p-4 text-white">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <AnimatePresence mode="wait">
          {isOpen && (
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="font-bold text-xl whitespace-nowrap"
            >
              My Dashboard
            </motion.h2>
          )}
        </AnimatePresence>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="hidden md:flex p-2 rounded-lg hover:bg-white/10"
        >
          <ChevronLeft
            className={`transition-transform duration-300 ${
              isOpen ? "" : "rotate-180"
            }`}
          />
        </button>

        <button onClick={() => setMobileOpen(false)} className="md:hidden p-2">
          <X />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2 ">
        {links.map(({ title, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            onClick={() => setMobileOpen(false)}
            className={`relative flex items-center gap-4 ${isOpen ? "p-3":"p-1"} rounded-xl overflow-hidden`}
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div
                    layoutId="activeSidebar"
                    className="absolute inset-0 bg-black/90 rounded-xl"
                    transition={{
                      type: "spring",
                      stiffness: 1000,
                      damping: 20,
                    }}
                  />
                )}

                <Icon className="relative z-10 shrink-0" size={22} />

                <AnimatePresence mode="wait">
                  {isOpen && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="relative z-10 whitespace-nowrap"
                    >
                      {title}
                    </motion.span>
                  )}
                </AnimatePresence>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-4 left-4 z-40 p-3 rounded-xl bg-[#343b49] text-white"
      >
        <Menu />
      </button>

      {/* Mobile backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="md:hidden fixed inset-0 bg-black/60 z-40"
          />
        )}
      </AnimatePresence>

      {/* Mobile sidebar */}
      <aside
        className={`md:hidden fixed inset-y-0 left-0 z-50 w-72 bg-[#2d313a75]  rounded-r-3xl transition-transform duration-300   ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Desktop sidebar */}
      <aside
        className={`hidden md:block h-screen shrink-0 transition-all duration-500 ease-in-out ${
          isOpen ? "w-64" : "w-20"
        }`}
      >
        <div className="h-full p-3">
          <div className="h-full bg-[#2d313a75] rounded-3xl overflow-hidden">
            {sidebarContent}
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
