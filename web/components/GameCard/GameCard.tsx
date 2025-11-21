import useSWR from 'swr'
import './GameCard.css'
import './SkeletonCard.css'

const fetcher = (url: string) => fetch(url).then((res) => {
  if (!res.ok) throw new Error('Failed to fetch')
  return res.json()
})

interface GameCardProps {
  appid: number
}

export function GameCard({ appid }: GameCardProps) {
  const { data, error, isLoading } = useSWR(
    `/api/game/${appid}`,
    fetcher
  )

  if (isLoading) {
    return (
      <div className="game-card skeleton">
        <div className="card-image-wrapper">
          <div className="skeleton-image" />
        </div>
        <div className="game-info">
          <div className="skeleton-text title" />
          <div className="skeleton-text desc" />
          <div className="skeleton-text desc short" />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="game-card error">
        <span>Failed to load</span>
      </div>
    )
  }

  const gameData = data?.[appid]?.data

  if (!gameData) {
    return (
      <div className="game-card error">
        <span>No data</span>
      </div>
    )
  }

  return (
    <div className="game-card fade-in">
      <div className="card-image-wrapper">
        <img src={gameData.header_image} alt={gameData.name} loading="lazy" />
      </div>
      <div className="game-info">
        <h3>{gameData.name}</h3>
        <p className="description">{gameData.short_description}</p>
      </div>
    </div>
  )
}
