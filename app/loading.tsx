export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="relative inline-flex">
          <div className="w-12 h-12 rounded-full border-4 border-fire-500/20 border-t-fire-500 animate-spin" />
        </div>
        <p className="mt-4 text-gray-400 text-sm">Loading...</p>
      </div>
    </div>
  );
}