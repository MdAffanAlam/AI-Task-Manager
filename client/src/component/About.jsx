
function About() {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-3xl bg-white rounded-2xl shadow-md p-8 sm:p-12">
  
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 text-center mb-6">
            About Us
          </h1>
  
          <p className="text-gray-600 text-center leading-relaxed mb-8">
            Welcome to Task Manager, your smart productivity companion.
            Our goal is to help you organize tasks, manage priorities,
            and stay productive with the assistance of AI.
          </p>
  
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-blue-50 p-6 rounded-xl">
              <h2 className="text-xl font-semibold text-blue-700 mb-2">
                Our Mission
              </h2>
              <p className="text-gray-600">
                To make task management simple, efficient, and accessible
                for everyone.
              </p>
            </div>
  
            <div className="bg-purple-50 p-6 rounded-xl">
              <h2 className="text-xl font-semibold text-purple-700 mb-2">
                AI Powered
              </h2>
              <p className="text-gray-600">
                Use an AI assistant to create, update, view, and manage
                your tasks through natural language.
              </p>
            </div>
          </div>
  
          <div className="text-center mt-10">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Stay Organized. Stay Productive.
            </h2>
            <p className="text-gray-500">
              Manage your work smarter with Task Manager.
            </p>
          </div>
  
        </div>
      </div>
    );
  }
  
  export default About;
  