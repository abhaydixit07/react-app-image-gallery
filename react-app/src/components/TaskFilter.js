const TaskFilter = ({ currentFilter, onFilterChange }) => {
  const filters = [
    { key: 'all', label: 'All Tasks', color: '' },
    { key: 'pending', label: 'Pending', color: 'amber' },
    { key: 'completed', label: 'Completed', color: 'green' }
  ];

  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {filters.map(({ key, label, color }) => (
        <button
          key={key}
          onClick={() => onFilterChange(key)}
          className={`px-4 py-2 rounded-full font-medium transition-all duration-200 transform hover:scale-105 ${
            currentFilter === key
              ? `bg-green-500 text-black shadow-md`
              : `bg-white text-gray-600 border border-gray-200 hover:border-${color}-500 hover:text-${color}-600`
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default TaskFilter;