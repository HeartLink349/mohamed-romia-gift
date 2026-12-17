import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getDatabase,
  ref,
  get,
  set,
  push,
  update,
  remove,
  onValue,
  runTransaction
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-analytics.js";

export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBNx7vfxHK-yl0lvPBTjcmaR9PmAqr2PO0",
  authDomain: "dfjhdf-55a1d.firebaseapp.com",
  databaseURL: "https://dfjhdf-55a1d-default-rtdb.firebaseio.com",
  projectId: "dfjhdf-55a1d",
  storageBucket: "dfjhdf-55a1d.firebasestorage.app",
  messagingSenderId: "125590309086",
  appId: "1:125590309086:web:aa69b1890f601343611a4f",
  measurementId: "G-165QJ23QE2"
};

export const ROOT_PATH = "mohamedRomia";
export const CONFIG_PATH = `${ROOT_PATH}/config`;
export const PHOTOS_PATH = `${ROOT_PATH}/photos`;
export const VIDEOS_PATH = `${ROOT_PATH}/videos`;
export const MEDIA_PATH = `${ROOT_PATH}/media`;
export const ANALYTICS_PATH = `${ROOT_PATH}/analytics`;
export const BACKUP_PHOTOS_PATH = `${ROOT_PATH}/backup/defaultPhotos`;
export const MAX_MEDIA_BYTES = 10 * 1024 * 1024; // 10 MB raw (~13.3 MB base64, safe under RTDB 16 MB limit)

export const app = initializeApp(FIREBASE_CONFIG);
export const db = getDatabase(app);

try {
  if (typeof window !== "undefined") getAnalytics(app);
} catch (_) {
  // Ignore analytics errors in restricted browsers/adblockers
}

export const THEME_PRESETS = {
  pink: {
    label: "وردي",
    pinkBg1: "#FFF5F8",
    pinkBg2: "#FCE4EC",
    pinkBg3: "#F7D2DF",
    pinkAccent: "#E288A7",
    pinkAccentDeep: "#C46385",
    pinkInk: "#4A2835",
    pinkMuted: "#7C5161",
    navyDeep: "#070C1B",
    goldLight: "#F5E3C3",
    gold: "#DFC08E",
    goldDeep: "#B9935C"
  },
  crimson: {
    label: "أحمر",
    pinkBg1: "#FFF5F5",
    pinkBg2: "#FDE2E4",
    pinkBg3: "#F8C8CE",
    pinkAccent: "#D9536F",
    pinkAccentDeep: "#A82B46",
    pinkInk: "#421821",
    pinkMuted: "#7A3F4B",
    navyDeep: "#14060A",
    goldLight: "#FFE7C7",
    gold: "#E6BA7E",
    goldDeep: "#B98542"
  },
  lavender: {
    label: "بنفسجي",
    pinkBg1: "#FAF6FF",
    pinkBg2: "#EFE6FD",
    pinkBg3: "#DFCEFA",
    pinkAccent: "#9D7AE8",
    pinkAccentDeep: "#734CC9",
    pinkInk: "#2F1F4E",
    pinkMuted: "#604F82",
    navyDeep: "#0D091D",
    goldLight: "#F2E5FF",
    gold: "#D4B8F5",
    goldDeep: "#9D7AD9"
  },
  sky: {
    label: "أزرق",
    pinkBg1: "#F4FAFF",
    pinkBg2: "#E1F1FE",
    pinkBg3: "#C9E4FC",
    pinkAccent: "#5BA0E0",
    pinkAccentDeep: "#2E74B8",
    pinkInk: "#17324F",
    pinkMuted: "#49698A",
    navyDeep: "#061124",
    goldLight: "#E8F4FF",
    gold: "#B8D8F5",
    goldDeep: "#7EAED9"
  },
  champagne: {
    label: "ذهبي",
    pinkBg1: "#FFFBF3",
    pinkBg2: "#F9EEDB",
    pinkBg3: "#F1DCBA",
    pinkAccent: "#CCA062",
    pinkAccentDeep: "#9C7136",
    pinkInk: "#412E15",
    pinkMuted: "#755D3C",
    navyDeep: "#120E08",
    goldLight: "#FFF1D4",
    gold: "#E4C185",
    goldDeep: "#B58946"
  },
  midnight: {
    label: "داكن",
    pinkBg1: "#181C2E",
    pinkBg2: "#111524",
    pinkBg3: "#0B0E1A",
    pinkAccent: "#E288A7",
    pinkAccentDeep: "#F2A8C2",
    pinkInk: "#FAF4F6",
    pinkMuted: "#C7B5BE",
    navyDeep: "#060812",
    goldLight: "#FFF2D8",
    gold: "#DFC08E",
    goldDeep: "#B9935C"
  }
};

export const DEFAULT_CONFIG = {
  meta: {
    pageTitle: "HeartLink | New Year 2027 – MOHAMED & ROMIA ❤️",
    themeColor: "#FCE4EC"
  },
  giftClosed: {
    enabled: false,
    title: "الهدية مقفولة 🔒",
    message: "تم إغلاق هذه الهدية مؤقتًا"
  },
  lock: {
    enabled: false,
    password: "ROMIA",
    badge: "MOHAMED & ROMIA",
    title: "مكان خاص ليكي لوحدك 🔒",
    subtitle: "اكتبي كلمة السر عشان تفتحي هديتك ✨",
    placeholder: "اكتبي كلمة السر",
    buttonText: "افتحي المفاجأة ❤️",
    errorWrong: "كلمة السر غلط يا قمر… جربي تاني 🙈",
    errorEmpty: "اكتبي كلمة السر الأول يا قمر 🙈"
  },
  search: {
    enabled: true,
    sentence: "أجمل حاجة دخلت بيها 2027",
    foundText: "لقيناها ❤️",
    word1: "هيا",
    nameWord: "روميا",
    word2: "نن عيوني",
    crest: "✦ ♥ ✦"
  },
  hero: {
    year: "2027",
    name1: "MOHAMED",
    separator: "&",
    name2: "ROMIA",
    loveLine: "كل سنة وانتي طيبة يا روحي، وأجمل حاجة دخلت بيها 2027 هي وجودك معايا في حياتي ❤️",
    buttonText: "دوسي هنا 🙈",
    videoUrl: "https://assets.mixkit.co/videos/4157/4157-720.mp4"
  },
  counter: {
    enabled: true,
    title: "بقالنا مع بعض ♥🙈",
    badgeText: "Since 21 / 05 / 2026 ❤️",
    year: 2026,
    month: 5,
    day: 21,
    hour: 0,
    minute: 0,
    second: 0
  },
  sections: {
    datesEnabled: true,
    datesTitle: "تواريخ ما تتنسيش ✨",
    promisesEnabled: true,
    promisesTitle: "وعودي ليكي ❤️",
    messagesEnabled: true,
    messagesTitle: "رسائل صغيرة من قلبي ليكي 💌",
    messagesSubtitle: "اضغطي على كل هدية عشان تفتحيها 🎁",
    photosEnabled: true,
    photosTitle: "الصور والذكريات 😍",
    videosEnabled: true,
    videosTitle: "الفيديوهات 🎬",
    finaleEnabled: true,
    finaleTitle: "I Love You",
    finaleTeaser: "لسه في رسالة خاصة ليكي بمناسبة راس السنة 2027 ✨",
    finaleButtonText: "رسالة راس السنة"
  },
  importantDates: [
    {
      date: "11 / 01 / 2009",
      title: "عيد ميلادك 🎂",
      description: "اليوم اللي الدنيا نورت فيه بأجمل وأرق إنسانة اتخلقت ❤️"
    },
    {
      date: "02 / 05 / 2026",
      title: "أول صدفة تجمعنا ✨",
      description: "أحلى صدفة في حياتي… اليوم اللي القدر جمعني فيه بيكي من غير ميعاد 🤍"
    },
    {
      date: "21 / 05 / 2026",
      title: "بداية علاقتنا ❤️",
      description: "اليوم اللي بقيتي فيه حياتي كلها، وأجمل قرار اخترته في عمري كله 💍"
    }
  ],
  promises: [
    "أوعدك أفضل جنبك وأكون سندك وأمانك في كل وقت.",
    "أوعدك أفضل أختارك كل يوم وأعمل كل اللي يخلّي ضحكتك ما تفارقش وشك.",
    "أوعدك إن 2027 وكل سنة جديدة نعيشها سوا تكون أحلى من اللي قبلها."
  ],
  messages: [
    "يمكن مش بعرف أقول كلام كبير، بس والله وجودك في يومي بيفرق معايا في كل حاجة وبيروّق بالي من غير ما تحسي ❤️",
    "ضحكتك عندي بالدنيا كلها يا روميا، وأكتر حاجة بفرح بيها في يومي إني أشوفك مبسوطة ومرتاحة 🥰",
    "لو السنة خلصت وبدأت ألف سنة جديدة، هتفضلي إنتي أحلى اختيار وأقرب حد لقلبي… بحبك يا روميا ❤️"
  ],
  videos: [],
  finalLetter: {
    badge: "✦ NEW YEAR 2027 ✦",
    heading: "كل سنة وانتي حبيبتي يا روميا ❤️",
    paragraphs: [
      "كل سنة وانتي طيبة يا روحي، وكل سنة وانتي منورة حياتي ومالية عليا الدنيا… السنة اللي فاتت دي مهما حصل فيها، أجمل حاجة طلعت بيها منها هي إنتي وبس، عشان من ساعة ما دخلتي حياتي وكل حاجة فيا اتغيرت للأحلى.",
      "أنا بجد محظوظ أوي إني داخل السنة الجديدة 2027 وانتي معايا وفي حياتي، مش عايز من السنة دي أي حاجة غير إنك تفضلي جنبي وتفضلي مبسوطة وضحكتك ما تفارقش وشك ثانية واحدة، وأفضل أنا السبب فيها دايمًا.",
      "ربنا يخليكي ليا يا أحلى وأحن بنت في الدنيا، وما يحرمنيش منك ولا من وجودك في يومي أبدًا… بحبك أوي يا روميا، ويا رب السنة دي وكل السنين الجاية نفضل سوا إيدينا في إيد بعض لآخر العمر ❤️✨"
    ],
    signature: "MOHAMED ❤️ ROMIA",
    backText: "رجوع"
  },
  music: {
    enabled: true,
    url: "https://e.top4top.io/m_39718p2r21.mp4",
    volume: 0.72
  },
  theme: {
    pinkBg1: "#FFF5F8",
    pinkBg2: "#FCE4EC",
    pinkBg3: "#F7D2DF",
    pinkAccent: "#E288A7",
    pinkAccentDeep: "#C46385",
    pinkInk: "#4A2835",
    pinkMuted: "#7C5161",
    navyDeep: "#070C1B",
    goldLight: "#F5E3C3",
    gold: "#DFC08E",
    goldDeep: "#B9935C"
  }
};

export function mergeConfig(remote) {
  const hasRemote = Boolean(remote && typeof remote === "object");
  const r = hasRemote ? remote : {};
  const toArray = (v, fallback) => {
    if (Array.isArray(v)) return v;
    if (v && typeof v === "object") return Object.values(v);
    return hasRemote ? [] : fallback;
  };
  return {
    meta: { ...DEFAULT_CONFIG.meta, ...(r.meta || {}) },
    giftClosed: { ...DEFAULT_CONFIG.giftClosed, ...(r.giftClosed || {}) },
    lock: { ...DEFAULT_CONFIG.lock, ...(r.lock || {}) },
    search: { ...DEFAULT_CONFIG.search, ...(r.search || {}) },
    hero: { ...DEFAULT_CONFIG.hero, ...(r.hero || {}) },
    counter: { ...DEFAULT_CONFIG.counter, ...(r.counter || {}) },
    sections: { ...DEFAULT_CONFIG.sections, ...(r.sections || {}) },
    importantDates: toArray(r.importantDates, DEFAULT_CONFIG.importantDates),
    promises: toArray(r.promises, DEFAULT_CONFIG.promises),
    messages: toArray(r.messages, DEFAULT_CONFIG.messages),
    videos: toArray(r.videos, []),
    finalLetter: {
      ...DEFAULT_CONFIG.finalLetter,
      ...(r.finalLetter || {}),
      paragraphs: toArray(r.finalLetter && r.finalLetter.paragraphs, DEFAULT_CONFIG.finalLetter.paragraphs)
    },
    music: { ...DEFAULT_CONFIG.music, ...(r.music || {}) },
    theme: { ...DEFAULT_CONFIG.theme, ...(r.theme || {}) }
  };
}

export function normalizePhotosMap(raw) {
  if (!raw || typeof raw !== "object") return [];
  return Object.entries(raw)
    .map(([key, val]) => {
      if (!val || typeof val !== "object") return null;
      return {
        id: val.id || key,
        order: typeof val.order === "number" ? val.order : 9999,
        url: val.url || "",
        caption: val.caption || ""
      };
    })
    .filter((item) => item && item.url)
    .sort((a, b) => a.order - b.order);
}

export function isColorDark(hex) {
  const clean = String(hex || "").replace("#", "");
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum < 0.45;
}

export function applyThemeToDocument(theme) {
  const t = { ...DEFAULT_CONFIG.theme, ...(theme || {}) };
  const root = document.documentElement;
  root.style.setProperty("--pink-bg-1", t.pinkBg1);
  root.style.setProperty("--pink-bg-2", t.pinkBg2);
  root.style.setProperty("--pink-bg-3", t.pinkBg3);
  root.style.setProperty("--pink-accent", t.pinkAccent);
  root.style.setProperty("--pink-accent-deep", t.pinkAccentDeep);
  root.style.setProperty("--pink-ink", t.pinkInk);
  root.style.setProperty("--pink-muted", t.pinkMuted);
  root.style.setProperty("--navy-deep", t.navyDeep);
  root.style.setProperty("--gold-light", t.goldLight);
  root.style.setProperty("--gold", t.gold);
  root.style.setProperty("--gold-deep", t.goldDeep);

  if (isColorDark(t.pinkBg2)) {
    root.style.setProperty("--glass-pink-bg", "rgba(255, 255, 255, 0.09)");
    root.style.setProperty("--glass-pink-bg-strong", "rgba(255, 255, 255, 0.13)");
    root.style.setProperty("--glass-pink-border", "rgba(255, 255, 255, 0.18)");
    root.style.setProperty("--card-surface", "rgba(24, 28, 46, 0.86)");
  } else {
    root.style.setProperty("--glass-pink-bg", "rgba(255, 255, 255, 0.72)");
    root.style.setProperty("--glass-pink-bg-strong", "rgba(255, 255, 255, 0.86)");
    root.style.setProperty("--glass-pink-border", "rgba(255, 255, 255, 0.94)");
    root.style.setProperty("--card-surface", "rgba(255, 255, 255, 0.84)");
  }
}

export async function fetchConfigOnce() {
  const snap = await get(ref(db, CONFIG_PATH));
  return snap.exists() ? mergeConfig(snap.val()) : null;
}

export async function fetchPhotosOnce() {
  const snap = await get(ref(db, PHOTOS_PATH));
  return snap.exists() ? normalizePhotosMap(snap.val()) : [];
}

export function subscribeConfig(cb, onErr) {
  return onValue(
    ref(db, CONFIG_PATH),
    (snap) => cb(snap.exists() ? mergeConfig(snap.val()) : mergeConfig(null), snap.exists()),
    (err) => {
      if (typeof onErr === "function") onErr(err);
    }
  );
}

export function subscribePhotos(cb, onErr) {
  return onValue(
    ref(db, PHOTOS_PATH),
    (snap) => cb(snap.exists() ? normalizePhotosMap(snap.val()) : []),
    (err) => {
      if (typeof onErr === "function") onErr(err);
    }
  );
}

export async function saveConfig(cfg) {
  await set(ref(db, CONFIG_PATH), {
    ...cfg,
    updatedAt: Date.now()
  });
}

export async function savePhotoItem(photo) {
  const id = photo.id || ("p_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6));
  const payload = {
    id,
    order: typeof photo.order === "number" ? photo.order : Date.now(),
    url: photo.url,
    caption: photo.caption || "",
    updatedAt: Date.now()
  };
  await set(ref(db, `${PHOTOS_PATH}/${id}`), payload);
  return payload;
}

export async function deletePhotoItem(id) {
  await remove(ref(db, `${PHOTOS_PATH}/${id}`));
}

export async function reorderPhotos(orderedIds) {
  const updates = {};
  orderedIds.forEach((id, idx) => {
    updates[`${PHOTOS_PATH}/${id}/order`] = idx;
  });
  await update(ref(db), updates);
}

export function normalizeVideosMap(raw) {
  if (!raw || typeof raw !== "object") return [];
  return Object.entries(raw)
    .map(([key, val]) => {
      if (!val || typeof val !== "object") return null;
      return {
        id: val.id || key,
        order: typeof val.order === "number" ? val.order : 9999,
        url: val.url || "",
        name: val.name || ""
      };
    })
    .filter((item) => item && item.url)
    .sort((a, b) => a.order - b.order);
}

export function subscribeVideos(cb, onErr) {
  return onValue(
    ref(db, VIDEOS_PATH),
    (snap) => cb(snap.exists() ? normalizeVideosMap(snap.val()) : []),
    (err) => {
      if (typeof onErr === "function") onErr(err);
    }
  );
}

export async function saveVideoItem(video) {
  const id = video.id || ("v_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6));
  const payload = {
    id,
    order: typeof video.order === "number" ? video.order : Date.now(),
    url: video.url,
    name: video.name || "",
    updatedAt: Date.now()
  };
  await set(ref(db, `${VIDEOS_PATH}/${id}`), payload);
  return payload;
}

export async function deleteVideoItem(id) {
  await remove(ref(db, `${VIDEOS_PATH}/${id}`));
}

export async function reorderVideos(orderedIds) {
  const updates = {};
  orderedIds.forEach((id, idx) => {
    updates[`${VIDEOS_PATH}/${id}/order`] = idx;
  });
  await update(ref(db), updates);
}

export function subscribeMediaSlot(slot, cb, onErr) {
  return onValue(
    ref(db, `${MEDIA_PATH}/${slot}`),
    (snap) => cb(snap.exists() ? snap.val() : null),
    (err) => {
      if (typeof onErr === "function") onErr(err);
    }
  );
}

export async function saveMediaSlot(slot, dataUrl, name = "") {
  await set(ref(db, `${MEDIA_PATH}/${slot}`), {
    url: dataUrl,
    name,
    updatedAt: Date.now()
  });
}

export async function clearMediaSlot(slot) {
  await remove(ref(db, `${MEDIA_PATH}/${slot}`));
}

export function readFileAsDataUrl(file, maxBytes = MAX_MEDIA_BYTES) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error("لا يوجد ملف"));
      return;
    }
    if (file.size > maxBytes) {
      reject(new Error("SIZE_LIMIT"));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("فشل قراءة الملف"));
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

function detectDeviceLabel() {
  const ua = (typeof navigator !== "undefined" && navigator.userAgent) || "";
  if (/iPhone/i.test(ua)) return "iPhone";
  if (/iPad/i.test(ua)) return "iPad";
  if (/Android/i.test(ua)) return "Android";
  if (/Windows/i.test(ua)) return "Windows";
  if (/Macintosh|Mac OS/i.test(ua)) return "Mac";
  if (/Linux/i.test(ua)) return "Linux";
  return "جهاز";
}

export async function recordVisit() {
  const now = Date.now();
  const device = detectDeviceLabel();
  const screenSize =
    typeof window !== "undefined" && window.screen
      ? `${window.screen.width}×${window.screen.height}`
      : "";

  let visitKey = null;
  try {
    await runTransaction(ref(db, `${ANALYTICS_PATH}/totalVisits`), (cur) =>
      typeof cur === "number" ? cur + 1 : 1
    );
    await set(ref(db, `${ANALYTICS_PATH}/lastVisitAt`), now);
    const visitRef = push(ref(db, `${ANALYTICS_PATH}/visits`));
    visitKey = visitRef.key;
    await set(visitRef, {
      at: now,
      device,
      screen: screenSize,
      entered: false
    });
  } catch (_) {
    // Never block gift experience if analytics write fails
  }

  return {
    visitKey,
    markEntered: async () => {
      if (!visitKey) return;
      try {
        await update(ref(db, `${ANALYTICS_PATH}/visits/${visitKey}`), {
          entered: true,
          enteredAt: Date.now()
        });
      } catch (_) {}
    }
  };
}

export function subscribeAnalytics(cb, onErr) {
  return onValue(
    ref(db, ANALYTICS_PATH),
    (snap) => {
      const val = snap.exists() ? snap.val() : {};
      const visitsObj = val && val.visits && typeof val.visits === "object" ? val.visits : {};
      const visits = Object.entries(visitsObj)
        .map(([id, item]) => (item && typeof item === "object" ? { id, ...item } : null))
        .filter(Boolean)
        .sort((a, b) => (b.at || 0) - (a.at || 0));
      cb({
        totalVisits: typeof val.totalVisits === "number" ? val.totalVisits : visits.length,
        lastVisitAt: val.lastVisitAt || (visits[0] ? visits[0].at : null),
        visits
      });
    },
    (err) => {
      if (typeof onErr === "function") onErr(err);
    }
  );
}

export async function clearAnalytics() {
  await set(ref(db, ANALYTICS_PATH), {
    totalVisits: 0,
    lastVisitAt: null,
    visits: null
  });
}

export async function setGiftClosedState(enabled, title, message) {
  await set(ref(db, `${CONFIG_PATH}/giftClosed`), {
    enabled: Boolean(enabled),
    title: title || DEFAULT_CONFIG.giftClosed.title,
    message: message || DEFAULT_CONFIG.giftClosed.message
  });
}

export async function restoreDefaultGiftData() {
  const defaults = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
  await saveConfig(defaults);
  await Promise.allSettled([
    remove(ref(db, `${MEDIA_PATH}/music`)),
    remove(ref(db, `${MEDIA_PATH}/heroVideo`))
  ]);
  try {
    const backupSnap = await get(ref(db, BACKUP_PHOTOS_PATH));
    if (backupSnap.exists()) {
      const backupPhotos = backupSnap.val();
      if (backupPhotos && typeof backupPhotos === "object") {
        const updates = {};
        Object.entries(backupPhotos).forEach(([id, photo]) => {
          if (photo && typeof photo === "object") {
            updates[`${PHOTOS_PATH}/${id}`] = photo;
          }
        });
        if (Object.keys(updates).length > 0) {
          await update(ref(db), updates);
        }
      }
    }
  } catch (_) {
    // Keep config restore successful even if backup photos read fails
  }
  return defaults;
}

export function compressImageFile(file, maxDim = 1080, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("تعذّر قراءة الصورة"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("صيغة صورة غير صالحة"));
      img.onload = () => {
        let w = img.naturalWidth || img.width;
        let h = img.naturalHeight || img.height;
        if (w > maxDim || h > maxDim) {
          if (w >= h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
