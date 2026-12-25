"use strict";

const $ = (id) => document.getElementById(id);

/* ---------- Категории (классификация ВОЗ для взрослых) ---------- */
const SCALE_MIN = 15;
const SCALE_MAX = 45;

const CATS = [
  {
    key: "sev", lo: 15, hi: 16, color: "#3b82f6", range: "< 16",
    name: "Выраженный дефицит массы",
    summary: "Масса тела значительно ниже нормы. Это состояние может влиять на иммунитет, сердце, кости и гормональный фон.",
    tips: [
      { icon: "🩺", title: "Обратитесь к врачу", text: "Запишитесь к терапевту в ближайшее время: нужно выяснить причину и исключить заболевания, из-за которых вес может быть низким." },
      { icon: "🍽️", title: "План питания — вместе со специалистом", text: "Рацион и темп набора массы лучше составлять с врачом или диетологом, а не самостоятельно." },
      { icon: "😴", title: "Берегите силы", text: "Полноценный сон и умеренная нагрузка. Интенсивные тренировки пока лучше согласовать с врачом." },
    ],
  },
  {
    key: "mod", lo: 16, hi: 17, color: "#38bdf8", range: "16 – 16,9",
    name: "Умеренный дефицит массы",
    summary: "Масса тела заметно ниже нормы. Стоит разобраться в причинах и постепенно её восстановить.",
    tips: [
      { icon: "🩺", title: "Проверьте здоровье", text: "Запишитесь к терапевту в ближайшие недели: врач может назначить анализы (в том числе гормоны щитовидной железы, железо, витамин D)." },
      { icon: "🍽️", title: "Питайтесь регулярно", text: "4–5 приёмов пищи в день, без длинных перерывов. Добавляйте питательные продукты: орехи, цельнозерновые, молочные продукты, рыбу, бобовые, оливковое масло." },
      { icon: "🏋️", title: "Мягкая силовая нагрузка", text: "Лёгкие силовые упражнения 2 раза в неделю помогают набирать мышечную, а не только жировую массу." },
    ],
  },
  {
    key: "mild", lo: 17, hi: 18.5, color: "#06b6d4", range: "17 – 18,4",
    name: "Недостаточная масса тела",
    summary: "Масса тела немного ниже нормы. Иногда это особенность конституции, но стоит прислушаться к самочувствию.",
    tips: [
      { icon: "🍽️", title: "Добавьте питательности", text: "Не пропускайте завтрак, делайте полезные перекусы: орехи, йогурт, сухофрукты, бутерброд с цельнозерновым хлебом и авокадо." },
      { icon: "🏋️", title: "Силовые тренировки", text: "2–3 занятия в неделю с постепенным ростом нагрузки помогают набирать мышечную массу и улучшают аппетит." },
      { icon: "🔍", title: "Найдите причину", text: "Стресс, нерегулярное питание, недосып. Если вес снижался без видимых причин — расскажите об этом врачу." },
    ],
  },
  {
    key: "norm", lo: 18.5, hi: 25, color: "#22c55e", range: "18,5 – 24,9",
    name: "Нормальная масса тела",
    summary: "Ваш ИМТ в пределах нормы — по этому показателю вес соответствует рекомендованному диапазону.",
    tips: [
      { icon: "🥗", title: "Поддерживайте привычки", text: "Разнообразное питание: овощи и фрукты, цельнозерновые продукты, белок, полезные жиры. Ограничивайте сладкие напитки и ультрапереработанную еду." },
      { icon: "🏃", title: "Двигайтесь регулярно", text: "Не менее 150 минут умеренной аэробной активности в неделю и силовые упражнения 2 раза в неделю — рекомендации ВОЗ для взрослых." },
      { icon: "📅", title: "Следите за динамикой", text: "Взвешивайтесь раз в 1–2 месяца и проходите профилактический осмотр раз в год: резкие изменения веса важнее единичных цифр." },
    ],
  },
  {
    key: "over", lo: 25, hi: 30, color: "#facc15", range: "25 – 29,9",
    name: "Избыточная масса тела",
    summary: "Масса тела выше нормы. Небольшие устойчивые изменения образа жизни обычно дают заметный эффект для здоровья.",
    tips: [
      { icon: "🥦", title: "Меняйте питание постепенно", text: "Больше овощей, клетчатки и белка, меньше сладких напитков и фастфуда. Следите за размером порций. Строгие диеты не нужны." },
      { icon: "🚶", title: "Больше ходьбы", text: "Стремитесь к 150–300 минутам умеренной активности в неделю: быстрая ходьба, велосипед, плавание." },
      { icon: "📏", title: "Измерьте талию", text: "ИМТ не показывает, где откладывается жир. Окружность талии — дополнительный ориентир (см. ниже для вашего пола)." },
      { icon: "🩺", title: "Проверьте показатели", text: "При ближайшем осмотре проверьте давление, уровень глюкозы и холестерина." },
    ],
  },
  {
    key: "ob1", lo: 30, hi: 35, color: "#fb923c", range: "30 – 34,9",
    name: "Ожирение I степени",
    summary: "ИМТ выше нормы и связан с повышенным риском для здоровья. Хорошая новость: даже умеренное снижение веса улучшает самочувствие и показатели.",
    tips: [
      { icon: "🩺", title: "Обсудите с врачом", text: "Терапевт или эндокринолог оценит риски (давление, сахар, липиды) и поможет составить безопасный план." },
      { icon: "🥗", title: "Устойчивые изменения", text: "Регулярное питание, контроль порций, меньше сладкого и жирной обработанной пищи. Избегайте жёстких диет и «чудо-средств»." },
      { icon: "🚶", title: "Начинайте с посильного", text: "Ходьба по 10–15 минут несколько раз в день, постепенное увеличение нагрузки. При проблемах с суставами подойдут плавание и велотренажёр." },
      { icon: "📏", title: "Измерьте талию", text: "Окружность талии помогает оценить риски точнее, чем один ИМТ (см. ниже для вашего пола)." },
    ],
  },
  {
    key: "ob2", lo: 35, hi: 40, color: "#ef4444", range: "35 – 39,9",
    name: "Ожирение II степени",
    summary: "Риски для здоровья значительно повышены. Лучше всего действовать вместе с врачом: есть эффективные медицинские подходы.",
    tips: [
      { icon: "🩺", title: "Запишитесь к врачу", text: "Обратитесь к терапевту или эндокринологу в ближайшие недели: обследование и индивидуальный план лечения." },
      { icon: "🍽️", title: "План питания со специалистом", text: "Диетолог поможет составить рацион под ваши привычки и состояние здоровья. Самостоятельные жёсткие ограничения могут навредить." },
      { icon: "🚶", title: "Бережная активность", text: "Ходьба, плавание, водная аэробика, велотренажёр. Увеличивайте длительность постепенно." },
      { icon: "😴", title: "Следите за сном", text: "Храп, остановки дыхания во сне и сонливость днём — повод обсудить с врачом возможное апноэ." },
    ],
  },
  {
    key: "ob3", lo: 40, hi: 45, color: "#b91c1c", range: "≥ 40",
    name: "Ожирение III степени",
    summary: "Риски для здоровья высокие. Важно не откладывать визит к врачу: сегодня существуют эффективные способы помочь.",
    tips: [
      { icon: "🩺", title: "Обратитесь к врачу в ближайшее время", text: "Нужна комплексная оценка (давление, сахар, сердце, сон) и индивидуальный план. Лечение подбирает врач." },
      { icon: "🧑‍⚕️", title: "Командная работа", text: "Врач, диетолог и специалист по лечебной физкультуре помогут выстроить безопасную программу." },
      { icon: "🚶", title: "Небольшие шаги каждый день", text: "Короткие прогулки, упражнения сидя, плавание. Нагрузку увеличивайте постепенно и по согласованию с врачом." },
    ],
  },
];

const CHILD_CAT = { key: "child", color: "#94a3b8", name: "Нужна оценка по возрастным нормам" };

/* ---------- Элементы ---------- */
const form = $("bmi-form");
const result = $("result");
const els = {
  age: $("age"), sex: $("sex"), activity: $("activity"),
  hCm: $("h-cm"), wKg: $("w-kg"),
  hFt: $("h-ft"), hIn: $("h-in"), wLb: $("w-lb"),
};
const segWrap = document.querySelector(".seg");
const segBtns = [...document.querySelectorAll(".seg-btn")];
let unit = "metric";

/* ---------- Шкала и легенда ---------- */
const scaleEl = $("scale");
const ticksEl = $("ticks");
const legendEl = $("legend");

function buildScale() {
  CATS.forEach((c) => {
    const bar = document.createElement("div");
    bar.className = "seg-bar";
    bar.dataset.key = c.key;
    bar.style.setProperty("--sc", c.color);
    bar.style.flex = String(c.hi - c.lo);
    scaleEl.appendChild(bar);

    const li = document.createElement("li");
    li.dataset.key = c.key;
    li.style.setProperty("--sc", c.color);
    const dot = document.createElement("span"); dot.className = "dot";
    const nm = document.createElement("span"); nm.className = "l-name"; nm.textContent = c.name;
    const rg = document.createElement("span"); rg.className = "l-range"; rg.textContent = c.range;
    li.append(dot, nm, rg);
    legendEl.appendChild(li);
  });

  [18.5, 25, 30, 35, 40].forEach((v) => {
    const t = document.createElement("span");
    t.className = "tick";
    t.style.left = posOf(v) + "%";
    t.textContent = String(v).replace(".", ",");
    ticksEl.appendChild(t);
  });
}

const posOf = (bmi) => ((Math.min(SCALE_MAX, Math.max(SCALE_MIN, bmi)) - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100;

/* Позиция маркера по границам сегментов: шкала состоит из flex-блоков с зазорами,
   поэтому считаем позицию по реальным размерам сегмента. */
function markerLeft(bmi) {
  const clamped = Math.min(SCALE_MAX, Math.max(SCALE_MIN, bmi));
  const cat = categoryOf(clamped);
  const bar = scaleEl.querySelector(`.seg-bar[data-key="${cat.key}"]`);
  const barRect = bar.getBoundingClientRect();
  const wrapRect = scaleEl.parentElement.getBoundingClientRect();
  const lo = Math.max(cat.lo, SCALE_MIN);
  const hi = Math.min(cat.hi, SCALE_MAX);
  const frac = hi > lo ? (clamped - lo) / (hi - lo) : 0;
  return barRect.left - wrapRect.left + barRect.width * Math.min(1, Math.max(0, frac));
}

function categoryOf(bmi) {
  if (bmi < 16) return CATS[0];
  if (bmi < 17) return CATS[1];
  if (bmi < 18.5) return CATS[2];
  if (bmi < 25) return CATS[3];
  if (bmi < 30) return CATS[4];
  if (bmi < 35) return CATS[5];
  if (bmi < 40) return CATS[6];
  return CATS[7];
}

/* ---------- Единицы ---------- */
const num = (el) => {
  const v = parseFloat(String(el.value).trim().replace(",", "."));
  return Number.isFinite(v) ? v : NaN;
};
const fmt1 = (n) => n.toLocaleString("ru-RU", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

function setUnit(next) {
  if (next === unit) return;

  if (next === "imperial") {
    const cm = num(els.hCm), kg = num(els.wKg);
    if (Number.isFinite(cm)) {
      const totalIn = Math.round(cm / 2.54);
      els.hFt.value = Math.floor(totalIn / 12);
      els.hIn.value = totalIn % 12;
    }
    if (Number.isFinite(kg)) els.wLb.value = Math.round(kg * 2.20462);
  } else {
    const ft = num(els.hFt), inch = num(els.hIn) || 0, lb = num(els.wLb);
    if (Number.isFinite(ft)) els.hCm.value = Math.round((ft * 12 + inch) * 2.54);
    if (Number.isFinite(lb)) els.wKg.value = Math.round(lb / 2.20462 * 10) / 10;
  }

  unit = next;
  segBtns.forEach((b) => {
    const on = b.dataset.unit === unit;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-checked", String(on));
  });
  segWrap.classList.toggle("is-imperial", unit === "imperial");
  $("group-metric").hidden = unit !== "metric";
  $("group-imperial").hidden = unit !== "imperial";
  clearErrors();
}
segBtns.forEach((b) => b.addEventListener("click", () => setUnit(b.dataset.unit)));

/* ---------- Валидация ---------- */
function setError(inputEl, errId, msg) {
  const err = $(errId);
  err.textContent = msg;
  if (inputEl) inputEl.classList.toggle("invalid", Boolean(msg));
}
function clearErrors() {
  document.querySelectorAll(".err").forEach((e) => (e.textContent = ""));
  document.querySelectorAll("input.invalid").forEach((i) => i.classList.remove("invalid"));
}

function readAndValidate() {
  clearErrors();
  let firstBad = null;
  const bad = (el, errId, msg) => { setError(el, errId, msg); firstBad = firstBad || el; };

  const age = num(els.age);
  if (!Number.isFinite(age) || age < 2 || age > 120 || !Number.isInteger(age)) {
    bad(els.age, "err-age", "Возраст: целое число от 2 до 120");
  }

  let cm = NaN, kg = NaN;
  if (unit === "metric") {
    cm = num(els.hCm);
    kg = num(els.wKg);
    if (!Number.isFinite(cm) || cm < 100 || cm > 250) bad(els.hCm, "err-h-cm", "Рост: от 100 до 250 см");
    if (!Number.isFinite(kg) || kg < 20 || kg > 300) bad(els.wKg, "err-w-kg", "Вес: от 20 до 300 кг");
  } else {
    const ft = num(els.hFt);
    const inch = els.hIn.value.trim() === "" ? 0 : num(els.hIn);
    const lb = num(els.wLb);
    if (!Number.isFinite(ft) || ft < 3 || ft > 8) {
      bad(els.hFt, "err-h-ft", "Рост: от 3 до 8 футов");
    } else if (!Number.isFinite(inch) || inch < 0 || inch >= 12) {
      bad(els.hIn, "err-h-ft", "Дюймы: от 0 до 11");
    } else {
      cm = (ft * 12 + inch) * 2.54;
      if (cm < 100 || cm > 250) bad(els.hFt, "err-h-ft", "Рост: от 3'3\" до 8'2\"");
    }
    if (!Number.isFinite(lb) || lb < 44 || lb > 660) bad(els.wLb, "err-w-lb", "Вес: от 44 до 660 фунтов");
    else kg = lb * 0.45359237;
  }

  if (firstBad) { firstBad.focus(); return null; }
  return { age, cm, kg, sex: els.sex.value, activity: els.activity.value };
}

/* ---------- Рекомендации ---------- */
function personalTips(cat, ctx) {
  const extra = [];
  const adultIdx = CATS.indexOf(cat);
  const isUnder = adultIdx <= 2;
  const isOver = adultIdx >= 4;

  // Активность
  if (ctx.activity === "low") {
    extra.push({
      icon: "👟", title: "Ваш уровень активности — низкий",
      text: isUnder
        ? "Начните с лёгких прогулок и простых силовых упражнений с собственным весом, постепенно увеличивая нагрузку."
        : "Добавьте 10 минут ходьбы в день и увеличивайте время на 5 минут каждую неделю. Вставайте и разминайтесь каждый час сидячей работы.",
    });
  } else if (ctx.activity === "mid") {
    extra.push({
      icon: "📈", title: "У вас уже есть база",
      text: isUnder
        ? "При регулярных тренировках важно, чтобы питания хватало на восстановление: не пропускайте приёмы пищи после занятий."
        : "Чтобы двигаться дальше, добавьте силовые тренировки 2 раза в неделю и чаще ходите пешком в обычные дни.",
    });
  } else {
    extra.push({
      icon: "💪", title: "Высокая активность",
      text: isUnder
        ? "При большом объёме тренировок питания должно хватать на восстановление. Дефицит энергии вредит костям и гормонам: обсудите рацион со специалистом."
        : "При регулярных тренировках ИМТ может завышаться из-за мышечной массы. Ориентируйтесь ещё на окружность талии и самочувствие.",
    });
  }

  // Талия (для категорий с избыточной массой)
  if (isOver) {
    let waist;
    if (ctx.sex === "m") waist = "Для мужчин повышенный риск — окружность талии более 94 см.";
    else if (ctx.sex === "f") waist = "Для женщин повышенный риск — окружность талии более 80 см.";
    else waist = "Повышенный риск: у мужчин талия более 94 см, у женщин более 80 см.";
    extra.push({
      icon: "📐", title: "Как измерить талию",
      text: "Измерьте сантиметровой лентой на уровне пупка на выдохе. " + waist,
    });
  }

  // Возраст
  if (ctx.age >= 65) {
    extra.push({
      icon: "🧓", title: "Возраст 65+",
      text: "В зрелом возрасте небольшой избыток массы не всегда опасен, а вот потеря веса без причин — повод обратиться к врачу. Целевой вес лучше обсудить с ним. Важно сохранять мышечную массу: белок в рационе и силовые упражнения.",
    });
  }

  return extra;
}

/* ---------- Отрисовка результата ---------- */
let animFrame = 0;

function animateNumber(el, to) {
  cancelAnimationFrame(animFrame);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.textContent = fmt1(to);
    return;
  }
  const start = performance.now(), dur = 800;
  const step = (now) => {
    const t = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = fmt1(to * eased);
    if (t < 1) animFrame = requestAnimationFrame(step);
  };
  animFrame = requestAnimationFrame(step);
}

function highlight(key) {
  scaleEl.querySelectorAll(".seg-bar").forEach((b) => b.classList.toggle("is-active", b.dataset.key === key));
  legendEl.querySelectorAll("li").forEach((li) => li.classList.toggle("is-active", li.dataset.key === key));
}

function renderTips(list, container) {
  container.innerHTML = "";
  list.forEach((t, i) => {
    const li = document.createElement("li");
    li.className = "tip";
    li.style.animationDelay = i * 70 + "ms";
    const icon = document.createElement("div");
    icon.className = "tip-icon";
    icon.textContent = t.icon;
    const body = document.createElement("div");
    const h = document.createElement("h3");
    h.textContent = t.title;
    const p = document.createElement("p");
    p.textContent = t.text;
    body.append(h, p);
    li.append(icon, body);
    container.appendChild(li);
  });
}

function showResult(ctx) {
  const heightM = ctx.cm / 100;
  const bmiRaw = ctx.kg / (heightM * heightM);
  const bmi = Math.round(bmiRaw * 10) / 10;

  const isChild = ctx.age < 18;
  const cat = isChild ? CHILD_CAT : categoryOf(bmi);

  result.classList.remove("is-empty");
  result.classList.toggle("is-hidden-marker", isChild);
  result.style.setProperty("--c", cat.color);

  $("bmi-chip").textContent = cat.name;
  animateNumber($("bmi-value"), bmi);
  $("marker-bubble").textContent = fmt1(bmi);

  const details = $("details");
  details.hidden = false;
  // перезапуск анимации появления
  details.style.animation = "none";
  void details.offsetHeight;
  details.style.animation = "";

  if (isChild) {
    highlight(null);
    $("marker").style.left = "0px";
    $("summary").textContent = "Для детей и подростков (до 18 лет) ИМТ оценивают по возрастным перцентилям, а не по взрослой шкале.";
    $("range").textContent = "";
    renderTips([
      { icon: "📊", title: "Используйте возрастные нормы", text: "Оценка ИМТ у детей зависит от возраста и пола. Для расчёта используйте кривые роста ВОЗ или попросите педиатра оценить показатели." },
      { icon: "🩺", title: "Обсудите с педиатром", text: "Врач учтёт темпы роста, этап полового развития и наследственность. Не начинайте диет и ограничений без его рекомендации." },
      { icon: "🥗", title: "Здоровые привычки для всей семьи", text: "Регулярное разнообразное питание, ежедневная активность (подвижные игры, спорт, прогулки) и достаточный сон — основа здорового развития." },
    ], $("tips"));
    return;
  }

  highlight(cat.key);
  requestAnimationFrame(() => { $("marker").style.left = markerLeft(bmi) + "px"; });

  $("summary").textContent = cat.summary;

  // Диапазон нормального веса для роста
  const minKg = 18.5 * heightM * heightM;
  const maxKg = 24.9 * heightM * heightM;
  const rangeEl = $("range");
  rangeEl.textContent = "";
  const label = document.createTextNode("Нормальный вес для вашего роста: ");
  const b = document.createElement("b");
  b.textContent = unit === "metric"
    ? `${fmt1(minKg)} – ${fmt1(maxKg)} кг`
    : `${Math.round(minKg * 2.20462)} – ${Math.round(maxKg * 2.20462)} фунтов`;
  rangeEl.append(label, b);

  renderTips([...cat.tips, ...personalTips(cat, ctx)], $("tips"));
}

function resetResult() {
  cancelAnimationFrame(animFrame);
  result.classList.add("is-empty");
  result.classList.remove("is-hidden-marker");
  result.style.removeProperty("--c");
  $("bmi-value").textContent = "—";
  $("bmi-chip").textContent = "Введите данные и нажмите «Рассчитать»";
  $("details").hidden = true;
  $("marker").style.left = "0px";
  highlight(null);
  clearErrors();
}

/* ---------- События ---------- */
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const ctx = readAndValidate();
  if (ctx) showResult(ctx);
});

form.addEventListener("reset", () => setTimeout(resetResult, 0));

// Убираем сообщение об ошибке при вводе
form.addEventListener("input", (e) => {
  if (e.target.matches("input.invalid")) {
    e.target.classList.remove("invalid");
    const wrap = e.target.closest(".field");
    const err = wrap && wrap.querySelector(".err");
    if (err) err.textContent = "";
  }
});

// Пересчитываем позицию маркера при изменении размера окна
window.addEventListener("resize", () => {
  if (result.classList.contains("is-empty") || result.classList.contains("is-hidden-marker")) return;
  const val = parseFloat($("marker-bubble").textContent.replace(",", "."));
  if (Number.isFinite(val)) {
    const m = $("marker");
    m.style.transition = "none";
    m.style.left = markerLeft(val) + "px";
    void m.offsetHeight;
    m.style.transition = "";
  }
});

buildScale();
