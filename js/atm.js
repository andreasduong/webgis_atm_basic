fetch("data/atm.json")
  .then(res => res.json())
  .then(atms => {
    var markers = [];

    atms.forEach(atm => {
      var marker = L.marker([atm.lat, atm.lng]).addTo(map);
      marker.bindPopup(atm.name);

      marker.on("click", function () {
        calculateRoute(startPoint, [atm.lat, atm.lng]);
      });

      markers.push(marker);
    });

    // Zoom map ôm hết ATM
    var group = L.featureGroup(markers);
    map.fitBounds(group.getBounds(), { padding: [50, 50] });
  });
