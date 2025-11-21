import { useEffect, useRef } from 'react'

interface InfiniteLoaderProps {
  onLoadMore: () => void
  hasMore: boolean
  isLoading: boolean
}

export function InfiniteLoader({ onLoadMore, hasMore, isLoading }: InfiniteLoaderProps) {
  const observerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!hasMore || isLoading) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          onLoadMore()
        }
      },
      { threshold: 0.1 }
    )

    if (observerRef.current) {
      observer.observe(observerRef.current)
    }

    return () => {
      if (observerRef.current) {
        observer.unobserve(observerRef.current)
      }
    }
  }, [hasMore, isLoading, onLoadMore])

  if (!hasMore) return null

  return (
    <div ref={observerRef} className="min-h-[100px] flex items-center justify-center my-8">
      {isLoading && (
        <div className="text-center text-text-secondary">
          <div className="w-10 h-10 border-[3px] border-bg-card-hover border-t-accent rounded-full mx-auto mb-4 animate-spin"></div>
          <p>Loading more...</p>
        </div>
      )}
    </div>
  )
}
