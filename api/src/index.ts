import { Elysia } from "elysia";
import { profile } from "./routes/profile";
import { game } from "./routes/game";

const app = new Elysia()
  .get("/", () => "Hello Elysia")
  .use(profile)
  .use(game)
  .listen(3000)

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
