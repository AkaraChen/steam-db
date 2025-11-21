import { useEffect, useRef } from 'react'
import './InfiniteLoader.css'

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
    <div ref={observerRef} className="infinite-loader">
      {isLoading && (
        <div className="loader-spinner">
          <div className="spinner"></div>
          <p>Loading more...</p>
        </div>
      )}
    </div>
  )
}
