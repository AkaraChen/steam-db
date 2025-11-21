import { useState } from 'react'
import useSWR from 'swr'
import { Header } from './components/Header/Header'
import { GameGrid } from './components/GameGrid/GameGrid'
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

  const { data: profileData, error } = useSWR<ProfileResponse>(
    steamId ? `/api/profile/${steamId}` : null,
    fetcher
  )

  const handleSearch = () => {
    if (!inputSteamId.trim()) return
    setSteamId(inputSteamId)
  }

  const appids = profileData?.response?.games?.map(game => game.appid) || []

  return (
    <div className="app-container">
      <Header
        hasSearched={!!steamId}
        inputValue={inputSteamId}
        onInputChange={setInputSteamId}
        onSearch={handleSearch}
      />

      <main>
        {error && (
          <div className="error-state">
            <p>Could not load profile. Please check the Steam ID.</p>
          </div>
        )}

        {!error && appids.length > 0 && (
          <GameGrid appids={appids} />
        )}
      </main>
    </div>
  )
}

export default App
