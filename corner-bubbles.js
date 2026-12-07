/* =========================================================
   A Little Corner: floating bubbles
   Two big bubbles (penguin + Susu) drift gently, small bubbles
   rise now and then. Tap a big bubble to pop it; it comes back.
   One file: adds its own CSS + HTML. Load with:
   <script src="corner-bubbles.js" charset="utf-8"></script>
   Optional: put <div id="bubble-spot"></div> where you want it.
   ========================================================= */
(function () {
  "use strict";

  var CSS = [
    ".cb-strip{position:relative;z-index:1;max-width:760px;height:220px;margin:6px auto 18px;overflow:hidden}",

    /* 細泡泡 */
    ".cb-small{position:absolute;bottom:-30px;border-radius:50%;opacity:0;border:1px solid rgba(255,255,255,.85);",
    "background:radial-gradient(circle at 30% 28%,rgba(255,255,255,.95) 0 14%,rgba(255,255,255,0) 32%),radial-gradient(circle,rgba(255,255,255,.05) 50%,rgba(190,214,222,.4) 82%,rgba(222,198,216,.5));",
    "box-shadow:inset 0 0 6px rgba(190,214,222,.5);animation:cb-rise var(--d,10s) linear var(--dl,0s) infinite}",
    "@keyframes cb-rise{0%{opacity:0;transform:translate(0,0) scale(.7)}10%{opacity:.9}50%{transform:translate(var(--sx,10px),-110px) scale(.95)}90%{opacity:.8}100%{opacity:0;transform:translate(calc(var(--sx,10px) * -1),-240px) scale(1.05)}}",

    /* 大泡泡 */
    ".cb-big{position:absolute;width:104px;height:104px;cursor:pointer;-webkit-tap-highlight-color:transparent}",
    ".cb-big:focus-visible{outline:2px solid #92775d;outline-offset:4px;border-radius:50%}",
    ".cb-a{left:10%;top:38%;animation:cb-drift-a 15s ease-in-out infinite alternate}",
    ".cb-b{left:66%;top:18%;animation:cb-drift-b 17s ease-in-out infinite alternate}",
    "@keyframes cb-drift-a{0%{left:10%;top:38%}50%{left:30%;top:14%}100%{left:20%;top:42%}}",
    "@keyframes cb-drift-b{0%{left:66%;top:18%}50%{left:54%;top:44%}100%{left:76%;top:28%}}",
    ".cb-ball{position:relative;width:100%;height:100%;border-radius:50%;border:2px solid rgba(255,255,255,.85);",
    "background:radial-gradient(circle,rgba(255,255,255,.06) 52%,rgba(190,214,222,.38) 80%,rgba(222,198,216,.5) 100%);",
    "box-shadow:inset 0 0 16px rgba(190,214,222,.55),inset -7px -9px 16px rgba(222,198,216,.3),0 6px 12px rgba(90,110,115,.12);animation:cb-bob 4.4s ease-in-out infinite}",
    ".cb-b .cb-ball{animation-duration:5.2s;animation-delay:-1.6s}",
    ".cb-ball::before{content:'';position:absolute;left:15%;top:11%;width:27%;height:14%;border-radius:50%;background:rgba(255,255,255,.88);transform:rotate(-30deg)}",
    ".cb-ball::after{content:'';position:absolute;right:15%;bottom:13%;width:13%;height:6%;border-radius:50%;background:rgba(255,255,255,.55);transform:rotate(-30deg)}",
    "@keyframes cb-bob{50%{transform:translateY(-6px) scale(1.02)}}",
    ".cb-head{position:absolute;left:50%;top:52%;width:46px;height:42px;margin:-21px 0 0 -23px;transform:scale(1.25)}",

    /* 企鵝 */
    ".cb-pen .p-head{position:absolute;inset:0;background:#5f6b75;border-radius:50% 50% 46% 46%}",
    ".cb-pen .p-face{position:absolute;left:7px;right:7px;top:12px;bottom:2px;background:#f5f1ea;border-radius:50% 50% 44% 44%}",
    ".cb-pen .p-eye{position:absolute;top:16px;width:6px;height:7px;background:#26292d;border-radius:50%}",
    ".cb-pen .p-eye::after{content:'';position:absolute;left:1px;top:1px;width:2px;height:2px;background:#fff;border-radius:50%}",
    ".cb-pen .p-l{left:13px}.cb-pen .p-r{right:13px}",
    ".cb-pen .p-beak{position:absolute;left:50%;top:23px;margin-left:-5px;width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-top:7px solid #d9a97c}",
    ".cb-pen .p-cheek{position:absolute;top:25px;width:7px;height:4px;background:#e3a9a0;opacity:.6;border-radius:50%}",
    ".cb-pen .p-cl{left:8px}.cb-pen .p-cr{right:8px}",

    /* 蘇蘇 */
    ".cb-susu .s-ear{position:absolute;top:-8px;width:16px;height:16px;background:#fffdf8;clip-path:polygon(50% 0,100% 100%,0 100%)}",
    ".cb-susu .s-el{left:3px;transform:rotate(-14deg)}.cb-susu .s-er{right:3px;transform:rotate(14deg)}",
    ".cb-susu .s-head{position:absolute;inset:0;background:#fffdf8;border:2px solid #c8c0b5;border-radius:50% 50% 46% 46%}",
    ".cb-susu .s-patch{position:absolute;top:1px;right:7px;width:13px;height:9px;background:#4d4945;border-radius:50%;transform:rotate(-20deg)}",
    ".cb-susu .s-eye{position:absolute;top:19px;width:5px;height:6px;background:#302d29;border-radius:50%}",
    ".cb-susu .s-l{left:11px}.cb-susu .s-r{right:11px}",
    ".cb-susu .s-nose{position:absolute;left:50%;top:27px;margin-left:-3px;width:6px;height:4px;background:#d99b9b;border-radius:50%}",

    /* 啪！ */
    ".cb-drop{position:absolute;left:50%;top:50%;width:7px;height:7px;margin:-3px;border-radius:50%;opacity:0;background:rgba(255,255,255,.9);border:1px solid rgba(190,214,222,.9)}",
    ".cb-big.is-pop{pointer-events:none}",
    ".cb-big.is-pop .cb-ball{animation:cb-pop .3s ease-out forwards}",
    ".cb-big.is-pop .cb-drop{animation:cb-spray .6s ease-out forwards}",
    ".cb-big.is-back .cb-ball{animation:cb-back .75s cubic-bezier(.3,1.4,.5,1)}",
    "@keyframes cb-pop{0%{transform:scale(1);opacity:1}40%{transform:scale(1.2);opacity:.9}100%{transform:scale(1.5);opacity:0}}",
    "@keyframes cb-back{from{transform:scale(.2);opacity:0}to{transform:scale(1);opacity:1}}",
    "@keyframes cb-spray{from{opacity:1;transform:translate(0,0)}to{opacity:0;transform:translate(var(--x),var(--y))}}",

    "@media (max-width:600px){.cb-strip{height:200px}.cb-big{width:90px;height:90px}.cb-head{transform:scale(1.08)}}",
    "@media (prefers-reduced-motion:reduce){.cb-a,.cb-b,.cb-ball,.cb-small{animation:none!important}.cb-small{display:none}.cb-a{left:14%;top:30%}.cb-b{left:66%;top:28%}}"
  ].join("\n");

  function html(s) {
    var d = document.createElement("div");
    d.innerHTML = s.trim();
    return d.firstChild;
  }
  function rnd(a, b) { return a + Math.random() * (b - a); }

  function drops() {
    var out = "";
    for (var i = 0; i < 8; i++) {
      var ang = (i / 8) * Math.PI * 2 + rnd(-0.2, 0.2);
      var dist = rnd(46, 66);
      out += '<i class="cb-drop" style="--x:' + Math.round(Math.cos(ang) * dist) + 'px;--y:' + Math.round(Math.sin(ang) * dist) + 'px"></i>';
    }
    return out;
  }

  function big(cls, label, inner) {
    var b = html(
      '<div class="cb-big ' + cls + '" role="button" tabindex="0" aria-label="' + label + '">' +
        '<div class="cb-ball"><div class="cb-head">' + inner + '</div></div>' + drops() +
      '</div>'
    );
    function pop() {
      if (b.classList.contains("is-pop")) return;
      b.classList.add("is-pop");
      setTimeout(function () {
        b.classList.remove("is-pop");
        b.classList.add("is-back");
        setTimeout(function () { b.classList.remove("is-back"); }, 800);
      }, 2200);
    }
    b.addEventListener("click", pop);
    b.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pop(); }
    });
    return b;
  }

  function init() {
    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    var strip = html('<div class="cb-strip"></div>');

    for (var i = 0; i < 12; i++) {
      var s = document.createElement("i");
      s.className = "cb-small";
      var size = Math.round(rnd(8, 24));
      s.style.cssText = "width:" + size + "px;height:" + size + "px;left:" + rnd(3, 95).toFixed(1) + "%;" +
        "--d:" + rnd(8, 14).toFixed(1) + "s;--dl:-" + rnd(0, 12).toFixed(1) + "s;" +
        "--sx:" + Math.round(rnd(8, 22) * (Math.random() < 0.5 ? -1 : 1)) + "px";
      strip.appendChild(s);
    }

    strip.appendChild(big("cb-a", "Pop the penguin bubble", 
      '<div class="cb-pen"><span class="p-head"></span><span class="p-face"></span>' +
      '<span class="p-eye p-l"></span><span class="p-eye p-r"></span><span class="p-beak"></span>' +
      '<span class="p-cheek p-cl"></span><span class="p-cheek p-cr"></span></div>'));

    strip.appendChild(big("cb-b", "Pop the cat bubble",
      '<div class="cb-susu"><span class="s-ear s-el"></span><span class="s-ear s-er"></span>' +
      '<span class="s-head"></span><span class="s-patch"></span>' +
      '<span class="s-eye s-l"></span><span class="s-eye s-r"></span><span class="s-nose"></span></div>'));

    var spot = document.getElementById("bubble-spot");
    if (spot) { spot.appendChild(strip); return; }
    var anchor = document.querySelector("main.street") || document.querySelector(".street") || document.querySelector("main");
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(strip, anchor.nextSibling);
    else document.body.appendChild(strip);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
