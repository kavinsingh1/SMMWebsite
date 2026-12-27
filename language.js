const $ = (s) => document.querySelector(s);
const factors = [
  [
    "Varna",
    "वर्ण",
    1,
    "Traditionally compares spiritual outlook. What place do traditions have in your daily life?",
    "यह आध्यात्मिक दृष्टिकोण से जुड़ा है। आपके रोज़मर्रा के जीवन में परंपराओं की क्या जगह है?",
  ],
  [
    "Vashya",
    "वश्य",
    2,
    "Looks at how partners influence one another. How would you make big decisions together?",
    "यह आपसी प्रभाव से जुड़ा है। आप दोनों बड़े फ़ैसले कैसे लेंगे?",
  ],
  [
    "Tara",
    "तारा",
    3,
    "Compares the two birth stars. What helps each of you feel supported in difficult times?",
    "इसमें जन्म नक्षत्रों की तुलना होती है। मुश्किल समय में आपको कैसा साथ चाहिए?",
  ],
  [
    "Yoni",
    "योनि",
    3,
    "Traditionally relates to intimacy. How do you communicate comfort and boundaries?",
    "यह निकटता से जुड़ा है। आप अपनी सहजता और सीमाओं के बारे में कैसे बात करते हैं?",
  ],
  [
    "Graha Maitri",
    "ग्रह मैत्री",
    5,
    "Compares the ruling planets of both Moon signs. What makes you feel understood?",
    "इसमें दोनों की चंद्र राशियों के स्वामी ग्रहों की तुलना होती है। आपको कब लगता है कि आपका साथी आपको समझता है?",
  ],
  [
    "Gana",
    "गण",
    5,
    "Gana relates to temperament. When you disagree, do you talk right away or take some time?",
    "गण स्वभाव से जुड़ा है। मतभेद होने पर आप तुरंत बात करना पसंद करते हैं या थोड़ा समय लेते हैं?",
  ],
  [
    "Bhakoot",
    "भकूट",
    3,
    "Looks at how the two Moon signs relate. Where would you like to build a home together?",
    "यह दोनों चंद्र राशियों के संबंध से जुड़ा है। आप साथ मिलकर कहाँ घर बसाना चाहेंगे?",
  ],
  [
    "Nadi",
    "नाड़ी",
    8,
    "Compares traditional birth-star groups. It cannot predict health. What does caring for each other look like to you?",
    "इसमें जन्म नक्षत्रों के समूह देखे जाते हैं। इससे स्वास्थ्य की भविष्यवाणी नहीं होती। आप एक-दूसरे का ख़याल कैसे रखेंगे?",
  ],
];
const steps = [
  [
    "Create your profile",
    "अपनी प्रोफ़ाइल बनाएँ",
    "Sign up with Google or an email code. Add a photo or avatar and write about the life you want to build.",
    "Google या ईमेल कोड से साइन अप करें। तस्वीर या अवतार लगाएँ और बताएँ कि आप कैसा जीवन चाहते हैं।",
    "portrait-burgundy-woman",
    "“I grew up in Almora. Sundays are for family.”",
    "“मैं अल्मोड़ा में पली-बढ़ी हूँ। रविवार परिवार के नाम है।”",
  ],
  [
    "Choose your preferences",
    "अपनी पसंद बताएँ",
    "Set your preferred age range and location. Save your choices or search by name or profile ID.",
    "उम्र और जगह की पसंद तय करके सहेजें। आप नाम या प्रोफ़ाइल आईडी से भी खोज सकते हैं।",
    "aarohi",
    "“Open to living in India or abroad.”",
    "“भारत और विदेश, दोनों में रहने के लिए तैयार हूँ।”",
  ],
  [
    "Compare your Kundlis",
    "कुंडली मिलाएँ",
    "Explore the eight factors alongside your family values, plans and hopes for marriage.",
    "आठों कूटों के साथ अपने पारिवारिक मूल्यों और शादी की उम्मीदों पर भी ध्यान दें।",
    "portrait-ivory-man",
    "“I’d love a home close to both families.”",
    "“मैं चाहता हूँ कि हमारा घर दोनों परिवारों के पास हो।”",
  ],
  [
    "Start a conversation",
    "बातचीत शुरू करें",
    "Send an interest. Once you both agree, start a private chat about what matters to you.",
    "रुचि भेजें। दोनों की सहमति के बाद निजी चैट में उन बातों पर चर्चा करें जो आपके लिए ज़रूरी हैं।",
    "meera",
    "“Which family tradition would you keep?”",
    "“आप कौन सी पारिवारिक परंपरा आगे बढ़ाना चाहेंगे?”",
  ],
];
let hi = false,
  selected = 5,
  step = 0,
  slide = 0;
const t = (en, hindi) => (hi ? hindi : en);
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const dialog = $("dialog");
const strings = Array.from(
  document.querySelectorAll("[data-hi],[data-label]"),
  (el) => ({ el, en: el.dataset.label ? el.ariaLabel : el.textContent }),
);
function choose(i) {
  selected = i;
  const f = factors[i];
  $("#factor").textContent = f[+hi];
  $("#meaning").textContent = f[3 + Number(hi)];
  document
    .querySelectorAll("#factors button")
    .forEach((b, n) => b.setAttribute("aria-pressed", n === i));
}
function frame(el, id) {
  const src = "assets/" + steps[id][4] + ".jpg";
  if (el.getAttribute("src") === src) return;
  el.src = src;
  if (!reduce.matches)
    el.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 400 });
}
function showStep(i) {
  step = i;
  frame($(".stepArt img"), i);
  $("#caption").textContent = steps[i][5 + Number(hi)];
  document.querySelectorAll("#stepsList button").forEach((b, n) => {
    b.setAttribute("aria-expanded", n === i);
    b.nextElementSibling.hidden = n !== i;
  });
}
function showSlide(i) {
  slide = i;
  frame($("dialog img"), i);
  $("#counter").textContent = i + 1 + " / " + steps.length;
  $("#tourTitle").textContent = steps[i][+hi];
  $("#tourCopy").textContent = steps[i][2 + Number(hi)];
  $(".back").disabled = i === 0;
  $("#next").textContent =
    i === steps.length - 1 ? t("Explore a match", "मिलान देखें") : t("Next", "आगे");
}
function language(lang) {
  hi = lang === "hi";
  document.documentElement.lang = hi ? "hi" : "en";
  document.title =
    "Seek My Match · " + t("Uttarakhand Matrimony", "उत्तराखंड के वैवाहिक रिश्ते");
  for (const { el, en } of strings) {
    if (el.dataset.label) el.ariaLabel = t(en, el.dataset.label);
    else el.textContent = t(en, el.dataset.hi);
  }
  document
    .querySelectorAll(".lang button")
    .forEach((b) =>
      b.setAttribute("aria-pressed", b.lang === document.documentElement.lang),
    );
  $("#factors").innerHTML = factors
    .map(
      (f, i) =>
        `<button aria-controls="meaning"><span>${f[+hi]}</span><span class="track"><i style="width:${(100 * f[2]) / (i + 1)}%"></i></span><b>${f[2]} / ${i + 1}</b></button>`,
    )
    .join("");
  document.querySelectorAll("#factors button").forEach(
    (b, i) =>
      (b.onclick = () => {
        choose(i);
        const reading = $(".reading");
        if (reading.getBoundingClientRect().top < $("header").offsetHeight)
          reading.scrollIntoView({ block: "start" });
      }),
  );
  $("#stepsList").innerHTML = steps
    .map(
      (s, i) =>
        `<button aria-controls="step${i}">${i + 1}. ${s[+hi]}</button><p id="step${i}">${s[2 + Number(hi)]}</p>`,
    )
    .join("");
  document.querySelectorAll("#stepsList button").forEach(
    (b, i) =>
      (b.onclick = () => {
        showStep(i);
        if (b.getBoundingClientRect().top < $("header").offsetHeight)
          b.scrollIntoView({ block: "center" });
      }),
  );
  choose(selected);
  showStep(step);
}
let preferred = navigator.language.split("-")[0];
try {
  preferred = localStorage.getItem("seek-language") || preferred;
} catch {}
language(preferred);
document.querySelectorAll(".lang button").forEach(
  (b) =>
    (b.onclick = () => {
      const section = [...document.querySelectorAll("section")]
        .reverse()
        .find((s) => s.getBoundingClientRect().top < innerHeight * 0.45);
      const y = section?.getBoundingClientRect().top;
      language(b.lang);
      if (section && scrollY)
        scrollBy({
          top: section.getBoundingClientRect().top - y,
          behavior: "instant",
        });
      try {
        localStorage.setItem("seek-language", b.lang);
      } catch {}
    }),
);
$(".tour").onclick = () => {
  showSlide(0);
  dialog.showModal();
};
$("#close").onclick = () => dialog.close();
$(".back").onclick = () => showSlide(slide - 1);
$("#next").onclick = () => {
  if (slide < steps.length - 1) return showSlide(slide + 1);
  dialog.close();
  location.hash = "kundli";
};
function menu(open) {
  $(".menu").setAttribute("aria-expanded", open);
  $("nav").classList.toggle("open", open);
}
document.addEventListener("click", (e) =>
  menu(!!e.target.closest(".menu") && !$("nav").classList.contains("open")),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("nav").classList.contains("open")) {
    menu(false);
    $(".menu").focus();
  }
});
$("#chart").innerHTML =
  '<svg viewBox="0 0 160 160"><path d="M1 1H159V159H1ZM1 1L159 159M1 159L159 1M80 1L159 80L80 159L1 80Z"/><text x="80" y="44">लग्न</text><text x="40" y="84">गु</text><text x="120" y="84">चं</text><text x="80" y="124">शु</text></svg>';
if (!reduce.matches) {
  const art = $(".art");
  art.onpointermove = (e) => {
    if (e.pointerType === "mouse")
      art.style.setProperty(
        "--shift",
        ((e.clientX - art.getBoundingClientRect().left) / art.offsetWidth -
          0.5) *
          19 +
          "px",
      );
  };
  art.onpointerleave = () => art.style.removeProperty("--shift");
  const observer = new IntersectionObserver((entries) =>
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.animate(
        [
          { opacity: 0.25, translate: "0 24px" },
          { opacity: 1, translate: "0 0" },
        ],
        { duration: 650, easing: "ease-out" },
      );
      target.querySelectorAll(".track i").forEach((bar, i) =>
        bar.animate(
          [
            { scale: "0 1", transformOrigin: "left" },
            { scale: "1 1", transformOrigin: "left" },
          ],
          { duration: 520, delay: 50 * i, fill: "backwards" },
        ),
      );
      observer.unobserve(target);
    }),
  );
  document
    .querySelectorAll(".scores,.stepArt,#faq .wrap")
    .forEach((el) => observer.observe(el));
}
