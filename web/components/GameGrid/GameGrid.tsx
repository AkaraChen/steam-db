import { useState, useEffect } from 'react'
import { useBreakpoint } from '../../hooks/useBreakpoint'
import { useUrlParamState } from '../../hooks/useUrlParamState'
import { GameCard } from '../GameCard/GameCard'
import { Toolbar } from '../Toolbar/Toolbar'
import { InfiniteLoader } from '../InfiniteLoader/InfiniteLoader'
import './GameGrid.css'

interface Game {
  appid: number
  name: string
  playtime_forever: number
  img_icon_url: string
}

interface GameGridProps {
  games: Game[]
}

const ITEMS_PER_PAGE = {
  mobile: 10,    // Infinite scroll, load 10 at a time
  tablet: 6,     // 2 columns × 3 rows
  desktop: 9,    // 3 columns × 3 rows
}

export function GameGrid({ games }: GameGridProps) {
  const breakpoint = useBreakpoint()
  const [page, setPage] = useUrlParamState<number>('page', 0)
  const [loadedCount, setLoadedCount] = useState(ITEMS_PER_PAGE[breakpoint])

  // Reset page when games list changes
  useEffect(() => {
    setPage(0)
  }, [games.length, setPage])

  const isMobile = breakpoint === 'mobile'
  const itemsPerPage = ITEMS_PER_PAGE[breakpoint]

  // Mobile: show progressively loaded items
  // Tablet/Desktop: show paginated items
  const displayedGames = isMobile 
    ? games.slice(0, loadedCount)
    : games.slice(page * itemsPerPage, (page + 1) * itemsPerPage)

  const totalPages = Math.ceil(games.length / itemsPerPage)
  const hasMore = loadedCount < games.length

  const handleLoadMore = () => {
    setLoadedCount(prev => Math.min(prev + ITEMS_PER_PAGE.mobile, games.length))
  }

  const handlePrevious = () => {
    setPage(Math.max(0, page - 1))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNext = () => {
    setPage(Math.min(totalPages - 1, page + 1))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Reset loaded count when breakpoint changes
  useEffect(() => {
    setLoadedCount(ITEMS_PER_PAGE[breakpoint])
  }, [breakpoint])

  return (
    <>
      <Toolbar
        totalGames={games.length}
        currentPage={page}
        totalPages={totalPages}
        onPrevious={handlePrevious}
        onNext={handleNext}
        showPagination={!isMobile}
      />

      <div className="game-grid">
        {displayedGames.map((game) => (
          <GameCard key={game.appid} appid={game.appid} />
        ))}
      </div>

      {isMobile && (
        <InfiniteLoader
          onLoadMore={handleLoadMore}
          hasMore={hasMore}
          isLoading={false}
        />
      )}
    </>
  )
}
