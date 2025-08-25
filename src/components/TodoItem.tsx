import { useState } from 'react';
import { Check, Edit2, Trash2, Save, X } from 'lucide-react';
import { clsx } from 'clsx';
import type { Database } from '../lib/supabase';

type Todo = Database['public']['Tables']['todos']['Row'];

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string, completed: boolean) => Promise<void>;
  onUpdate: (id: string, title: string, description: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export function TodoItem({ todo, onToggle, onUpdate, onDelete }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!editTitle.trim()) return;
    
    setLoading(true);
    await onUpdate(todo.id, editTitle.trim(), editDescription.trim());
    setIsEditing(false);
    setLoading(false);
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setEditDescription(todo.description);
    setIsEditing(false);
  };

  const handleToggle = async () => {
    setLoading(true);
    await onToggle(todo.id, !todo.completed);
    setLoading(false);
  };

  const handleDelete = async () => {
    setLoading(true);
    await onDelete(todo.id);
    setLoading(false);
  };

  if (isEditing) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="space-y-4">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder="Todo title"
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
            rows={2}
            placeholder="Description"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={loading || !editTitle.trim()}
              className="flex items-center px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
            >
              <Save className="w-4 h-4 mr-1" />
              Save
            </button>
            <button
              onClick={handleCancel}
              disabled={loading}
              className="flex items-center px-3 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 transition-colors"
            >
              <X className="w-4 h-4 mr-1" />
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={clsx(
      "bg-white rounded-xl shadow-sm border border-gray-200 p-6 transition-all duration-200",
      todo.completed && "opacity-75"
    )}>
      <div className="flex items-start gap-4">
        <button
          onClick={handleToggle}
          disabled={loading}
          className={clsx(
            "flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200",
            todo.completed
              ? "bg-green-500 border-green-500 text-white"
              : "border-gray-300 hover:border-indigo-500"
          )}
        >
          {todo.completed && <Check className="w-4 h-4" />}
        </button>

        <div className="flex-1 min-w-0">
          <h3 className={clsx(
            "font-medium text-gray-900 mb-1",
            todo.completed && "line-through text-gray-500"
          )}>
            {todo.title}
          </h3>
          {todo.description && (
            <p className={clsx(
              "text-gray-600 text-sm",
              todo.completed && "line-through text-gray-400"
            )}>
              {todo.description}
            </p>
          )}
          <p className="text-xs text-gray-400 mt-2">
            Created {new Date(todo.created_at).toLocaleDateString()}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setIsEditing(true)}
            disabled={loading}
            className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleDelete}
            disabled={loading}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}