const productionAuthDomain = 'habit-arc.vercel.app';
const firebaseConfig = {
    apiKey: 'AIzaSyCjsz72IRvCX0sb8IxfSILCkAI0915iBi8',
    // Vercel proxies Firebase's redirect helper under this same production
    // domain. Local and preview environments keep Firebase's default domain.
    authDomain: window.location.hostname === productionAuthDomain
        ? productionAuthDomain
        : 'habitarc-dfa40.firebaseapp.com',
    projectId: 'habitarc-dfa40',
    storageBucket: 'habitarc-dfa40.firebasestorage.app',
    messagingSenderId: '580827993891',
    appId: '1:580827993891:web:7523d9ec6f3535d3cede96',
    measurementId: 'G-BB8DRFSJEL'
};

function getAuthErrorMessage(error) {
    const messages = {
        'auth/email-already-in-use': 'An account already exists with this email. Try logging in instead.',
        'auth/invalid-credential': 'Email or password is incorrect. Please try again.',
        'auth/invalid-email': 'Enter a valid email address.',
        'auth/missing-password': 'Enter your password to continue.',
        'auth/weak-password': 'Use a password with at least 6 characters.',
        'auth/popup-blocked': 'Allow pop-ups for HabitArc, then try Google sign-in again.',
        'auth/popup-closed-by-user': 'Google sign-in was cancelled. Please try again.',
        'auth/redirect-cancelled-by-user': 'Google sign-in was cancelled. Please try again.',
        'auth/redirect-operation-pending': 'Google sign-in is already in progress. Please finish or cancel it first.',
        'auth/unauthorized-domain': 'This domain is not authorized for Google sign-in yet.',
        'auth/operation-not-allowed': 'This sign-in method is not enabled yet. Please contact HabitArc support.',
        'auth/network-request-failed': 'Check your internet connection and try again.',
        'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
        'auth/requires-recent-login': 'For security, please sign out and sign in once again before deleting your account.'
    };

    return messages[error?.code] || 'We could not sign you in. Please try again.';
}

const AUTH_USER_CACHE_KEY = 'habitarc_auth_user_cache';

async function importFirebaseModule(url) {
    try {
        return await import(url);
    } catch {
        await new Promise((resolve) => setTimeout(resolve, 600));
        return import(`${url}${url.includes('?') ? '&' : '?'}retry=1`);
    }
}

function readPersistedFirebaseUserFromStorage() {
    try {
        const prefix = `firebase:authUser:${firebaseConfig.apiKey}:`;
        for (let i = 0; i < localStorage.length; i += 1) {
            const key = localStorage.key(i);
            if (key && key.startsWith(prefix)) {
                const parsed = JSON.parse(localStorage.getItem(key) || 'null');
                if (parsed?.uid && parsed?.stsTokenManager?.refreshToken) {
                    return parsed;
                }
            }
        }
    } catch {
        // Storage access is optional in restricted browsing modes.
    }
    return null;
}

window.HabitArcAuthReady = (async () => {
    try {
        const [
            { initializeApp },
            {
                GoogleAuthProvider,
                browserLocalPersistence,
                browserPopupRedirectResolver,
                createUserWithEmailAndPassword,
                deleteUser,
                getAuth,
                getRedirectResult,
                indexedDBLocalPersistence,
                initializeAuth,
                onAuthStateChanged,
                signOut,
                signInAnonymously,
                signInWithEmailAndPassword,
                signInWithRedirect,
                updateProfile
            },
            {
                arrayRemove,
                collection,
                deleteDoc,
                doc,
                getDoc,
                getDocs,
                getFirestore,
                limit,
                onSnapshot,
                orderBy,
                query,
                serverTimestamp,
                setDoc,
                writeBatch
            }
        ] = await Promise.all([
            importFirebaseModule('https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js'),
            importFirebaseModule('https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js'),
            importFirebaseModule('https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js')
        ]);

        const app = initializeApp(firebaseConfig);
        // Configure browserLocalPersistence + indexedDBLocalPersistence upfront via
        // initializeAuth instead of calling getAuth() + setPersistence() on every load,
        // which caused cross-tab and rapid-refresh persistence migration logouts.
        let auth;
        if (typeof initializeAuth === 'function') {
            try {
                const persistence = [browserLocalPersistence, indexedDBLocalPersistence].filter(Boolean);
                auth = initializeAuth(app, {
                    ...(persistence.length ? { persistence } : {}),
                    ...(browserPopupRedirectResolver ? { popupRedirectResolver: browserPopupRedirectResolver } : {})
                });
            } catch {
                auth = getAuth(app);
            }
        } else {
            auth = getAuth(app);
        }
        const firestore = getFirestore(app);
        // Do not load Storage on app startup: it is optional and can require billing.
        let storagePromise = null;
        function storageClient() {
            if (!storagePromise) storagePromise = importFirebaseModule('https://www.gstatic.com/firebasejs/12.16.0/firebase-storage.js')
                .then(api => ({ api, storage: api.getStorage(app) }))
                .catch(error => { storagePromise = null; throw error; });
            return storagePromise;
        }
        const googleProvider = new GoogleAuthProvider();
        googleProvider.setCustomParameters({ prompt: 'select_account' });

        // Lazily evaluate redirect result only when requested (e.g. Onboarding Google handoff)
        // so normal refreshes on Dashboard/Habits never trigger redundant redirect state checks.
        let googleRedirectResult = null;
        function ensureGoogleRedirectResult() {
            if (!googleRedirectResult) {
                const req = browserPopupRedirectResolver
                    ? getRedirectResult(auth, browserPopupRedirectResolver)
                    : getRedirectResult(auth);
                googleRedirectResult = req
                    .then((result) => ({ user: result?.user || null, error: null }))
                    .catch((error) => ({ user: null, error }));
            }
            return googleRedirectResult;
        }

        let currentUser = null;
        let explicitSignOut = false;
        let authReadySettled = false;
        let initialAuthStateResolved = false;
        let resolveInitialAuthState;
        let pendingNullTimer = null;
        const authStateListeners = new Set();
        const initialAuthState = new Promise((resolve) => {
            resolveInitialAuthState = resolve;
        });

        function toPublicUser(user) {
            if (!user) return null;
            return {
                uid: user.uid,
                displayName: user.displayName || '',
                email: user.email || '',
                photoURL: user.photoURL || '',
                isAnonymous: Boolean(user.isAnonymous)
            };
        }

        function cloneData(data) {
            return JSON.parse(JSON.stringify(data || {}));
        }

        function userDocument(user) {
            return doc(firestore, 'users', user.uid);
        }

        function habitsCollection(user) {
            return collection(userDocument(user), 'habits');
        }

        function completionHistoryCollection(user) {
            return collection(userDocument(user), 'habitCompletions');
        }

        function tasksCollection(user) {
            return collection(userDocument(user), 'tasks');
        }
        function notesCollection(user) {
            return collection(userDocument(user), 'notes');
        }
        function focusCollection(user) {
            return collection(userDocument(user), 'focusSessions');
        }
        async function noteMediaRef(user, noteId, kind) {
            if (!noteId || typeof noteId !== 'string' || noteId.includes('/')) {
                throw new Error('Invalid note ID.');
            }
            if (kind !== 'photo' && kind !== 'audio') throw new Error('Invalid note media type.');
            const { api, storage } = await storageClient();
            return { api, target: api.ref(storage, `users/${user.uid}/notes/${noteId}/${kind}`) };
        }
        function plainNote(docData, fallbackId) {
            const { _updatedAt, ...note } = docData || {};
            return {
                id: note.id || fallbackId,
                title: typeof note.title === 'string' ? note.title : '',
                body: typeof note.body === 'string' ? note.body : '',
                date: typeof note.date === 'string' ? note.date : '',
                pinned: Boolean(note.pinned),
                color: typeof note.color === 'string' ? note.color : 'lavender',
                createdAt: note.createdAt || '',
                updatedAt: note.updatedAt || '',
                deleted: Boolean(note.deleted),
                hasPhoto: Boolean(note.hasPhoto),
                hasAudio: Boolean(note.hasAudio)
            };
        }
        const NOTE_CLOUD_BODY_MAX = 150000; // keep in sync with firestore.rules (users/{uid}/notes body)
        async function saveNoteCloud(note, user = currentUser) {
            if (!user) throw new Error('Sign in to sync notes.');
            if (!note?.id || typeof note.title !== 'string') throw new Error('Invalid note.');
            let mediaError = null;
            let hasPhoto = Boolean(note.cloudHasPhoto);
            let hasAudio = Boolean(note.cloudHasAudio);
            if (note.photo && !note.cloudHasPhoto) {
                if (note.photo.size > 5 * 1024 * 1024 || !note.photo.type.startsWith('image/')) throw new Error('Photo must be an image under 5 MB.');
                try {
                    const { api, target } = await noteMediaRef(user, note.id, 'photo');
                    await api.uploadBytes(target, note.photo, { contentType: note.photo.type });
                    hasPhoto = true;
                } catch (error) { mediaError = error; }
            }
            if (note.audio && !note.cloudHasAudio) {
                if (note.audio.size > 8 * 1024 * 1024 || !note.audio.type.startsWith('audio/')) throw new Error('Audio must be under 8 MB.');
                try {
                    const { api, target } = await noteMediaRef(user, note.id, 'audio');
                    await api.uploadBytes(target, note.audio, { contentType: note.audio.type });
                    hasAudio = true;
                } catch (error) { mediaError = error; }
            }
            const data = plainNote({
                ...note, deleted: false, hasPhoto, hasAudio
            }, note.id);
            if (new TextEncoder().encode(data.body).length > NOTE_CLOUD_BODY_MAX) {
                // Never upload a silently truncated copy: the full note stays on this device.
                throw Object.assign(new Error('Note is too long for cloud backup.'), { code: 'notes/too-large' });
            }
            const batch = writeBatch(firestore);
            batch.set(doc(notesCollection(user), note.id), {
                ...data, _updatedAt: serverTimestamp()
            });
            await batch.commit();
            if (mediaError) {
                // The text metadata has synced; keep the local media retry pending.
                throw Object.assign(new Error('Media upload unavailable; text backed up.'), {
                    code: mediaError.code || 'storage/unavailable',
                });
            }
        }
        async function deleteNoteCloud(noteId, updatedAt, user = currentUser) {
            if (!user) throw new Error('Sign in to sync notes.');
            const batch = writeBatch(firestore);
            batch.set(doc(notesCollection(user), noteId), {
                id: noteId, title: '', body: '', date: '', pinned: false, color: 'lavender',
                createdAt: updatedAt, updatedAt, deleted: true, hasPhoto: false, hasAudio: false,
                _updatedAt: serverTimestamp()
            });
            await batch.commit();
            // Metadata tombstone is authoritative even when media cleanup is blocked.
            await Promise.allSettled(['photo', 'audio'].map(async kind => {
                const { api, target } = await noteMediaRef(user, noteId, kind);
                return api.deleteObject(target);
            }));
        }
        async function getNoteMedia(noteId, kind, user = currentUser) {
            if (!user) throw new Error('Sign in to download media.');
            const { api, target } = await noteMediaRef(user, noteId, kind);
            return api.getBlob(target, kind === 'photo' ? 5 * 1024 * 1024 : 8 * 1024 * 1024);
        }
        function subscribeNotes(onChange, onError, user = currentUser) {
            if (!user) return () => {};
            return onSnapshot(notesCollection(user), snapshot => {
                onChange(snapshot.docs.map(entry => plainNote(entry.data(), entry.id)), {
                    fromCache: snapshot.metadata.fromCache
                });
            }, onError);
        }
        async function saveFocusSession(record, user = currentUser) {
            if (!user) throw new Error('Sign in to sync focus history.');
            if (!record?.id || !record?.date || !Number.isFinite(record.minutes)) throw new Error('Invalid focus session.');
            const batch = writeBatch(firestore);
            batch.set(doc(focusCollection(user), record.id), {
                id: String(record.id), date: record.date, minutes: record.minutes,
                taskId: record.taskId || '', completedAt: record.completedAt,
                _updatedAt: serverTimestamp()
            });
            await batch.commit();
        }
        function subscribeFocusSessions(onChange, onError, user = currentUser) {
            if (!user) return () => {};
            return onSnapshot(focusCollection(user), snapshot => {
                onChange(snapshot.docs.map(entry => {
                    const { _updatedAt, ...value } = entry.data();
                    return { ...value, id: entry.id };
                }), { fromCache: snapshot.metadata.fromCache });
            }, onError);
        }

        function stripCloudTask(task, fallbackId) {
            const { _updatedAt, ...plain } = task || {};
            return { ...cloneData(plain), id: plain.id || fallbackId };
        }

        async function saveTask(task, user = currentUser) {
            if (!user) throw new Error('Sign in to sync tasks.');
            if (!task || typeof task.id !== 'string' || !task.id) {
                throw new Error('A task ID is required.');
            }
            const batch = writeBatch(firestore);
            batch.set(doc(tasksCollection(user), task.id), {
                ...stripCloudTask(task, task.id),
                _updatedAt: serverTimestamp()
            });
            await batch.commit();
        }

        async function deleteTask(taskId, user = currentUser) {
            if (!user) throw new Error('Sign in to sync tasks.');
            if (!taskId || typeof taskId !== 'string') throw new Error('A task ID is required.');
            const batch = writeBatch(firestore);
            batch.delete(doc(tasksCollection(user), taskId));
            await batch.commit();
        }

        function subscribeTasks(onChange, onError, user = currentUser) {
            if (!user) return () => {};
            return onSnapshot(tasksCollection(user), (snapshot) => {
                const tasks = snapshot.docs.map((entry) => stripCloudTask(entry.data(), entry.id));
                onChange(tasks, { fromCache: snapshot.metadata.fromCache });
            }, onError);
        }

        function stripCloudMetadata(habit, fallbackId) {
            const { _updatedAt, ...plainHabit } = habit || {};
            return {
                ...cloneData(plainHabit),
                id: plainHabit?.id || fallbackId
            };
        }

        function stripCloudCompletionHistory(record) {
            const { _updatedAt, ...plainRecord } = record || {};
            const habitId = typeof plainRecord?.habitId === 'string' ? plainRecord.habitId : '';
            const date = typeof plainRecord?.date === 'string' ? plainRecord.date : '';
            if (!habitId || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;

            const status = plainRecord.status === 'completed' ? 'completed' : 'not_completed';
            const completedAt = status === 'completed' && typeof plainRecord.completedAt === 'string'
                ? plainRecord.completedAt
                : null;
            const updatedAt = typeof plainRecord.updatedAt === 'string' && plainRecord.updatedAt
                ? plainRecord.updatedAt
                : completedAt || `${date}T12:00:00.000Z`;

            return {
                id: `${habitId}_${date}`,
                habitId,
                date,
                status,
                completedAt,
                updatedAt
            };
        }

        function completionHistoryFromSnapshot(snapshot) {
            return snapshot.docs.reduce((history, completionSnapshot) => {
                const record = stripCloudCompletionHistory(completionSnapshot.data());
                if (record) history[record.id] = record;
                return history;
            }, {});
        }

        function notifyAuthState(user) {
            authStateListeners.forEach((listener) => {
                try {
                    listener(user);
                } catch (error) {
                    console.error('HabitArc: auth state listener failed.', error);
                }
            });
        }

        function commitResolvedAuthState(user) {
            if (pendingNullTimer) {
                clearTimeout(pendingNullTimer);
                pendingNullTimer = null;
            }
            currentUser = user || null;

            try {
                if (currentUser) {
                    explicitSignOut = false;
                    localStorage.setItem('habitarc_active_uid', currentUser.uid);
                    localStorage.setItem(AUTH_USER_CACHE_KEY, JSON.stringify(toPublicUser(currentUser)));
                } else {
                    localStorage.removeItem('habitarc_active_uid');
                    localStorage.removeItem(AUTH_USER_CACHE_KEY);
                }
            } catch {
                // The app still works when browser storage is unavailable.
            }

            if (!initialAuthStateResolved) {
                initialAuthStateResolved = true;
                resolveInitialAuthState(currentUser);
            }

            notifyAuthState(currentUser);
            window.dispatchEvent(new CustomEvent('habitarc-auth-state-changed', {
                detail: { user: toPublicUser(currentUser) }
            }));
        }

        onAuthStateChanged(auth, (user) => {
            if (user) {
                commitResolvedAuthState(user);
                return;
            }

            // Ignore pre-hydration null emissions until auth.authStateReady() settles.
            if (!authReadySettled && !explicitSignOut) {
                return;
            }

            if (explicitSignOut) {
                commitResolvedAuthState(null);
                return;
            }

            // Protect offline launches & transient cross-tab storage blips from false logouts.
            const persisted = readPersistedFirebaseUserFromStorage();
            if (typeof navigator !== 'undefined' && navigator.onLine === false && persisted?.uid) {
                if (!initialAuthStateResolved) {
                    initialAuthStateResolved = true;
                    resolveInitialAuthState(currentUser);
                }
                return;
            }

            if (pendingNullTimer) clearTimeout(pendingNullTimer);
            pendingNullTimer = setTimeout(() => {
                pendingNullTimer = null;
                if (auth.currentUser) {
                    commitResolvedAuthState(auth.currentUser);
                    return;
                }
                const stillPersisted = readPersistedFirebaseUserFromStorage();
                if (!explicitSignOut && stillPersisted?.uid && typeof navigator !== 'undefined' && navigator.onLine === false) {
                    return;
                }
                commitResolvedAuthState(null);
            }, persisted?.uid ? 320 : 0);
        });

        if (typeof auth.authStateReady === 'function') {
            await auth.authStateReady().catch(() => {});
        }
        authReadySettled = true;
        if (auth.currentUser) {
            commitResolvedAuthState(auth.currentUser);
        } else if (!initialAuthStateResolved) {
            const persistedOnBoot = readPersistedFirebaseUserFromStorage();
            if (!explicitSignOut && typeof navigator !== 'undefined' && navigator.onLine === false && persistedOnBoot?.uid) {
                initialAuthStateResolved = true;
                resolveInitialAuthState(null);
            } else {
                commitResolvedAuthState(null);
            }
        }

        async function loadUserData(user = currentUser) {
            if (!user) {
                throw Object.assign(new Error('No signed-in user.'), { code: 'auth/no-current-user' });
            }

            const [profileSnapshot, habitsSnapshot, completionHistorySnapshot] = await Promise.all([
                getDoc(userDocument(user)),
                getDocs(habitsCollection(user)),
                getDocs(completionHistoryCollection(user))
            ]);
            const profileData = profileSnapshot.exists() ? profileSnapshot.data() : {};
            const habits = habitsSnapshot.docs.map((habitSnapshot) =>
                stripCloudMetadata(habitSnapshot.data(), habitSnapshot.id)
            );
            const completionHistory = completionHistoryFromSnapshot(completionHistorySnapshot);

            return {
                exists: profileSnapshot.exists() || habits.length > 0 || Object.keys(completionHistory).length > 0,
                profile: cloneData(profileData.profile || {}),
                data: {
                    habits,
                    completionHistory,
                    settings: cloneData(profileData.settings || {}),
                    onboardingComplete: Boolean(profileData.onboardingComplete)
                }
            };
        }

        async function saveUserData(data, user = currentUser) {
            if (!user) {
                throw Object.assign(new Error('No signed-in user.'), { code: 'auth/no-current-user' });
            }

            const safeData = cloneData(data);
            const safeHabits = Array.isArray(safeData.habits) ? safeData.habits : [];
            const userRef = userDocument(user);
            const existingHabits = await getDocs(habitsCollection(user));
            const incomingHabitIds = new Set();
            const batch = writeBatch(firestore);

            batch.set(userRef, {
                schemaVersion: 2,
                profile: toPublicUser(user),
                settings: safeData.settings || {},
                onboardingComplete: Boolean(safeData.onboardingComplete),
                updatedAt: serverTimestamp()
            }, { merge: true });

            safeHabits.forEach((habit) => {
                if (!habit?.id) return;
                incomingHabitIds.add(habit.id);
                batch.set(doc(userRef, 'habits', habit.id), {
                    ...stripCloudMetadata(habit, habit.id),
                    _updatedAt: serverTimestamp()
                });
            });

            existingHabits.docs.forEach((habitSnapshot) => {
                if (!incomingHabitIds.has(habitSnapshot.id)) {
                    batch.delete(habitSnapshot.ref);
                }
            });

            await batch.commit();
        }

        function sanitizeCloudArcChats(rawChats) {
            if (!Array.isArray(rawChats)) return [];
            const live = [];
            const tombstones = [];
            const seen = new Set();
            for (const raw of rawChats) {
                if (!raw || typeof raw !== 'object') continue;
                const id = typeof raw.id === 'string' && /^[a-zA-Z0-9_-]{3,48}$/.test(raw.id) ? raw.id : '';
                if (!id || seen.has(id)) continue;
                seen.add(id);
                const updatedAt = Number.isFinite(raw.updatedAt) && raw.updatedAt > 0 ? Math.trunc(raw.updatedAt) : Date.now();
                const createdAt = Number.isFinite(raw.createdAt) && raw.createdAt > 0 ? Math.min(Math.trunc(raw.createdAt), updatedAt) : updatedAt;
                if (raw.deleted === true) {
                    tombstones.push({ id, deleted: true, createdAt, updatedAt, turns: [] });
                    continue;
                }
                const turns = (Array.isArray(raw.turns) ? raw.turns : [])
                    .map(t => (t && typeof t.question === 'string' && typeof t.answer === 'string'
                        ? {
                            question: t.question.trim().slice(0, 600),
                            answer: t.answer.trim().slice(0, 3000),
                            timestamp: Number.isFinite(t.timestamp) && t.timestamp > 0 ? Math.trunc(t.timestamp) : updatedAt,
                        }
                        : null))
                    .filter(t => t && t.question && t.answer)
                    .slice(-12);
                if (!turns.length) continue;
                live.push({
                    id,
                    title: typeof raw.title === 'string' && raw.title.trim() ? raw.title.trim().slice(0, 60) : turns[0].question.slice(0, 58),
                    customTitle: Boolean(raw.customTitle && typeof raw.title === 'string' && raw.title.trim()),
                    pinned: Boolean(raw.pinned),
                    createdAt,
                    updatedAt,
                    deleted: false,
                    turns,
                    lastEvidence: typeof raw.lastEvidence === 'string' ? raw.lastEvidence.slice(0, 300) : '',
                    lastVerifiedSnapshot: raw.lastVerifiedSnapshot && typeof raw.lastVerifiedSnapshot === 'object' ? cloneData(raw.lastVerifiedSnapshot) : null,
                    lastCasualGreeting: Boolean(raw.lastCasualGreeting),
                    lastAction: raw.lastAction && typeof raw.lastAction === 'object' ? cloneData(raw.lastAction) : null,
                    lastActionApplied: Boolean(raw.lastActionApplied),
                    lastActionAutoCreated: Boolean(raw.lastActionAutoCreated),
                });
            }
            live.sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || b.updatedAt - a.updatedAt);
            tombstones.sort((a, b) => b.updatedAt - a.updatedAt);
            return [...live.slice(0, 15), ...tombstones.slice(0, 30)];
        }

        function sanitizeCloudActiveChatId(rawId) {
            return typeof rawId === 'string' && /^[a-zA-Z0-9_-]{3,48}$/.test(rawId) ? rawId : '';
        }

        async function loadArcChats(user = currentUser) {
            if (!user) throw new Error('Sign in to sync AI chats.');
            const snap = await getDoc(userDocument(user));
            const data = snap.exists() ? snap.data() : {};
            return {
                chats: sanitizeCloudArcChats(data?.arcChats),
                activeChatId: sanitizeCloudActiveChatId(data?.arcActiveChatId),
                activeChatUpdatedAt: Number.isFinite(data?.arcActiveChatUpdatedAt) && data.arcActiveChatUpdatedAt > 0
                    ? Math.trunc(data.arcActiveChatUpdatedAt)
                    : 0,
            };
        }

        async function saveArcChats(payload, user = currentUser) {
            if (!user) throw new Error('Sign in to sync AI chats.');
            const rawChats = Array.isArray(payload) ? payload : payload?.chats;
            const safeChats = sanitizeCloudArcChats(rawChats);
            const fields = {
                arcChats: safeChats,
                arcChatsUpdatedAt: serverTimestamp()
            };
            if (!Array.isArray(payload) && payload && 'activeChatId' in payload) {
                fields.arcActiveChatId = sanitizeCloudActiveChatId(payload.activeChatId);
                fields.arcActiveChatUpdatedAt = Number.isFinite(payload.activeChatUpdatedAt) && payload.activeChatUpdatedAt > 0
                    ? Math.trunc(payload.activeChatUpdatedAt)
                    : Date.now();
            }
            const batch = writeBatch(firestore);
            batch.set(userDocument(user), fields, { merge: true });
            await batch.commit();
            return {
                chats: safeChats,
                activeChatId: fields.arcActiveChatId ?? '',
                activeChatUpdatedAt: fields.arcActiveChatUpdatedAt ?? 0,
            };
        }

        function subscribeArcChats(onChange, onError, user = currentUser) {
            if (!user) return () => {};
            return onSnapshot(userDocument(user), (snapshot) => {
                const data = snapshot.exists() ? snapshot.data() : {};
                onChange({
                    chats: sanitizeCloudArcChats(data?.arcChats),
                    activeChatId: sanitizeCloudActiveChatId(data?.arcActiveChatId),
                    activeChatUpdatedAt: Number.isFinite(data?.arcActiveChatUpdatedAt) && data.arcActiveChatUpdatedAt > 0
                        ? Math.trunc(data.arcActiveChatUpdatedAt)
                        : 0,
                }, {
                    fromCache: snapshot.metadata.fromCache
                });
            }, onError);
        }

        async function saveCompletionHistory({ upserts = [], deletions = [] } = {}, user = currentUser) {
            if (!user) {
                throw Object.assign(new Error('No signed-in user.'), { code: 'auth/no-current-user' });
            }

            const upsertsById = new Map();
            (Array.isArray(upserts) ? upserts : []).forEach((rawRecord) => {
                const record = stripCloudCompletionHistory(rawRecord);
                if (record) upsertsById.set(record.id, record);
            });
            const deletionIds = [...new Set(Array.isArray(deletions) ? deletions : [])]
                .filter((recordId) => typeof recordId === 'string' && !upsertsById.has(recordId));
            const operations = [
                ...[...upsertsById.values()].map((record) => ({ type: 'upsert', record })),
                ...deletionIds.map((recordId) => ({ type: 'delete', recordId }))
            ];

            // Firestore permits at most 500 writes per batch. A user can own
            // years of daily history, so migrations are committed in chunks.
            const batchSize = 450;
            for (let index = 0; index < operations.length; index += batchSize) {
                const batch = writeBatch(firestore);
                operations.slice(index, index + batchSize).forEach((operation) => {
                    if (operation.type === 'delete') {
                        batch.delete(doc(userDocument(user), 'habitCompletions', operation.recordId));
                        return;
                    }

                    batch.set(
                        doc(userDocument(user), 'habitCompletions', operation.record.id),
                        {
                            ...operation.record,
                            _updatedAt: serverTimestamp()
                        },
                        { merge: true }
                    );
                });
                await batch.commit();
            }
        }

        function subscribeToUserData(onChange, onError, user = currentUser) {
            if (!user) return () => {};

            let profileSnapshotData = null;
            let habitsSnapshotData = null;
            let completionHistorySnapshotData = null;

            function emitIfReady() {
                if (
                    profileSnapshotData === null ||
                    habitsSnapshotData === null ||
                    completionHistorySnapshotData === null
                ) return;

                const profileData = profileSnapshotData.exists()
                    ? profileSnapshotData.data()
                    : {};
                const habits = habitsSnapshotData.docs.map((habitSnapshot) =>
                    stripCloudMetadata(habitSnapshot.data(), habitSnapshot.id)
                );
                const completionHistory = completionHistoryFromSnapshot(completionHistorySnapshotData);

                onChange({
                    exists: profileSnapshotData.exists() || habits.length > 0 || Object.keys(completionHistory).length > 0,
                    profile: cloneData(profileData.profile || {}),
                    data: {
                        habits,
                        completionHistory,
                        settings: cloneData(profileData.settings || {}),
                        onboardingComplete: Boolean(profileData.onboardingComplete)
                    }
                });
            }

            const unsubscribeProfile = onSnapshot(
                userDocument(user),
                (snapshot) => {
                    profileSnapshotData = snapshot;
                    emitIfReady();
                },
                onError
            );
            const unsubscribeHabits = onSnapshot(
                habitsCollection(user),
                (snapshot) => {
                    habitsSnapshotData = snapshot;
                    emitIfReady();
                },
                onError
            );
            const unsubscribeCompletionHistory = onSnapshot(
                completionHistoryCollection(user),
                (snapshot) => {
                    completionHistorySnapshotData = snapshot;
                    emitIfReady();
                },
                onError
            );

            return () => {
                unsubscribeProfile();
                unsubscribeHabits();
                unsubscribeCompletionHistory();
            };
        }

        const authClient = Object.freeze({
            getAuthErrorMessage,
            getCurrentUser() {
                return currentUser;
            },
            getPublicUser() {
                return toPublicUser(currentUser);
            },
            async getIdToken(forceRefresh = false) {
                if (!currentUser) {
                    throw Object.assign(new Error('No signed-in user.'), { code: 'auth/no-current-user' });
                }
                return currentUser.getIdToken(forceRefresh);
            },
            async waitForInitialAuthState() {
                await initialAuthState;
                return currentUser;
            },
            subscribe(listener) {
                authStateListeners.add(listener);
                if (initialAuthStateResolved) {
                    queueMicrotask(() => listener(currentUser));
                }
                return () => authStateListeners.delete(listener);
            },
            async registerWithEmail({ email, password, displayName }) {
                const result = await createUserWithEmailAndPassword(auth, email, password);

                if (displayName) {
                    await updateProfile(result.user, { displayName });
                }

                return result.user;
            },
            async signInAsGuest() {
                const result = await signInAnonymously(auth);
                return result.user;
            },
            async signInWithEmail({ email, password }) {
                const result = await signInWithEmailAndPassword(auth, email, password);
                return result.user;
            },
            async getGoogleRedirectResult() {
                return ensureGoogleRedirectResult();
            },
            async startGoogleRedirect() {
                if (browserPopupRedirectResolver) {
                    await signInWithRedirect(auth, googleProvider, browserPopupRedirectResolver);
                } else {
                    await signInWithRedirect(auth, googleProvider);
                }
            },
            async signOut() {
                explicitSignOut = true;
                try {
                    localStorage.removeItem('habitarc_active_uid');
                    localStorage.removeItem(AUTH_USER_CACHE_KEY);
                } catch {}
                await signOut(auth);
            },
            loadUserData,
            saveUserData,
            saveCompletionHistory,
            subscribeToUserData,
            saveTask,
            deleteTask,
            subscribeTasks,
            saveNoteCloud,
            deleteNoteCloud,
            getNoteMedia,
            subscribeNotes,
            saveFocusSession,
            subscribeFocusSessions,
            loadArcChats,
            saveArcChats,
            subscribeArcChats,
            async syncLeagueAction(action = 'sync', payload = {}, user = currentUser) {
                if (!user) throw Object.assign(new Error('Sign in to sync League.'), { code: 'auth/no-current-user' });
                const uid = user.uid;
                const membersCol = collection(firestore, 'leagueMembers');
                const roomsCol = collection(firestore, 'leagueRooms');
                const memberRef = doc(membersCol, uid);
                const cleanCode = (v) => String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
                const cleanText = (v, max, fb) => (String(v || '').replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, max) || fb);

                if (action === 'leave-league') {
                    const snap = await getDoc(memberRef);
                    const prevCode = snap.exists() ? cleanCode(snap.data()?.squadCode) : '';
                    if (/^[A-Z0-9]{6}$/.test(prevCode)) {
                        await setDoc(doc(roomsCol, prevCode), {
                            memberUids: arrayRemove(uid),
                            updatedAt: new Date().toISOString(),
                            _updatedAt: serverTimestamp()
                        }, { merge: true }).catch(() => {});
                    }
                    await deleteDoc(memberRef);
                    return { globalMembers: [], squadMembers: [], squad: null };
                }

                let squadCode = cleanCode(payload.squadCode ?? payload.member?.squadCode);
                let squadInfo = null;
                const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

                if (action === 'create-squad') {
                    const squadName = cleanText(payload.squadName, 28, 'Habit Squad');
                    let generated = '';
                    for (let i = 0; i < 6; i += 1) {
                        let cand = '';
                        for (let k = 0; k < 6; k += 1) cand += alphabet[Math.floor(Math.random() * alphabet.length)];
                        const existing = await getDoc(doc(roomsCol, cand));
                        if (!existing.exists()) { generated = cand; break; }
                    }
                    if (!generated) throw new Error('Could not generate a unique squad code.');
                    squadCode = generated;
                    await setDoc(doc(roomsCol, squadCode), {
                        code: squadCode,
                        name: squadName,
                        createdBy: uid,
                        memberUids: [uid],
                        updatedAt: new Date().toISOString(),
                        _updatedAt: serverTimestamp()
                    });
                    squadInfo = { code: squadCode, name: squadName, memberCount: 1 };
                } else if (action === 'join-squad') {
                    const code = cleanCode(payload.code || payload.squadCode);
                    if (!/^[A-Z0-9]{6}$/.test(code)) throw new Error('Enter a valid 6-character squad invite code.');
                    const roomRef = doc(roomsCol, code);
                    const roomSnap = await getDoc(roomRef);
                    if (!roomSnap.exists()) throw new Error(`No squad found with code ${code}.`);
                    const roomData = roomSnap.data() || {};
                    const uids = Array.isArray(roomData.memberUids) ? roomData.memberUids : [];
                    if (!uids.includes(uid) && uids.length >= 30) throw new Error('This squad is full (30 members max).');
                    await setDoc(roomRef, {
                        code,
                        name: cleanText(roomData.name, 28, 'Habit Squad'),
                        createdBy: String(roomData.createdBy || uid),
                        memberUids: Array.from(new Set([...uids, uid])).slice(0, 30),
                        updatedAt: new Date().toISOString(),
                        _updatedAt: serverTimestamp()
                    });
                    squadCode = code;
                    squadInfo = { code, name: cleanText(roomData.name, 28, 'Habit Squad'), memberCount: new Set([...uids, uid]).size };
                } else if (action === 'leave-squad') {
                    const prevCode = cleanCode(payload.code || payload.squadCode || payload.member?.squadCode);
                    if (/^[A-Z0-9]{6}$/.test(prevCode)) {
                        const roomRef = doc(roomsCol, prevCode);
                        const roomSnap = await getDoc(roomRef);
                        if (roomSnap.exists()) {
                            const rd = roomSnap.data() || {};
                            const nextUids = (Array.isArray(rd.memberUids) ? rd.memberUids : []).filter((id) => id !== uid);
                            await setDoc(roomRef, {
                                code: prevCode,
                                name: cleanText(rd.name, 28, 'Habit Squad'),
                                createdBy: String(rd.createdBy || uid),
                                memberUids: nextUids,
                                updatedAt: new Date().toISOString(),
                                _updatedAt: serverTimestamp()
                            });
                        }
                    }
                    squadCode = '';
                }

                const rawMember = payload.member || {};
                const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.floor(Number(v) || 0)));
                const memberRecord = {
                    uid,
                    name: cleanText(rawMember.name, 20, 'Arc Runner'),
                    tone: clamp(rawMember.tone, 0, 7),
                    weekly: clamp(rawMember.weekly, 0, 50000),
                    allTime: clamp(rawMember.allTime, 0, 500000),
                    streak: clamp(rawMember.streak, 0, 3650),
                    clearDays: clamp(rawMember.clearDays, 0, 3650),
                    squadCode: /^[A-Z0-9]{6}$/.test(squadCode) ? squadCode : '',
                    updatedAt: new Date().toISOString()
                };
                await setDoc(memberRef, { ...memberRecord, _updatedAt: serverTimestamp() });

                const [weeklySnap, allTimeSnap] = await Promise.all([
                    getDocs(query(membersCol, orderBy('weekly', 'desc'), limit(50))),
                    getDocs(query(membersCol, orderBy('allTime', 'desc'), limit(50)))
                ]);
                const globalMap = new Map();
                for (const snap of [weeklySnap, allTimeSnap]) {
                    snap.docs.forEach((d) => {
                        const { _updatedAt, ...plain } = d.data() || {};
                        globalMap.set(d.id, { ...plain, uid: d.id });
                    });
                }
                globalMap.set(uid, memberRecord);

                let squadMembers = [];
                if (/^[A-Z0-9]{6}$/.test(memberRecord.squadCode)) {
                    const roomSnap = await getDoc(doc(roomsCol, memberRecord.squadCode));
                    if (roomSnap.exists()) {
                        const rd = roomSnap.data() || {};
                        const uids = Array.from(new Set([...(Array.isArray(rd.memberUids) ? rd.memberUids : []), uid])).slice(0, 30);
                        const docs = await Promise.all(uids.map((id) => getDoc(doc(membersCol, String(id)))));
                        squadMembers = docs.filter((d) => d.exists()).map((d) => {
                            const { _updatedAt, ...plain } = d.data() || {};
                            return { ...plain, uid: d.id };
                        });
                        squadInfo = {
                            code: memberRecord.squadCode,
                            name: cleanText(rd.name, 28, 'Habit Squad'),
                            memberCount: squadMembers.length
                        };
                    }
                }

                return {
                    globalMembers: Array.from(globalMap.values()),
                    squadMembers,
                    squad: squadInfo
                };
            },
            async deleteAccountAndCloudData(user = auth.currentUser || currentUser) {
                if (!user?.uid) {
                    throw new Error('Sign in to delete your account.');
                }
                const uid = user.uid;
                let serverMode = '';

                if (!user.isAnonymous) {
                    try {
                        const idToken = await user.getIdToken(true);
                        const request = window.HabitArc?.requestApi || fetch;
                        const response = await request('/api/account-delete', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                Authorization: `Bearer ${idToken}`
                            },
                            body: JSON.stringify({ confirm: 'DELETE', deleteAuthOnServer: false })
                        });
                        const payload = await response.json().catch(() => null);
                        if (response.ok && payload?.ok) {
                            serverMode = String(payload.mode || '');
                        }
                    } catch { /* Proceed with direct authenticated SDK cleanup below */ }
                }

                if (serverMode !== 'admin') {
                    // Best-effort League & Squad removal
                    try {
                        const memberRef = doc(collection(firestore, 'leagueMembers'), uid);
                        const memberSnap = await getDoc(memberRef);
                        if (memberSnap.exists()) {
                            const prevCode = String(memberSnap.data()?.squadCode || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
                            if (/^[A-Z0-9]{6}$/.test(prevCode)) {
                                const roomRef = doc(collection(firestore, 'leagueRooms'), prevCode);
                                const roomSnap = await getDoc(roomRef);
                                if (roomSnap.exists()) {
                                    const rd = roomSnap.data() || {};
                                    const nextUids = (Array.isArray(rd.memberUids) ? rd.memberUids : []).filter((id) => id !== uid);
                                    await setDoc(roomRef, { ...rd, memberUids: nextUids, updatedAt: new Date().toISOString() }, { merge: true });
                                }
                            }
                            await deleteDoc(memberRef).catch(() => {});
                        }
                    } catch { /* Optional league membership */ }

                    // Best-effort Note media cleanup
                    try {
                        const notesSnap = await getDocs(notesCollection(user));
                        for (const docSnap of notesSnap.docs) {
                            const nd = docSnap.data() || {};
                            if (nd.hasPhoto) {
                                try {
                                    const { api, target } = await noteMediaRef(user, docSnap.id, 'photo');
                                    await api.deleteObject(target);
                                } catch {}
                            }
                            if (nd.hasAudio) {
                                try {
                                    const { api, target } = await noteMediaRef(user, docSnap.id, 'audio');
                                    await api.deleteObject(target);
                                } catch {}
                            }
                        }
                    } catch { /* Storage media optional */ }

                    // Delete user subcollections and user root document
                    const subCols = [
                        habitsCollection(user),
                        completionHistoryCollection(user),
                        tasksCollection(user),
                        notesCollection(user),
                        focusCollection(user),
                        collection(userDocument(user), 'pushDevices')
                    ];
                    for (const colRef of subCols) {
                        try {
                            const snap = await getDocs(colRef);
                            if (!snap.empty) {
                                const batch = writeBatch(firestore);
                                snap.docs.forEach((d) => batch.delete(d.ref));
                                await batch.commit();
                            }
                        } catch { /* Continue deleting remaining collections */ }
                    }
                    try {
                        await deleteDoc(userDocument(user));
                    } catch { /* Root user doc may not exist yet */ }

                    // Finally delete Firebase Auth identity
                    explicitSignOut = true;
                    try {
                        localStorage.removeItem('habitarc_active_uid');
                        localStorage.removeItem(AUTH_USER_CACHE_KEY);
                    } catch {}
                    const liveAuthUser = auth.currentUser || user;
                    if (liveAuthUser) {
                        try {
                            await deleteUser(liveAuthUser);
                        } catch (error) {
                            if (error?.code === 'auth/requires-recent-login') {
                                explicitSignOut = false;
                                const recentErr = new Error(getAuthErrorMessage(error));
                                recentErr.code = 'auth/requires-recent-login';
                                throw recentErr;
                            }
                            throw error;
                        }
                    }
                } else {
                    explicitSignOut = true;
                    try {
                        localStorage.removeItem('habitarc_active_uid');
                        localStorage.removeItem(AUTH_USER_CACHE_KEY);
                    } catch {}
                    try { await signOut(auth); } catch {}
                }

                return { deleted: true, uid };
            }
        });

        window.HabitArcAuth = authClient;
        window.dispatchEvent(new Event('habitarc-auth-ready'));
        return authClient;
    } catch (error) {
        window.HabitArcAuthInitError = error;
        console.error('Firebase Authentication could not be initialized.', error);
        throw error;
    }
})();
