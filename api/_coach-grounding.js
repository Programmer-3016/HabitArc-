// Server-side backstop for audited Coach mistakes:
// 1. Weekend log counts must match stored snapshot records (preserving accurate
//    counts and any accompanying coaching tips, correcting only wrong claims).
// 2. Check-ins never prove an optimal duration or personal best time of day
//    (normal morning/evening tips, experiments, and reminder edits stay allowed).

const weekend = /\b(?:weekends?|saturdays?|sundays?|shanivar|ravivar)\b/i;
const weekdayOnly = /\b(?:weekdays?|mon(?:day)?|tue(?:sday)?|wed(?:nesday)?|thu(?:rsday)?|fri(?:day)?)\b/i;
const number = /\d|\b(?:zero|one|two|three|four|five|six|seven|eight|nine|ten|all|every|half|never|none|no|always|saare|koi)\b/i;
const pastLogVerb = /\b(?:logged|completed|missed|skipped|recorded|achieved|kiye|kiya|hue|hua|hui|chho+t\w*)\b/i;
const checkInHistory = /\b(?:had|did|were|was|zero|no|koi)\b[^.!?]*\bcheck[- ]?ins?\b|\bcheck[- ]?ins?\b[^.!?]*\b(?:logged|completed|missed|skipped|recorded|were|was|hue|tha|the|thi)\b/i;
const ratioOrPct = /\b(?:\d+|zero|one|two|three|four|five|six|seven|eight)\s*(?:\/|out\s+of|\s+of\s+(?:the\s+|your\s+)?(?:\d+|two|three|four|five|six|seven|eight))\b|\b\d+\s+mein\s+se\s+\d+\b|\d+\s*%|\bcompletion\s+rate\b/i;
const setupActionVerb = /\b(?:set(?:\s+up)?|created?|added|updated|moved|shifted|changed|scheduled\s+for|bana\s*di\w*|jod\s*di\w*|update\s*kar\w*|set\s*kar\w*|shift\s*kar\w*)\b/i;
const modalSuggestion = /\b(?:can|could|may|might|should|try|aim\s+to|plan\s+to|sakta|sakte|sakti|chahiye)\b/i;

const timing = /\b(?:duration|minutes?|mins?|hours?|time\s+of\s+day|timing|mornings?|evenings?|nights?|afternoons?|subah|shaam|raat|dopahar|ghante|baje)\b/i;
const optimumWord = /\b(?:ideal|optimal|optimum|perfect|best|most\s+effective|most\s+productive|better\s+for\s+you|sabse\s+ach+h?[aei]|behtar)\b/i;
const idealOrOptimal = /\b(?:ideal|optimal|optimum)\b/i;
const personalBestEn = /\b(?:works?\s+best\s+for\s+you|(?:is|are)\s+(?:the\s+)?(?:best|most\s+(?:effective|productive)|perfect)\b[^.!?]*\bfor\s+you|\bfor\s+you\b[^.!?]*\b(?:is|are|works?)\s+(?:the\s+)?(?:best|most\s+(?:effective|productive)|perfect)|\byour\s+(?:best|most\s+(?:effective|productive)|perfect)\s+(?:duration|time(?:\s+of\s+day)?|slot|window|hours?|minutes?))\b/i;
const personalBestHi = /\b(?:tumhar[aei]|aapk[aei]|tere|apke)\s+liye\b[^.!?]*\b(?:best|sabse\s+ach+h?[aei]|behtar|perfect|optimal|ideal)\b|\b(?:tumhar[aei]|aapk[aei]|tera)\s+(?:ideal|optimal|best|sabse\s+ach+h?[aei])\s+(?:time|duration|samay|waqt|minute|ghante)\b/i;
const fakeLogProof = /\b(?:logs?|check[- ]?ins?|data|history|rates?|streak)\s+(?:show|prove|indicate|confirm)s?\b[^.!?]*\b(?:best|better|most\s+(?:effective|productive)|ideal|optimal)\b/i;
const hardPersonalOptimum = /\byour\s+(?:ideal|optimal)\s+(?:duration|time)\s+is\b/i;

const uncertainty = /\b(?:not\s+enough|can't|cannot|can’t|don't\s+know|don’t\s+know|not\s+measured|don't\s+measure|don’t\s+measure|is\s+unknown|pata\s+nahi|nahi\s+bata|nahi\s+chalta)\b/i;
const experiment = /\b(?:try|experiment|test|see\s+whether|see\s+if|dekho|try\s+kar\w*)\b/i;
const hinglish = /\b(?:mujhe|mere|meri|tumhar[aei]|aapk[aei]|kitn[aei]|kauns[ai]|kya|kaise|subah|shaam|raat|raha|karni|karna|karo|banao|aaj|chahiye|batao)\b|[\u0900-\u097f]/i;

const WORD_NUMS = new Map([
    ['zero', '0'], ['one', '1'], ['two', '2'], ['three', '3'], ['four', '4'],
    ['five', '5'], ['six', '6'], ['seven', '7'], ['eight', '8'], ['nine', '9'], ['ten', '10']
]);

export function mayNeedGrounding(text) {
    return weekend.test(text) || timing.test(text) || optimumWord.test(text) || number.test(text);
}

function isHistoricalWeekendClaim(plain) {
    if (!number.test(plain)) return false;
    if (experiment.test(plain) && !pastLogVerb.test(plain) && !ratioOrPct.test(plain)) return false;
    if (setupActionVerb.test(plain) && !pastLogVerb.test(plain) && !ratioOrPct.test(plain)) return false;
    if (modalSuggestion.test(plain) && !pastLogVerb.test(plain) && !ratioOrPct.test(plain) && !checkInHistory.test(plain)) return false;
    return pastLogVerb.test(plain) || checkInHistory.test(plain) || ratioOrPct.test(plain);
}

function isBadTimingClaim(plain) {
    if (!timing.test(plain) || uncertainty.test(plain)) return false;
    if (experiment.test(plain) && !hardPersonalOptimum.test(plain)) return false;
    return idealOrOptimal.test(plain) || personalBestEn.test(plain) || personalBestHi.test(plain) || fakeLogProof.test(plain);
}

function computeWeekendScope(snapshot, question, fullAnswer, clause, hi) {
    const habits = (snapshot?.habits || []).filter(h => !h.starterExample);
    const named = text => habits.filter(h => text && text.toLowerCase().includes(h.name.toLowerCase()));
    const inClause = named(clause);
    const inQuestion = named(question);
    const mentioned = inClause.length ? inClause : (inQuestion.length ? inQuestion : named(fullAnswer));
    const targetHabits = mentioned.length ? mentioned : habits;

    const dayScope = weekend.test(clause) ? clause : (weekend.test(question) ? question : fullAnswer);
    const rangeScope = `${clause} ${question}`;
    const satOnly = /saturday|shanivar/i.test(dayScope) && !/sunday|ravivar|weekend/i.test(dayScope);
    const sunOnly = /sunday|ravivar/i.test(dayScope) && !/saturday|shanivar|weekend/i.test(dayScope);
    const lastWeekend = /\b(?:last|previous|pichhle|pichle)\s+weekend\b/i.test(rangeScope);
    const shortRange = /\b(?:last|past|pichhle|pichle)\s+(7|14|21|28)\s+(?:days?|din)\b/i.exec(rangeScope);
    const daily = Array.isArray(snapshot?.daily) ? snapshot.daily : [];
    const windowDates = (shortRange ? daily.slice(-Number(shortRange[1])) : daily).map(d => d.date);
    const period = windowDates.filter(d => {
        const day = new Date(d + 'T12:00:00Z').getUTCDay();
        return (day === 6 && !sunOnly) || (day === 0 && !satOnly);
    });
    // Last completed Sat–Sun pair; on Sundays the current weekend is unfinished.
    const lastSunday = period.findLastIndex(d => new Date(d + 'T12:00:00Z').getUTCDay() === 0);
    const days = lastWeekend && lastSunday >= 0 ? period.slice(Math.max(0, lastSunday - 1), lastSunday + 1) : period;
    const selectedDates = new Set(days);

    const rowsFor = items => items.flatMap(h =>
        (h.recentDays || []).filter(d => selectedDates.has(d.date) && d.status !== 'not_scheduled')
    );
    const allRows = rowsFor(targetHabits);
    const scheduled = allRows.length;
    const completed = allRows.filter(d => d.status === 'completed').length;
    const missed = scheduled - completed;
    const rate = scheduled === 0 ? null : Math.round((completed / scheduled) * 100);

    const format = (label, items) => {
        const rows = rowsFor(items);
        if (!rows.length) return label + (hi ? ': koi check-in scheduled nahi tha.' : ': no check-ins were scheduled.');
        return label + ': ' + rows.filter(d => d.status === 'completed').length + '/' + rows.length +
            (hi ? ' scheduled check-ins log hue.' : ' scheduled check-ins logged.');
    };
    const range = (lastWeekend && days.length ? days[0] + ' – ' + days.at(-1)
        : windowDates.length ? windowDates[0] + ' – ' + windowDates.at(-1) : '');
    const label = satOnly ? 'Saturdays' : sunOnly ? 'Sundays' : 'Weekends';
    const header = range ? `${label} (${range}):` : `${label}:`;
    const lines = mentioned.length
        ? mentioned.map(h => format(h.name, [h]))
        : [format(hi ? 'Sabhi habits' : 'All habits', habits)];

    return {
        key: `${label}|${range}|${mentioned.map(h => h.id).join(',') || 'all'}`,
        truth: { scheduled, completed, missed, rate },
        evidenceText: header + '\n' + lines.join('\n')
    };
}

function isWeekendClaimAccurate(plain, truth) {
    let clean = plain
        .replace(/\b\d{4}-\d{2}-\d{2}\b/g, ' ')
        .replace(/\b\d{1,2}:\d{2}(?::\d{2})?\s*(?:am|pm)?\b/gi, ' ')
        .replace(/\b\d{1,2}\s*(?:am|pm|baje)\b/gi, ' ')
        .replace(/\b(?:last|past|pichhle|pichle)\s+(?:7|14|21|28)\s+(?:days?|din)\b/gi, ' ')
        .replace(/\b(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten|fifteen|twenty|thirty|forty[- ]?five|sixty)\s*(?:-\s*)?(?:minutes?|mins?|hours?|hrs?|seconds?|secs?|pages?|glasses?|cups?|steps?|km|miles?)\b/gi, ' ');

    clean = clean.replace(/\b(?:zero|one|two|three|four|five|six|seven|eight|nine|ten)\b/gi, w => WORD_NUMS.get(w.toLowerCase()) ?? w);

    const ratios = [];
    clean = clean.replace(/(\d+)\s+mein\s+se\s+(\d+)/gi, (full, totalStr, partStr, offset, src) => {
        const ctx = src.slice(Math.max(0, offset - 24), offset + full.length + 24);
        const isMissed = /\b(?:miss\w*|skip\w*|chho+t\w*)\b/i.test(ctx) && !/\b(?:logged|completed|kiye|kiya|hue)\b/i.test(ctx);
        ratios.push({ part: Number(partStr), total: Number(totalStr), missed: isMissed });
        return ' ';
    });
    clean = clean.replace(/(\d+)\s*(?:\/|out\s+of|\s+of(?:\s+the|\s+your)?)\s*(\d+)/gi, (full, partStr, totalStr, offset, src) => {
        const before = src.slice(Math.max(0, offset - 28), offset);
        const isMissed = /\b(?:miss(?:ed|ing)?|skip(?:ped|ping)?|chho+t\w*)\b/i.test(before);
        ratios.push({ part: Number(partStr), total: Number(totalStr), missed: isMissed });
        return ' ';
    });

    const pcts = [];
    clean = clean.replace(/(\d+)\s*%/g, (full, pctStr, offset, src) => {
        const before = src.slice(Math.max(0, offset - 28), offset);
        const isMissed = /\b(?:miss(?:ed|ing)?|skip(?:ped|ping)?|chho+t\w*)\b/i.test(before);
        pcts.push({ pct: Number(pctStr), missed: isMissed });
        return ' ';
    });

    for (const r of ratios) {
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
    for (const m of clean.matchAll(/\b(\d+)\s+(?:scheduled\s+)?(?:weekend\s+|saturday\s+|sunday\s+)?(?:check[- ]?ins?|completions?|days?|din)\s+(?:were\s+|was\s+)?(logged|completed|missed|skipped|kiye|hue|chho+t\w*)\b/gi)) {
        const verb = m[2].toLowerCase();
        verbCounts.push({ n: Number(m[1]), missed: verb.startsWith('miss') || verb.startsWith('skip') || verb.startsWith('chho') });
    }
    for (const c of verbCounts) {
        if (truth.scheduled === 0 && c.n > 0) return false;
        const expected = c.missed ? truth.missed : truth.completed;
        if (c.n !== expected) return false;
    }

    if (ratios.length > 0 || pcts.length > 0 || verbCounts.length > 0) {
        // Also reject any stray unverified digits in the same weekend claim clause.
        const strippedVerbs = clean
            .replace(/\b(?:logged|completed|miss(?:ed|ing)?|skip(?:ped|ping)?)\s+(?:only\s+|just\s+|about\s+)?\d+\b/gi, ' ')
            .replace(/\b\d+\s+(?:scheduled\s+)?(?:weekend\s+|saturday\s+|sunday\s+)?(?:check[- ]?ins?|completions?|days?|din)\s+(?:were\s+|was\s+)?(?:logged|completed|missed|skipped|kiye|hue|chho+t\w*)\b/gi, ' ');
        if (/\d/.test(strippedVerbs)) return false;
        return true;
    }

    const hasMissedWord = /\b(?:miss(?:ed|ing)?|skip(?:ped|ping)?|chho+t\w*)\b/i.test(clean);
    const hasCompletedWord = /\b(?:logged|completed|kiye|kiya|hue)\b/i.test(clean);
    if (/\bhalf\b/i.test(clean)) return truth.rate === 50;
    if (/\b(?:all|every|always|saare)\b/i.test(clean) && !/\bnot\s+(?:all|every)\b/i.test(clean)) {
        if (truth.scheduled === 0) return false;
        if (hasMissedWord && !hasCompletedWord) return truth.completed === 0;
        if (hasCompletedWord && !hasMissedWord) return truth.completed === truth.scheduled;
    }
    if (/\b(?:never|none|no|koi\s+nahi)\b/i.test(clean)) {
        if (hasMissedWord && !hasCompletedWord) return truth.scheduled > 0 && truth.missed === 0;
        if (hasCompletedWord || /\bno\s+(?:scheduled\s+)?check[- ]?ins?\b/i.test(clean)) return truth.completed === 0;
    }
    return false;
}

function splitSegments(text) {
    const out = [];
    for (const line of String(text || '').split(/\n+/)) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        // Split multi-sentence lines on sentence-ending punctuation followed by whitespace,
        // while keeping numbered list prefixes ("1. ") intact.
        const parts = trimmed.split(/(?<=[.!?])(?<!^\d+\.)\s+/);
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
    const hi = hinglish.test(question);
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
            weekendScope = computeWeekendScope(snapshot, question, answer, plain, hi);
            if (!isWeekendClaimAccurate(plain, weekendScope.truth)) {
                badWeekend = true;
            }
        }
        const badTiming = isBadTimingClaim(plain);
        if (badWeekend || badTiming) replaced = true;
        return { badWeekend, weekendScope, badTiming };
    });

    if (!replaced) return { answer, replaced: false };

    const timingFallback = hi
        ? 'Check-ins se tumhari ideal duration ya best time ka pata nahi chalta. Ek hi habit ko pehle subah aur phir shaam 5 minute try karo. Kaunsa slot repeat karna aasaan laga?'
        : 'Check-ins don’t measure your ideal duration or best time of day. As an experiment, try the same habit for five minutes in the morning and then in the evening. Which slot felt easier to repeat?';

    const rebuilt = [];
    for (let i = 0; i < segments.length; i++) {
        const { badWeekend, weekendScope, badTiming } = flags[i];
        // Drop a bare colon header immediately preceding a replaced weekend claim.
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
