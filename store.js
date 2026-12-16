// Хранилище: Firebase, если он настроен в config.js, иначе демо-режим в браузере.
{
const C = window.SITE_CONFIG || {};
let DEMO = !C.firebase;
const loadScript = src => new Promise((ok, err) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = err; document.head.appendChild(s); });
const FB = "https://www.gstatic.com/firebasejs/10.14.1/";
let ready, db, auth;

function demoDb() {
  try { const d = JSON.parse(localStorage.getItem("demo-db")); if (d && d.v === SEED.version) return upgrade(d); } catch (e) {}
  return {v: SEED.version, profile: SEED.profile, projects: SEED.projects, leads: []};
}
// Если в сохранённых данных остались старые контакты по умолчанию, подставляем новые
function upgrade(d) {
  if (d.profile && (!d.profile.contacts || d.profile.contacts.trim() === "GitHub | https://github.com/Abi-1-1")) d.profile.contacts = SEED.profile.contacts;
  return d;
}
function demoSave(d) { try { localStorage.setItem("demo-db", JSON.stringify(d)); } catch (e) { alertBox("Не удалось сохранить: в браузере не хватает места (возможно, слишком большая картинка)."); throw e; } }
function alertBox(t) { const el = document.getElementById("toast"); if (el) { el.textContent = t; el.hidden = false; setTimeout(() => el.hidden = true, 5000); } }

if (DEMO) ready = Promise.resolve();
else ready = loadScript(FB + "firebase-app-compat.js")
  .then(() => Promise.all([loadScript(FB + "firebase-firestore-compat.js"), loadScript(FB + "firebase-auth-compat.js")]))
  .then(() => { firebase.initializeApp(C.firebase); db = firebase.firestore(); auth = firebase.auth(); })
  // Если Firebase недоступен (нет сети или его блокирует страница), сайт показывает демо-данные, а не пустоту
  .catch(e => { console.warn("Firebase недоступен, включён демо-режим", e); DEMO = true; if (window.Store) Store.demo = true; });

// Видео и большие файлы: в демо-режиме — в IndexedDB этого браузера, с Firebase — в Firebase Storage
const idb = () => new Promise((ok, no) => { const r = indexedDB.open("site-media", 1); r.onupgradeneeded = () => r.result.createObjectStore("f"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const blobs = {};
const byOrder = (a, b) => (a.order ?? 99) - (b.order ?? 99);
const slug = s => (s || "project").toLowerCase().replace(/[^a-z0-9а-яё]+/gi, "-").replace(/^-|-$/g, "").slice(0, 40) + "-" + Date.now().toString(36);

window.Store = {
  demo: DEMO,
  ready,
  async profile() {
    await ready;
    if (DEMO) return demoDb().profile;
    const s = await db.doc("site/profile").get();
    return s.exists ? upgrade({profile: {...SEED.profile, ...s.data()}}).profile : SEED.profile;
  },
  async saveProfile(p) {
    await ready;
    if (DEMO) { const d = demoDb(); d.profile = p; demoSave(d); return; }
    await db.doc("site/profile").set(p);
  },
  async projects(all = false) {
    await ready;
    if (DEMO) return demoDb().projects.filter(p => all || p.published).sort(byOrder);
    const q = all ? db.collection("projects") : db.collection("projects").where("published", "==", true);
    const s = await q.get();
    const list = s.docs.map(d => ({...d.data(), id: d.id}));
    return (list.length || all ? list : SEED.projects).sort(byOrder);
  },
  async project(id) {
    await ready;
    if (DEMO) return demoDb().projects.find(p => p.id === id) || null;
    try { const s = await db.collection("projects").doc(id).get(); return s.exists ? {...s.data(), id: s.id} : null; }
    catch (e) { return null; }
  },
  async saveProject(p) {
    await ready;
    if (!p.id) p.id = slug(p.title?.en || p.title?.ru);
    if (DEMO) { const d = demoDb(); const i = d.projects.findIndex(x => x.id === p.id); if (i < 0) d.projects.push(p); else d.projects[i] = p; demoSave(d); return p.id; }
    const {id, ...rest} = p; await db.collection("projects").doc(id).set(rest); return id;
  },
  async deleteProject(id) {
    await ready;
    if (DEMO) { const d = demoDb(); d.projects = d.projects.filter(p => p.id !== id); demoSave(d); return; }
    await db.collection("projects").doc(id).delete();
  },
  async sendLead(l) {
    await ready;
    const lead = {name: String(l.name).slice(0, 100), contact: String(l.contact).slice(0, 200), message: String(l.message).slice(0, 3000), status: "new"};
    if (DEMO) { const d = demoDb(); d.leads.unshift({...lead, id: Date.now().toString(36), created: new Date().toISOString()}); demoSave(d); }
    else await db.collection("leads").add({...lead, created: firebase.firestore.FieldValue.serverTimestamp()});
    if (C.notifyUrl) {
      // Уведомление на почту и в Telegram через Google Apps Script
      try { await fetch(C.notifyUrl, {method: "POST", mode: "no-cors", headers: {"Content-Type": "text/plain"}, body: JSON.stringify(lead)}); } catch (e) {}
    }
  },
  async leads() {
    await ready;
    if (DEMO) return demoDb().leads;
    const s = await db.collection("leads").orderBy("created", "desc").get();
    return s.docs.map(d => { const x = d.data(); return {...x, id: d.id, created: x.created?.toDate?.().toISOString() || ""}; });
  },
  async setLead(id, status) {
    await ready;
    if (DEMO) { const d = demoDb(); const l = d.leads.find(x => x.id === id); if (l) l.status = status; demoSave(d); return; }
    await db.collection("leads").doc(id).update({status});
  },
  async deleteLead(id) {
    await ready;
    if (DEMO) { const d = demoDb(); d.leads = d.leads.filter(x => x.id !== id); demoSave(d); return; }
    await db.collection("leads").doc(id).delete();
  },
  async login(email, pass) {
    await ready;
    if (DEMO) { sessionStorage.setItem("demo-admin", "1"); return; }
    await auth.signInWithEmailAndPassword(email, pass);
  },
  async logout() { await ready; if (DEMO) sessionStorage.removeItem("demo-admin"); else await auth.signOut(); },
  async onAuth(cb) {
    await ready;
    if (DEMO) { cb(sessionStorage.getItem("demo-admin") ? {email: "demo"} : null); return; }
    auth.onAuthStateChanged(u => cb(u && (!C.adminEmail || u.email === C.adminEmail) ? u : null));
  },
  async putMedia(file, onProgress) {
    await ready;
    if (DEMO) {
      const d = await idb(), key = "m" + Date.now().toString(36);
      await new Promise((ok, no) => { const t = d.transaction("f", "readwrite"); t.objectStore("f").put(file, key); t.oncomplete = ok; t.onerror = () => no(t.error); });
      onProgress && onProgress(1); return "idb:" + key;
    }
    if (!firebase.storage) await loadScript(FB + "firebase-storage-compat.js");
    const ref = firebase.storage().ref("media/" + Date.now() + "-" + file.name.replace(/[^\w.-]/g, "_"));
    const task = ref.put(file, {contentType: file.type});
    task.on("state_changed", s => onProgress && onProgress(s.bytesTransferred / s.totalBytes));
    await task; return await ref.getDownloadURL();
  },
  async mediaUrl(v) {
    v = String(v || "");
    if (!v.startsWith("idb:")) return v;
    if (blobs[v]) return blobs[v];
    const d = await idb();
    const b = await new Promise((ok, no) => { const r = d.transaction("f").objectStore("f").get(v.slice(4)); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
    return b ? (blobs[v] = URL.createObjectURL(b)) : "";
  },
  resetDemo() { localStorage.removeItem("demo-db"); }
};
}
