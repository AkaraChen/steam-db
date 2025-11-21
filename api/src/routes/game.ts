import Elysia from "elysia";

export const game = new Elysia({
    prefix: "/game"
}).get("/:appid", async ({ params }) => {
    const { appid } = params;
    const url = new URL(`https://store.steampowered.com/api/appdetails`);
    url.searchParams.set("appids", appid);
    const res = await fetch(url);
    if (!res.ok) {
        throw new Error(`Failed to fetch game details for appid: ${appid}`);
    }
    const data = await res.json();
    return data;
});
