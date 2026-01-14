export default function LoadingGrid() {
  return (
    <div className="p-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="h-60 border rounded-lg animate-pulse bg-gray-100"
        />
      ))}
    </div>
  );
}
