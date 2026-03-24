import { useReducer } from 'react';
import "./App.css"

function App() {
  const reducer = (state, action) => {
    switch (action.type) {
      case 'increment':
        if (state.count < 20) {
          return { count: state.count + 1 };
        } else {
          alert("Can't increase after 20");
          return state;
        }

      case 'decrement':
        if (state.count > 0) {
          return { count: state.count - 1 };
        } else {
          alert("Cannot decrease below 0");
          return state;
        }

      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-80 text-center">
        
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Counter App 🚀
        </h1>

        <p className="text-xl font-semibold text-gray-600 mb-6">
          Count: <span className="text-indigo-600">{state.count}</span>
        </p>

        <div className="flex gap-4">
          
          <button
            onClick={() => dispatch({ type: 'increment' })}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg transition duration-300 shadow-md"
          >
            + Increment
          </button>

          <button
            onClick={() => dispatch({ type: 'decrement' })}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition duration-300 shadow-md"
          >
            − Decrement
          </button>

        </div>
      </div>

    </div>
  );
}

export default App;