export default function Navbar() {
  return (
    <div className="w-full bg-white shadow-md p-4 flex items-center justify-between">
      <h1 className="text-2xl font-bold">Company Dashboard</h1>

      <input 
        type="text"
        placeholder="Search..."
        className="border rounded-lg px-3 py-1 w-64"
      />
    </div>
  );
}
