import React, { useState, useContext } from 'react';
import { TaskContext } from './context/taskContext';

function Taskform() {
  const { createTask } = useContext(TaskContext);

  // Title (nombre) y descripción (apellido) con nombres más claros
  const [title, setTitle] = useState('');
  const [apellido, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(title, apellido);

    // Crear tarea
    createTask({ title, apellido });

    // Vaciar campos
    setTitle('');
    setDescription('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-linear-to-r from-[#0b1020] to-[#1a1033] p-6 rounded-xl shadow-lg border border-[#2b1b5e] max-w-2xl mx-auto mt-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          className="w-full px-4 py-3 rounded-md bg-[#14172a] text-white placeholder-gray-400 border border-[#2b1b5e] focus:outline-none focus:ring-2 focus:ring-[#7c3aed] focus:border-[#7c3aed] shadow-inner"
          placeholder="Escribe tu nombre"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
          autoFocus
        />
        <textarea
          className="w-full min-h-25 px-4 py-3 rounded-md bg-[#14172a] text-white placeholder-gray-400 border border-[#2b1b5e] resize-y focus:outline-none focus:ring-2 focus:ring-[#06b6d4] focus:border-[#06b6d4] shadow-inner"
          placeholder="Escribe tu apellido"
          onChange={(e) => setDescription(e.target.value)}
          value={apellido}
        />
      </div>

      <button
        type="submit"
        className="mt-4 w-full sm:w-auto px-5 py-3 rounded-md bg-[#8b5cf6] text-white font-semibold hover:bg-[#a78bfa] active:scale-95 transition transform"
      >
        Guardar nombre
      </button>

      <h2 className="mt-4 text-2xl font-bold text-neon-green">
        {title}
      </h2>
    </form>
  );
}

export default Taskform;
