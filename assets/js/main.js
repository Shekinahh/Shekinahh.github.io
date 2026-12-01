(function(){
  "use strict";
  var root = document.documentElement;

  /* ---- Theme ---- */
  function preferredTheme(){
    try{ return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; }
    catch(e){ return "light"; }
  }
  root.setAttribute("data-theme", preferredTheme());
  function toggleTheme(){
    root.setAttribute("data-theme", root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  }
  document.getElementById("themeBtn").addEventListener("click", toggleTheme);
  document.getElementById("themeBtnTop").addEventListener("click", toggleTheme);

  /* ---- Toast ---- */
  var toast = document.getElementById("toast"), toastTimer = null;
  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove("show"); }, 3200);
  }

  /* ---- Mobile sidebar ---- */
  var sidebar = document.getElementById("sidebar"), scrim = document.getElementById("scrim");
  function closeSidebar(){ sidebar.classList.remove("open"); scrim.classList.remove("show"); }
  document.getElementById("menuBtn").addEventListener("click", function(){
    sidebar.classList.add("open"); scrim.classList.add("show");
  });
  scrim.addEventListener("click", closeSidebar);

  /* ---- Page routing ---- */
  var navlinks = Array.prototype.slice.call(document.querySelectorAll(".navlink"));
  function goTo(page){
    navlinks.forEach(function(b){ b.classList.toggle("active", b.getAttribute("data-page") === page); });
    document.querySelectorAll(".page").forEach(function(s){ s.classList.toggle("active", s.id === "page-" + page); });
    closeSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (page === "skills") animateBars();
    try{ history.replaceState(null, "", "#" + page); }catch(e){}
  }
  navlinks.forEach(function(b){ b.addEventListener("click", function(){ goTo(b.getAttribute("data-page")); }); });
  document.querySelectorAll("[data-goto]").forEach(function(el){
    el.addEventListener("click", function(){ goTo(el.getAttribute("data-goto")); });
  });
  var startHash = (location.hash || "").replace("#","");
  if (["home","about","services","portfolio","skills","certifications","contact"].indexOf(startHash) > -1 && startHash !== "home") goTo(startHash);

  /* ---- Skill bars ---- */
  var barsDone = false;
  function animateBars(){
    if (barsDone) return; barsDone = true;
    setTimeout(function(){
      document.querySelectorAll(".bar i").forEach(function(i){ i.style.width = i.getAttribute("data-w") + "%"; });
    }, 120);
  }

  /* ---- Portfolio filter ---- */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var cards = document.querySelectorAll(".proj");
  filterBtns.forEach(function(btn){
    btn.addEventListener("click", function(){
      filterBtns.forEach(function(b){ b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      cards.forEach(function(c){
        var cats = (c.getAttribute("data-cat") || "").split(" ");
        c.classList.toggle("hide", !(f === "all" || cats.indexOf(f) > -1));
      });
    });
  });

  /* ---- Contact form: compose + copy (nothing is sent from the page) ---- */
  var form = document.getElementById("contactForm");
  form.addEventListener("submit", function(ev){
    ev.preventDefault();
    var name = document.getElementById("cf-name").value.trim();
    var topic = document.getElementById("cf-topic").value;
    var msg = document.getElementById("cf-msg").value.trim();
    if (!name || !msg){ showToast("Please add your name and a message first."); return; }
    var text = "Hello Shekina,\n\n" + msg + "\n\n— " + name + "\nTopic: " + topic;
    document.getElementById("composeText").textContent = text;
    document.getElementById("composeBox").classList.add("show");
    showToast("Message prepared — copy it and send it from your email or WhatsApp.");
  });
  document.getElementById("copyBtn").addEventListener("click", function(){
    var text = document.getElementById("composeText").textContent;
    function done(){ showToast("Message copied — paste it into your email or WhatsApp."); }
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done, function(){ fallbackCopy(text); done(); });
    } else { fallbackCopy(text); done(); }
  });
  function fallbackCopy(text){
    var ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try{ document.execCommand("copy"); }catch(e){}
    document.body.removeChild(ta);
  }
})();
