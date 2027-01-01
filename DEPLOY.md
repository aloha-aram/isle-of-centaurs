# Bellwether • Isle of Centaurs
A cooperative investigation for a small, trusted playtest group. Split up around the market, compare evidence with say, and take a forecast to council. Try inspect, lamp and thread.

## Coolify
Create a Git application using main, Docker Compose and /compose.yaml. Set PLAY_PASSWORD in Coolify at runtime to a random password of at least 16 ASCII letters and digits. Route HTTPS to bellwether on internal port 8080. Never send the password over plain HTTP. The browser login is player with the shared password. /health returns ok for liveness only. Verify / challenges anonymous users and test two profiles with different names and one fellowship code. Recheck after redeploy.

Keep one replica. The saves volume holds /data/worlds.json. Back it up before updates and retain the volume on redeploy. A shared password limits entry but gives no individual identity guarantees. Use fictional names and messages. Anyone admitted can join a known code. No public registration or moderation. The last 60 dispatches per group persist with discoveries and experiments.

## Local
Node 24, no packages. Run node server.js on loopback and visit http://localhost:8080. Run node test.js in another terminal against a disposable local server only. The tests simulate two clients and write a test game. Open index.html directly for solo mode.
