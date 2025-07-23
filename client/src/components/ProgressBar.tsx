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
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-gray-600">Progress</span>
        <span className="text-sm text-gray-600">
          {completedTasks} of {totalTasks} tasks{averageCompletionTime ? `, average time = ${averageCompletionTime}` : ''}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`${getProgressBarColor()} h-2 rounded-full transition-all duration-300 ease-out`}
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>
      <div className="mt-1 text-right">
        <span className="text-sm text-gray-600">
          {progressPercentage}%
        </span>
      </div>
    </div>
  );
}