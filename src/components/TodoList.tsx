import { TodoItem } from "./TodoItem";
import { TodoForm } from "./TodoForm";
import { useTodos } from "../hooks/useTodos";
import { useAuth } from "../hooks/useAuth";
import { LogOut, CheckCircle, Circle, Loader2 } from "lucide-react";

export function TodoList() {
  const { user, signOut } = useAuth();
  const {
    todos,
    loading,
    error,
    createTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
  } = useTodos(user?.id);

  const handleCreateTodo = async (title: string, description: string) => {
    await createTodo({ title, description });
  };

  const handleUpdateTodo = async (
    id: string,
    title: string,
    description: string
  ) => {
    await updateTodo(id, { title, description });
  };

  const handleSignOut = async () => {
    await signOut();
  };

  const completedCount = todos.filter((todo) => todo.completed).length;
  const totalCount = todos.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                My Todo List
              </h1>
              <p className="text-gray-600">Welcome back, {user?.email}</p>
            </div>
            <button
              onClick={handleSignOut}
              className="flex items-center px-4 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5 mr-2" />
              Sign Out
            </button>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-6 mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <Circle className="w-5 h-5 text-gray-400" />
              <span className="text-sm text-gray-600">
                {totalCount - completedCount} pending
              </span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-sm text-gray-600">
                {completedCount} completed
              </span>
            </div>
            <div className="text-sm text-gray-500">Total: {totalCount}</div>
          </div>
        </div>

        {/* Add Todo Form */}
        <TodoForm onSubmit={handleCreateTodo} />

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
            <p className="text-red-600">{error}</p>
          </div>
        )}

        {/* Loading State */}
        {loading && todos.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <Loader2 className="w-8 h-8 animate-spin text-indigo-600 mx-auto mb-4" />
            <p className="text-gray-600">Loading your todos...</p>
          </div>
        ) : (
          /* Todo List */
          <div className="space-y-4">
            {todos.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                <CheckCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-gray-900 mb-2">
                  No todos yet
                </h3>
                <p className="text-gray-600">
                  Create your first todo to get started!
                </p>
              </div>
            ) : (
              todos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onUpdate={handleUpdateTodo}
                  onDelete={deleteTodo}
                />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
