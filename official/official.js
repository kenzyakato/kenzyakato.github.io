(() => {
const T = {
en:{site:"Official site",skip:"Skip to content",nVideos:"Videos",nAbout:"About",nShop:"Shop",nFan:"Fan works",nContact:"Contact",
 lead:"I make comedy videos, mostly inside VRChat.",sheet:"Open the reference sheet",h1:["Fluent","in memes,","not English","."],role:"犬者禍斗 / Werewolf VTuber",watch:"Watch the latest Short",sub:"Subscribe",
 longK:"Start here",hVideos:"Latest Shorts",allVideos:"All Shorts on YouTube",hAbout:"About Kato",
 aboutP:"I'm a werewolf from China. I moved to Japan to get away from English, and English was already there. Now I make my videos in it.",
 facts:[["Name","Kenzya Kato (犬者禍斗, read “Kato”)"],["Species","Werewolf"],["From","China, now in Japan"],["Japanese","JLPT N1"],["English","67","That's the meme, not my TOEFL score."],["Day job","Yes. Unfortunately."]],
 tail:"Tail",noTouch:"Do not touch",tails:["Don't.","I said don't.","Is this what you came here for?","Fine. Once.","That was twice.","There are videos on this page, you know.","OK. You broke the website."],
 credit:"Character design and illustration: きくらげ / 3D model: yueou",
 shopP:"A bar-themed OBS overlay pack for streamers. Chat types 1, 2 or 3 to vote, and the glasses fill up on screen.",
 shopL:["4 scenes and a stinger transition","720p to 4K","Guide in English, Japanese, Chinese and Korean"],buy:"Get it on Ko-fi",
 shopF:"An unofficial fan work based on PUKEY GODDESS SHOT TRICK. No official assets are included.",
 hFan:"Drawn by you",drawH:"Making something with Kato?",rules:["Fan art, clips and memes are all welcome.","Post on X and mention @kenzyakato so I can see it.","No hateful or sexual content, and please don't present it as official.","Please email me before selling anything with Kato on it."],
 chanH:"My English needs witnesses",sheetC:"Design: きくらげ",work:"Commissions are closed for now. For anything else, email me in English, 日本語 or 中文.",hContact:"Contact",biz:"See my portfolio",
 heroAlt:"Kato smirking: wolf ears, black hair with silver streaks, orange eyes, a red-lined black coat and a chained collar",sideAlt:"Kato from the side",shopAlt:"HELL BAR overlay on a stream: a neon bar frame, a chat box and three glasses filling up as chat votes",fanAlt:"Fan art of Kato"},
ja:{site:"公式サイト",skip:"本文へスキップ",nVideos:"動画",nAbout:"プロフィール",nShop:"ショップ",nFan:"二次創作",nContact:"連絡先",
 lead:"主に VRChat でコメディ動画を作っています。",sheet:"キャラクター設定画を開く",h1:["ミームは満点、","英語は赤点","。"],role:"犬者禍斗 ／ 人狼族の VTuber",watch:"最新ショートを見る",sub:"チャンネル登録",
 longK:"はじめての方はこちら",hVideos:"最新ショート",allVideos:"YouTube ですべて見る",hAbout:"カトについて",
 aboutP:"中国出身の人狼です。英語から逃げて日本に来たら、日本にも英語がありました。今はその英語で動画を作っています。",
 facts:[["名前","犬者禍斗（カト / Kenzya Kato）"],["種族","人狼"],["出身","中国（日本在住）"],["日本語","JLPT N1"],["英語","67","ネタです。本当の TOEFL の点数ではありません。"],["本業","あります。残念ながら。"]],
 tail:"しっぽ",noTouch:"接触禁止",tails:["触るな。","触るなって言ったよな。","それ目当てで来たのか？","……一回だけだぞ。","今ので二回目だ。","このページ、動画もあるんだけど。","ほら、サイトが壊れた。"],
 credit:"キャラクターデザイン・イラスト：きくらげ／3Dモデル：yueou",
 shopP:"バー風の OBS 用オーバーレイ素材です。リスナーがコメントで 1・2・3 のどれかに投票すると、画面のグラスにお酒が注がれていきます。",
 shopL:["4シーン＋スティンガートランジション","720p〜4K 対応","説明書は日・英・中・韓"],buy:"Ko-fi で見る",
 shopF:"『PUKEY GODDESS SHOT TRICK』の非公式二次創作です。公式素材は含まれていません。",
 hFan:"描いてもらいました",drawH:"二次創作について",rules:["ファンアート、切り抜き、ミーム、どれも歓迎です。","X で @kenzyakato をつけて投稿してもらえると見に行けます。","誹謗中傷や性的な内容、公式と誤解されるものはご遠慮ください。","カトのグッズなどを販売したいときは、先にメールでご相談ください。"],
 chanH:"英語の目撃者、\n募集中",sheetC:"デザイン：きくらげ",work:"制作のご依頼は、今は受け付けていません。それ以外のご連絡は、日本語・中文・English のいずれかでメールをください。",hContact:"連絡先",biz:"制作実績を見る",
 heroAlt:"にやりと笑うカト。狼の耳、銀のメッシュが入った黒髪、オレンジの瞳、赤い裏地の黒いコートと鎖付きの首輪",sideAlt:"横から見たカト",shopAlt:"HELL BAR の配信画面。ネオンのバー風フレーム、チャット欄、投票で満たされていく3つのグラス",fanAlt:"カトのファンアート"},
"zh-CN":{site:"官方网站",skip:"跳到正文",nVideos:"视频",nAbout:"关于",nShop:"商店",nFan:"二创",nContact:"联系",
 lead:"我主要在 VRChat 里拍搞笑视频。",sheet:"打开角色设定图",h1:["玩梗很溜，","英语拉胯","。"],role:"犬者禍斗 / 狼人 VTuber",watch:"看最新 Shorts",sub:"订阅频道",
 longK:"第一次来，先看这个",hVideos:"最新 Shorts",allVideos:"在 YouTube 看全部",hAbout:"关于禍斗",
 aboutP:"我是来自中国的狼人。为了躲英语搬到日本，结果英语在这儿等着我。现在干脆用英语做视频。",
 facts:[["名字","犬者禍斗（カト / Kenzya Kato）"],["种族","狼人"],["来自","中国，现居日本"],["日语","JLPT N1"],["英语","67","这是梗，不是我真的托福分数。"],["本职","有。很遗憾。"]],
 tail:"尾巴",noTouch:"禁止触摸",tails:["别摸。","都说了别摸。","你就是为这个来的？","……就一次。","这是第二次了。","这页上还有视频的，你知道吧。","行，网站被你摸坏了。"],
 credit:"角色设计・插画：きくらげ／3D 模型：yueou",
 shopP:"酒吧主题的 OBS 直播素材包。观众在聊天里打 1、2、3 投票，画面上的酒杯就会慢慢倒满。",
 shopL:["4 个场景，附转场动画","支持 720p 到 4K","说明书有中、英、日、韩四种语言"],buy:"去 Ko-fi 看看",
 shopF:"《PUKEY GODDESS SHOT TRICK》的非官方二次创作，不含官方素材。",
 hFan:"你们画的",drawH:"二创须知",rules:["同人图、切片、梗图都欢迎。","发到 X 时带上 @kenzyakato，我就能看到。","请不要做攻击他人或色情的内容，也别让人误以为是官方作品。","想做禍斗的周边来卖，请先发邮件跟我说一声。"],
 chanH:"我的英语需要目击者",sheetC:"设计：きくらげ",work:"委托暂时不接。其他事情用中文、日本語或 English 发邮件都行。",hContact:"联系",biz:"看作品集",
 heroAlt:"坏笑的禍斗：狼耳，黑发挑染银色，橙色眼睛，穿红色内衬的黑外套，戴带锁链的项圈",sideAlt:"禍斗的侧面",shopAlt:"HELL BAR 直播画面：霓虹酒吧边框、聊天框和三个随投票倒满的酒杯",fanAlt:"禍斗的同人图"}
};
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], R = n => Math.random() * n;
const el = (t, x, c) => { const e = document.createElement(t); if (x != null) e.textContent = x; if (c) e.className = c; return e; };
const root = document.documentElement, RED = "#e0201b", WHITE = "#f7f6f3";
let lang = "en", n = 0;
try { const s = localStorage.getItem("kk-lang-of"); if (T[s]) lang = s; } catch (e) {}

/* ---- glitch on / off (same key as the portfolio) ---- */
const mq = matchMedia("(prefers-reduced-motion: reduce)");
let pref = null; try { pref = localStorage.getItem("kk-motion"); } catch (e) {}
const still = () => pref ? pref === "reduce" : mq.matches;
const canv = [];
function applyMotion() {
  const r = still(); root.dataset.motion = r ? "reduce" : "full";
  $("#motionBtn").setAttribute("aria-pressed", !r); $("#motionBtn .mb-v").textContent = r ? "OFF" : "ON";
  canv.forEach(c => c.rest());
}
$("#motionBtn").addEventListener("click", () => { pref = still() ? "full" : "reduce"; try { localStorage.setItem("kk-motion", pref); } catch (e) {} applyMotion(); });
mq.addEventListener("change", applyMotion);

/* ---- broken signal: the picture rests untouched; a tracking error sweeps through it and shows
   damaged copies of the same picture (pixel-sorted, corrupted JPEG bytes, one-bit print) ---- */
const pic = n => { const i = new Image(); i.src = "official/" + n + ".webp"; return i; };
const ready = i => i.complete && i.naturalWidth;
function broken(cv, name, twins) {
  const g = cv.getContext("2d"), base = pic(name); let tw = [], W = 0, H = 0, t0 = 0, raf = 0, step = -1, plan = null, turn = 0, cool = 0;
  const all = i => g.drawImage(i, 0, 0, W, H);
  const cut = (i, y, h, dx) => { y = Math.max(0, y); h = Math.min(H - y, h); if (h > 0) { const k = i.naturalHeight / H; g.drawImage(i, 0, y * k, i.naturalWidth, h * k, dx, y, W, h); if (dx) g.drawImage(i, 0, y * k, i.naturalWidth, h * k, dx - Math.sign(dx) * W, y, W, h); } };
  function rest() { if (ready(base) && W) all(base); }
  function size() { const d = Math.min(devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d); if (!w || (w === W && h === H)) return; W = cv.width = w; H = cv.height = h; g.imageSmoothingQuality = "high"; rest(); }
  const FR = 62; // ms per frame
  function frame(t) {
    if (still()) { raf = 0; rest(); return; }
    const s = Math.floor((t - t0) / FR); raf = requestAnimationFrame(frame); if (s === step) return; step = s;
    const { a, b, n, hold, dir, rows, left } = plan;
    if (s >= n + hold) { cancelAnimationFrame(raf); raf = 0; rest(); return; }
    if (s < hold) { all(b); return; }                         // one short, complete failure
    rest(); const k = (s - hold) / (n - 1), c = (dir > 0 ? k : 1 - k) * 1.3 - .15;
    rows.forEach(r => { const y = (c + r.o) * H, f = Math.cos(r.o * 7); cut(a, Math.round(y), Math.ceil(r.h * H), Math.round(r.dx * f * W * (.6 + .4 * Math.sin(s * 2.1 + r.o * 40)))); });
    left.forEach(q => { const age = c * dir - q.y * dir; if (age > 0 && age < .45) { const u = b.naturalWidth / W, z = q.s * W; g.drawImage(b, q.x * W * u, q.y * H * u, z * u, z * .5 * u, q.x * W, q.y * H, z, z * .5); } }); // blocks that recover late
  }
  function hit(strong) {
    const now = performance.now(), ok = tw.filter(ready); if (!ready(base) || !ok.length || still() || raf || now < cool) return;
    cool = now + (strong ? 1300 : 700); const a = ok[turn % ok.length], b = ok[++turn % ok.length], rows = []; let o = -.13;
    while (o < .13) { const h = .008 + R(R(1) < .3 ? .07 : .025); rows.push({ o, h, dx: (R(1) < .5 ? -1 : 1) * R(R(1) < .3 ? .3 : .08) }); o += h; }
    const left = Array.from({ length: strong ? 7 : 4 }, () => ({ x: R(.8), y: R(.9), s: .06 + R(.14) }));
    plan = { a, b, rows, left, n: strong ? 9 : 7, hold: strong ? 2 : 0, dir: R(1) < .75 ? 1 : -1 }; step = -1; t0 = now; raf = requestAnimationFrame(frame);
  }
  base.onload = () => { size(); rest(); tw = twins.map(pic); };
  new ResizeObserver(size).observe(cv);
  let lx = 0; cv.addEventListener("pointermove", e => { if (Math.abs(e.clientX - lx) > 40) { lx = e.clientX; hit(); } });
  cv.addEventListener("click", () => hit(true));
  let seen = false, k = 0; new IntersectionObserver(e => { seen = e[0].isIntersecting; }, { threshold: .3 }).observe(cv);
  setInterval(() => { if (seen && !document.hidden) hit(++k % 3 === 0); }, 4600);
  const c = { rest, hit }; canv.push(c); return c;
}
broken($("#key"), "key", ["key-a", "key-c", "key-b"]);
const model = broken($("#model"), "side", ["side-a", "side-b"]);

/* ---- divider: one clean red line whose signal slips in a single place. Whole 4px cells, three flat colours ---- */
$$(".bend").forEach((cv, n) => {
  const g = cv.getContext("2d"), C = 4, mid = 4; let at = n % 2 ? .3 : .68, seed = 11 + n * 5;
  const draw = () => {
    const w = cv.clientWidth, h = cv.clientHeight, d = devicePixelRatio || 1; if (!w) return;
    cv.width = Math.round(w * d); cv.height = Math.round(h * d); g.setTransform(cv.width / w, 0, 0, cv.height / h, 0, 0);
    let q = seed; const r = () => (q = q * 16807 % 2147483647) / 2147483647; r(); r();
    const cols = Math.ceil(w / C), span = Math.min(56, Math.round(cols * .3)), s = Math.round(at * (cols - span)), px = (x, y, l, c) => { g.fillStyle = c; g.fillRect(x * C, y * C, l * C, C); };
    g.fillStyle = RED; g.fillRect(0, mid * C + 1, s * C, 2); g.fillRect((s + span) * C, mid * C + 1, w, 2);
    for (let x = 0; x < span;) { // the slip: strongest in the middle
      const l = 2 + (r() * 7 | 0), f = Math.sin((x + l / 2) / span * Math.PI), o = Math.round((r() * 2 - 1) * 4 * f), k = Math.min(l, span - x);
      px(s + x, mid + o, k, RED); if (f > .55 && r() < .4) px(s + x, mid - o, Math.max(1, k - 2), r() < .45 ? WHITE : RED); x += l;
    }
  };
  new ResizeObserver(draw).observe(cv);
  let on = false; new IntersectionObserver(e => { on = e[0].isIntersecting; }).observe(cv);
  setInterval(() => { if (!on || still() || document.hidden) return; let k = 0; const id = setInterval(() => { seed = 1 + R(1e6) | 0; if (++k === 3) { at = .08 + R(.84); clearInterval(id); } draw(); }, 90); }, 5200);
});

/* ---- decode effect on the small mono labels ---- */
const G = "/\\<>[]#%=+*01";
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; io.unobserve(e.target); if (still()) return;
  const t = e.target, s = t.textContent; let k = 0; t.setAttribute("aria-label", s);
  const id = setInterval(() => { k += 1.5; t.textContent = [...s].map((c, i) => i < k || c === " " ? c : G[R(G.length) | 0]).join(""); if (k >= s.length) { clearInterval(id); t.textContent = s; } }, 34);
}), { threshold: .6 });
$$("[data-s]").forEach(e => io.observe(e));

/* ---- newest Shorts, from official/videos.js ---- */
const VD = window.KATO_VIDEOS || { shorts: [] }, ART = ["kato-smile", "chibi-love", "head-side", "chibi-angry", "head-front"];
const link = (a, u) => { a.href = u; a.target = "_blank"; a.rel = "noopener"; return a; };
const ago = at => { const h = (Date.now() - Date.parse(at)) / 36e5, f = new Intl.RelativeTimeFormat(lang, { numeric: "auto" }); return h < 1 ? f.format(-Math.max(1, Math.round(h * 60)), "minute") : h < 24 ? f.format(-Math.round(h), "hour") : h < 24 * 45 ? f.format(-Math.round(h / 24), "day") : f.format(-Math.round(h / 730), "month"); };
const setImg = (e, u) => e.style.setProperty("--img", `url("${u}")`);
const cards = VD.shorts.map((v, i) => {
  const li = el("li"), a = link(el("a"), "https://www.youtube.com/shorts/" + v.id), th = el("div", null, "thumb art"), row = el("small"), tm = el("span");
  if (!i) row.append(el("em", "NEW")); row.append(tm);
  setImg(th, new URL("official/" + ART[i % ART.length] + ".webp", location.href));
  th.append(el("div", null, "t t-base"), el("div", null, "t t-r"), el("div", null, "t t-w"), el("div", null, "t-scan"));
  const load = n => { const im = new Image(), u = `https://i.ytimg.com/vi/${v.id}/${n[0]}default.jpg`; const next = () => { if (n[1]) load(n.slice(1)); }; im.onload = () => { if (im.naturalWidth <= 120) return next(); th.classList.remove("art"); setImg(th, u); }; im.onerror = next; im.src = u; };
  load(["maxres", "hq"]); const ti = el("b", v.title); ti.lang = "en"; a.append(th, ti, row); li.append(a); return { li, tm, at: v.at };
});
$("#shorts").append(...cards.map(c => c.li)); if (!cards.length) $("#shorts").hidden = true;
/* If the list has not been refreshed for over 30 hours, send people to the Shorts tab, which is always current */
const age = VD.shorts[0] ? (Date.now() - Date.parse(VD.shorts[0].at)) / 36e5 : Infinity;
$("#latestBtn").href = age < 30 ? "https://www.youtube.com/shorts/" + VD.shorts[0].id : "https://www.youtube.com/@kenzyakato3680/shorts";
const times = () => cards.forEach(c => { c.tm.textContent = ago(c.at); });
{ const im = new Image(), u = "https://i.ytimg.com/vi/F1DpZs3GZI4/maxresdefault.jpg", th = $("#long .thumb"); setImg(th, new URL("official/kato-smile.webp", location.href)); im.onload = () => { if (im.naturalWidth <= 120) return; th.classList.remove("art"); setImg(th, u); }; im.src = u; }

/* ---- the tail ---- */
const tail = () => { $("#deny").classList.toggle("on", n > 0); if (n) { $("#tailMsg").textContent = T[lang].tails[n - 1]; $("#tailImg").src = "official/chibi-" + (n !== 4 ? "angry" : "love") + ".webp"; } };
const tailBtn = el("button", null, "tail-b"); tailBtn.type = "button"; tailBtn.id = "tailBtn";
tailBtn.addEventListener("click", () => { n = n >= 7 ? 1 : n + 1; tail(); const all = n === 7 && !still(), s = all ? document.body : $("#about"); model.hit(all); $$(".tear").forEach(x => x.classList.remove("tear")); void s.offsetWidth; s.classList.add("tear"); });

/* ---- language, menu ---- */
function apply() {
  const t = T[lang]; root.lang = lang; document.title = "Kenzya Kato 犬者禍斗 | " + t.site;
  $$("[data-t]").forEach(e => { e.textContent = t[e.dataset.t]; });
  $$("[data-alt]").forEach(e => e.tagName === "CANVAS" ? e.setAttribute("aria-label", t[e.dataset.alt]) : e.alt = t[e.dataset.alt]);
  const ln = t.h1.slice(0, -1), stop = t.h1.at(-1); $("#h1sr").textContent = ln.join(" ") + stop;
  $("#h1v").replaceChildren(...ln.map((x, i) => { const end = i === ln.length - 1, s = el("span", x, "ln gl" + (i ? " ln2 d2" : "")); s.dataset.text = x + (end ? stop : ""); if (end) s.append(el("span", stop, "stop")); return s; }));
  const td = el("dd"); td.append(tailBtn); tailBtn.textContent = t.noTouch;
  $("#tailRow").replaceChildren(el("dt", t.tail), td);
  $("#facts").replaceChildren(...t.facts.flatMap(([x, y, joke]) => { const d = el("dd", joke ? null : y); if (joke) { const s = el("span", null, "six7"); s.append(el("i", "6"), el("i", "7")); d.append(s, el("small", joke)); } return [el("dt", x), d]; }));
  $("#shopL").replaceChildren(...t.shopL.map(x => el("li")).map((l, i) => { l.append(el("span", t.shopL[i])); return l; }));
  $("#rules").replaceChildren(...t.rules.map(x => { const l = el("li"); l.append(el("span", x)); return l; }));
  $$(".lang button").forEach(x => x.setAttribute("aria-pressed", x.dataset.lang === lang));
  times(); tail();
}
$$(".lang button").forEach(b => b.addEventListener("click", () => { lang = b.dataset.lang; try { localStorage.setItem("kk-lang-of", lang); } catch (e) {} apply(); }));
const mb = $("#menuBtn"), nav = $("#gnav"), menu = o => { mb.setAttribute("aria-expanded", o); nav.classList.toggle("open", o); };
mb.addEventListener("click", () => menu(mb.getAttribute("aria-expanded") !== "true"));
nav.addEventListener("click", e => { if (e.target.closest("a")) menu(false); });
$(".hdr").addEventListener("focusout", e => { if (e.relatedTarget && !e.relatedTarget.closest(".hdr")) menu(false); });
addEventListener("click", e => { if (!e.target.closest(".hdr")) menu(false); });
addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { menu(false); mb.focus(); } });
apply(); applyMotion();
})();
