import Elysia from "elysia";

export const game = new Elysia({
    prefix: "/game"
}).get("/:appid", async ({ params }) => {
    const { appid } = params;
    const url = new URL(`https://store.steampowered.com/api/appdetails`);
    url.searchParams.set("appids", appid);
    
    const res = await fetch(url, {
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
    });
    
    if (!res.ok) {
        throw new Error(`Failed to fetch game details for appid: ${appid}`);
    }
    const data = await res.json();
    return data;
});
