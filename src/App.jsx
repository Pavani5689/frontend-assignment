import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <div className="flex h-screen bg-gray-100">

      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col p-6 space-y-4">
        <nav className="flex flex-col space-y-4">
          <a className="text-gray-800 hover:text-blue-600 text-lg font-medium" href="#">
            Dashboard
          </a>
          <a className="text-gray-800 hover:text-blue-600 text-lg font-medium" href="#">
            Projects
          </a>
          <a className="text-gray-800 hover:text-blue-600 text-lg font-medium" href="#">
            Teams
          </a>
          <a className="text-gray-800 hover:text-blue-600 text-lg font-medium" href="#">
            Settings
          </a>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col">

        {/* Top Bar */}
        <header className="w-full bg-white shadow px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Company Dashboard</h1>

          <input
            type="text"
            placeholder="Search..."
            className="border border-gray-300 rounded-md px-4 py-2 w-64"
          />
        </header>

        {/* Page Content */}
        <div className="p-10">
          <Dashboard />
        </div>
      </main>
    </div>
  );
}

export default App;

