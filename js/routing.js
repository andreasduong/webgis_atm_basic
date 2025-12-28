function calculateRoute(start, end) {
  if (!start) {
    alert("Vui lòng chọn điểm xuất phát");
    return;
  }

  // Xóa route cũ
  if (routeLayer) {
    map.removeLayer(routeLayer);
  }

  var url =
    "https://router.project-osrm.org/route/v1/driving/" +
    start[1] + "," + start[0] + ";" +
    end[1] + "," + end[0] +
    "?overview=full&geometries=geojson";

  fetch(url)
    .then(res => res.json())
    .then(data => {
      var coords = data.routes[0].geometry.coordinates.map(c => [c[1], c[0]]);
      routeLayer = L.polyline(coords, { color: "blue", weight: 4 }).addTo(map);

      var distance = (data.routes[0].distance / 1000).toFixed(2);
      var duration = (data.routes[0].duration / 60).toFixed(1);

      alert("Khoảng cách: " + distance + " km\nThời gian: " + duration + " phút");
    });
}
