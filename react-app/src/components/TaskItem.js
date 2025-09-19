import { Check, Trash2, Clock } from 'lucide-react';

const TaskItem = ({ task, onToggle, onDelete }) => {
  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className={`bg-white rounded-lg shadow-sm border-l-4 transition-all duration-200 hover:shadow-md ${
      task.completed 
        ? 'border-green-500 bg-green-50' 
        : 'border-blue-500 hover:border-blue-600'
    }`}>
      <div className="p-4">
        <div className="flex items-start space-x-3">
          {/* Toggle Button */}
          <button
            onClick={onToggle}
            className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
              task.completed
                ? 'bg-green-500 border-green-500 text-white'
                : 'border-gray-300 hover:border-blue-500'
            }`}
          >
            {task.completed && <Check className="w-4 h-4" />}
          </button>

          {/* Task Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className={`font-medium transition-all duration-200 ${
                  task.completed 
                    ? 'text-gray-500 line-through' 
                    : 'text-gray-900'
                }`}>
                  {task.title}
                </h3>
                {task.description && (
                  <p className={`mt-1 text-sm transition-all duration-200 ${
                    task.completed 
                      ? 'text-gray-400 line-through' 
                      : 'text-gray-600'
                  }`}>
                    {task.description}
                  </p>
                )}
                <div className="flex items-center mt-2 text-xs text-gray-400">
                  <Clock className="w-3 h-3 mr-1" />
                  {formatDate(task.createdAt)}
                </div>
              </div>

              {/* Delete Button */}
              <button
                onClick={onDelete}
                className="flex-shrink-0 p-1 text-gray-400 hover:text-red-500 transition-colors duration-200"
                title="Delete task"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;