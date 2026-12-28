// Ссылки на книги на Prom.ua. Вставьте ссылку между кавычками:
// на всех трёх языках появится активная кнопка «Купить сейчас».
var PROM_LINKS = {
  atomy:  "",   // «Атомы Души»
  zvezda: "",   // «Нумерология. Система «Звезда Кармион»
  prognostika: ""   // «Нумерология. Прогностика»
};

document.querySelectorAll("[data-prom]").forEach(function (el) {
  var url = (PROM_LINKS[el.getAttribute("data-prom")] || "").trim();
  if (!/^https:\/\//.test(url)) return;
  var a = document.createElement("a");
  a.className = "btn-outline";
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";
  a.textContent = el.getAttribute("data-label");
  el.replaceWith(a);
});
