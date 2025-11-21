import { useState, useEffect } from 'react'
import { useBreakpoint } from '../../hooks/useBreakpoint'
import { useUrlParamState } from '../../hooks/useUrlParamState'
import { GameCard } from '../GameCard/GameCard'
import { Toolbar } from '../Toolbar/Toolbar'
import { InfiniteLoader } from '../InfiniteLoader/InfiniteLoader'

interface GameGridProps {
  appids: number[]
}

const ITEMS_PER_PAGE = {
  mobile: 10,    // Infinite scroll, load 10 at a time
  tablet: 6,     // 2 columns × 3 rows
  desktop: 9,    // 3 columns × 3 rows
}

export function GameGrid({ appids }: GameGridProps) {
  const breakpoint = useBreakpoint()
  const [page, setPage] = useUrlParamState<number>('page', 0)
  const [loadedCount, setLoadedCount] = useState(ITEMS_PER_PAGE[breakpoint])

  // Reset page when appids list changes
  useEffect(() => {
    setPage(0)
  }, [appids.length, setPage])

  const isMobile = breakpoint === 'mobile'
  const itemsPerPage = ITEMS_PER_PAGE[breakpoint]

  // Mobile: show progressively loaded items
  // Tablet/Desktop: show paginated items
  const displayedAppids = isMobile
    ? appids.slice(0, loadedCount)
    : appids.slice(page * itemsPerPage, (page + 1) * itemsPerPage)

  const totalPages = Math.ceil(appids.length / itemsPerPage)
  const hasMore = loadedCount < appids.length

  const handleLoadMore = () => {
    setLoadedCount(prev => Math.min(prev + ITEMS_PER_PAGE.mobile, appids.length))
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
        totalGames={appids.length}
        currentPage={page}
        totalPages={totalPages}
        onPrevious={handlePrevious}
        onNext={handleNext}
        showPagination={!isMobile}
      />

      <div className="grid gap-6 grid-cols-1 w-full max-w-full mx-auto tablet:grid-cols-2 tablet:max-w-[768px] desktop:grid-cols-3 desktop:max-w-wide">
        {displayedAppids.map((appid) => (
          <GameCard key={appid} appid={appid} />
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
