(function () {
  var grid = document.getElementById("grid");
  var categoryLabel = { game: "ゲーム", tool: "ツール" };

  function cardHtml(app) {
    var live = app.status === "live" && app.url;
    var badge = live
      ? '<span class="badge badge-live">公開中</span>'
      : '<span class="badge badge-soon">準備中</span>';
    var tags = app.tags.map(function (t) { return "<span>" + t + "</span>"; }).join("");
    var released = app.released ? app.released + " 公開" : "";
    var button = live
      ? '<a class="btn" style="background:' + app.accent + '" href="' + app.url + '" target="_blank" rel="noreferrer">' + app.button + "</a>"
      : '<span class="btn btn-disabled">' + app.button + "</span>";
    return (
      '<article class="card">' +
      '<div class="card-media"><img src="' + app.image + '" alt="' + app.title + '">' + badge + "</div>" +
      '<div class="card-body">' +
      '<div class="card-cat" style="color:' + app.accent + '">' + (categoryLabel[app.category] || "") + "</div>" +
      "<h3>" + app.title + "</h3>" +
      "<p>" + app.description + "</p>" +
      '<div class="tags">' + tags + "</div>" +
      '<div class="card-foot"><span class="released">' + released + "</span>" + button + "</div>" +
      "</div></article>"
    );
  }

  var nextCard =
    '<article class="card card-next"><div class="plus">＋</div>' +
    "<h3>つぎのアプリ</h3><p>新しいアプリを作ったら、ここに追加していきます。お楽しみに。</p></article>";

  function render(filter) {
    var apps = window.APPS.filter(function (app) {
      if (filter === "all") return true;
      if (filter === "live") return app.status === "live";
      return app.category === filter;
    });
    grid.innerHTML = apps.map(cardHtml).join("") + (filter === "all" ? nextCard : "");
  }

  document.getElementById("filters").addEventListener("click", function (e) {
    if (e.target.tagName !== "BUTTON") return;
    document.querySelectorAll("#filters button").forEach(function (b) { b.classList.remove("active"); });
    e.target.classList.add("active");
    render(e.target.dataset.filter);
  });

  var liveCount = window.APPS.filter(function (a) { return a.status === "live"; }).length;
  var soonCount = window.APPS.filter(function (a) { return a.status === "soon"; }).length;
  document.getElementById("stat-live").textContent = "公開中 " + liveCount + " アプリ";
  document.getElementById("stat-soon").textContent = "準備中 " + soonCount + " アプリ";

  document.getElementById("news-list").innerHTML = window.NEWS.map(function (n) {
    return "<li><time>" + n.date + "</time><span>" + n.text + "</span></li>";
  }).join("");

  render("all");
})();
