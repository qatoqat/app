let player;
try { player = localStorage.getItem("glacier.player"); } catch {}
if (/[?&]player=ruffle(&|$)/.test(location.search)) { player = "ruffle"; try { localStorage.setItem("glacier.player", player); } catch {} }
if (player === "seaweed") location.replace("seaweed/" + location.search + location.hash);
else import("./glacier-bb4a8ec702be7447.js").then((page) => page.default());
