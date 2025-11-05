

import React, { useState, useReducer, useEffect } from 'react';


interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

type Action =
  | { type: 'ADD'; payload: string }
  | { type: 'TOGGLE'; payload: number }
  | { type: 'DELETE'; payload: number };

const todoReducer = (state: Todo[], action: Action): Todo[] => {
  switch (action.type) {
    case 'ADD':
      return [...state, { id: Date.now(), text: action.payload, completed: false }];
    case 'TOGGLE':
      return state.map(t =>
        t.id === action.payload ? { ...t, completed: !t.completed } : t
      );
    case 'DELETE':
      return state.filter(t => t.id !== action.payload);
    default:
      return state;
  }
};


export default function App() {
  // 1. useState – simple input
  const [input, setInput] = useState('');

  // 2. useReducer – complex todo list
  const [todos, dispatch] = useReducer(todoReducer, []);

  // 3. useEffect – runs once on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      alert('Welcome to the Todo App. Your tasks are meaningless… but let’s do them anyway. 😄');
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // 4. useEffect – reacts to todos length
  useEffect(() => {
    if (todos.length > 5) {
      console.warn('Too many todos! The universe is collapsing…');
    }
  }, [todos]);

  const addTodo = () => {
    if (input.trim()) {
      dispatch({ type: 'ADD', payload: input.trim() });
      setInput('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-pink-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 space-y-6">
        <h1 className="text-3xl font-bold text-center text-indigo-800">
          Existential Todo List
        </h1>

        {/* Input + useState */}
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTodo()}
            placeholder="What must be done before entropy?"
            className="flex-1 px-4 py-2 border border-indigo-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={addTodo}
            className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Add
          </button>
        </div>

        {/* Todo List + useReducer */}
        <ul className="space-y-2">
          {todos.map(todo => (
            <li
              key={todo.id}
              className={`flex items-center justify-between p-3 rounded-lg bg-gray-50 transition ${
                todo.completed ? 'line-through opacity-60' : ''
              }`}
            >
              <span
                onClick={() => dispatch({ type: 'TOGGLE', payload: todo.id })}
                className="cursor-pointer flex-1"
              >
                {todo.text}
              </span>
              <button
                onClick={() => dispatch({ type: 'DELETE', payload: todo.id })}
                className="text-red-500 hover:text-red-700"
                title="Delete"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        {todos.length === 0 && (
          <p className="text-center text-gray-500 italic">
            No tasks… Is this freedom or just procrastination in disguise?
          </p>
        )}
      </div>
    </div>
  );
}