const Navbar = () => {
  return (
    <nav className="flex justify-between items-center h-24 w-full p-6 bg-amber-50">
      <h1 className="text-4xl font-medium">Paiturespace</h1>
      <div className="" id="menu">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="50"
          height="50"
          viewBox="0 0 50 50"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-menu-icon lucide-menu h-16 w-16 mt-10 mr-2"
        >
          <path d="M4 5h50" />
          <path d="M4 12h50" />
        </svg>
      </div>
    </nav>
  );
};

export default Navbar;
