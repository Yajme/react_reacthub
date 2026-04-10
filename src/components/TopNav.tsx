import { useLocation } from "react-router-dom";
import { Bell, Search } from "lucide-react";
const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/article": "Articles",
  "/playground": "Playground",
  "/about": "About",
};
const TopNav = () => {
  const { pathname } = useLocation();
  const title = pageTitles[pathname] ?? "Dashboard";
  return (
    <header className="py-6 border-b border-b-zinc-800">
      <div
        id="header__wrapper"
        className="flex justify-between items-center container"
      >
        <div id="header__title">
          <h4 className="bg-linear-to-r from-blue-950 to-cyan-400 bg-clip-text text-transparent">
            {title}
          </h4>
        </div>
        <div
          id="header__right"
          className=" text-zinc-400 flex justify-around items-center gap-8"
        >
          <div id="header__search" className="relative  ">
            <Search className="absolute left-2 bottom-4" />
            <input
              type="text"
              className="bg-slate-800/80 rounded-xl border border-slate-700 py-3.5 pl-9"
              placeholder="Search..."
            />
            <span className="absolute bg-slate-700 rounded-xl py-2 px-1  right-2 bottom-2 ">
              Ctrl + k
            </span>
          </div>
          <Bell />
          <span className="text-white font-bold bg-linear-to-r from-blue-800 to-indigo-800 rounded-full flex justify-center items-center size-12">
            JD
          </span>
        </div>
      </div>
    </header>
  );
};

export default TopNav;
