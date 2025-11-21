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
    <header className={`
      z-[100] border-border transition-all duration-300 ease-in-out
      ${hasSearched
        ? 'sticky top-0 bg-bg-body/80 backdrop-blur-header border-b py-4'
        : 'relative bg-transparent border-0 pt-[15vh] pb-8 w-full max-tablet:pt-[10vh]'
      }
    `}>
      <div className={`
        max-w-app mx-auto px-8 flex items-center
        ${hasSearched
          ? 'flex-row justify-between gap-8 max-tablet:flex-col max-tablet:gap-4'
          : 'flex-col gap-6'
        }
      `}>
        <h1 className={`
          font-extrabold tracking-tight gradient-text m-0
          ${hasSearched
            ? 'text-2xl max-tablet:text-xl'
            : 'text-[2.5rem] max-tablet:text-[2rem]'
          }
        `}>
          Steam DB
        </h1>
        <form onSubmit={handleSubmit} className="flex gap-2 w-full max-w-form relative">
          <input
            type="text"
            placeholder="Enter Steam ID..."
            value={inputValue}
            onChange={(e) => onInputChange(e.target.value)}
            spellCheck={false}
            className="w-full px-4 py-3 bg-bg-card border border-border rounded text-text-primary text-base transition-all duration-200 focus:outline-none focus:border-accent focus:shadow-[0_0_0_2px_rgba(102,192,244,0.2)]"
          />
          <button
            type="submit"
            className="flex items-center justify-center px-4 bg-accent text-white border-0 rounded cursor-pointer transition-colors duration-200 hover:bg-accent-hover"
          >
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
