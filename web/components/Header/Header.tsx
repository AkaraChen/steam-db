import './Header.css'

interface HeaderProps {
  hasSearched: boolean
  inputValue: string
  onInputChange: (value: string) => void
  onSearch: () => void
}

export function Header({ hasSearched, inputValue, onInputChange, onSearch }: HeaderProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch()
  }

  return (
    <header className={hasSearched ? 'compact' : 'hero'}>
      <div className="header-content">
        <h1>Steam DB</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter Steam ID..."
            value={inputValue}
            onChange={(e) => onInputChange(e.target.value)}
            spellCheck={false}
          />
          <button type="submit">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </form>
      </div>
    </header>
  )
}
