import Elysia from "elysia";

export const profile = new Elysia({
    prefix: "/profile"
}).get("/:steamid", async ({ params }) => {
    const { steamid } = params;
    const url = new URL(`http://api.steampowered.com/IPlayerService/GetOwnedGames/v0001`);
    url.searchParams.set("key", process.env.STEAM_KEY!);
    url.searchParams.set("steamid", steamid);
    url.searchParams.set("include_appinfo", "true");
    url.searchParams.set("format", "json");
    const res = await fetch(url);
    if (!res.ok) {
        throw new Error(`Failed to fetch profile for steamid: ${steamid}`);
    }
    const data = await res.json();
    return data
})
