import { Bell } from "lucide-react";

import { useAppSelector } from "../../app/hook";

const Header = () => {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 sm:px-8">
      <div>
        <h1 className="text-lg font-bold text-slate-900 sm:text-xl">
          Good morning, {user?.name || "Admin"} 👋
        </h1>

        <p className="hidden text-sm text-slate-500 sm:block">
          Here's what's happening with your team today.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative rounded-xl p-2 text-slate-500 hover:bg-slate-100">
          <Bell className="h-5 w-5" />

          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">
          {user?.name?.charAt(0).toUpperCase() || "A"}
        </div>
      </div>
    </header>
  );
};

export default Header;