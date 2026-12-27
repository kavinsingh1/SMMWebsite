// Fictional examples only. Interactions are local to this page.
const people = [
  {
    image: "portrait-burgundy-woman",
    name: ["Ananya", "अनन्या"],
    age: 29,
    work: ["Designer · London", "डिज़ाइनर · लंदन"],
    goal: ["Marriage in 1–2 years", "1–2 साल में शादी"],
    quote: [
      "A big table and a spare room for both our families.",
      "बड़ी डाइनिंग टेबल और दोनों परिवारों के लिए एक अलग कमरा।",
    ],
    scores: [1, 2, 3, 3, 5, 5, 3, 8],
    priority: 0,
  },
  {
    image: "portrait-ivory-man",
    name: ["Kabir", "कबीर"],
    age: 31,
    work: ["Architect · Dehradun", "आर्किटेक्ट · देहरादून"],
    goal: ["Ready to relocate", "शहर बदलने के लिए तैयार"],
    quote: [
      "I want to design our own little home in the hills.",
      "पहाड़ों में अपना छोटा सा घर ख़ुद डिज़ाइन करना चाहता हूँ।",
    ],
    scores: [1, 2, 3, 4, 5, 5, 7, 0],
    priority: 1,
  },
  {
    image: "aarohi",
    name: ["Aarohi", "आरोही"],
    age: 28,
    work: ["Teacher · Almora", "शिक्षिका · अल्मोड़ा"],
    goal: ["Marriage within a year", "एक साल में शादी"],
    quote: [
      "A small wedding in Almora with the people we love.",
      "अल्मोड़ा में अपने लोगों के बीच एक सादी सी शादी।",
    ],
    scores: [1, 2, 3, 3, 5, 5, 0, 8],
    priority: 2,
  },
  {
    image: "meera",
    name: ["Meera", "मीरा"],
    age: 30,
    work: ["Writer · Delhi", "लेखिका · दिल्ली"],
    goal: ["Family nearby", "परिवार के पास रहना है"],
    quote: [
      "A Sunday walk followed by lunch at my parents’ place.",
      "रविवार की सैर, फिर माँ-पापा के घर दोपहर का खाना।",
    ],
    scores: [1, 2, 3, 4, 5, 6, 7, 0],
    priority: 0,
  },
];
$("#mobileTour").onclick = () => $(".tour").click();
const wheel = $("#orbit"),
  card = $("#card"),
  preview = $("#preview");
wheel.innerHTML =
  '<circle r="286"/><circle r="268"/><circle r="224"/>' +
  Array.from(
    { length: 72 },
    (_, i) =>
      `<g transform="rotate(${5 * i})"><path d="M0 268v${i % 6 ? 6 : 18}"/>${i % 6 ? "" : '<path d="M0 224v44"/><use href="#star" x="-9" y="236" width="18" height="18"/>'}</g>`,
  ).join("");
const buttons = [...document.querySelectorAll("#choices button")];
const total = (p) => p.scores.reduce((a, b) => a + b, 0);
const photo = (p) => "assets/" + p.image + ".jpg";
let queue = [...people],
  previous = [],
  priority = -1,
  busy = false,
  drag = null;
function render() {
  const [p, next, third] = queue;
  const score = total(p);
  $("#photo").src = photo(p);
  $(".left").src = photo(next);
  $(".right").src = photo(third);
  $("#score span").textContent = t(score + "/36 Kundli", score + "/36 गुण");
  $(".details h2").textContent = p.name[+hi] + ", " + p.age;
  $("#place").textContent = p.work[+hi];
  $("#goal").textContent = p.goal[+hi];
  $("#undo").disabled = !previous.length;
  $("#result").textContent = t(score + " out of 36", "36 में से " + score + " गुण");
  $(".total strong").textContent = score + " / 36";
  document.querySelectorAll("#factors button").forEach((b, i) => {
    b.querySelector("b").textContent = p.scores[i] + " / " + (i + 1);
    b.querySelector("i").style.width = (100 * p.scores[i]) / (i + 1) + "%";
  });
}
document.addEventListener("languagechange", render);
render();
function enter() {
  if (!reduce.matches)
    card.animate(
      [
        { transform: "translateY(12px) scale(.92)", opacity: 0.6 },
        { transform: "none", opacity: 1 },
      ],
      { duration: 270, easing: "ease-out" },
    );
}
buttons.forEach(
  (b, i) =>
    (b.onclick = () => {
      if (busy || drag) return;
      priority = priority === i ? -1 : i;
      buttons.forEach((el, n) =>
        el.setAttribute("aria-pressed", priority === n),
      );
      queue = [...people].sort(
        (a, b) =>
          Number(b.priority === priority) - Number(a.priority === priority) ||
          total(b) - total(a),
      );
      previous = [];
      render();
      enter();
    }),
);
function stamp(dx) {
  $("#stamp").textContent = dx > 0 ? t("Like", "पसंद") : t("Pass", "आगे");
  $("#stamp").style.opacity = Math.min(Math.abs(dx) / 70, 1);
  $("#stamp").style.color = dx > 0 ? "#d7f681" : "#ffdf72";
}
function resetCard() {
  card.style.transform = "";
  $("#stamp").style.opacity = 0;
}
async function swipe(dir) {
  if (busy || drag) return;
  busy = true;
  const person = queue[0];
  stamp(100 * dir);
  if (!reduce.matches)
    await card.animate(
      [
        { transform: card.style.transform || "none" },
        {
          transform:
            "translateX(" + dir * 135 + "%) rotate(" + dir * 24 + "deg)",
          opacity: 0,
        },
      ],
      { duration: 240, easing: "ease-in" },
    ).finished;
  previous.push(person);
  queue.push(queue.shift());
  resetCard();
  render();
  enter();
  busy = false;
  if (dir > 0) openPanel(person, true);
}
$("#pass").onclick = () => swipe(-1);
$("#like").onclick = () => swipe(1);
$("#undo").onclick = () => {
  if (busy || drag || !previous.length) return;
  queue.pop();
  queue.unshift(previous.pop());
  render();
  enter();
};
card.onkeydown = (e) => {
  if (e.target === card && ["ArrowLeft", "ArrowRight"].includes(e.key)) {
    e.preventDefault();
    swipe(e.key === "ArrowRight" ? 1 : -1);
  }
};
card.onpointerdown = (e) => {
  if (e.target.closest("button") || busy || drag || e.button !== 0) return;
  drag = { id: e.pointerId, x: e.clientX };
  card.setPointerCapture(e.pointerId);
};
card.onpointermove = (e) => {
  if (drag?.id !== e.pointerId) return;
  const dx = e.clientX - drag.x;
  stamp(dx);
  if (!reduce.matches)
    card.style.transform =
      "translateX(" + dx + "px) rotate(" + dx / 20 + "deg)";
};
card.onpointerup = (e) => {
  if (drag?.id !== e.pointerId) return;
  const dx = e.clientX - drag.x;
  drag = null;
  if (Math.abs(dx) > card.offsetWidth * 0.21) swipe(Math.sign(dx));
  else {
    resetCard();
    enter();
  }
};
card.onpointercancel = card.onlostpointercapture = (e) => {
  if (drag?.id === e.pointerId) {
    drag = null;
    resetCard();
  }
};
$("#score").onclick = () => {
  if (busy) return;
  $("#kundli").scrollIntoView();
};
$("#info").onclick = () => {
  if (!busy) openPanel(queue[0], false);
};
$("#dismiss").onclick = () => preview.close();
const prompts = [
  [
    ["What feels like home to you?", "आपके लिए घर का क्या मतलब है?"],
    [
      "A noisy kitchen and everyone cooking together.",
      "रसोई में रौनक और सबका मिलकर खाना बनाना।",
    ],
  ],
  [
    ["Where should we go on a Sunday?", "रविवार को कहाँ चलें?"],
    [
      "A walk through the pines and a stop for chai.",
      "चीड़ के पेड़ों के बीच सैर और फिर एक कप चाय।",
    ],
  ],
];
function openPanel(p, matched) {
  const panel = $("#panel");
  panel.innerHTML = `<img src="${photo(p)}" alt=""><div class="dialogBody"><b>${t("Demo only · No messages sent", "सिर्फ़ उदाहरण · कोई संदेश नहीं भेजा जाएगा")}</b>
 <h3 id="previewTitle">${matched ? t("It’s a match!", "रिश्ता दोनों को पसंद है!") : p.name[+hi] + ", " + p.age}</h3>
 <p>${p.name[+hi]} · ${p.work[+hi]} · ${total(p)}/36 ${t("Guna", "गुण")}</p>
 <blockquote>“${p.quote[+hi]}”</blockquote>
 <div class="responses" aria-live="polite"></div></div>`;
  const responses = $(".responses");
  function action(label, fn) {
    const button = document.createElement("button");
    button.textContent = label;
    button.onclick = fn;
    responses.append(button);
  }
  if (matched) {
    responses.textContent = t("Try a first message", "पहला संदेश चुनें");
    prompts.forEach(([question, reply]) =>
      action(question[+hi], () => {
        responses.innerHTML = `<p class="sent">${question[+hi]}</p><p class="received">${reply[+hi]}</p>`;
        action(t("Keep exploring", "और प्रोफ़ाइल देखें"), () => preview.close());
        responses.lastChild.focus();
      }),
    );
  } else {
    action(t("Like profile", "पसंद करें"), () => {
      preview.close();
      swipe(1);
    });
    action(t("See all eight factors", "आठों कूट देखें"), () => {
      preview.close();
      $("#score").click();
    });
  }
  preview.showModal();
  preview.scrollTop = 0;
  if (matched && !reduce.matches) {
    for (let i = 0; i < 22; i++) {
      const spark = document.createElement("span");
      spark.className = "spark";
      spark.textContent = i % 3 ? "✦" : "♥";
      spark.style.left = ((i * 37) % 100) + "%";
      panel.append(spark);
      spark.animate(
        [
          { transform: "translateY(-30px) rotate(0)", opacity: 1 },
          { transform: "translateY(270px) rotate(170deg)", opacity: 0 },
        ],
        { duration: 1000 + (i % 5) * 125, delay: i * 18, fill: "both" },
      ).onfinish = () => spark.remove();
    }
  }
}
