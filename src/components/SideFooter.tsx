import {
  Terminal,
  LayoutDashboard,
  FileText,
  User,
  Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom";
const NavLinks = [
  { id: 1, icon: LayoutDashboard, to: "/", end: true },
  { id: 2, icon: FileText, to: "/article", end: false },
  { id: 3, icon: Terminal, to: "/playground", end: false },
  { id: 4, icon: User, to: "/about", end: false },
];
const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg font-medium py-2 px-2 flex items-center justify-center ${isActive ? "!bg-[#1f2555] !text-[#7c86ff] border border-indigo-500 pr-9" : " "}`;
const SideBar = () => {
  return (
    <aside className="w-24 bg-slate-700 fixed left-0 top-0 bottom-0 shrink-0">
      <div className="flex flex-col mx-4 my-8 h-full">
        <NavLink to="/">
          <span
            id="SideBar__logo"
            className="rounded-2xl p-2 bg-linear-to-r from-blue-800 to-cyan-400 text-white flex justify-center items-center"
          >
            <Terminal size={40} />
          </span>
        </NavLink>
        <div className="flex flex-col justify-between items-center flex-1">
          <ul className="flex flex-col gap-8 justify-center items-center my-8 text-zinc-400">
            {NavLinks.map((link) => (
              <li key={link.id}>
                <NavLink to={link.to} end={link.end} className={navLinkClass}>
                  <link.icon />
                </NavLink>
              </li>
            ))}
          </ul>
          <span className="mb-16 text-zinc-500">
            <Settings />
          </span>
        </div>
      </div>
    </aside>
  );
};

export default SideBar;
