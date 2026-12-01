// Server-side backstop for audited Coach mistakes across English, Roman Hindi
// (Hinglish), and Devanagari Hindi:
// 1. Longest non-overlapping habit-name span matching so "Yoga Nidra" never
//    merges with a shorter sibling habit like "Yoga".
// 2. Exact weekend period selection ("this weekend" with in-progress Saturday /
//    Sunday never counted as missed, "last weekend", short windows, or 28d).
// 3. Check-ins/records never prove a personal optimal duration or best time of day.

const B_START = '(?<![\\p{L}\\p{N}])';
const B_END = '(?![\\p{L}\\p{N}])';
const uWord = body => new RegExp(`${B_START}(?:${body})${B_END}`, 'iu');

const weekend = uWord('weekends?|saturdays?|sundays?|shanivar|ravivar|वीकेंड|वीकेंड्स|सप्ताहांत|शनिवार|रविवार');
const weekdayOnly = uWord('weekdays?|mon(?:day)?|tue(?:sday)?|wed(?:nesday)?|thu(?:rsday)?|fri(?:day)?|सोमवार|मंगलवार|बुधवार|गुरुवार|वीरवार|शुक्रवार');
const number = new RegExp(`\\d|[\\u0966-\\u096f]|${B_START}(?:zero|one|two|three|four|five|six|seven|eight|nine|ten|all|every|half|never|none|no|always|saare|sari|koi|ek|teen|chaar|char|paanch|panch|chhe|saat|aath|nau|das|शून्य|जीरो|एक|दो|तीन|चार|पांच|पाँच|छह|छः|सात|आठ|नौ|दस|सभी|सारे|हर|कभी\\s*नहीं|कोई\\s*नहीं|आधा|आधे)${B_END}`, 'iu');

const pastLogVerb = uWord('logged|completed|missed|skipped|recorded|achieved|kiye|kiya|hue|hua|hui|gaye|gaya|gayi|chho+t\\w*|लॉग|पूरे|पूरा|पूरी|किए|किया|हुए|हुआ|हुई|छूटे|छूटा|छूटी|मिस');
const checkInNoun = uWord('check[- ]?ins?|completions?|चेक[- ]?इन|चेकइन');
const checkInHistory = new RegExp(
    `(?:${B_START}(?:had|did|were|was|zero|no|koi|कोई|शून्य)${B_END}[^.!?।]*${checkInNoun.source})|(?:${checkInNoun.source}[^.!?।]*${B_START}(?:logged|completed|missed|skipped|recorded|were|was|hue|tha|the|thi|लॉग|पूरे|हुए|था|थे|थी)${B_END})`,
    'iu'
);
const ratioOrPct = new RegExp(
    `(?:\\d+|[\\u0966-\\u096f]+|zero|one|two|three|four|five|six|seven|eight)\\s*(?:\\/|out\\s+of|\\s+of\\s+(?:the\\s+|your\\s+)?(?:\\d+|two|three|four|five|six|seven|eight))|(?:\\d+|[\\u0966-\\u096f]+)\\s*(?:mein\\s+se|में\\s*से)\\s*(?:\\d+|[\\u0966-\\u096f]+)|(?:\\d+|[\\u0966-\\u096f]+)\\s*%|${B_START}completion\\s+rate${B_END}`,
    'iu'
);
const setupActionVerb = uWord('set(?:\\s+up)?|created?|added|updated|moved|shifted|changed|scheduled\\s+for|bana\\s*di\\w*|jod\\s*di\\w*|update\\s*kar\\w*|set\\s*kar\\w*|shift\\s*kar\\w*|सेट\\s*कर|बना\\s*दिया|अपडेट\\s*कर|बदल\\s*दिया');
const modalSuggestion = uWord('can|could|may|might|should|try|aim\\s+to|plan\\s+to|sakta|sakte|sakti|chahiye|सकता|सकते|सकती|चाहिए');

const timing = uWord('duration|minutes?|mins?|hours?|hrs?|time\\s+of\\s+day|timing|mornings?|evenings?|nights?|afternoons?|subah|shaam|raat|dopahar|ghant[aei]|samay|waqt|baje|मिनट|मिनट्स|घंटा|घंटे|घंटों|समय|वक्त|वक़्त|अवधि|सुबह|शाम|दोपहर|रात|बजे');
const optimumAny = uWord('ideal|optimal|optimum|perfect|best|most\\s+effective|most\\s+productive|better\\s+for\\s+you|sabse\\s+ach+h?[aei]|sabse\\s+sahi|sabse\\s+behtar|bilkul\\s+sahi|ekdum\\s+sahi|sahi|behtar|आदर्श|सर्वोत्तम|सबसे\\s*अच्छा|सबसे\\s*अच्छी|सबसे\\s*अच्छे|सबसे\\s*सही|सबसे\\s*बेहतर|बिल्कुल\\s*सही|एकदम\\s*सही|उपयुक्त|बेस्ट|परफेक्ट|बेहतर|सही');
const universalOptimum = uWord('ideal|optimal|optimum|आदर्श|सर्वोत्तम');
const superlativeFit = uWord('best|perfect|most\\s+(?:effective|productive)|sabse\\s+(?:ach+h?[aei]|sahi|behtar)|bilkul\\s+sahi|ekdum\\s+sahi|hi\\s+sahi|behtar|सबसे\\s*(?:अच्छा|अच्छी|अच्छे|सही|बेहतर)|बिल्कुल\\s*सही|एकदम\\s*सही|ही\\s*सही|उपयुक्त|बेस्ट|परफेक्ट|बेहतर');
const plainRightFit = uWord('right|sahi|सही|ठीक');
const personalTarget = uWord('for\\s+you|suits?\\s+you|works?\\s+best\\s+for\\s+you|your\\s+(?:best|most\\s+(?:effective|productive)|perfect|right|ideal|optimal)|tumhar[aei]\\s+liye|aapk[aei]\\s+liye|tere\\s+liye|mere\\s+liye|tumhar[aei]|aapk[aei]|तुम्हारे\\s*लिए|आपके\\s*लिए|तेरे\\s*लिए|मेरे\\s*लिए|तुम्हारा|तुम्हारी|आपका|आपकी');
const recordAuthority = uWord('(?:logs?|check[- ]?ins?|records?|data|history|rates?|streak)\\s+(?:show|prove|indicate|confirm|ke\\s+hisaab\\s+se|ke\\s+mutabik|ke\\s+anusar|se\\s+pata)|according\\s+to\\s+your\\s+(?:logs?|records?|data|check[- ]?ins?)|(?:रिकॉर्ड|रिकॉर्ड्स|डेटा|लॉग|लॉग्स|चेक[- ]?इन|हिस्ट्री)\\s*(?:के\\s*(?:हिसाब\\s*से|अनुसार|मुताबिक)|से\\s*पता|दिखाते|साबित)');
const hardPersonalOptimum = new RegExp(
    `(?:\\byour\\s+(?:ideal|optimal)\\s+(?:duration|time)\\s+is\\b)|(?:${personalTarget.source}[^.!?।]*${B_START}(?:hi\\s+sahi|sabse\\s+sahi|ही\\s*सही|सबसे\\s*सही)${B_END})`,
    'iu'
);

const uncertainty = uWord("not\\s+enough|can't|cannot|can’t|don't\\s+know|don’t\\s+know|not\\s+measured|don't\\s+measure|don’t\\s+measure|is\\s+unknown|pata\\s+nahi|nahi\\s+bata|nahi\\s+chalta|tay\\s+nahi|पता\\s*नहीं|नहीं\\s*बता|तय\\s*नहीं|मापते\\s*नहीं|पर्याप्त\\s*डेटा\\s*नहीं");
const experiment = uWord('try|experiment|test|see\\s+whether|see\\s+if|dekho|dekhna|azma\\w*|try\\s*kar\\w*|प्रयोग|ट्राई|आजमा\\w*|करके\\s*देख\\w*|देखें\\s*कि|देखो\\s*कि');

const devanagariRe = /[\u0900-\u097f]/;
const hinglishRe = uWord('mujhe|mere|meri|tumhar[aei]|aapk[aei]|kitn[aei]|kauns[ai]|kais[aei]|kya|kaise|subah|shaam|raat|raha|rahi|gay[aei]|karni|karna|karo|banao|aaj|abhi|sahi|hisaab|chahiye|batao');

const WORD_NUMS = new Map([
    ['zero', '0'], ['shunya', '0'], ['शून्य', '0'], ['जीरो', '0'],
    ['one', '1'], ['ek', '1'], ['एक', '1'],
    ['two', '2'], ['दो', '2'],
    ['three', '3'], ['teen', '3'], ['तीन', '3'],
    ['four', '4'], ['char', '4'], ['chaar', '4'], ['चार', '4'],
    ['five', '5'], ['paanch', '5'], ['panch', '5'], ['पांच', '5'], ['पाँच', '5'],
    ['six', '6'], ['chhe', '6'], ['छह', '6'], ['छः', '6'],
    ['seven', '7'], ['saat', '7'], ['सात', '7'],
    ['eight', '8'], ['aath', '8'], ['आठ', '8'],
    ['nine', '9'], ['nau', '9'], ['नौ', '9'],
    ['ten', '10'], ['das', '10'], ['दस', '10']
]);

function toAsciiDigits(value) {
    return String(value || '').replace(/[\u0966-\u096f]/g, ch => String(ch.charCodeAt(0) - 0x0966));
}

function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function detectLanguage(question, fallbackText = '') {
    const sample = `${question || ''} ${fallbackText || ''}`;
    if (devanagariRe.test(question) || (!question && devanagariRe.test(fallbackText))) return 'hi-deva';
    if (hinglishRe.test(question) || (devanagariRe.test(sample) && !/[a-z]{4}/i.test(question))) return 'hi-latn';
    return 'en';
}

/**
 * Longest non-overlapping habit-name span matching so "Yoga Nidra" never
 * accidentally activates a shorter sibling habit named "Yoga" unless "Yoga"
 * also appears independently outside the "Yoga Nidra" span.
 */
export function matchNamedHabits(text, habits = []) {
    const normText = String(text || '').replace(/\s+/g, ' ').trim().toLowerCase();
    if (!normText || !Array.isArray(habits) || !habits.length) return [];

    const candidates = habits
        .map((habit, order) => ({
            habit,
            order,
            normName: String(habit?.name || '').replace(/\s+/g, ' ').trim().toLowerCase()
        }))
        .filter(item => item.normName.length > 0)
        .sort((a, b) => b.normName.length - a.normName.length || a.order - b.order);

    const occupied = [];
    const matchedOrders = new Set();

    for (const item of candidates) {
        const pattern = new RegExp(`${B_START}${escapeRegExp(item.normName)}${B_END}`, 'gu');
        let foundIndependent = false;
        for (const m of normText.matchAll(pattern)) {
            const start = m.index;
            const end = start + m[0].length;
            const overlaps = occupied.some(([s, e]) => start < e && end > s);
            if (!overlaps) {
                occupied.push([start, end]);
                foundIndependent = true;
            }
        }
        if (foundIndependent) matchedOrders.add(item.order);
    }

    return habits.filter((_, idx) => matchedOrders.has(idx));
}

export function mayNeedGrounding(text) {
    const s = String(text || '');
    return weekend.test(s) || timing.test(s) || optimumAny.test(s) || number.test(s);
}

function isHistoricalWeekendClaim(plain) {
    if (!number.test(plain)) return false;
    if (experiment.test(plain) && !pastLogVerb.test(plain) && !ratioOrPct.test(plain)) return false;
    if (setupActionVerb.test(plain) && !pastLogVerb.test(plain) && !ratioOrPct.test(plain)) return false;
    if (modalSuggestion.test(plain) && !pastLogVerb.test(plain) && !ratioOrPct.test(plain) && !checkInHistory.test(plain)) return false;
    return pastLogVerb.test(plain) || checkInHistory.test(plain) || ratioOrPct.test(plain);
}

function isBadTimingClaim(plain) {
    const norm = toAsciiDigits(plain);
    if (!timing.test(norm) || uncertainty.test(norm)) return false;
    if (experiment.test(norm) && !hardPersonalOptimum.test(norm) && !recordAuthority.test(norm)) return false;
    if (setupActionVerb.test(norm) && !universalOptimum.test(norm) && !recordAuthority.test(norm) && !personalTarget.test(norm)) return false;
    if (universalOptimum.test(norm)) return true;
    if (recordAuthority.test(norm) && (superlativeFit.test(norm) || plainRightFit.test(norm))) return true;
    if (personalTarget.test(norm) && superlativeFit.test(norm)) return true;
    // Direct prescriptive duration/slot assertion for the user ("tumhare liye 30 minute sahi hain").
    if (personalTarget.test(norm) && plainRightFit.test(norm) && !modalSuggestion.test(norm)) return true;
    return false;
}

function isThisWeekendScope(question, clause) {
    const q = String(question || '').trim();
    const combined = `${clause || ''} ${q}`;
    if (/\b(?:this|current)\s+weekend\b/i.test(combined)) return true;
    if (new RegExp(`${B_START}(?:इस|अभी\\s*के|मौजूदा)\\s*(?:वीकेंड|सप्ताहांत)${B_END}`, 'iu').test(combined)) return true;
    if (/\biss\s+weekend\b/i.test(combined)) return true;
    if (/\bis\s+weekend\b/i.test(combined) && (
        /^is\s+weekend\b/i.test(q)
        || /\bis\s+weekend\s+(?:par|pe|mein|ko|ka|ki|ke)\b/i.test(combined)
        || hinglishRe.test(combined)
    )) {
        return true;
    }
    return false;
}

function isLastWeekendScope(question, clause) {
    const combined = `${clause || ''} ${question || ''}`;
    if (/\b(?:last|previous|pichhle|pichle|gaye|beete)\s+weekend\b/i.test(combined)) return true;
    return new RegExp(`${B_START}(?:पिछले|गए|बीते)\\s*(?:वीकेंड|सप्ताहांत)${B_END}`, 'iu').test(combined);
}

function addDaysUtc(dateKey, delta) {
    const d = new Date(dateKey + 'T12:00:00Z');
    d.setUTCDate(d.getUTCDate() + delta);
    return d.toISOString().slice(0, 10);
}

function computeWeekendScope(snapshot, question, fullAnswer, clause, lang) {
    const habits = (snapshot?.habits || []).filter(h => !h.starterExample);
    const inClause = matchNamedHabits(clause, habits);
    const inQuestion = matchNamedHabits(question, habits);
    const mentioned = inClause.length ? inClause : (inQuestion.length ? inQuestion : matchNamedHabits(fullAnswer, habits));
    const targetHabits = mentioned.length ? mentioned : habits;

    const dayScope = weekend.test(clause) ? clause : (weekend.test(question) ? question : fullAnswer);
    const rangeScope = toAsciiDigits(`${clause} ${question}`);
    const satOnly = /saturday|shanivar|शनिवार/iu.test(dayScope) && !/sunday|ravivar|weekend|रविवार|वीकेंड|सप्ताहांत/iu.test(dayScope);
    const sunOnly = /sunday|ravivar|रविवार/iu.test(dayScope) && !/saturday|shanivar|weekend|शनिवार|वीकेंड|सप्ताहांत/iu.test(dayScope);
    const thisWeekend = isThisWeekendScope(question, clause);
    const lastWeekend = !thisWeekend && isLastWeekendScope(question, clause);
    const shortRange = new RegExp(`${B_START}(?:last|past|pichhle|pichle|पिछले)\\s+(7|14|21|28)\\s*(?:days?|din|दिन|दिनों)${B_END}`, 'iu').exec(rangeScope);

    const daily = Array.isArray(snapshot?.daily) ? snapshot.daily : [];
    const today = typeof snapshot?.snapshotDate === 'string' ? snapshot.snapshotDate : '';
    const todayDow = today ? new Date(today + 'T12:00:00Z').getUTCDay() : -1;

    let days = [];
    let range = '';
    let hasInProgressWeekendDay = false;

    if (thisWeekend && (todayDow === 0 || todayDow === 6)) {
        const satDate = todayDow === 0 ? addDaysUtc(today, -1) : today;
        const sunDate = todayDow === 0 ? today : addDaysUtc(today, 1);
        if (satOnly) {
            days = [satDate];
        } else if (sunOnly) {
            days = todayDow === 0 ? [today] : [];
        } else {
            days = todayDow === 0 ? [satDate, today] : [today];
        }
        range = todayDow === 0 && !satOnly && !sunOnly ? `${satDate} – ${sunDate}` : (days[0] || today);
        hasInProgressWeekendDay = days.includes(today);
    } else {
        const windowDates = (shortRange ? daily.slice(-Number(shortRange[1])) : daily).map(d => d.date);
        const period = windowDates.filter(d => {
            const day = new Date(d + 'T12:00:00Z').getUTCDay();
            return (day === 6 && !sunOnly) || (day === 0 && !satOnly);
        });
        const lastSunday = period.findLastIndex(d => new Date(d + 'T12:00:00Z').getUTCDay() === 0);
        if ((lastWeekend || thisWeekend) && lastSunday >= 0) {
            days = satOnly || sunOnly
                ? [period.at(-1)].filter(Boolean)
                : period.slice(Math.max(0, lastSunday - 1), lastSunday + 1);
            range = days.length > 1 ? `${days[0]} – ${days.at(-1)}` : (days[0] || '');
        } else {
            days = period;
            range = windowDates.length ? `${windowDates[0]} – ${windowDates.at(-1)}` : '';
        }
    }

    const selectedDates = new Set(days);
    const rowsFor = items => items.flatMap(h =>
        (h.recentDays || []).filter(d => selectedDates.has(d.date) && d.status !== 'not_scheduled')
    );

    const allScheduledRows = rowsFor(targetHabits);
    const pendingRows = allScheduledRows.filter(d => d.status === 'pending');
    const finishedRows = allScheduledRows.filter(d => d.status !== 'pending');
    const scheduled = finishedRows.length;
    const completed = finishedRows.filter(d => d.status === 'completed').length;
    const missed = scheduled - completed;
    const rate = scheduled === 0 ? null : Math.round((completed / scheduled) * 100);
    const scheduledIncludingPending = pendingRows.length > 0 ? allScheduledRows.length : null;

    const format = (label, items) => {
        const itemAll = rowsFor(items);
        const itemPending = itemAll.filter(d => d.status === 'pending');
        const itemFinished = itemAll.filter(d => d.status !== 'pending');
        const doneCount = itemFinished.filter(d => d.status === 'completed').length;
        const schedCount = itemFinished.length;
        const inProgSuffix = itemPending.length > 0
            ? (lang === 'hi-deva' ? ' (आज का दिन अभी चल रहा है)' : lang === 'hi-latn' ? ' (aaj ka din abhi chal raha hai)' : ' (today is still in progress)')
            : '';

        if (!schedCount && itemPending.length > 0) {
            return label + (lang === 'hi-deva'
                ? ': आज का शेड्यूल चेक-इन अभी बाकी है (दिन चल रहा है)।'
                : lang === 'hi-latn'
                    ? ': aaj ka scheduled check-in abhi chal raha hai.'
                    : ': scheduled today (still in progress).');
        }
        if (!schedCount) {
            return label + (lang === 'hi-deva'
                ? ': कोई चेक-इन शेड्यूल नहीं था।'
                : lang === 'hi-latn'
                    ? ': koi check-in scheduled nahi tha.'
                    : ': no check-ins were scheduled.');
        }
        return label + ': ' + doneCount + '/' + schedCount +
            (lang === 'hi-deva'
                ? ` शेड्यूल चेक-इन लॉग हुए${inProgSuffix}।`
                : lang === 'hi-latn'
                    ? ` scheduled check-ins log hue${inProgSuffix}.`
                    : ` scheduled check-ins logged${inProgSuffix}.`);
    };

    const periodTitle = thisWeekend
        ? (lang === 'hi-deva' ? 'इस वीकेंड' : lang === 'hi-latn' ? 'Is weekend' : 'This weekend')
        : satOnly
            ? (lang === 'hi-deva' ? 'शनिवार' : 'Saturdays')
            : sunOnly
                ? (lang === 'hi-deva' ? 'रविवार' : 'Sundays')
                : (lang === 'hi-deva' ? 'वीकेंड' : 'Weekends');
    const header = range ? `${periodTitle} (${range}):` : `${periodTitle}:`;
    const allLabel = lang === 'hi-deva' ? 'सभी आदतें' : lang === 'hi-latn' ? 'Sabhi habits' : 'All habits';
    const lines = mentioned.length
        ? mentioned.map(h => format(h.name, [h]))
        : [format(allLabel, habits)];

    return {
        key: `${periodTitle}|${range}|${mentioned.map(h => h.id).join(',') || 'all'}`,
        truth: { scheduled, completed, missed, rate, scheduledIncludingPending, hasPendingToday: pendingRows.length > 0 || hasInProgressWeekendDay },
        evidenceText: header + '\n' + lines.join('\n')
    };
}

function isWeekendClaimAccurate(plain, truth) {
    let clean = toAsciiDigits(plain)
        .replace(/\b\d{4}-\d{2}-\d{2}\b/g, ' ')
        .replace(/\b\d{1,2}:\d{2}(?::\d{2})?\s*(?:am|pm)?\b/gi, ' ')
        .replace(/\b\d{1,2}\s*(?:am|pm|baje|बजे)\b/giu, ' ')
        .replace(new RegExp(`${B_START}(?:last|past|pichhle|pichle|पिछले)\\s+(?:7|14|21|28)\\s*(?:days?|din|दिन|दिनों)${B_END}`, 'giu'), ' ')
        .replace(new RegExp(`(?:\\d+|one|two|three|four|five|six|seven|eight|nine|ten|fifteen|twenty|thirty|forty[- ]?five|sixty)\\s*(?:-\\s*)?(?:minutes?|mins?|hours?|hrs?|seconds?|secs?|pages?|glasses?|cups?|steps?|km|miles?|मिनट|घंटे|घंटा|पेज|पन्ने)${B_END}`, 'giu'), ' ');

    clean = clean.replace(
        new RegExp(`${B_START}(zero|shunya|शून्य|जीरो|one|ek|एक|two|दो|three|teen|तीन|four|char|chaar|चार|five|paanch|panch|पांच|पाँच|six|chhe|छह|छः|seven|saat|सात|eight|aath|आठ|nine|nau|नौ|ten|das|दस)${B_END}`, 'giu'),
        w => WORD_NUMS.get(w.toLowerCase()) ?? WORD_NUMS.get(w) ?? w
    );
    // Roman Hindi "do" -> 2 only inside "N mein se do" or before din/check-in
    clean = clean
        .replace(/(\d+\s+mein\s+se\s+)do\b/gi, '$12')
        .replace(/\bdo(\s+(?:scheduled\s+)?(?:check[- ]?ins?|din|weekends?))\b/gi, '2$1');

    const missedMarker = /(?:miss(?:ed|ing)?|skip(?:ped|ping)?|chho+t\w*|छूटे|छूटा|छूटी|मिस)/iu;
    const doneMarker = /(?:logged|completed|kiye|kiya|hue|लॉग|पूरे|पूरा|किए|किया|हुए)/iu;

    const ratios = [];
    clean = clean.replace(/(\d+)\s*(?:mein\s+se|में\s*से)\s*(\d+)/giu, (full, totalStr, partStr, offset, src) => {
        const ctx = src.slice(Math.max(0, offset - 28), offset + full.length + 28);
        const isMissed = missedMarker.test(ctx) && !doneMarker.test(ctx);
        ratios.push({ part: Number(partStr), total: Number(totalStr), missed: isMissed });
        return ' ';
    });
    clean = clean.replace(/(\d+)\s*(?:\/|out\s+of|\s+of(?:\s+the|\s+your)?)\s*(\d+)/gi, (full, partStr, totalStr, offset, src) => {
        const before = src.slice(Math.max(0, offset - 28), offset);
        const isMissed = missedMarker.test(before);
        ratios.push({ part: Number(partStr), total: Number(totalStr), missed: isMissed });
        return ' ';
    });

    const pcts = [];
    clean = clean.replace(/(\d+)\s*%/g, (full, pctStr, offset, src) => {
        const before = src.slice(Math.max(0, offset - 28), offset);
        const isMissed = missedMarker.test(before);
        pcts.push({ pct: Number(pctStr), missed: isMissed });
        return ' ';
    });

    for (const r of ratios) {
        if (!r.missed && truth.scheduledIncludingPending !== null && r.total === truth.scheduledIncludingPending && r.part === truth.completed) {
            continue;
        }
        if (r.total !== truth.scheduled) return false;
        const expected = r.missed ? truth.missed : truth.completed;
        if (r.part !== expected) return false;
    }
    for (const p of pcts) {
        if (truth.rate === null) return false;
        const expected = p.missed ? (100 - truth.rate) : truth.rate;
        if (p.pct !== expected) return false;
    }

    const verbCounts = [];
    for (const m of clean.matchAll(/\b(logged|completed|miss(?:ed|ing)?|skip(?:ped|ping)?)\s+(?:only\s+|just\s+|about\s+)?(\d+)\b/gi)) {
        const verb = m[1].toLowerCase();
        verbCounts.push({ n: Number(m[2]), missed: verb.startsWith('miss') || verb.startsWith('skip') });
    }
    for (const m of clean.matchAll(/(\d+)\s*(?:scheduled\s+|शेड्यूल\s*)?(?:weekend\s+|saturday\s+|sunday\s+|वीकेंड\s*)?(?:check[- ]?ins?|completions?|days?|din|चेक[- ]?इन|चेकइन|दिन)\s*(?:were\s+|was\s+)?(logged|completed|missed|skipped|kiye|kiya|hue|chho+t\w*|लॉग|पूरे|किए|हुए|छूटे|मिस)/giu)) {
        const verb = m[2].toLowerCase();
        const isMiss = verb.startsWith('miss') || verb.startsWith('skip') || verb.startsWith('chho') || verb === 'छूटे' || verb === 'मिस';
        verbCounts.push({ n: Number(m[1]), missed: isMiss });
    }
    for (const c of verbCounts) {
        if (truth.scheduled === 0 && c.n > 0) return false;
        const expected = c.missed ? truth.missed : truth.completed;
        if (c.n !== expected) return false;
    }

    if (ratios.length > 0 || pcts.length > 0 || verbCounts.length > 0) {
        const strippedVerbs = clean
            .replace(/\b(?:logged|completed|miss(?:ed|ing)?|skip(?:ped|ping)?)\s+(?:only\s+|just\s+|about\s+)?\d+\b/gi, ' ')
            .replace(/\d+\s*(?:scheduled\s+|शेड्यूल\s*)?(?:weekend\s+|saturday\s+|sunday\s+|वीकेंड\s*)?(?:check[- ]?ins?|completions?|days?|din|चेक[- ]?इन|चेकइन|दिन)\s*(?:were\s+|was\s+)?(?:logged|completed|missed|skipped|kiye|kiya|hue|chho+t\w*|लॉग|पूरे|किए|हुए|छूटे|मिस)/giu, ' ');
        if (/\d/.test(strippedVerbs)) return false;
        return true;
    }

    const hasMissedWord = missedMarker.test(clean);
    const hasCompletedWord = doneMarker.test(clean);
    if (uWord('half|आधा|आधे').test(clean)) return truth.rate === 50;
    if (uWord('all|every|always|saare|sari|सभी|सारे|हर').test(clean) && !/\bnot\s+(?:all|every)\b/i.test(clean)) {
        if (truth.scheduled === 0) return false;
        if (hasMissedWord && !hasCompletedWord) return truth.completed === 0;
        if (hasCompletedWord && !hasMissedWord) return truth.completed === truth.scheduled;
    }
    if (uWord('never|none|no|koi\\s+nahi|कोई\\s*नहीं|कभी\\s*नहीं').test(clean)) {
        if (hasMissedWord && !hasCompletedWord) return truth.scheduled > 0 && truth.missed === 0;
        if (hasCompletedWord || /\bno\s+(?:scheduled\s+)?check[- ]?ins?\b/i.test(clean) || /कोई\s*चेक[- ]?इन\s*नहीं/u.test(clean)) return truth.completed === 0;
    }
    return false;
}

function splitSegments(text) {
    const out = [];
    for (const line of String(text || '').split(/\n+/)) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        const parts = trimmed.split(/(?<=[.!?।])(?<!^\d+\.)\s+/u);
        for (const part of parts) {
            const p = part.trim();
            if (p) out.push(p);
        }
    }
    return out;
}

export function groundCoachAnswer(answer, question, snapshot) {
    const segments = splitSegments(answer);
    if (!segments.length) return { answer, replaced: false };

    const plainSegs = segments.map(s => s.replace(/[*_`~]/g, '').trim());
    const lang = detectLanguage(question, answer);
    const seenWeekendKeys = new Set();
    let emittedTiming = false;
    let replaced = false;

    const flags = segments.map((_, i) => {
        const plain = plainSegs[i];
        const hasWeekendCtx = weekend.test(plain) ||
            (i > 0 && weekend.test(plainSegs[i - 1]) && /:\s*$/.test(plainSegs[i - 1])) ||
            (weekend.test(question) && !weekdayOnly.test(plain));
        let weekendScope = null;
        let badWeekend = false;
        if (hasWeekendCtx && isHistoricalWeekendClaim(plain)) {
            weekendScope = computeWeekendScope(snapshot, question, answer, plain, lang);
            if (!isWeekendClaimAccurate(plain, weekendScope.truth)) {
                badWeekend = true;
            }
        }
        const badTiming = isBadTimingClaim(plain);
        if (badWeekend || badTiming) replaced = true;
        return { badWeekend, weekendScope, badTiming };
    });

    if (!replaced) return { answer, replaced: false };

    const timingFallback = lang === 'hi-deva'
        ? 'चेक-इन से आपकी आदर्श अवधि या सबसे सही समय का पता नहीं चलता। एक छोटे प्रयोग के तौर पर, वही आदत पहले सुबह और फिर शाम 5 मिनट करके देखें। कौन-सा समय दोहराना ज़्यादा आसान लगा?'
        : lang === 'hi-latn'
            ? 'Check-ins se tumhari ideal duration ya sabse sahi time ka pata nahi chalta. Ek hi habit ko pehle subah aur phir shaam 5 minute try karo. Kaunsa slot repeat karna aasaan laga?'
            : 'Check-ins don’t measure your ideal duration or best time of day. As an experiment, try the same habit for five minutes in the morning and then in the evening. Which slot felt easier to repeat?';

    const rebuilt = [];
    for (let i = 0; i < segments.length; i++) {
        const { badWeekend, weekendScope, badTiming } = flags[i];
        if (!badWeekend && !badTiming && /:\s*$/.test(plainSegs[i]) && weekend.test(plainSegs[i]) && flags[i + 1]?.badWeekend) {
            continue;
        }
        if (!badWeekend && !badTiming) {
            rebuilt.push(segments[i]);
            continue;
        }
        if (badWeekend && weekendScope && !seenWeekendKeys.has(weekendScope.key)) {
            seenWeekendKeys.add(weekendScope.key);
            rebuilt.push(weekendScope.evidenceText);
        }
        if (badTiming && !emittedTiming) {
            emittedTiming = true;
            rebuilt.push(timingFallback);
        }
    }

    return { answer: rebuilt.join('\n\n'), replaced: true };
}
