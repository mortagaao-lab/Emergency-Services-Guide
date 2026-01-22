$(function () {
  const centers = [
    { name: "نقطة مياه - الحي", type: "مياه", area: "غزة", hours: "8:00 - 16:00", status: "متاح" },
    { name: "مخبز الأمل", type: "مخبز", area: "الشجاعية", hours: "7:00 - 15:00", status: "مزدحم" },
    { name: "صيدلية السلام", type: "صيدلية", area: "النصيرات", hours: "10:00 - 18:00", status: "متاح" },
    { name: "عيادة الرحمة", type: "عيادة", area: "خانيونس", hours: "9:00 - 14:00", status: "مغلق" },
    { name: "محطة شحن - السوق", type: "شحن", area: "رفح", hours: "12:00 - 20:00", status: "متاح" },
    { name: "مركز إغاثة", type: "إغاثة", area: "جباليا", hours: "8:30 - 13:30", status: "مزدحم" },
  ];

  function renderRows(list) {
    const $body = $("#centersBody");
    $body.empty();

    list.forEach(item => {
      const row = `
        <tr>
          <td>${item.name}</td>
          <td>${item.type}</td>
          <td>${item.area}</td>
          <td>${item.hours}</td>
          <td>${item.status}</td>
        </tr>
      `;
      $body.append(row);
    });
  }

  function applyFilters() {
    const q = $("#searchInput").val().trim().toLowerCase();
    const type = $("#typeFilter").val();
    const status = $("#statusFilter").val();

    const filtered = centers.filter(item => {
      const matchesText =
        item.name.toLowerCase().includes(q) ||
        item.area.toLowerCase().includes(q);

      const matchesType = (type === "all") || (item.type === type);
      const matchesStatus = (status === "all") || (item.status === status);

      return matchesText && matchesType && matchesStatus;
    });

    $("#centersBody").fadeOut(80, function () {
      renderRows(filtered);
      $("#centersBody").fadeIn(120);
    });
  }

  // أول عرض
  renderRows(centers);

  // Events
  $("#searchInput").on("input", applyFilters);
  $("#typeFilter").on("change", applyFilters);
  $("#statusFilter").on("change", applyFilters);
  $("#reportForm").on("submit", function (e) {
  e.preventDefault();

  const newCenter = {
  name: $("#cName").val().trim(),
  email: $("#cEmail").val().trim(),
  message: $("#cMessage").val().trim(),
  type: $("#cType").val(),
  area: $("#cArea").val().trim(),
  hours: $("#cHours").val().trim(),
  status: $("#cStatus").val(),
  note: $("#cNote").val().trim()
};


  centers.unshift(newCenter);
  applyFilters();

  $("#formMsg")
    .hide()
    .html(`<div class="alert alert-success">تمت الإضافة ✅</div>`)
    .fadeIn(200);

  this.reset();
});

});
