(function () {
  // Copy-to-clipboard for bank details.
  function flashCopied(btn) {
    var original = btn.textContent;
    btn.textContent = "Copied";
    btn.classList.add("is-copied");
    setTimeout(function () {
      btn.textContent = original;
      btn.classList.remove("is-copied");
    }, 1500);
  }

  function fallbackCopy(value) {
    var el = document.createElement("textarea");
    el.value = value;
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.focus();
    el.select();
    document.execCommand("copy");
    document.body.removeChild(el);
  }

  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var value = btn.getAttribute("data-copy");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(function () {
          flashCopied(btn);
        }, function () {
          fallbackCopy(value);
          flashCopied(btn);
        });
      } else {
        fallbackCopy(value);
        flashCopied(btn);
      }
    });
  });

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Hero image settles from a slight zoom on load.
  var heroImg = document.getElementById("heroImg");
  if (heroImg && !reduceMotion) {
    requestAnimationFrame(function () {
      heroImg.style.transform = "scale(1)";
    });
  }

  // Scroll-triggered fade/slide-in for sections and gallery items.
  var revealEls = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach(function (el) { observer.observe(el); });
})();
