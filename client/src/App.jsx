import { useState, useEffect } from 'react';
import axios from 'axios';

// API URL logic to support both local development and Vercel deployment
const API_URL = import.meta.env.VITE_API_URL || (window.location.hostname === 'localhost' ? 'http://localhost:5000/api/tasks' : '/api/tasks');

function App() {
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({
    taskId: '',
    employeeName: '',
    taskTitle: 'Requirement Analysis',
    completed: 'Not completed'
  });
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);

  // Fetch tasks on initial load
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.taskId || !formData.employeeName) {
      setMessage({ text: 'Task ID and Employee Name are required.', type: 'error' });
      return;
    }
    
    setLoading(true);
    try {
      // Prepare payload with string for 'completed'
      const dataToSubmit = {
        ...formData,
        completed: formData.completed
      };
      
      // POST request to create task
      await axios.post(API_URL, dataToSubmit);
      
      // Success handling
      setMessage({ text: 'Task submitted successfully!', type: 'success' });
      setFormData({
        taskId: '',
        employeeName: '',
        taskTitle: 'Requirement Analysis',
        completed: 'Not completed'
      });
      
      // Refresh tasks table
      fetchTasks();
      
      // Clear message after 3 seconds
      setTimeout(() => setMessage({ text: '', type: '' }), 3000);
    } catch (error) {
      console.error('Error submitting task:', error);
      setMessage({ 
        text: error.response?.data?.message || 'Error submitting task.', 
        type: 'error' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      <div className="w-full max-w-4xl">
        <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-8 tracking-tight">
          Task Management
        </h1>
        
        {/* Task Form Card */}
        <div className="glass rounded-2xl p-8 mb-10 transition-all duration-300 hover:shadow-2xl">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Create New Task</h2>
          
          {message.text && (
            <div className={`p-4 rounded-lg mb-6 transition-opacity duration-300 ${message.type === 'success' ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-red-100 text-red-800 border border-red-200'}`}>
              {message.text}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Task ID *</label>
                <input
                  type="text"
                  name="taskId"
                  value={formData.taskId}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors shadow-sm bg-white bg-opacity-90"
                  placeholder="e.g. TSK-001"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Employee Name *</label>
                <input
                  type="text"
                  name="employeeName"
                  value={formData.employeeName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors shadow-sm bg-white bg-opacity-90"
                  placeholder="e.g. Jane Doe"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Task Title *</label>
                <select
                  name="taskTitle"
                  value={formData.taskTitle}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors shadow-sm bg-white bg-opacity-90 cursor-pointer"
                >
                  <option value="Requirement Analysis">Requirement Analysis</option>
                  <option value="UI Design">UI Design</option>
                  <option value="Frontend Development">Frontend Development</option>
                  <option value="Backend Development">Backend Development</option>
                  <option value="Database Setup">Database Setup</option>
                  <option value="API Integration">API Integration</option>
                  <option value="Testing">Testing</option>
                  <option value="Bug Fixing">Bug Fixing</option>
                  <option value="Deployment">Deployment</option>
                  <option value="Documentation">Documentation</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Task Status *</label>
                <select
                  name="completed"
                  value={formData.completed}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors shadow-sm bg-white bg-opacity-90 cursor-pointer"
                >
                  <option value="Completed">Completed</option>
                  <option value="Partial">Partial</option>
                  <option value="Not completed">Not completed</option>
                </select>
              </div>
            </div>
            
            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:-translate-y-0.5 shadow-md disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? 'Submitting...' : 'Submit Task'}
              </button>
            </div>
          </form>
        </div>
        
        {/* Submitted Tasks Table Card */}
        <div className="glass rounded-2xl p-8 overflow-hidden transition-all duration-300 hover:shadow-2xl">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Submitted Tasks</h2>
          
          <div className="overflow-x-auto rounded-xl border border-gray-100">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr className="bg-gray-50">
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Task ID
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Employee Name
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Task Title
                  </th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Task Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {tasks.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-10 text-center text-gray-500 font-medium">
                      No tasks found. Submit one above to get started!
                    </td>
                  </tr>
                ) : (
                  tasks.map((task) => (
                    <tr key={task._id} className="hover:bg-indigo-50 transition-colors duration-150">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                        {task.taskId}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-700">
                        {task.employeeName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        <span className="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-md bg-indigo-100 text-indigo-800">
                          {task.taskTitle}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-md ${task.completed === 'Completed' ? 'bg-emerald-100 text-emerald-800' : task.completed === 'Partial' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'}`}>
                          {task.completed}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
