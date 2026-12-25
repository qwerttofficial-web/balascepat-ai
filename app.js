const qa = {
  "Berapa harganya?": "Uji coba gratis, Kak.",
  "Bisa untuk toko saya?": "Bisa dicoba, Kak. Usahanya jual apa?",
  "Cara mulainya?": "Kirim nama dan jenis usaha Kakak lewat WhatsApp."
};
const chat = document.getElementById("chat"), box = document.getElementById("tanya");
function add(t, c) {
  const p = document.createElement("p");
  p.textContent = t; p.className = c;
  chat.append(p); chat.scrollTop = chat.scrollHeight;
}
for (const q in qa) {
  const b = document.createElement("button");
  b.textContent = q;
  b.onclick = () => { add(q, "me"); setTimeout(() => add(qa[q], ""), 500); };
  box.append(b);
}
