const StudentSkeleton = () => (
  <div className="glass-card rounded-2xl p-5 animate-pulse">
    <div className="flex items-start justify-between">
      <div className="flex-1">
        <div className="h-5 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
        <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
      </div>
      <div className="flex gap-2">
        <div className="h-6 w-6 bg-gray-300 dark:bg-gray-700 rounded"></div>
        <div className="h-6 w-6 bg-gray-300 dark:bg-gray-700 rounded"></div>
      </div>
    </div>
    <div className="mt-4 space-y-3"> {[...Array(4)].map((_, i) => (
        <div key={i} className="flex justify-between">
          <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-1/4"></div>
          <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-1/3"></div>
        </div>
      ))}
    </div>
  </div>
);

export default StudentSkeleton;