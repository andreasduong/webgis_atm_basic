// ================================
// KHỞI TẠO BẢN ĐỒ (HÀ NỘI)
// ================================
var map = L.map("map").setView([21.03, 105.85], 12);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap"
}).addTo(map);

// ================================
// BIẾN TRẠNG THÁI TOÀN CỤC
// ================================
var startPoint = null;
var startMarker = null; // circleMarker đỏ
var routeLayer = null;

// ================================
// CLICK MAP → CHỌN ĐIỂM XUẤT PHÁT
// ================================
map.on("click", function (e) {
  startPoint = [e.latlng.lat, e.latlng.lng];

  // Xóa điểm xuất phát cũ
  if (startMarker) {
    map.removeLayer(startMarker);
  }

  // Tạo điểm xuất phát MÀU ĐỎ
  startMarker = L.circleMarker(startPoint, {
    radius: 8,
    color: "#b30000",
    fillColor: "#ff3333",
    fillOpacity: 0.9,
    weight: 2
  })
    .addTo(map)
    .bindPopup("Điểm xuất phát")
    .openPopup();

  // Xóa route cũ nếu có
  if (routeLayer) {
    map.removeLayer(routeLayer);
    routeLayer = null;
  }
});

// ================================
// THANH TÌM KIẾM ĐỊA ĐIỂM
// ================================
L.Control.geocoder({
  defaultMarkGeocode: false,
  placeholder: "Tìm địa điểm (ví dụ: Hồ Gươm, Mỹ Đình...)"
})
  .on("markgeocode", function (e) {
    var latlng = e.geocode.center;

    // Zoom tới địa điểm tìm được
    map.setView(latlng, 15);

    // Set làm điểm xuất phát
    startPoint = [latlng.lat, latlng.lng];

    // Xóa marker cũ
    if (startMarker) {
      map.removeLayer(startMarker);
    }

    // Vẽ điểm xuất phát màu đỏ
    startMarker = L.circleMarker(startPoint, {
      radius: 8,
      color: "#b30000",
      fillColor: "#ff3333",
      fillOpacity: 0.9,
      weight: 2
    })
      .addTo(map)
      .bindPopup("Điểm xuất phát (tìm kiếm)")
      .openPopup();

    // Xóa route cũ nếu có
    if (routeLayer) {
      map.removeLayer(routeLayer);
      routeLayer = null;
    }
  })
  .addTo(map);
