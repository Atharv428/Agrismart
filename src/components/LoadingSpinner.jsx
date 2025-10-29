export function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
      <span className="inline-block h-4 w-4 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
      <span>{label}</span>
    </div>
  )
}


