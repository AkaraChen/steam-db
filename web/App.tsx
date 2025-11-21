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

function GameItem({ appid }: { appid: number }) {
  const { data, error, isLoading } = useSWR(
    `/api/game/${appid}`,
    fetcher
  )

  if (isLoading) return <div className="game-card loading">Loading...</div>
  if (error) return <div className="game-card error">Failed to load</div>

  // The API returns { [appid]: { success: boolean, data: ... } }
  const gameData = data?.[appid]?.data

  if (!gameData) return <div className="game-card error">No data</div>

  return (
    <div className="game-card">
      <img src={gameData.header_image} alt={gameData.name} />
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
    setSteamId(inputSteamId)
    setPage(0)
  }

  const games = profileData?.response?.games || []
  const totalGames = games.length
  const totalPages = Math.ceil(totalGames / 10)
  
  const currentGames = games.slice(page * 10, (page + 1) * 10)

  return (
    <div className="container">
      <header>
        <h1>Steam DB</h1>
        <form onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Enter Steam ID"
            value={inputSteamId}
            onChange={(e) => setInputSteamId(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      </header>

      <main>
        {isLoading && <p>Loading profile...</p>}
        {error && <p>Error loading profile</p>}
        
        {games.length > 0 && (
          <>
            <div className="pagination">
              <button 
                disabled={page === 0} 
                onClick={() => setPage(p => Math.max(0, p - 1))}
              >
                Previous
              </button>
              <span>Page {page + 1} of {totalPages}</span>
              <button 
                disabled={page >= totalPages - 1} 
                onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
              >
                Next
              </button>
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
