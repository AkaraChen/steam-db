import { useState } from 'react'
import useSWR from 'swr'
import './App.css'

const fetcher = (url: string) => fetch(url).then((res) => {
  if (!res.ok) throw new Error('Failed to fetch')
  return res.json()
})

interface Game {
  appid: number
  name: string
  playtime_forever: number
  img_icon_url: string
}

interface ProfileResponse {
  response: {
    game_count: number
    games: Game[]
  }
}

function SkeletonCard() {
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

function GameItem({ appid }: { appid: number }) {
  const { data, error, isLoading } = useSWR(
    `/api/game/${appid}`,
    fetcher
  )

  if (isLoading) return <SkeletonCard />
  if (error) return <div className="game-card error"><span>Failed to load</span></div>

  // The API returns { [appid]: { success: boolean, data: ... } }
  const gameData = data?.[appid]?.data

  if (!gameData) return <div className="game-card error"><span>No data</span></div>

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

function App() {
  const [inputSteamId, setInputSteamId] = useState('')
  const [steamId, setSteamId] = useState('')
  const [page, setPage] = useState(0)

  const { data: profileData, error, isLoading } = useSWR<ProfileResponse>(
    steamId ? `/api/profile/${steamId}` : null,
    fetcher
  )

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputSteamId.trim()) return
    setSteamId(inputSteamId)
    setPage(0)
  }

  const games = profileData?.response?.games || []
  const totalGames = games.length
  const totalPages = Math.ceil(totalGames / 10)
  
  const currentGames = games.slice(page * 10, (page + 1) * 10)

  return (
    <div className="app-container">
      <header className={steamId ? 'compact' : 'hero'}>
        <div className="header-content">
          <h1>Steam DB</h1>
          <form onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Enter Steam ID..."
              value={inputSteamId}
              onChange={(e) => setInputSteamId(e.target.value)}
              spellCheck={false}
            />
            <button type="submit">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </button>
          </form>
        </div>
      </header>

      <main>
        {isLoading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Fetching profile...</p>
          </div>
        )}
        
        {error && (
          <div className="error-state">
            <p>Could not load profile. Please check the Steam ID.</p>
          </div>
        )}
        
        {!isLoading && !error && games.length > 0 && (
          <>
            <div className="toolbar">
              <div className="stats">
                <span>{totalGames} Games Owned</span>
              </div>
              <div className="pagination">
                <button 
                  disabled={page === 0} 
                  onClick={() => setPage(p => Math.max(0, p - 1))}
                  className="nav-btn"
                >
                  ←
                </button>
                <span className="page-info">{page + 1} / {totalPages}</span>
                <button 
                  disabled={page >= totalPages - 1} 
                  onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
                  className="nav-btn"
                >
                  →
                </button>
              </div>
            </div>

            <div className="game-grid">
              {currentGames.map((game) => (
                <GameItem key={game.appid} appid={game.appid} />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  )
}

export default App
