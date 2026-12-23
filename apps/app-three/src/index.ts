import pkg from "../package.json";

async function eventHandler(event: FetchEvent): Promise<Response> {
  return new Response(`hello from app-three version ${pkg.version}`);
}

addEventListener("fetch", (event: FetchEvent) => {
  event.respondWith(eventHandler(event));
});
