/* =====================================================
   data.js — শুধু এই ফাইলটাই এডিট করবে (index.html ছোঁবে না)
   নিয়ম: "..." এর ভেতরের লেখা বদলাও। কমা (,) আর কোটেশন (") মুছবে না।
   ছবি দিতে: ছবির ফাইল index.html-এর পাশে (বা photos ফোল্ডারে) রাখো,
   তারপর img: "1.jpg" (বা "photos/1.jpg") লেখো
   ===================================================== */
window.CONFIG = {
  name: "Oishi",
  from: "তোমার ______",            // নিজের নাম
  avatar: "",                      // তার ছবি, যেমন "oishi.jpg" (খালি থাকলে 🧸)
  passcode: "1234",                // ৪ সংখ্যার পাসকোড (অবশ্যই বদলাও)
  adminPin: "0000",                // Edit Mode খোলার পিন (অবশ্যই বদলাও)
  hint: "আমাদের বিশেষ দিনের তারিখ (দিন+মাস)",
  anniversary: "2027-02-14",       // YYYY-MM-DD
  since: "2025-02-14",             // একসাথে থাকার শুরুর দিন (খালি রাখলে বক্স লুকাবে)
  question: "Oishi, do you love me? 🥺",
  yesMsg: "তুমি 'হ্যাঁ' বলেছ, আর আমার পুরো পৃথিবীটা আলোয় ভরে গেছে। তোমাকে পেয়ে আমি সবচেয়ে ভাগ্যবান মানুষ। কথা দিচ্ছি, সুখে-দুঃখে প্রতিটা দিন তোমার হাত ধরে থাকব। আমার হৃদয়ের প্রতিটা স্পন্দন শুধু তোমার জন্য। ❤️",
  gift: "Happy Always, Oishi 💖",
  giftNote: "জীবনের সব উপহারের মধ্যে তুমিই আমার সবচেয়ে সুন্দর উপহার। তোমার হাসিতে আমার সকাল শুরু হোক, আর তোমার স্বপ্ন নিয়েই আমার রাত শেষ হোক। ভালোবাসি, আমার {n}। 💖",
  letter: [
    "প্রিয় Oishi,",
    "তোমাকে দেখার পর থেকে আমার প্রতিটা দিন একটু বেশি সুন্দর হয়ে গেছে।",
    "তুমি পাশে থাকলে সবকিছু সহজ লাগে, আর তুমি না থাকলে সময় থেমে যায়।",
    "আমি কথা দিচ্ছি, সব সময় তোমার পাশে থাকব।",
    "ভালোবাসি, অনেক অনেক।"
  ],
  memories: [   // msg = ছবিতে ট্যাপ করলে যে রোমান্টিক মেসেজ আসবে
    {t:"প্রথম দেখা",   d:"যেদিন সব শুরু হলো", e:"✨", img:"", msg:"সেদিন প্রথম তোমাকে দেখে মনে হয়েছিল, সময়টা যদি এখানেই থেমে যেত! আজও সেই দিনটা আমার হৃদয়ে ঠিক তেমনই উজ্জ্বল। ✨"},
    {t:"প্রথম কথা",    d:"সেই মিষ্টি হাসি",    e:"💬", img:"", msg:"তোমার সাথে প্রথম কথায় আমি বুঝে গিয়েছিলাম, এই মানুষটাই আমার সবচেয়ে আপন হতে চলেছে। 💬"},
    {t:"একসাথে ঘোরা", d:"স্মরণীয় একটা দিন",  e:"🌅", img:"", msg:"তোমার হাত ধরে হাঁটা যেকোনো পথই আমার কাছে স্বর্গ। চলো, এমন হাজারটা দিন আমরা একসাথে বানাই। 🌅"},
    {t:"তোমার হাসি",   d:"আমার প্রিয় জিনিস",  e:"😊", img:"", msg:"তোমার হাসিটা আমার পৃথিবীর সবচেয়ে সুন্দর জিনিস। ওটা দেখলেই আমার সব কষ্ট মুছে যায়। 😊"}
  ],
  /* হিরো আর প্রতিটা সেকশনের রোমান্টিক ক্যাপশন (ইংরেজিতে সুন্দর দেখায়) */
  captions: {
    hero:      "Every heartbeat of mine whispers your name.",
    letter:    "Words my heart was too shy to say out loud.",
    gallery:   "Tiny moments that became my whole world.",
    love:      "Say yes, and I'll spend forever making you smile.",
    roses:     "A rose for every reason I love you.",
    music:     "Our song, playing softly in my heart.",
    gift:      "The sweetest gift life ever gave me is you.",
    countdown: "Counting every second until our special day.",
    footer:    "Forever yours, in every lifetime."
  },
  quotes: [
    "You are my today and all of my tomorrows ❤️",
    "Home is wherever you are 🏡",
    "Loving you is the best thing I have ever done 💖",
    "In a sea of people, my eyes will always search for you 🌹",
    "Forever is not long enough with you 💞"
  ]
};
