export const Wrapper = (props) => {
  return (
    <>
      {/* Navbar */}
      <header className="sticky top-0 z-50 flex items-center justify-between bg-gray-900 text-white px-4 py-3 shadow">
        <a className="text-lg font-semibold" href="#">
          Company name
        </a>
        <nav>
          <button className="text-sm px-3 py-1 rounded-md bg-gray-700 hover:bg-gray-600">
            Sign out
          </button>
        </nav>
      </header>

      {/* Sidebar + Content */}
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden md:block w-64 bg-gray-100 h-screen p-4 border-r">
          <ul className="space-y-2">
            <li>
              <a
                href="#"
                className="block px-3 py-2 rounded-md bg-gray-200 text-gray-900 font-medium"
              >
                Products
              </a>
            </li>
          </ul>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 bg-white">{props.children}</main>
      </div>
    </>
  );
};
