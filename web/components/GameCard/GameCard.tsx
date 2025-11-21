import useSWR from 'swr'

const fetcher = (url: string) => fetch(url).then((res) => {
  if (!res.ok) throw new Error('Failed to fetch')
  return res.json()
})

interface GameCardProps {
  appid: number
}

export function GameCard({ appid }: GameCardProps) {
  const { data, error, isLoading } = useSWR(
    `/api/game/${appid}`,
    fetcher
  )

  if (isLoading) {
    return (
      <div className="relative w-full bg-bg-card border border-border rounded overflow-hidden flex flex-col pointer-events-none">
        <div className="w-full aspect-video bg-black overflow-hidden shrink-0">
          <div className="w-full h-full bg-bg-card-hover animate-pulse block" />
        </div>
        <div className="p-4 flex flex-col gap-2 flex-1 min-h-[140px]">
          <div className="bg-bg-card-hover rounded animate-pulse h-[2.8em] w-[70%]" />
          <div className="bg-bg-card-hover rounded animate-pulse w-full h-[1.2em]" />
          <div className="bg-bg-card-hover rounded animate-pulse w-[60%] h-[1.2em]" />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="relative w-full bg-bg-card border border-border rounded overflow-hidden flex items-center justify-center p-8 text-text-secondary text-center">
        <span>Failed to load</span>
      </div>
    )
  }

  const gameData = data?.[appid]?.data

  if (!gameData) {
    return (
      <div className="relative w-full bg-bg-card border border-border rounded overflow-hidden flex items-center justify-center p-8 text-text-secondary text-center">
        <span>No data</span>
      </div>
    )
  }

  return (
    <a
      href={`https://store.steampowered.com/app/${appid}`}
      target="_blank"
      rel="noopener noreferrer"
      className="relative w-full bg-bg-card border border-border rounded overflow-hidden transition-all duration-200 flex flex-col animate-fade-in hover:-translate-y-1 hover:shadow-card hover:border-accent cursor-pointer text-text-primary"
    >
      <div className="w-full aspect-video bg-black overflow-hidden shrink-0 group">
        <img
          src={gameData.header_image}
          alt={gameData.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-300 block group-hover:scale-105"
        />
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="text-base font-semibold leading-relaxed m-0 overflow-hidden line-clamp-2">
          {gameData.name}
        </h3>
        <p className="text-[0.85rem] text-text-secondary leading-normal m-0 h-[3.825em] overflow-hidden line-clamp-3">
          {gameData.short_description}
        </p>
      </div>
    </a>
  )
}
