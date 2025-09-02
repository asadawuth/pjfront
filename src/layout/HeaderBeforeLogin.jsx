import { AiOutlineMenu, AiOutlineSearch, AiOutlineBell } from "react-icons/ai";
export default function HeaderBeforeLogin() {
  return (
    <>
      <header className="sticky top-0 bg-white">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-3">
            {/* Left: Logo + Brand */}
            <div className="flex items-center gap-3">
              <img
                src="/pj1.png"
                alt="PJ Village"
                className="h-14 w-14 ring-1 ring-black/10"
              />
              <div className="hidden sm:block">
                <p className="text-xs leading-none text-gray-500">
                  Beforelogin
                </p>
                <h1 className="text-base font-semibold tracking-tight">
                  PJ Office
                </h1>
              </div>
            </div>

            {/* Middle: Search bar (เฉพาะจอ ≥ sm) */}
            <div className="hidden sm:flex flex-1 max-w-xl items-center">
              <div className="relative w-full">
                <AiOutlineSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search"
                  className="w-full rounded-xl border border-gray-200 bg-white/70 pl-10 pr-3 py-2 outline-none focus:ring-2 focus:ring-emerald-500/50"
                  readOnly
                />
              </div>
            </div>

            {/* Right: actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Search button (เฉพาะจอ ≥ sm เท่านั้น) */}
              <div className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white hover:bg-gray-50">
                <AiOutlineSearch size={20} />
              </div>

              {/* Notifications (เฉพาะจอ ≥ sm เท่านั้น) */}
              <div className="hidden sm:flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white hover:bg-gray-50">
                <AiOutlineBell size={20} />
              </div>

              {/* Username (lg+) */}
              <span className="hidden lg:inline-block text-sm text-gray-700">
                Pj Office
              </span>
            </div>

            {/* Hamburger menu (แสดงเฉพาะจอเล็ก) */}
            <div className="sm:hidden hover:cursor-pointer">
              <AiOutlineMenu size={22} />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
