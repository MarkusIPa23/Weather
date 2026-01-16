<?php
$timezoneInfo = '';
if (function_exists('geoip_time_zone_by_country_and_region')) {
    $tz = @geoip_time_zone_by_country_and_region('LV', '');
    if ($tz) {
        $timezoneInfo = 'Time zone for LV is: ' . htmlspecialchars($tz);
    }
}
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Weather demo — Animated icons</title>

  <style>
    :root { --bg: #0e1621; --muted: rgba(255,255,255,.65); --accent: #ffcc00; color-scheme: dark; }
    html,body { height:100%; margin:0; font-family: system-ui,-apple-system,Segoe UI,Roboto,Ubuntu,"Helvetica Neue",Arial; background:linear-gradient(180deg,#071124 0%,#0e1621 100%); color:#fff; }
    .container { max-width:980px; margin:30px auto; padding:24px; }
    h1 { margin:0 0 12px; font-size:1.6rem; }
    .controls { display:flex; gap:8px; margin:12px 0 18px; align-items:center; flex-wrap:wrap; }
    input[type="text"] { padding:8px 10px; border-radius:6px; border:1px solid rgba(255,255,255,.08); background:rgba(255,255,255,.03); color:inherit; min-width:200px; }
    button { padding:8px 12px; border-radius:6px; border:0; background:var(--accent); color:#111; cursor:pointer; }
    #geo-status { color:var(--muted); font-size:.95rem; margin-left:8px; }
    #weather-info { display:none; margin-top:18px; padding:16px; background:rgba(255,255,255,.03); border-radius:8px; }
    .row { display:flex; gap:20px; align-items:center; flex-wrap:wrap; }
    .weather-main { min-width:200px; }
    .meta { color:var(--muted); font-size:.9rem; }
    footer { margin-top:18px; color:var(--muted); font-size:.85rem; }
    a { color:inherit; text-decoration:underline; }
    @media (max-width:560px) { .row { flex-direction:column; align-items:flex-start; } }
  </style>
</head>
<body>
  <div class="container" role="main">
    <h1>Animated Weather Icons — Demo</h1>
    <p class="meta">A simple human-friendly demo that shows current weather for a city or your current location.</p>

    <div class="controls" aria-live="polite">
      <input id="city-input" type="text" inputmode="text" placeholder="Enter city name (e.g. London)" aria-label="City name" />
      <button id="city-input-btn" type="button">Get Weather</button>
      <button id="geo-btn" type="button">Use my location</button>
      <span id="geo-status" aria-hidden="true"><?= $timezoneInfo ?></span>
    </div>

    <div id="weather-info" aria-hidden="true">
      <div class="row">
        <div class="weather-main">
          <div id="city-name" style="font-weight:600; font-size:1.2rem">—</div>
          <div id="date" class="meta">—</div>
          <div id="temperature" style="font-size:2rem; margin-top:6px">—</div>
          <div id="description" class="meta" style="margin-top:6px">—</div>
          <div id="wind-speed" class="meta" style="margin-top:6px">—</div>
        </div>

        <?php include 'HTML.php'; ?>
      </div>
    </div>

    <footer>
      by <a href="https://codepen.io/ysajid" target="_blank" rel="noopener noreferrer">ysajid</a>
      — Inspired by <a href="https://codepen.io/joshbader/pen/EjXgqr" target="_blank" rel="noopener noreferrer">this pen</a>
    </footer>
  </div>

  <script src="script.js" defer></script>
</body>
</html>