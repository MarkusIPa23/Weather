<?php include 'script.js';?>
<!DOCTYPE html>
<html>
<body>

<button onclick="getLocation()">Try It</button>

<p id="demo"></p>

<script>
const x = document.getElementById("demo");

function getLocation() {
  try {
    navigator.geolocation.getCurrentPosition(showPosition);
  } catch(err) {
    x.innerHTML = err;
  }
}

function showPosition(position) {
  x.innerHTML = "Latitude: " + position.coords.latitude + 
  "<br>Longitude: " + position.coords.longitude;
}
</script>

<?php
$timezone = geoip_time_zone_by_country_and_region('LV', '');
if ($timezone) {
    echo 'Time zone for LV is: ' . $timezone;
}
?>

</body>
</html>