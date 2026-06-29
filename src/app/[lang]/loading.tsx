export default function Loading() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <div className="h-16 border-b border-gray-200 dark:border-gray-800" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        {/* Hero skeleton */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <div className="h-8 w-48 bg-gray-200 dark:bg-gray-800 rounded-full mx-auto mb-8 animate-pulse" />
          <div className="h-16 w-3/4 bg-gray-200 dark:bg-gray-800 rounded-xl mx-auto mb-6 animate-pulse" />
          <div className="h-6 w-1/2 bg-gray-100 dark:bg-gray-800/50 rounded-lg mx-auto mb-10 animate-pulse" />
          <div className="flex gap-4 justify-center">
            <div className="h-12 w-36 bg-gray-200 dark:bg-gray-800 rounded-xl animate-pulse" />
            <div className="h-12 w-36 bg-gray-100 dark:bg-gray-800/50 rounded-xl animate-pulse" />
          </div>
        </div>
        {/* Cards skeleton */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="p-8 rounded-2xl bg-gray-50 dark:bg-gray-800/50 animate-pulse">
              <div className="w-14 h-14 rounded-xl bg-gray-200 dark:bg-gray-700 mb-5" />
              <div className="h-6 w-3/4 bg-gray-200 dark:bg-gray-700 rounded-lg mb-3" />
              <div className="space-y-2">
                <div className="h-4 bg-gray-100 dark:bg-gray-700/50 rounded" />
                <div className="h-4 bg-gray-100 dark:bg-gray-700/50 rounded w-5/6" />
                <div className="h-4 bg-gray-100 dark:bg-gray-700/50 rounded w-4/6" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
