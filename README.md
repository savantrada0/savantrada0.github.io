# Harsiddhi Chai – Website

Simple website: product dikhata hai, customer cart bharta hai, aur order seedha WhatsApp par aata hai.
Koi monthly kharcha nahi, koi commission nahi.

## Files
- `index.html` – page ka content
- `style.css` – design / colours
- `script.js` – cart + WhatsApp order. **Sabse upar SETTINGS hai**: WhatsApp number aur packet ke price wahi badlo.
- `images/` – packet photos, favicon

## Live kaise karein (free)
1. https://app.netlify.com/drop kholo (free account banao)
2. Poora `website` folder drag & drop karo → 1 minute mein link mil jayega
3. Domain kharido (jaise `harsiddhichai.in`, ~₹500–1000/saal, GoDaddy/Hostinger/BigRock se)
4. Netlify → Domain settings → apna domain jodo

## Numbers (rule)
- **WhatsApp (har jagah):** Savan bhai – 95746 38674 → `script.js` mein `WHATSAPP_NUMBER`
- **Sirf calling:** Savan bhai – 95108 15117, Jayeshbhai – 99796 15599 (Jayeshbhai ka number WhatsApp link mein nahi lagana)

## Prices
250g = ₹80, 500g = ₹160, 1kg = ₹300 → `script.js` mein `PRODUCTS`

## Packet photos
`images/packet-*.webp` original label se bane hain (weight, MRP, pincode 360405 badal ke).
Price badle to `../tools/make_packets.py` mein `PACKS` badlo aur chalao:
`python3 ../tools/make_packets.py "../shared image.jpeg" images`

## Baaki kaam
- [ ] FSSAI number milte hi `index.html` footer mein woh line on karo
- [ ] Domain milne ke baad `index.html` mein `og:image` ka poora link daalo (WhatsApp share preview ke liye)
