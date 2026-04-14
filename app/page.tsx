export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 dark:bg-black">
      
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center py-20 px-10 bg-white dark:bg-black">
        
        <h1 className="text-4xl font-bold mb-4 text-black dark:text-white">
          🏫 School Management App
        </h1>

        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 text-center">
          Welcome! Manage students, attendance and results easily.
        </p>

        <div className="flex flex-col gap-4 w-full">
          
          <button className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            Student Login
          </button>

          <button className="bg-green-600 text-white py-2 rounded hover:bg-green-700">
            Admin Login
          </button>

          <button className="bg-purple-600 text-white py-2 rounded hover:bg-purple-700">
            View Results
          </button>

        </div>

      </main>

    </div>
  );
}