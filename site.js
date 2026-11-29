(function(){
  var S = window.SITE || {};
  /* mobile menu */
  var t = document.querySelector(".menu-toggle"), n = document.getElementById("site-nav");
  if (t && n) {
    t.addEventListener("click", function(){
      var o = n.classList.toggle("open");
      t.setAttribute("aria-expanded", o ? "true" : "false");
    });
    n.addEventListener("click", function(e){
      if (e.target.tagName === "A") { n.classList.remove("open"); t.setAttribute("aria-expanded", "false"); }
    });
  }
  /* reader list: use the real link when set, otherwise show the waiting message */
  var nl = S.newsletter || "";
  document.querySelectorAll("[data-newsletter]").forEach(function(a){
    a.hidden = !nl; if (nl) { a.href = nl; a.target = "_blank"; a.rel = "noopener"; }
  });
  document.querySelectorAll("[data-nl-wait]").forEach(function(el){ el.hidden = !!nl; });
  /* contact email */
  document.querySelectorAll("[data-contact]").forEach(function(a){
    if (S.contact) { a.href = "mailto:" + S.contact; a.textContent = S.contact; a.hidden = false; }
  });
  document.querySelectorAll("[data-contact-wrap]").forEach(function(el){ el.hidden = !S.contact; });
  /* social links */
  var soc = S.social || {}, box = document.querySelectorAll("[data-social]");
  var any = Object.keys(soc).some(function(k){ return soc[k]; });
  box.forEach(function(ul){
    Object.keys(soc).forEach(function(k){
      if (!soc[k]) return;
      var li = document.createElement("li"), a = document.createElement("a");
      a.href = soc[k]; a.target = "_blank"; a.rel = "noopener me"; a.textContent = k;
      li.appendChild(a); ul.appendChild(li);
    });
    ul.closest("[data-social-wrap]").hidden = !any;
  });
})();
