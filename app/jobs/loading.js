export default function Loading() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="h-10 bg-muted rounded w-1/2 mb-4 animate-pulse"></div>
          <div className="h-6 bg-muted rounded w-3/4 animate-pulse"></div>
        </div>

        <div className="mb-8 space-y-4">
          <div className="h-10 bg-muted rounded animate-pulse"></div>
          <div className="flex gap-4">
            <div className="h-10 bg-muted rounded w-48 animate-pulse"></div>
            <div className="h-10 bg-muted rounded w-48 animate-pulse"></div>
          </div>
        </div>

        <div className="space-y-6">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="border rounded-lg p-6 animate-pulse">
              <div className="h-6 bg-muted rounded w-1/3 mb-2"></div>
              <div className="h-4 bg-muted rounded w-1/4 mb-4"></div>
              <div className="h-4 bg-muted rounded w-full mb-2"></div>
              <div className="h-4 bg-muted rounded w-2/3"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
