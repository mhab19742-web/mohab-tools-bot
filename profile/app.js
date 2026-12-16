/* ============ البيانات: كل بوت بيتضاف من هنا وبس ============ */
const TELEGRAM = 'https://t.me/MOHAB_EL_JOKER';

// لو البوت ملوش يوزرنيم على تليجرام، سيب href على TELEGRAM و cta: 'اطلبه على تليجرام'.
// askPrice: true يخلي جنب «افتح البوت» لينك «اسأل عن السعر» على تليجرام.
const bots = [
    {
        id: 'cyber-tools',
        name: 'بوت الأدوات اليومية',
        tag: 'أدوات',
        line: '٨٣ أداة، أوامر عربية، حماية جروبات.',
        detail: 'بوت الأدوات اليومية: ٨٣ أداة بأوامر عربية، وفيه كمان حماية جروبات. دوس «افتح البوت» وهتلاقي كل حاجة جواه.',
        cta: 'افتح البوت',
        href: 'https://t.me/MohabCyberToolsBot',
        askPrice: true,
    },
    {
        id: 'qureo-levels',
        name: 'بوت مستويات',
        tag: 'مستويات',
        line: 'بوت مستويات — اطلب التفاصيل من المطور.',
        detail: 'بوت مستويات. تفاصيله مش منشورة على الصفحة، اطلبها من المطور على تليجرام.',
        cta: 'افتح البوت',
        href: 'https://t.me/QUREO_LEVELS_BOT',
        askPrice: true,
    },
    {
        id: 'interview',
        name: 'بوت الانترفيو',
        tag: 'مقابلات عمل',
        line: 'أسئلة وإجابات نموذجية ومقابلة تجريبية، كله بالمصري.',
        detail: 'بيجهزك للمقابلة بالأسئلة المتكررة، وبيدي إجابات نموذجية تشوف منها شكل الإجابة الصح، وبعدها بيعمل معاك مقابلة تجريبية. بالمصري.',
        cta: 'افتح بوت الانترفيو',
        href: 'https://t.me/InterviewArabicBot',
    },
    {
        id: 'cyber',
        name: 'بوت الأمن السيبراني',
        tag: 'كورسات',
        line: 'كورسات أمن سيبراني مرتبة، تمشي فيها لوحدك.',
        detail: 'بوت بيعلمك الأمن السيبراني بكورسات مرتبة، خطوة ورا خطوة. اللينك مش منشور على الصفحة، اطلبه مني على تليجرام.',
        cta: 'اطلبه على تليجرام',
        href: TELEGRAM,
    },
    {
        id: 'freelance',
        name: 'بوت «شغل من النت»',
        tag: 'شغل فريلانس',
        line: 'تتعلم تكسب من النت وانت في مصر، من غير خبرة.',
        detail: 'بيوريك مجالات الشغل اللي بتتعمل من البيت: تصميم، كتابة ومحتوى، مونتاج، ترجمة، وسوشيال ميديا. لكل مجال: الشغل إيه، محتاج إيه، فين تلاقيه، وأول خطوات. وفيه جزء عن استلام الفلوس في مصر.',
        cta: 'اطلبه على تليجرام',
        href: TELEGRAM,
    },
    {
        id: 'smart-helper',
        name: 'المساعد الذكي',
        tag: 'مساعد شخصي',
        line: 'مساعد بيرد على أسئلتك ويجاوبك زي مساعد شخصي.',
        detail: 'مساعد ذكي على تليجرام: تبعتله سؤالك وهو يرد عليك ويجاوبك، زي ما يكون مساعد شخصي معاك على طول.',
        cta: 'افتح المساعد الذكي',
        href: 'https://t.me/MohabSmartHelperBot',
    },
    {
        id: 'joker',
        name: 'بوت الجوكر الأبيض',
        tag: 'تليجرام',
        line: 'بوت الجوكر الأبيض على تليجرام — افتحه واتكلم معاه.',
        detail: 'بوت الجوكر الأبيض على تليجرام (@MohabJokerBot). دوس «افتح البوت» وهتلاقي كل حاجة جواه.',
        cta: 'افتح البوت',
        href: 'https://t.me/MohabJokerBot',
    },
];

const SPARK = '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><path d="M50 0 61.5 38.5 100 50 61.5 61.5 50 100 38.5 61.5 0 50 38.5 38.5Z" fill="currentColor"/></svg>';
const ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 11.5 11.5 4.5M11.5 4.5H6M11.5 4.5v5.5"/></svg>';

/* ============ كروت البوتات ============ */
const cardsEl = document.getElementById('jk-cards');
const resultEl = document.getElementById('jk-result');
const countEl = document.getElementById('jk-bot-count');
let picked = null;

if (countEl) countEl.textContent = String(bots.length);

bots.forEach((bot) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'jk-card';
    card.dataset.bot = bot.id;
    card.setAttribute('aria-pressed', 'false');
    card.innerHTML =
        '<span class="jk-card-head"><span class="jk-card-tag"></span><span class="jk-card-pip"></span></span>' +
        '<span class="jk-card-name"></span><span class="jk-card-line"></span>';
    card.querySelector('.jk-card-tag').textContent = bot.tag;
    card.querySelector('.jk-card-name').textContent = bot.name;
    card.querySelector('.jk-card-line').textContent = bot.line;
    card.querySelector('.jk-card-pip').innerHTML = SPARK;
    card.addEventListener('click', () => {
        picked = picked === bot.id ? null : bot.id;
        paint();
    });
    cardsEl.appendChild(card);
});

function paint() {
    const chosen = bots.find((bot) => bot.id === picked) || null;
    Array.from(cardsEl.children).forEach((card) => {
        const on = card.dataset.bot === picked;
        card.classList.toggle('is-on', on);
        card.setAttribute('aria-pressed', on ? 'true' : 'false');
        card.querySelector('.jk-card-pip').style.display = on ? '' : 'none';
    });

    resultEl.classList.toggle('is-on', Boolean(chosen));
    if (!chosen) {
        resultEl.innerHTML = '<p class="jk-result-empty">لسه مختارتيش. دوس على كارت فوق، والتفاصيل هتظهر هنا.</p>';
        return;
    }
    resultEl.innerHTML =
        '<div class="jk-result-body">' +
        '<h3 class="jk-result-name"></h3>' +
        '<p class="jk-result-text"></p>' +
        '<span class="jk-cta">' +
        '<a class="file-button" data-variant="primary" target="_blank" rel="noopener"></a>' +
        (chosen.askPrice ? '<a class="file-button" data-variant="secondary" target="_blank" rel="noopener" href="' + TELEGRAM + '">اسأل عن السعر</a>' : '') +
        '</span></div>';
    const open = resultEl.querySelector('a[data-variant="primary"]');
    resultEl.querySelector('.jk-result-name').textContent = chosen.name;
    resultEl.querySelector('.jk-result-text').textContent = chosen.detail;
    open.href = chosen.href;
    open.textContent = chosen.cta;
    open.insertAdjacentHTML('beforeend', ARROW);
}
paint();

/* ============ الصوت: ملف أصلي اتعمل للصفحة دي ============ */
const soundBtn = document.getElementById('jk-sound');
const audio = new Audio();
audio.loop = true;
audio.preload = 'none';
audio.volume = 0.5;
let soundOff = false;
let started = false;
let wanted = false;

function tryPlay() {
    if (soundOff) return;
    wanted = true;
    if (!audio.getAttribute('src')) {
        audio.setAttribute('src', 'audio/joker-loop.mp3');
        audio.addEventListener('canplay', () => {
            if (!soundOff) {
                const later = audio.play();
                if (later && later.catch) later.catch(() => undefined);
            }
        }, { once: true });
    }
    const attempt = audio.play();
    if (attempt && attempt.catch) attempt.catch(() => undefined);
}

function firstGesture() {
    if (!started) tryPlay();
}

['pointerdown', 'keydown', 'touchstart'].forEach((type) => {
    window.addEventListener(type, firstGesture, true);
});

audio.addEventListener('playing', () => { started = true; });

document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') audio.pause();
    else if (wanted && !soundOff) tryPlay();
});
window.addEventListener('pagehide', () => audio.pause());

function paintSound() {
    soundBtn.classList.toggle('is-off', soundOff);
    soundBtn.setAttribute('aria-pressed', soundOff ? 'false' : 'true');
    soundBtn.setAttribute('aria-label', soundOff ? 'تشغيل موسيقى الصفحة' : 'كتم موسيقى الصفحة');
    soundBtn.title = soundOff ? 'تشغيل الموسيقى' : 'كتم الموسيقى';
}

soundBtn.addEventListener('click', () => {
    if (soundOff) {
        soundOff = false;
        paintSound();
        tryPlay();
    } else if (!started) {
        tryPlay();
    } else {
        soundOff = true;
        wanted = false;
        paintSound();
        audio.pause();
    }
});
paintSound();

/* ============ الكود النازل: زينة بس، مفيش نص يتقري ============ */
(function rain() {
    const canvas = document.getElementById('jk-rain-canvas');
    const host = canvas && canvas.parentElement;
    if (!canvas || !host) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const RAIN_SIGNS = '01{}[]()<>/\\|=+-*$#%&@!?;:_^~';
    const RAIN_HEX = '0123456789ABCDEF';
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wide = window.matchMedia('(min-width: 768px)');
    const cell = 11;
    let width = 0;
    let height = 0;
    let drops = [];
    let raf = 0;
    let painted = 0;
    let fitTimer = 0;

    const sign = () => {
        const pool = Math.random() < 0.62 ? RAIN_HEX : RAIN_SIGNS;
        return pool.charAt(Math.floor(Math.random() * pool.length));
    };
    const density = () => (wide.matches ? 0.8 : 0.75);

    const seed = () => {
        const columns = Math.max(1, Math.floor(width / cell));
        const streams = Math.max(2, Math.min(4, Math.round(height / 850)));
        drops = [];
        for (let c = 0; c < columns; c += 1) {
            for (let s = 0; s < streams; s += 1) {
                drops.push({
                    x: c * cell + cell * 0.22,
                    y: Math.random() * height,
                    step: 1 + Math.floor(Math.random() * 3),
                    tick: Math.floor(Math.random() * 12),
                    on: Math.random() < density(),
                });
            }
        }
    };

    const fit = () => {
        const rect = host.getBoundingClientRect();
        const nextW = Math.max(1, Math.round(rect.width));
        const nextH = Math.max(1, Math.round(rect.height));
        if (nextW === width && nextH === height) return;
        width = nextW;
        height = nextH;
        canvas.width = width;
        canvas.height = height;
        seed();
    };

    const setFont = () => {
        ctx.font = '600 ' + (cell - 3) + 'px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
        ctx.textBaseline = 'top';
    };

    const paintStill = () => {
        ctx.clearRect(0, 0, width, height);
        setFont();
        drops.forEach((drop) => {
            if (!drop.on) return;
            const head = Math.random() * height;
            const x = drop.x;
            for (let t = 0; t < 7; t += 1) {
                const y = head - t * cell * 1.15;
                if (y < -cell || y > height) continue;
                const alpha = t === 0 ? 0.85 : Math.max(0.5 - t * 0.07, 0.06);
                ctx.fillStyle = t === 0 ? 'rgba(239, 228, 210, ' + alpha + ')' : 'rgba(226, 64, 47, ' + alpha + ')';
                ctx.fillText(sign(), x, y);
            }
        });
    };

    const frame = (now) => {
        raf = window.requestAnimationFrame(frame);
        if (now - painted < (wide.matches ? 72 : 96)) return;
        painted = now;
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = 'rgba(0, 0, 0, 0.085)';
        ctx.fillRect(0, 0, width, height);
        ctx.globalCompositeOperation = 'source-over';
        setFont();
        for (let i = 0; i < drops.length; i += 1) {
            const drop = drops[i];
            if (!drop.on) continue;
            drop.tick += 1;
            if (drop.tick % drop.step !== 0) continue;
            const x = drop.x;
            if (drop.y > -cell) {
                ctx.fillStyle = Math.random() < 0.16 ? 'rgba(239, 228, 210, 0.8)' : 'rgba(226, 64, 47, 0.95)';
                ctx.fillText(sign(), x, drop.y);
            }
            drop.y += cell;
            if (drop.y > height + cell * 2) {
                drop.y = -Math.random() * height * 0.6 - cell;
                drop.step = 1 + Math.floor(Math.random() * 3);
                drop.on = Math.random() < density();
            }
        }
    };

    const start = () => {
        if (raf) return;
        painted = 0;
        raf = window.requestAnimationFrame(frame);
    };
    const stop = () => {
        if (raf) window.cancelAnimationFrame(raf);
        raf = 0;
    };
    const apply = () => {
        fit();
        stop();
        if (still.matches) paintStill();
        else if (document.visibilityState !== 'hidden') start();
    };

    apply();

    window.addEventListener('resize', () => {
        window.clearTimeout(fitTimer);
        fitTimer = window.setTimeout(() => {
            fit();
            if (still.matches) paintStill();
        }, 200);
    });
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') stop();
        else if (!still.matches) start();
    });
    window.addEventListener('pagehide', stop);
    still.addEventListener('change', apply);
    wide.addEventListener('change', apply);
})();

/* ============ تسجيل الـservice worker ============ */
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch(() => undefined);
    });
}
