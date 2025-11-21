import './Toolbar.css'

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
    <div className="toolbar">
      <div className="stats">
        <span>{totalGames} Games Owned</span>
      </div>
      {showPagination && (
        <div className="pagination">
          <button 
            disabled={currentPage === 0} 
            onClick={onPrevious}
            className="nav-btn"
          >
            ←
          </button>
          <span className="page-info">{currentPage + 1} / {totalPages}</span>
          <button 
            disabled={currentPage >= totalPages - 1} 
            onClick={onNext}
            className="nav-btn"
          >
            →
          </button>
        </div>
      )}
    </div>
  )
}
