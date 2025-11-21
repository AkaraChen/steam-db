interface ToolbarProps {
  totalGames: number
  currentPage: number
  totalPages: number
  onPrevious: () => void
  onNext: () => void
  showPagination?: boolean
}

export function Toolbar({
  totalGames,
  currentPage,
  totalPages,
  onPrevious,
  onNext,
  showPagination = true
}: ToolbarProps) {
  return (
    <div className="flex justify-between items-center mb-8 pb-4 border-b border-border max-tablet:flex-col max-tablet:items-start max-tablet:gap-4">
      <div className="text-text-secondary text-[0.9rem] font-medium">
        <span>{totalGames} Games Owned</span>
      </div>
      {showPagination && (
        <div className="flex items-center gap-2 bg-bg-card p-1 rounded border border-border">
          <button
            disabled={currentPage === 0}
            onClick={onPrevious}
            className="bg-transparent text-text-primary py-2 px-3 rounded hover:bg-bg-card-hover disabled:opacity-30 disabled:cursor-not-allowed"
          >
            ←
          </button>
          <span className="font-variant-numeric-tabular text-[0.9rem] px-2 text-text-secondary">
            {currentPage + 1} / {totalPages}
          </span>
          <button
            disabled={currentPage >= totalPages - 1}
            onClick={onNext}
            className="bg-transparent text-text-primary py-2 px-3 rounded hover:bg-bg-card-hover disabled:opacity-30 disabled:cursor-not-allowed"
          >
            →
          </button>
        </div>
      )}
    </div>
  )
}
