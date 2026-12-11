/* =========================================================
   HARSIDDHI CHAI – SETTINGS (badalna ho to sirf yahan badlo)
   ========================================================= */

// Jis WhatsApp number par order aana chahiye (country code 91 ke saath, bina + ya space)
const WHATSAPP_NUMBER = "919574638674"; // Savan bhai – sirf WhatsApp

// Packets. Price badalna ho to sirf "price" badlo.
const PRODUCTS = [
  {
    id: "250g",
    price: 80,
    weight: { gu: "250 ગ્રામ", en: "250 g" },
    tag: { gu: "ટ્રાયલ પેક", en: "Trial pack" },
    desc: {
      gu: "પહેલી વાર ટ્રાય કરવા માટે બેસ્ટ.",
      en: "Best for trying it the first time.",
    },
  },
  {
    id: "500g",
    price: 160,
    weight: { gu: "500 ગ્રામ", en: "500 g" },
    tag: { gu: "નાનો પરિવાર", en: "Small family" },
    desc: {
      gu: "નાના પરિવાર માટે યોગ્ય.",
      en: "Just right for a small family.",
    },
  },
  {
    id: "1kg",
    price: 300,
    weight: { gu: "1 કિલો", en: "1 kg" },
    tag: { gu: "ફેમિલી પેક", en: "Family pack" },
    desc: {
      gu: "આખા મહિનાની ચા એક સાથે – ઘર અને દુકાન માટે.",
      en: "A full month of chai in one pack – for homes and shops.",
    },
  },
];

/* ========================================================= */

const EN = {
  brand: "Harsiddhi Chai",
  brandTag: "Strong & sweet...",
  navProducts: "Packs",
  navWhy: "Why us?",
  navWholesale: "Wholesale",
  navHow: "How to order",
  navContact: "Contact",
  heroPill: "⭐ Special Chai · Rajapara, Rajkot",
  heroTagline: "Strong & sweet...",
  heroBrand: "Harsiddhi Chai",
  heroSub:
    "Good-quality tea for your everyday chai, freshly packed and delivered to your home. Available in 250 g, 500 g and 1 kg packs.",
  heroOrder: "Order now",
  heroChat: "💬 Chat on WhatsApp",
  chip1: "✔ Fresh packing",
  chip2: "✔ Wholesale & retail",
  chip3: "✔ Home delivery",
  prodTitle: "Our Packs",
  prodSub: "MRP – inclusive of all taxes. Pick a pack and add it to your cart.",
  whyTitle: "Why Harsiddhi Chai?",
  f1Title: "Strong taste",
  f1Text: "Boil it with milk – deep colour and the strong taste you want every morning.",
  f2Title: "Fresh packing",
  f2Text: "Packing date on every pack. Best before 12 months from packing.",
  f3Title: "Wholesale & retail",
  f3Text: "A small pack for your home or a big order for your shop or hotel – we have both.",
  f4Title: "Fair price",
  f4Text: "Buy directly from the merchant, no middlemen.",
  wsTitle: "Wholesale rates for shops, hotels & tea stalls",
  wsText:
    "Kirana shops, hotels, canteens, offices or tea stalls – special prices on bulk orders. Contact us to become a dealer in your town too.",
  wsBtn: "📩 Ask wholesale price",
  howTitle: "How to order?",
  s1: "Choose your pack",
  s1t: "250 g, 500 g or 1 kg – as many as you need.",
  s2: "Add name & address",
  s2t: "Open the cart and fill in your details.",
  s3: "Send on WhatsApp",
  s3t: "Your order reaches us in one tap.",
  s4: "UPI or Cash on Delivery",
  s4t: "Pay after your order is confirmed.",
  deliveryNote: "🚚 We'll confirm delivery charges and time on WhatsApp based on your address.",
  contactTitle: "Contact us",
  waLabel: "Order on WhatsApp",
  callOnly: "(call)",
  person1: "Jayeshbhai Trada",
  person2: "Savan Trada",
  address: "Rajapara, Tal. Jamkandorana,<br />Dist. Rajkot, Gujarat – 360405",
  footerTag: "Wholesale & retail tea merchants",
  viewCart: "View cart →",
  cartTitle: "Your order",
  cartEmpty: "Your cart is empty. Add a pack from above.",
  total: "Total",
  fName: "Your name *",
  fPhone: "Mobile number *",
  fAddress: "Full address with pincode *",
  fPay: "Payment",
  payCod: "Cash on Delivery",
  payUpi: "UPI (GPay / PhonePe / Paytm)",
  fNote: "Anything else? (optional)",
  sendOrder: "Send order on WhatsApp",
  formHint: "WhatsApp will open with your order message ready – just press Send.",
};

const TEXT = {
  gu: {
    productName: "હરસિદ્ધિ સ્પેશ્યલ ચા",
    add: "કાર્ટમાં ઉમેરો",
    added: "કાર્ટમાં ઉમેર્યું ✓",
    packs: "પેકેટ",
    mrp: "MRP",
    errCart: "કાર્ટ ખાલી છે – પહેલા પેકેટ ઉમેરો.",
    errName: "કૃપા કરીને તમારું નામ લખો.",
    errPhone: "સાચો 10 આંકડાનો મોબાઇલ નંબર લખો.",
    errAddress: "કૃપા કરીને પિનકોડ સાથે પૂરું સરનામું લખો.",
    sent: "આભાર! WhatsApp માં Send દબાવો 🙏",
    chatMsg: "નમસ્તે, મારે હરસિદ્ધિ ચા વિશે જાણવું છે.",
    wsMsg:
      "નમસ્તે, મારે હરસિદ્ધિ ચા ના હોલસેલ ભાવ જાણવા છે.\nદુકાન/હોટલ નું નામ: \nગામ/શહેર: \nઅંદાજે કેટલા કિલો જોઈએ: ",
    orderHi: "🙏 નમસ્તે! મારે હરસિદ્ધિ ચા ઓર્ડર કરવી છે:",
    orderNo: "ઓર્ડર નં",
    orderTotal: "કુલ",
    oName: "નામ",
    oPhone: "મોબાઇલ",
    oAddress: "સરનામું",
    oPay: "પેમેન્ટ",
    oNote: "નોંધ",
    cod: "કેશ ઓન ડિલિવરી",
    upi: "UPI",
    langBtn: "English",
  },
  en: {
    productName: "Harsiddhi Special Chai",
    add: "Add to cart",
    added: "Added to cart ✓",
    packs: "packs",
    mrp: "MRP",
    errCart: "Your cart is empty – add a pack first.",
    errName: "Please enter your name.",
    errPhone: "Please enter a valid 10-digit mobile number.",
    errAddress: "Please enter your full address with pincode.",
    sent: "Thank you! Press Send in WhatsApp 🙏",
    chatMsg: "Hello, I'd like to know about Harsiddhi Chai.",
    wsMsg:
      "Hello, I'd like to know Harsiddhi Chai wholesale prices.\nShop/Hotel name: \nTown/City: \nApprox. quantity (kg): ",
    orderHi: "🙏 Hello! I want to order Harsiddhi Chai:",
    orderNo: "Order no",
    orderTotal: "Total",
    oName: "Name",
    oPhone: "Mobile",
    oAddress: "Address",
    oPay: "Payment",
    oNote: "Note",
    cod: "Cash on Delivery",
    upi: "UPI",
    langBtn: "ગુજરાતી",
  },
};

/* ---------- helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const rupee = (n) => "₹" + n.toLocaleString("en-IN");
const waLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ }
  },
};

let lang = store.get("hc_lang", "gu");
let cart = store.get("hc_cart", {}); // { productId: qty }
const cardQty = {}; // qty selected on each product card before adding

/* ---------- language ---------- */
const original = new Map();
$$("[data-i18n]").forEach((el) => original.set(el, el.innerHTML));

function applyLang() {
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    el.innerHTML = lang === "en" && EN[key] ? EN[key] : original.get(el);
  });
  $("#langBtn").textContent = TEXT[lang].langBtn;
  renderProducts();
  renderCart();
}

$("#langBtn").addEventListener("click", () => {
  lang = lang === "gu" ? "en" : "gu";
  store.set("hc_lang", lang);
  applyLang();
});

/* ---------- products ---------- */
function renderProducts() {
  const t = TEXT[lang];
  $("#productGrid").innerHTML = PRODUCTS.map((p) => {
    const q = cardQty[p.id] || 1;
    return `
      <article class="card">
        <div class="card__visual">
          <span class="card__tag">${p.tag[lang]}</span>
          <img class="card__img" src="images/packet-${p.id}.webp" alt="${t.productName} ${p.weight[lang]}" width="510" height="752" loading="lazy" />
        </div>
        <div class="card__body">
          <h3 class="card__name">${t.productName} – ${p.weight[lang]}</h3>
          <p class="card__desc">${p.desc[lang]}</p>
          <div class="card__price">${rupee(p.price)} <small>${t.mrp}</small></div>
          <div class="card__row">
            <div class="qty" data-id="${p.id}">
              <button type="button" data-step="-1" aria-label="Less">−</button>
              <span>${q}</span>
              <button type="button" data-step="1" aria-label="More">+</button>
            </div>
            <button type="button" class="btn btn--primary" data-add="${p.id}">${t.add}</button>
          </div>
        </div>
      </article>`;
  }).join("");
}

$("#productGrid").addEventListener("click", (e) => {
  const step = e.target.closest("[data-step]");
  if (step) {
    const id = step.parentElement.dataset.id;
    cardQty[id] = Math.min(50, Math.max(1, (cardQty[id] || 1) + Number(step.dataset.step)));
    step.parentElement.querySelector("span").textContent = cardQty[id];
    return;
  }
  const add = e.target.closest("[data-add]");
  if (add) {
    const id = add.dataset.add;
    cart[id] = (cart[id] || 0) + (cardQty[id] || 1);
    cardQty[id] = 1;
    saveCart();
    renderProducts();
    toast(TEXT[lang].added);
  }
});

/* ---------- cart ---------- */
function saveCart() {
  store.set("hc_cart", cart);
  renderCart();
}

function cartLines() {
  return PRODUCTS.filter((p) => cart[p.id] > 0).map((p) => ({
    product: p,
    qty: cart[p.id],
    sum: cart[p.id] * p.price,
  }));
}

function renderCart() {
  const lines = cartLines();
  const count = lines.reduce((a, l) => a + l.qty, 0);
  const total = lines.reduce((a, l) => a + l.sum, 0);
  const t = TEXT[lang];

  $("#cartCount").textContent = count;
  $("#cartTotal").textContent = rupee(total);
  $("#cartEmpty").hidden = lines.length > 0;
  $("#cartBar").hidden = count === 0;
  $("#cartBarText").textContent = `${count} ${t.packs} · ${rupee(total)}`;

  $("#cartItems").innerHTML = lines.map((l) => `
    <div class="cart-item">
      <div class="cart-item__info">
        <b>${t.productName}</b>
        <small>${l.product.weight[lang]} · ${rupee(l.product.price)}</small>
      </div>
      <div class="qty" data-cart="${l.product.id}">
        <button type="button" data-cstep="-1" aria-label="Less">−</button>
        <span>${l.qty}</span>
        <button type="button" data-cstep="1" aria-label="More">+</button>
      </div>
      <div class="cart-item__sum">${rupee(l.sum)}</div>
    </div>`).join("");
}

$("#cartItems").addEventListener("click", (e) => {
  const step = e.target.closest("[data-cstep]");
  if (!step) return;
  const id = step.parentElement.dataset.cart;
  cart[id] = Math.min(50, (cart[id] || 0) + Number(step.dataset.cstep));
  if (cart[id] <= 0) delete cart[id];
  saveCart();
});

/* ---------- drawer ---------- */
function openCart() {
  $("#drawer").classList.add("open");
  $("#drawer").setAttribute("aria-hidden", "false");
  $("#overlay").hidden = false;
  document.body.style.overflow = "hidden";
}
function closeCart() {
  $("#drawer").classList.remove("open");
  $("#drawer").setAttribute("aria-hidden", "true");
  $("#overlay").hidden = true;
  document.body.style.overflow = "";
}
$("#cartBtn").addEventListener("click", openCart);
$("#cartBar").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);
$("#overlay").addEventListener("click", closeCart);
document.addEventListener("keydown", (e) => e.key === "Escape" && closeCart());

/* ---------- order form → WhatsApp ---------- */
const form = $("#orderForm");
const saved = store.get("hc_customer", {});
["name", "phone", "address"].forEach((k) => { if (saved[k]) form.elements[k].value = saved[k]; });

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const t = TEXT[lang];
  const err = $("#formError");
  const name = form.elements.name.value.trim();
  const phone = form.elements.phone.value.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
  const address = form.elements.address.value.trim();
  const note = form.elements.note.value.trim();
  const pay = form.elements.pay.value;
  const lines = cartLines();

  const problem =
    (!lines.length && t.errCart) ||
    (!name && t.errName) ||
    (!/^[6-9]\d{9}$/.test(phone) && t.errPhone) ||
    (address.length < 10 && t.errAddress);
  if (problem) {
    err.textContent = problem;
    err.hidden = false;
    return;
  }
  err.hidden = true;

  const now = new Date();
  const orderId = `HC-${String(now.getDate()).padStart(2, "0")}${String(now.getMonth() + 1).padStart(2, "0")}-${Math.floor(1000 + Math.random() * 9000)}`;
  const total = lines.reduce((a, l) => a + l.sum, 0);

  const msg = [
    t.orderHi,
    `${t.orderNo}: ${orderId}`,
    "",
    ...lines.map((l) => `• ${l.product.weight[lang]} × ${l.qty} = ${rupee(l.sum)}`),
    "",
    `*${t.orderTotal}: ${rupee(total)}*`,
    "",
    `👤 ${t.oName}: ${name}`,
    `📞 ${t.oPhone}: ${phone}`,
    `📍 ${t.oAddress}: ${address}`,
    `💳 ${t.oPay}: ${pay === "upi" ? t.upi : t.cod}`,
    note ? `📝 ${t.oNote}: ${note}` : "",
  ].filter((line, i, arr) => line !== "" || arr[i - 1] !== "").join("\n").trim();

  store.set("hc_customer", { name, phone, address });
  window.open(waLink(msg), "_blank");

  cart = {};
  saveCart();
  form.elements.note.value = "";
  closeCart();
  toast(t.sent);
});

/* ---------- WhatsApp chat / wholesale buttons ---------- */
document.addEventListener("click", (e) => {
  const chat = e.target.closest(".js-wa-chat");
  const ws = e.target.closest(".js-wa-wholesale");
  if (!chat && !ws) return;
  e.preventDefault();
  window.open(waLink(chat ? TEXT[lang].chatMsg : TEXT[lang].wsMsg), "_blank");
});

/* ---------- mobile menu ---------- */
$("#menuBtn").addEventListener("click", () => {
  const open = $("#nav").classList.toggle("open");
  $("#menuBtn").setAttribute("aria-expanded", String(open));
});
$$("#nav a").forEach((a) => a.addEventListener("click", () => $("#nav").classList.remove("open")));

/* ---------- toast ---------- */
let toastTimer;
function toast(text) {
  const el = $("#toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

/* ---------- start ---------- */
$("#year").textContent = new Date().getFullYear();
applyLang();
