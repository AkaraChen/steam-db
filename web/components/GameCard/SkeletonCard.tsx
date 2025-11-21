import './SkeletonCard.css'

export function SkeletonCard() {
  return (
    <div className="game-card skeleton">
      <div className="skeleton-image" />
      <div className="game-info">
        <div className="skeleton-text title" />
        <div className="skeleton-text desc" />
        <div className="skeleton-text desc short" />
      </div>
    </div>
  )
}
