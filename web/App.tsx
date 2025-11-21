import { useState } from 'react'
import useSWR from 'swr'
import { Header } from './components/Header/Header'
import { GameGrid } from './components/GameGrid/GameGrid'
import { SkeletonCard } from './components/GameCard/SkeletonCard'
import { useUrlParamState } from './hooks/useUrlParamState'
import './App.css'

const fetcher = (url: string) => fetch(url).then((res) => {
  if (!res.ok) throw new Error('Failed to fetch')
  return res.json()
})

interface ProfileResponse {
  response: {
    game_count: number
    games: Array<{
      appid: number
      name: string
      playtime_forever: number
      img_icon_url: string
    }>
  }
}

function App() {
  const [steamId, setSteamId] = useUrlParamState<string>('steamid', '')
  const [inputSteamId, setInputSteamId] = useState<string>(steamId)

  const { data: profileData, error, isLoading } = useSWR<ProfileResponse>(
    steamId ? `/api/profile/${steamId}` : null,
    fetcher
  )

  const handleSearch = () => {
    if (!inputSteamId.trim()) return
    setSteamId(inputSteamId)
  }

  const games = profileData?.response?.games || []

  return (
    <div className="app-container">
      <Header
        hasSearched={!!steamId}
        inputValue={inputSteamId}
        onInputChange={setInputSteamId}
        onSearch={handleSearch}
      />

      <main>
        {isLoading && (
          <div className="game-grid">
            {Array.from({ length: 9 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}
        
        {error && (
          <div className="error-state">
            <p>Could not load profile. Please check the Steam ID.</p>
          </div>
        )}
        
        {!isLoading && !error && games.length > 0 && (
          <GameGrid games={games} />
        )}
      </main>
    </div>
  )
}

export default App
