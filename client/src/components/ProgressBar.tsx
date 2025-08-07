interface ProgressBarProps {
  completedTasks: number;
  totalTasks: number;
  averageCompletionTime?: string | null;
}

export default function ProgressBar({ completedTasks, totalTasks, averageCompletionTime }: ProgressBarProps) {
  const progressPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const getProgressBarColor = () => {
    if (progressPercentage < 50) return "bg-red-500";
    if (progressPercentage <= 80) return "bg-yellow-500";
    return "bg-green-500";
  };

  return (
    <div className="mb-4 sm:mb-6">
      <div className="flex items-center justify-between mb-2 flex-wrap gap-1">
        <span className="text-xs sm:text-sm text-gray-600">Progress</span>
        <span className="text-xs sm:text-sm text-gray-600">
          {completedTasks} of {totalTasks} tasks
          {averageCompletionTime && (
            <span className="hidden sm:inline">, average time = {averageCompletionTime}</span>
          )}
        </span>
      </div>
      {averageCompletionTime && (
        <div className="text-xs text-gray-500 mb-2 sm:hidden">
          Average time: {averageCompletionTime}
        </div>
      )}
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`${getProgressBarColor()} h-2 rounded-full transition-all duration-300 ease-out`}
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>
      <div className="mt-1 text-right">
        <span className="text-xs sm:text-sm text-gray-600">
          {progressPercentage}%
        </span>
      </div>
    </div>
  );
}