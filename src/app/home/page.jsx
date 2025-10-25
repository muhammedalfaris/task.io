'use client';

import React, { useState } from 'react';
import { Plus, Calendar, User, CheckCircle2, Circle, Trash2, Clock } from 'lucide-react';

export default function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    assignee: '',
    deadline: ''
  });

  const handleAddTask = () => {
    if (formData.title && formData.assignee && formData.deadline) {
      setTasks([...tasks, {
        id: Date.now(),
        ...formData,
        completed: false,
        createdAt: new Date().toISOString()
      }]);
      setFormData({ title: '', description: '', assignee: '', deadline: '' });
      setShowForm(false);
    }
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const isOverdue = (deadline, completed) => {
    return new Date(deadline) < new Date() && !completed;
  };

  const getDaysUntil = (deadline) => {
    const days = Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24));
    return days;
  };

  const getTaskColor = (task) => {
    if (task.completed) return 'border-emerald-200 bg-emerald-50/30';
    const days = getDaysUntil(task.deadline);
    if (days < 0) return 'border-rose-200 bg-rose-50/50';
    if (days <= 2) return 'border-amber-200 bg-amber-50/50';
    return 'border-cyan-200 bg-cyan-50/30';
  };

  const getDeadlineColor = (task) => {
    if (task.completed) return 'text-emerald-600 bg-emerald-100';
    const days = getDaysUntil(task.deadline);
    if (days < 0) return 'text-rose-600 bg-rose-100';
    if (days <= 2) return 'text-amber-600 bg-amber-100';
    return 'text-cyan-600 bg-cyan-100';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-100 via-cyan-50 to-sky-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-lg shadow-lg sticky top-0 z-10 border-b border-teal-100">
        <div className="max-w-2xl mx-auto px-4 py-5">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-600 via-cyan-600 to-sky-600 bg-clip-text text-transparent">
              task.io
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></div>
                  <p className="text-sm font-medium text-gray-600">
                    {tasks.filter(t => !t.completed).length} active
                  </p>
                </div>
                <span className="text-gray-300">•</span>
                <p className="text-sm text-gray-500">
                  {tasks.filter(t => t.completed).length} done
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="relative bg-gradient-to-r from-teal-600 to-cyan-600 text-white p-3.5 rounded-2xl shadow-lg hover:shadow-xl active:scale-95 transition-all duration-200 group"
            >
              <Plus className={`w-6 h-6 transition-transform duration-300 ${showForm ? 'rotate-45' : ''}`} />
              <div className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 pb-24">
        {/* Add Task Form */}
        <div className={`transition-all duration-500 ease-out overflow-hidden ${showForm ? 'max-h-[500px] opacity-100 mb-6' : 'max-h-0 opacity-0'}`}>
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-6 space-y-4 border border-teal-100">
            <div className="relative">
              <input
                type="text"
                placeholder="Task title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-5 py-3.5 rounded-2xl border-2 border-teal-100 focus:border-teal-400 bg-teal-50/50 focus:bg-white outline-none transition-all duration-200 font-medium"
              />
            </div>
            <div className="relative">
              <textarea
                placeholder="Add a description..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-5 py-3.5 rounded-2xl border-2 border-cyan-100 focus:border-cyan-400 bg-cyan-50/50 focus:bg-white outline-none transition-all duration-200 resize-none"
                rows="2"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-sky-400" />
                <input
                  type="text"
                  placeholder="Assignee"
                  value={formData.assignee}
                  onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
                  className="w-full pl-12 pr-5 py-3.5 rounded-2xl border-2 border-sky-100 focus:border-sky-400 bg-sky-50/50 focus:bg-white outline-none transition-all duration-200"
                />
              </div>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-teal-400" />
                <input
                  type="date"
                  value={formData.deadline}
                  onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                  className="w-full pl-12 pr-5 py-3.5 rounded-2xl border-2 border-teal-100 focus:border-teal-400 bg-teal-50/50 focus:bg-white outline-none transition-all duration-200"
                />
              </div>
            </div>
            <button
              onClick={handleAddTask}
              className="w-full bg-gradient-to-r from-teal-600 via-cyan-600 to-sky-600 text-white py-4 rounded-2xl font-semibold hover:shadow-lg active:scale-98 transition-all duration-200 relative overflow-hidden group"
            >
              <span className="relative z-10">Create Task</span>
              <div className="absolute inset-0 bg-gradient-to-r from-sky-600 via-cyan-600 to-teal-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        </div>

        {/* Task List */}
        <div className="space-y-4">
          {tasks.length === 0 ? (
            <div className="text-center py-20">
              <div className="relative w-24 h-24 mx-auto mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-200 to-cyan-200 rounded-full animate-pulse"></div>
                <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-12 h-12 text-cyan-400" />
                </div>
              </div>
              <p className="text-gray-600 text-lg font-medium">No tasks yet</p>
              <p className="text-gray-400 text-sm mt-2">Create your first task to get started</p>
            </div>
          ) : (
            tasks.map((task, index) => (
              <div
                key={task.id}
                className={`bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-5 transition-all duration-300 hover:shadow-xl hover:scale-[1.02] border-2 ${getTaskColor(task)}`}
                style={{
                  animation: `slideInBounce 0.5s ease-out ${index * 0.1}s both`
                }}
              >
                <div className="flex items-start gap-4">
                  <button
                    onClick={() => toggleComplete(task.id)}
                    className="mt-1 flex-shrink-0 transition-all duration-300 active:scale-90"
                  >
                    {task.completed ? (
                      <div className="relative">
                        <CheckCircle2 className="w-7 h-7 text-emerald-500" />
                        <div className="absolute inset-0 bg-emerald-400 rounded-full blur-md opacity-50 animate-pulse"></div>
                      </div>
                    ) : (
                      <Circle className="w-7 h-7 text-gray-300 hover:text-cyan-500 transition-colors duration-200" />
                    )}
                  </button>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-bold text-lg text-gray-800 transition-all duration-300 ${task.completed ? 'line-through text-gray-400' : ''}`}>
                      {task.title}
                    </h3>
                    {task.description && (
                      <p className={`text-sm text-gray-600 mt-2 leading-relaxed ${task.completed ? 'line-through text-gray-400' : ''}`}>
                        {task.description}
                      </p>
                    )}
                    
                    <div className="flex flex-wrap gap-2 mt-4">
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-sky-100 text-sky-700 text-sm font-medium">
                        <User className="w-4 h-4" />
                        <span>{task.assignee}</span>
                      </div>
                      <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-medium ${getDeadlineColor(task)}`}>
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(task.deadline)}</span>
                      </div>
                      {!task.completed && getDaysUntil(task.deadline) >= 0 && getDaysUntil(task.deadline) <= 7 && (
                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-100 text-amber-700 text-sm font-medium">
                          <Clock className="w-4 h-4" />
                          <span>{getDaysUntil(task.deadline)}d left</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="flex-shrink-0 text-gray-400 hover:text-rose-500 hover:bg-rose-50 p-2 rounded-xl active:scale-90 transition-all duration-200"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes slideInBounce {
          0% {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          60% {
            opacity: 1;
            transform: translateY(-5px) scale(1.02);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
}