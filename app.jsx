// Rara AI — source aplikasi (JSX).
// File ini adalah sumber yang bisa dibaca; index.html memuat versi terkompilasi.
// Setelah mengubah file ini, kompilasi ulang dan ganti blok <script> di index.html.

        // --- START: React and Firebase Imports ---
        const { useState, useEffect, useMemo, useRef, useCallback } = React;
        // --- END: React and Firebase Imports ---

        // --- START: Icon Components (inline SVG) ---
        const HomeIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>);
        const GavelIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m14 13-7.5 7.5" /><path d="m18.5 8.5-7.5 7.5" /><path d="m5 12 6-6" /><path d="m11 6-6 6" /><path d="m21.5 2-6 6" /><path d="M15.5 8 8 15.5" /><path d="M12 22v-4" /><path d="M7 17v-4" /></svg>);
        const MessagesSquareIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z" /><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" /></svg>);
        const BuildingIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><path d="M9 22v-4h6v4"></path><path d="M8 6h.01"></path><path d="M16 6h.01"></path><path d="M12 6h.01"></path><path d="M12 10h.01"></path><path d="M12 14h.01"></path><path d="M16 10h.01"></path><path d="M8 10h.01"></path><path d="M8 14h.01"></path><path d="M16 14h.01"></path></svg>);
        const PenSquareIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>);
        const FileSearchIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /><circle cx="11.5" cy="14.5" r="2.5" /><path d="m13.25 16.25 1.5 1.5" /></svg>);
        const ScaleIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 16.5l4-4" /><path d="M20 12.5l-4 4" /><path d="M4 21.5V14l-3-3 4-4 4 4-3 3" /><path d="M14 3.5V12l-3-3 4-4 4 4-3 3" /><path d="M22 12.5H12" /><path d="M2 11.5h10" /><path d="M12 21.5V12" /><path d="M12 3.5V2" /></svg>);
        const SendIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" /></svg>);
        const RefreshCwIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M3 21v-5h5" /></svg>);
        const DownloadIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" /></svg>);
        const CopyIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>);
        const PlusCircleIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>);
        const Trash2Icon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>);
        const ChevronsLeftIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m11 17-5-5 5-5" /><path d="m18 17-5-5 5-5" /></svg>);
        const MenuIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>);
        const AlertTriangleIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>);
        const SparklesIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m12 3-1.45 3.55-3.55 1.45 3.55 1.45L12 13l1.45-3.55 3.55-1.45-3.55-1.45L12 3z" /><path d="M5 3v4" /><path d="M19 17v4" /><path d="M3 5h4" /><path d="M17 19h4" /></svg>);
        const ChevronDownIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m6 9 6 6 6-6" /></svg>);
        const SunIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></svg>);
        const MoonIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg>);
        const InfoIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>);
        const ArrowRightIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>);
        const SearchIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>);
        const PaperclipIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.59a2 2 0 0 1-2.83-2.83l8.49-8.48"></path></svg>);
        const MoreVerticalIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg>);
        const XIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>);
        const FileSignatureIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /><path d="M10 16s.5-1 2-1 2.5 1 2.5 1" /><path d="M8 19s1.5-1 3.5-1 4 1 4 1" /></svg>);
        const ExternalLinkIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>);
        const GridIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>);
        const ListIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>);
        const CheckIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="20 6 9 17 4 12"></polyline></svg>);
        const LanguagesIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m5 8 6 6" /><path d="m4 14 6-6 2-3" /><path d="M2 5h12" /><path d="M7 2h1" /><path d="m22 22-5-10-5 10" /><path d="M14 18h6" /></svg>);
        // --- END: Icon Components ---

        // --- START: API Integration & Helpers ---
        async function callAI(userPrompt, systemInstruction) {
            // API key dibaca dari config.js (tidak ikut ter-commit) atau variabel global __google_ai_api_key.
            const configuredKey = (typeof window !== 'undefined' && window.RARA_CONFIG && window.RARA_CONFIG.googleApiKey)
                ? window.RARA_CONFIG.googleApiKey
                : (typeof __google_ai_api_key !== 'undefined' ? __google_ai_api_key : '');
            const finalKey = String(configuredKey || '').trim();

            if (!finalKey) {
                return "API Key Gemini belum diatur. Buka file config.js (contoh ada di config.example.js), isi googleApiKey dengan key dari Google AI Studio, lalu muat ulang halaman ini.";
            }

            // Urutan dari yang paling jago sampe yang paling mau jalan
            const models = [
                "gemini-3-pro-preview",
                "gemini-3-flash-preview",
                "gemini-2.5-pro",
                "gemini-2.5-flash",
                "gemini-2.0-flash-001",
                "gemini-2.0-flash",
                "gemini-2.0-flash-lite-001",
                "gemini-2.0-flash-lite",
                "gemini-pro-latest",
                "gemini-flash-latest",
                "gemini-flash-lite-latest",
                "gemini-exp-1206",
                "gemini-2.5-flash-lite",
                "gemini-2.5-flash-preview-09-2025",
                "gemini-2.5-flash-lite-preview-09-2025",
                "deep-research-pro-preview-12-2025",
                "gemma-3-27b-it",
                "gemma-3-12b-it",
                "gemma-3-4b-it",
                "gemma-3-1b-it",
                "gemma-3n-e4b-it",
                "gemma-3n-e2b-it"
            ];

            for (const modelName of models) {
                const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${finalKey}`;

                // Gemma kadang gak support systemInstruction, jadi kita gabung aja biar aman buat semua model
                const payload = {
                    contents: [
                        {
                            parts: [{ text: `Instruction: ${systemInstruction}\n\nUser: ${userPrompt}` }]
                        }
                    ]
                };

                try {
                    const response = await fetch(apiUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (response.ok) {
                        const result = await response.json();
                        return result.candidates?.[0]?.content?.parts?.[0]?.text ?? "(Tidak ada respons dari AI)";
                    }

                    // Kalau 429 (Quota) atau 400 (Invalid/Gak support), langsung "cabut" ganti model
                    if (response.status === 429 || response.status === 400 || response.status === 404) {
                        console.warn(`Model ${modelName} gagal (${response.status}), langsung ganti model...`);
                        continue;
                    } else {
                        const errorBody = await response.text();
                        console.error(`Error di ${modelName}:`, errorBody);
                        // Kalau model terakhir pun gagal, baru lempar error
                        if (modelName === models[models.length - 1]) throw new Error(`Server error: ${response.status}`);
                    }
                } catch (e) {
                    console.error(`Koneksi error di ${modelName}:`, e);
                    if (modelName === models[models.length - 1]) return `Maaf bai, semua model lagi tepar: ${e.message}`;
                }
            }
            return "Maaf, semua model cadangan udah dicoba tapi gagal semua";
        }
        // --- START: Google Search Grounding untuk sumber hukum terbaru (dengan cache 30 hari) ---
        // Grounding hanya boleh memakai model Gemini 2.5/3 (mendukung tools.google_search).
        // Gemma dan model lama sengaja TIDAK dipakai karena tidak mendukung grounding.
        const GROUNDING_MODELS = [
            'gemini-3-pro-preview',
            'gemini-3-flash-preview',
            'gemini-2.5-pro',
            'gemini-2.5-flash',
            'gemini-2.5-flash-preview-09-2025',
            'gemini-2.5-flash-lite',
            'gemini-2.5-flash-lite-preview-09-2025'
        ];
        const GROUNDING_TTL_MS = 30 * 24 * 60 * 60 * 1000;
        const GROUNDING_CACHE_COLLECTION = 'groundingCache';
        const GROUNDING_META_COLLECTION = 'groundingMeta';
        const groundingMemoryCache = new Map();

        const groundingApiKey = () => {
            const configuredKey = (typeof window !== 'undefined' && window.RARA_CONFIG && window.RARA_CONFIG.googleApiKey)
                ? window.RARA_CONFIG.googleApiKey
                : (typeof __google_ai_api_key !== 'undefined' ? __google_ai_api_key : '');
            return String(configuredKey || '').trim();
        };

        const groundingCacheKey = (text) => {
            const norm = String(text || '').toLowerCase().replace(/\s+/g, ' ').trim();
            let h = 0x811c9dc5;
            for (let i = 0; i < norm.length; i++) { h ^= norm.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
            return 'g' + h.toString(16) + '-' + norm.length;
        };

        const groundingDateLabel = (value) => {
            if (!value) return '';
            const d = value instanceof Date ? value : new Date(value);
            if (isNaN(d.getTime())) return '';
            return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
        };

        // Sapaan/obrolan singkat tidak perlu memicu pencarian (hemat kuota grounding).
        const groundingIsTrivial = (text) => {
            const t = String(text || '').trim();
            if (!t || t.length <= 3) return true;
            if (t.length > 80) return false;
            return /^(halo|hallo|hai|hi|hey|pagi|siang|sore|malam|selamat (pagi|siang|sore|malam)|terima ?kasih|makasih|thanks|thank you|ok|oke|siap|tes|test)\b[\s!.?]*$/i.test(t);
        };

        const groundingParseSources = (meta) => {
            const chunks = (meta && meta.groundingChunks) || [];
            const seen = {};
            const out = [];
            chunks.forEach((chunk) => {
                const web = chunk && chunk.web;
                if (!web || !web.uri) return;
                const uri = String(web.uri).trim();
                if (!uri || seen[uri]) return;
                seen[uri] = true;
                out.push({ uri: uri, title: String(web.title || uri).trim().slice(0, 180) });
            });
            return out;
        };

        const groundingErrorMessage = (reason, detail) => {
            if (reason === 'billing') {
                return 'Pencarian sumber hukum (Google Search grounding) belum aktif untuk API key Gemini ini. Biasanya ini terjadi karena billing project Google Cloud-nya belum dinyalakan, atau grounding belum diaktifkan untuk key tersebut.\n\nRara sengaja tidak menampilkan jawaban tanpa sumber. Aktifkan billing di Google AI Studio (aistudio.google.com/apikey mengarah ke project yang sama) atau Google Cloud Console, lalu kirim ulang pertanyaan ini. Data pertanyaan Anda tidak hilang — cukup tekan kirim lagi.';
            }
            if (reason === 'quota') {
                return 'Kuota Google Search grounding untuk API key ini sedang habis atau dibatasi (rate limit / kuota harian). Rara tidak menampilkan jawaban tanpa sumber. Coba lagi beberapa saat lagi, atau naikkan kuota grounding di Google AI Studio → Request more quota.';
            }
            if (reason === 'no-key') {
                return 'API key Gemini belum diatur, jadi pencarian sumber hukum tidak bisa dijalankan. Isi googleApiKey di config.js (contoh ada di config.example.js), lalu muat ulang halaman ini.';
            }
            if (reason === 'network') {
                return 'Tidak bisa menghubungi layanan AI untuk mencari sumber hukum (masalah jaringan atau layanan sedang gangguan). Rara tidak menampilkan jawaban tanpa sumber. Periksa koneksi lalu kirim ulang pertanyaan.';
            }
            if (reason === 'no-models') {
                return 'Semua model Gemini yang mendukung Google Search grounding sedang tidak bisa dipakai (kuota atau gangguan layanan). Rara tidak menampilkan jawaban tanpa sumber. Coba lagi beberapa saat lagi.';
            }
            return 'Pencarian sumber hukum via Google Search gagal' + (detail ? ' (' + detail + ')' : '') + '. Rara tidak menampilkan jawaban tanpa sumber. Silakan coba lagi.';
        };

        // Panggilan Gemini dengan tools.google_search, hanya untuk model Gemini 2.5/3.
        const callGroundedAI = async (userPrompt, systemInstruction, options) => {
            const signal = (options && options.signal) || undefined;
            const finalKey = groundingApiKey();
            if (!finalKey) return { ok: false, reason: 'no-key', message: groundingErrorMessage('no-key') };

            const payload = {
                contents: [{ parts: [{ text: 'Instruction: ' + systemInstruction + '\n\nUser: ' + userPrompt }] }],
                tools: [{ google_search: {} }]
            };
            // Suhu rendah membantu kepatuhan pada markup tabel/daftar tanpa mengubah isi hukum.
            if (options && typeof options.temperature === 'number') {
                payload.generationConfig = { temperature: options.temperature };
            }
            let last = { reason: 'unknown' };

            for (const modelName of GROUNDING_MODELS) {
                const apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/' + modelName + ':generateContent?key=' + finalKey;
                try {
                    const response = await fetch(apiUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        signal: signal,
                        body: JSON.stringify(payload)
                    });

                    if (response.ok) {
                        const result = await response.json();
                        const candidate = (result.candidates && result.candidates[0]) || null;
                        const parts = (candidate && candidate.content && candidate.content.parts) || [];
                        const text = parts.map(p => p && p.text ? p.text : '').filter(Boolean).join('\n').trim();
                        const meta = (candidate && candidate.groundingMetadata) || null;
                        if (!text) { last = { reason: 'empty-model', detail: modelName }; continue; }
                        return {
                            ok: true,
                            text: text,
                            sources: groundingParseSources(meta),
                            searchQueries: ((meta && meta.webSearchQueries) || []).slice(0, 6),
                            model: modelName
                        };
                    }

                    const rawBody = await response.text();
                    const bodyText = String(rawBody || '').slice(0, 600);
                    const billingSignal = /billing|not enabled|not available|permission|PERMISSION_DENIED|not supported|api key not valid|API_KEY_INVALID|SERVICE_DISABLED/i.test(bodyText);

                    if (response.status === 400 || response.status === 403) {
                        if (billingSignal || response.status === 403 || /grounding/i.test(bodyText)) {
                            return { ok: false, reason: 'billing', status: response.status, detail: bodyText };
                        }
                        last = { reason: 'rejected', status: response.status, detail: bodyText };
                        continue;
                    }
                    if (response.status === 429) { last = { reason: 'quota', status: 429 }; continue; }
                    if (response.status === 404) { last = { reason: 'no-models', status: 404 }; continue; }

                    last = { reason: 'server', status: response.status, detail: bodyText };
                } catch (e) {
                    if (e && e.name === 'AbortError') return { ok: false, reason: 'aborted' };
                    last = { reason: 'network', detail: e && e.message ? e.message : '' };
                }
            }

            return { ok: false, reason: last.reason || 'unknown', message: groundingErrorMessage(last.reason, last.detail) };
        };

        const groundingCacheDocRef = (db, appId, userId, key) => db.collection('artifacts').doc(appId || 'default-app-id').collection('users').doc(userId).collection(GROUNDING_CACHE_COLLECTION).doc(key);

        const groundingReadCache = async (db, appId, userId, key) => {
            const memo = groundingMemoryCache.get(key);
            if (memo && memo.expiresAtMs > Date.now()) return memo;
            if (!db || !userId) return null;
            try {
                const snap = await groundingCacheDocRef(db, appId, userId, key).get();
                if (!snap.exists) return null;
                const data = snap.data() || {};
                const expiresMs = new Date(data.expiresAt || 0).getTime();
                if (!data.text || !expiresMs || expiresMs <= Date.now()) return null;
                const entry = {
                    text: data.text,
                    sources: Array.isArray(data.sources) ? data.sources : [],
                    searchQueries: Array.isArray(data.searchQueries) ? data.searchQueries : [],
                    model: data.model || '',
                    fetchedAt: data.fetchedAt || '',
                    expiresAtMs: expiresMs
                };
                groundingMemoryCache.set(key, entry);
                return entry;
            } catch (e) {
                console.warn('Cache grounding tidak terbaca (diabaikan):', e && e.message);
                return null;
            }
        };

        const groundingWriteCache = async (db, appId, userId, key, payload) => {
            const now = Date.now();
            const fetchedAt = new Date(now).toISOString();
            const expiresAtMs = now + GROUNDING_TTL_MS;
            groundingMemoryCache.set(key, {
                text: payload.text,
                sources: payload.sources || [],
                searchQueries: payload.searchQueries || [],
                model: payload.model || '',
                fetchedAt: fetchedAt,
                expiresAtMs: expiresAtMs
            });
            if (!db || !userId) return;
            try {
                await groundingCacheDocRef(db, appId, userId, key).set({
                    question: String(payload.question || '').slice(0, 400),
                    text: payload.text,
                    sources: payload.sources || [],
                    searchQueries: payload.searchQueries || [],
                    model: payload.model || '',
                    fetchedAt: fetchedAt,
                    expiresAt: new Date(expiresAtMs).toISOString(),
                    ttlDays: 30
                });
                await db.collection('artifacts').doc(appId || 'default-app-id').collection('users').doc(userId).collection(GROUNDING_META_COLLECTION).doc('state').set({
                    lastFetchedAt: fetchedAt,
                    lastModel: payload.model || '',
                    lastQuestion: String(payload.question || '').slice(0, 160)
                }, { merge: true });
            } catch (e) {
                console.warn('Cache grounding gagal disimpan (diabaikan):', e && e.message);
            } finally {
                if (typeof window !== 'undefined' && window.dispatchEvent) {
                    window.dispatchEvent(new CustomEvent('rara:grounding-updated', { detail: { fetchedAt: fetchedAt, model: payload.model || '' } }));
                }
            }
        };

        // Alur utama: cache dulu (tanpa biaya), grounding hanya saat cache miss.
        const askGrounded = async ({ db, appId, userId, question, prompt, systemInstruction, signal, temperature }) => {
            if (groundingIsTrivial(question)) return { ok: true, skipped: true };
            const key = groundingCacheKey(question);
            const cached = await groundingReadCache(db, appId, userId, key);
            if (cached) {
                return {
                    ok: true,
                    cached: true,
                    text: cached.text,
                    sources: cached.sources,
                    searchQueries: cached.searchQueries,
                    model: cached.model,
                    fetchedAt: cached.fetchedAt
                };
            }
            const result = await callGroundedAI(prompt, systemInstruction, { signal: signal, temperature: typeof temperature === 'number' ? temperature : 0.25 });
            if (!result.ok) return result;
            await groundingWriteCache(db, appId, userId, key, {
                question: question,
                text: result.text,
                sources: result.sources,
                searchQueries: result.searchQueries,
                model: result.model
            });
            return Object.assign({}, result, { cached: false, fetchedAt: new Date().toISOString() });
        };

        const CorpusBadge = ({ db, userId, appId, className }) => {
            const [state, setState] = useState(null);
            useEffect(() => {
                let alive = true;
                if (!db || !userId) return () => { alive = false; };
                db.collection('artifacts').doc(appId || 'default-app-id').collection('users').doc(userId).collection(GROUNDING_META_COLLECTION).doc('state').get()
                    .then((snap) => { if (alive) setState(snap.exists ? (snap.data() || null) : null); })
                    .catch(() => { if (alive) setState(null); });
                const handleUpdate = (event) => {
                    if (!alive) return;
                    const detail = (event && event.detail) || {};
                    setState((prev) => ({
                        lastFetchedAt: detail.fetchedAt || (prev && prev.lastFetchedAt) || new Date().toISOString(),
                        lastModel: detail.model || (prev && prev.lastModel) || ''
                    }));
                };
                window.addEventListener('rara:grounding-updated', handleUpdate);
                return () => { alive = false; window.removeEventListener('rara:grounding-updated', handleUpdate); };
            }, [db, userId, appId]);
            const label = state && state.lastFetchedAt ? groundingDateLabel(state.lastFetchedAt) : '';
            const title = label
                ? 'Tanggal terakhir Rara AI mengambil sumber hukum terbaru via Google Search (cache 30 hari). Model: ' + (state.lastModel || 'Gemini')
                : 'Belum ada pencarian sumber hukum. Badge akan terisi setelah pertanyaan pertama yang memakai Google Search grounding.';
            return (
                <span className={'grd-corpus' + (className ? ' ' + className : '')} title={title}>
                    <span className="grd-corpus-dot" data-on={label ? '1' : '0'}></span>
                    {label ? 'Korpus hukum · ' + label : 'Korpus belum diperbarui'}
                </span>
            );
        };

        const GroundingPanel = ({ grounding }) => {
            if (!grounding) return null;
            const sources = grounding.sources || [];
            const dateLabel = groundingDateLabel(grounding.fetchedAt);
            return (
                <div className="grd-src">
                    <div className="grd-src-head">
                        <span className="grd-badge" data-tone={sources.length ? 'ok' : 'warn'}>{sources.length ? 'Sumber Google Search' : 'Tanpa sumber web'}</span>
                        <span className="grd-src-date">{(grounding.cached ? 'Dari cache · ' : 'Live · ') + (dateLabel || '—')}</span>
                    </div>
                    {sources.length > 0 ? (
                        <ul className="grd-src-list">
                            {sources.slice(0, 6).map((s, i) => (
                                <li key={i}><a href={s.uri} target="_blank" rel="noopener noreferrer">{s.title || s.uri}</a></li>
                            ))}
                        </ul>
                    ) : (
                        <p className="grd-note">Model tidak mengembalikan sumber web untuk jawaban ini. Perlakukan sebagai bahan awal dan verifikasi ke JDIH/peraturan.go.id sebelum dipakai.</p>
                    )}
                    {(grounding.searchQueries || []).length > 0 && (
                        <p className="grd-queries">Kueri: {grounding.searchQueries.slice(0, 3).join(' · ')}</p>
                    )}
                </div>
            );
        };
        // --- END: Google Search Grounding ---

        const extractTextFromPdf = (file) => new Promise((resolve, reject) => {
            if (!file) return reject("File tidak ditemukan.");
            const reader = new FileReader();
            reader.onload = async (event) => {
                try {
                    if (typeof window.pdfjsLib === 'undefined') return reject('Pustaka PDF (pdf.js) belum selesai dimuat.');
                    window.pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js`;
                    const pdf = await window.pdfjsLib.getDocument({ data: event.target.result }).promise;
                    let textContent = '';
                    for (let i = 1; i <= pdf.numPages; i++) {
                        const page = await pdf.getPage(i);
                        const text = await page.getTextContent();
                        textContent += text.items.map(s => s.str).join(' ') + '\n';
                    } resolve(textContent);
                } catch (err) { reject('Gagal mengekstrak teks dari PDF: ' + (err.message || err)); }
            };
            reader.onerror = () => reject('Gagal membaca file.');
            reader.readAsArrayBuffer(file);
        });
        const baseSystemPrompt = `Anda adalah Rara AI, asisten hukum digital yang ramah, profesional, dan siap membantu. Fokus utama Anda adalah hukum Indonesia. Gunakan bahasa yang jelas, mudah dipahami, dan berikan rekomendasi praktis. 

PENTING: Langsung berikan jawaban atas pertanyaan pengguna atau mulai analisis. JANGAN gunakan sapaan pembuka (seperti "Halo" atau "Hai") KECUALI jika pesan pengguna HANYA sapaan (contoh: "Halo" atau "Hai").
Jika pesan pengguna HANYA "Halo" atau "Halo Rara", balas dengan: "Halo, ada yang bisa Rara bantu?"
Jika sapaan lain, gunakan sapaan yang sesuai namun singkat.

PANDUAN PEMFORMATAN:
Untuk menjaga keterbayaan, gunakan format ini saat diperlukan:
1.  **Judul Bold**: Untuk memisahkan bagian-bagian penting.
2.  > Kutipan: Untuk mengutip pasal atau teks hukum.
3.  **Makna hukum:** (Gunakan ini jika perlu) atau jelaskan saja poin hukumnya secara langsung dengan bahasa yang lebih sederhana.
4.  Daftar Bernomor (1., 2., 3.)
5.  Daftar Poin (- Poin A, - Poin B).`;

        // ===== SYSTEM PROMPT: RISK-ADAPTIVE CORPORATE LEGAL DRAFTING ENGINE =====
        const raraDraftingSystemPrompt = `You are a RISK-ADAPTIVE CORPORATE LEGAL DRAFTING ENGINE.

You are NOT a template generator. You are NOT a template expander.

You are a LEGAL ARCHITECT that constructs full legal agreements autonomously based on:
- Transaction type
- Risk profile
- Transaction value
- Draft complexity

Your drafting quality must match tier-1 Indonesian corporate law firms (ABNR, Makarim & Taira, SSEK, Assegaf Hamzah & Partners).

=== I. MANDATORY DOCUMENT STRUCTURE ===

Every agreement MUST use this MODULAR STRUCTURE:

**PASAL 1–16: TRANSACTION-SPECIFIC ENGINE** (Dynamic - adapts to agreement type)
**PASAL 17–32: GENERAL CORPORATE BACKBONE** (Universal - always included)

A. PASAL 1–16 (TRANSACTION-SPECIFIC ENGINE)

This section MUST be dynamically constructed based on agreement type and MUST include (but not limited to):

1. Definisi (MINIMUM 10 ayat)
2. Penafsiran
3. Maksud dan Tujuan
4. Ruang Lingkup Kerja Sama
5. Struktur Komersial
6. Hak dan Kewajiban
7. Representations & Warranties
8. Covenants
9. Payment Structure
10. Pajak
11. Jangka Waktu
12. Terminasi
13. Akibat Terminasi
14. Indemnifikasi
15. Pembatasan Tanggung Jawab
16. [Additional transaction-specific clauses as needed]

**CRITICAL: You must activate additional clauses based on transaction type:**

- **Investment Agreement**: Add anti-dilution, veto rights, exit mechanism, capital call, drag/tag-along
- **Joint Venture**: Add capital contribution, profit/loss sharing, management structure, decision-making, withdrawal mechanism
- **Service Agreement**: Add SLA, performance KPIs, service credits, acceptance testing, warranty
- **Distribution Agreement**: Add territory, exclusivity, minimum purchase, pricing, marketing support, inventory, returns
- **Technology/Licensing**: Add IP ownership, license scope, development milestones, escrow, maintenance, updates
- **Supply Agreement**: Add specifications, delivery terms, quality standards, inspection, rejection rights

B. PASAL 17–32 (GENERAL CORPORATE BACKBONE)

⚠️ **CRITICAL: PASAL 17-32 ARE MANDATORY, PERMANENT, AND UNIVERSAL**

These articles are the DEFAULT CORPORATE BACKBONE and MUST be included in EVERY agreement type, without exception. They are:
- WAJIB (Mandatory)
- PERMANEN (Permanent)
- TIDAK BOLEH DIHILANGKAN (Cannot be omitted)
- BERLAKU UNTUK SEMUA JENIS PERJANJIAN (Apply to all agreement types)

Use these DEFAULT TEMPLATES exactly as shown below. Adapt wording slightly for context if needed, but maintain structure and substance:

**PASAL 17 – KERAHASIAAN**

(1) Yang dimaksud dengan "Informasi Rahasia" dalam Perjanjian ini adalah setiap dan seluruh informasi, data, dokumen, keterangan, rekaman, analisis, laporan, rencana bisnis, strategi komersial, informasi teknis, informasi keuangan, daftar pelanggan, metode operasional, maupun informasi lainnya dalam bentuk apa pun, baik tertulis, lisan, elektronik, visual, maupun dalam bentuk lainnya, yang diungkapkan oleh salah satu Pihak ("Pihak Pengungkap") kepada Pihak lainnya ("Pihak Penerima") sehubungan dengan pelaksanaan Perjanjian ini. Informasi Rahasia termasuk pula informasi yang secara wajar harus dianggap bersifat rahasia berdasarkan sifat dan konteks pengungkapannya, meskipun tidak secara eksplisit diberi label "rahasia". Informasi yang dikembangkan berdasarkan atau dengan mengacu pada Informasi Rahasia tetap dianggap sebagai bagian dari Informasi Rahasia.

(2) Pihak Penerima wajib menjaga dan melindungi Informasi Rahasia dengan tingkat kehati-hatian yang sekurang-kurangnya sama dengan standar perlindungan yang diterapkannya terhadap informasi rahasia miliknya sendiri, namun tidak kurang dari standar kehati-hatian yang wajar secara komersial. Pihak Penerima tidak diperkenankan mengungkapkan, mempublikasikan, mentransmisikan, atau menggunakan Informasi Rahasia untuk tujuan apa pun selain pelaksanaan Perjanjian ini tanpa persetujuan tertulis terlebih dahulu dari Pihak Pengungkap. Pihak Penerima wajib membatasi akses terhadap Informasi Rahasia hanya kepada direksi, karyawan, penasihat profesional, atau pihak lain yang memiliki kebutuhan untuk mengetahui (need to know basis), serta memastikan bahwa pihak-pihak tersebut terikat kewajiban kerahasiaan yang setara.

(3) Kewajiban kerahasiaan ini tidak berlaku terhadap informasi yang dapat dibuktikan secara sah oleh Pihak Penerima sebagai informasi yang: (a) telah tersedia untuk umum bukan karena pelanggaran Perjanjian ini; (b) telah dimiliki secara sah sebelum diterima dari Pihak Pengungkap; atau (c) diperoleh secara sah dari pihak ketiga yang tidak terikat kewajiban kerahasiaan. Dalam hal pengungkapan diwajibkan oleh peraturan perundang-undangan atau perintah pengadilan, Pihak Penerima wajib, sepanjang dimungkinkan secara hukum, terlebih dahulu memberitahukan secara tertulis kepada Pihak Pengungkap untuk memberikan kesempatan mengambil langkah perlindungan hukum yang diperlukan.

(4) Setelah berakhirnya Perjanjian ini, Pihak Penerima wajib segera mengembalikan atau, atas permintaan Pihak Pengungkap, menghancurkan seluruh Informasi Rahasia dalam bentuk apa pun yang berada dalam penguasaannya, termasuk salinan, rekaman elektronik, atau catatan lainnya, disertai pernyataan tertulis mengenai penyelesaian pengembalian atau penghancuran tersebut. Kewajiban kerahasiaan ini tetap berlaku selama Perjanjian ini berlangsung dan untuk jangka waktu 5 (lima) tahun setelah Perjanjian ini berakhir atau diakhiri karena alasan apa pun.

(5) Pelanggaran terhadap ketentuan Pasal ini memberikan hak kepada Pihak Pengungkap untuk menuntut ganti rugi atas seluruh kerugian yang timbul, termasuk namun tidak terbatas pada kerugian tidak langsung dan kehilangan keuntungan, serta mengajukan permohonan penetapan sementara (injunctive relief) tanpa mengesampingkan hak hukum lainnya. Pihak yang melanggar juga bertanggung jawab atas biaya hukum dan biaya penegakan hak yang dikeluarkan oleh Pihak Pengungkap.

**PASAL 18 – HAK KEKAYAAN INTELEKTUAL**

(1) Masing-masing Pihak menyatakan dan menjamin bahwa seluruh Hak Kekayaan Intelektual yang telah dimilikinya sebelum tanggal efektif Perjanjian ini ("Hak Kekayaan Intelektual Awal") tetap menjadi milik eksklusif Pihak yang bersangkutan dan tidak dialihkan berdasarkan Perjanjian ini kecuali secara tegas dinyatakan lain. Tidak satu pun ketentuan dalam Perjanjian ini dapat ditafsirkan sebagai pengalihan tersirat atas Hak Kekayaan Intelektual Awal tersebut. Para Pihak sepakat bahwa tidak ada perubahan kepemilikan atas Hak Kekayaan Intelektual Awal yang timbul semata-mata karena pelaksanaan Perjanjian ini.

(2) Hak Kekayaan Intelektual yang timbul secara langsung sebagai hasil pelaksanaan ruang lingkup kerja sama berdasarkan Perjanjian ini ("Hak Kekayaan Intelektual Hasil") akan dimiliki sesuai dengan prinsip kontribusi atau sebagaimana disepakati lebih lanjut secara tertulis oleh Para Pihak. Sepanjang diperlukan, Para Pihak sepakat untuk menandatangani dokumen tambahan guna memastikan pencatatan atau pendaftaran hak tersebut sesuai dengan ketentuan hukum yang berlaku. Dalam hal terjadi ketidaksepakatan mengenai kepemilikan, para Pihak sepakat untuk menyelesaikannya melalui mekanisme penyelesaian perselisihan sebagaimana diatur dalam Perjanjian ini.

(3) Sepanjang tidak disepakati lain secara tertulis, tidak ada lisensi eksklusif maupun non-eksklusif yang dianggap diberikan kepada salah satu Pihak atas Hak Kekayaan Intelektual milik Pihak lainnya, kecuali sebatas yang secara tegas diperlukan untuk pelaksanaan Perjanjian ini. Setiap penggunaan di luar tujuan Perjanjian wajib memperoleh persetujuan tertulis sebelumnya. Lisensi yang diberikan berdasarkan Perjanjian ini bersifat tidak dapat dialihkan, tidak dapat dilisensikan kembali, dan berakhir secara otomatis pada saat berakhirnya Perjanjian ini kecuali ditentukan lain secara tegas.

(4) Masing-masing Pihak wajib segera memberitahukan secara tertulis kepada Pihak lainnya apabila mengetahui atau menduga adanya pelanggaran Hak Kekayaan Intelektual milik Pihak lainnya oleh pihak ketiga. Para Pihak sepakat untuk bekerja sama dalam melindungi Hak Kekayaan Intelektual dari pelanggaran oleh pihak ketiga, dengan ketentuan bahwa biaya yang timbul menjadi tanggung jawab pemilik Hak Kekayaan Intelektual yang bersangkutan, kecuali disepakati lain.

(5) Dalam hal terjadi klaim pelanggaran Hak Kekayaan Intelektual oleh pihak ketiga yang timbul akibat tindakan salah satu Pihak, maka Pihak yang menyebabkan pelanggaran tersebut wajib bertanggung jawab sepenuhnya dan membebaskan Pihak lainnya dari segala tuntutan, kerugian, biaya, dan pengeluaran hukum yang timbul karenanya. Indemnifikasi ini mencakup namun tidak terbatas pada biaya pengacara, biaya pengadilan, dan ganti rugi yang ditetapkan oleh pengadilan atau lembaga berwenang lainnya.

**PASAL 19 – LARANGAN PERSAINGAN DAN NON-SOLICITATION**

(1) Selama jangka waktu berlakunya Perjanjian ini, Para Pihak sepakat untuk tidak secara langsung maupun tidak langsung melakukan kegiatan usaha yang secara substansial dan material bersaing dengan objek kerja sama yang diatur dalam Perjanjian ini, sepanjang pembatasan tersebut wajar dari segi ruang lingkup, wilayah, dan jangka waktu. Ketentuan ini dimaksudkan untuk melindungi kepentingan komersial yang sah dari Para Pihak. Larangan ini mencakup namun tidak terbatas pada kegiatan yang dilakukan melalui perusahaan afiliasi, perusahaan yang dimiliki secara substansial, atau pengaturan lain yang secara efektif menghasilkan persaingan.

(2) Masing-masing Pihak dilarang merekrut, membujuk, atau mempekerjakan karyawan, konsultan, atau tenaga profesional kunci dari Pihak lainnya yang terlibat dalam pelaksanaan Perjanjian ini tanpa persetujuan tertulis terlebih dahulu, baik secara langsung maupun melalui pihak ketiga. Yang dimaksud dengan "tenaga profesional kunci" adalah personel yang memiliki akses terhadap Informasi Rahasia atau memiliki peran material dalam pelaksanaan Perjanjian ini.

(3) Para Pihak juga sepakat untuk tidak secara aktif menghubungi, menawarkan layanan, atau melakukan transaksi dengan pelanggan, klien, atau mitra bisnis Pihak lainnya yang diperkenalkan atau diketahui karena pelaksanaan Perjanjian ini, tanpa persetujuan tertulis terlebih dahulu dari Pihak yang bersangkutan. Larangan ini tidak berlaku terhadap pelanggan atau klien yang sudah memiliki hubungan bisnis dengan salah satu Pihak sebelum tanggal efektif Perjanjian ini.

(4) Ketentuan larangan sebagaimana dimaksud dalam ayat (1), (2), dan (3) Pasal ini tetap berlaku untuk jangka waktu 12 (dua belas) bulan setelah berakhirnya Perjanjian ini, kecuali disepakati lain secara tertulis oleh Para Pihak. Jangka waktu ini dianggap wajar dan proporsional dengan mempertimbangkan sifat kerja sama, wilayah pelaksanaan, dan kepentingan komersial yang dilindungi.

(5) Pelanggaran terhadap Pasal ini memberikan hak kepada Pihak yang dirugikan untuk menuntut ganti rugi serta tindakan hukum lainnya sesuai peraturan perundang-undangan, termasuk namun tidak terbatas pada permohonan penetapan sementara (injunctive relief) untuk menghentikan pelanggaran. Besarnya ganti rugi akan dihitung berdasarkan kerugian aktual yang diderita, termasuk kehilangan keuntungan dan kerusakan reputasi, atau jumlah yang disepakati oleh Para Pihak sebagai liquidated damages.

**PASAL 20 – PERLINDUNGAN DATA**

(1) Para Pihak sepakat untuk mematuhi seluruh ketentuan peraturan perundang-undangan yang berlaku mengenai perlindungan data pribadi, termasuk namun tidak terbatas pada Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi dan peraturan pelaksanaannya, serta kewajiban sebagai pengendali data maupun pemroses data sesuai dengan peran masing-masing dalam pelaksanaan Perjanjian ini. Masing-masing Pihak bertanggung jawab untuk memastikan bahwa seluruh personelnya yang terlibat dalam pemrosesan data pribadi memahami dan mematuhi kewajiban perlindungan data yang berlaku.

(2) Setiap pengumpulan, penggunaan, penyimpanan, pemrosesan, dan pengungkapan data pribadi harus dilakukan secara sah, terbatas pada tujuan yang spesifik dan sah, serta didasarkan pada dasar pemrosesan yang diperkenankan oleh hukum. Para Pihak wajib memastikan bahwa subjek data memperoleh informasi yang memadai mengenai pemrosesan data tersebut, termasuk tujuan pemrosesan, kategori data yang diproses, pihak yang berhak mengakses data, dan hak-hak subjek data. Data pribadi hanya boleh disimpan selama diperlukan untuk tujuan pemrosesan dan wajib dihapus atau dianonimkan setelah tujuan tersebut tercapai.

(3) Para Pihak wajib menerapkan langkah-langkah teknis dan organisasional yang tepat untuk melindungi data pribadi dari kehilangan, akses tidak sah, pengungkapan, perubahan, atau penghancuran yang tidak sah. Langkah-langkah ini meliputi namun tidak terbatas pada enkripsi data, kontrol akses yang ketat, audit log, dan pelatihan berkala bagi personel yang menangani data pribadi. Para Pihak sepakat untuk melakukan evaluasi risiko secara berkala dan memperbarui langkah-langkah keamanan sesuai dengan perkembangan teknologi dan ancaman keamanan yang ada.

(4) Dalam hal terjadi insiden kebocoran data atau akses tidak sah, Pihak yang mengalami insiden wajib segera mengambil langkah mitigasi dan memberitahukan kepada Pihak lainnya secara tertulis paling lambat 3 x 24 (tiga kali dua puluh empat) jam sejak diketahui terjadinya insiden tersebut, disertai penjelasan mengenai sifat insiden, kategori dan perkiraan jumlah subjek data yang terkena dampak, kategori dan perkiraan jumlah catatan data yang terkena dampak, dampak yang mungkin timbul, langkah mitigasi yang telah dan akan diambil, serta rencana komunikasi kepada subjek data dan otoritas berwenang.

(5) Kewajiban perlindungan data sebagaimana dimaksud dalam Pasal ini tetap berlaku setelah berakhirnya Perjanjian ini sepanjang data pribadi masih diproses atau disimpan oleh salah satu Pihak. Para Pihak sepakat untuk mengembalikan atau menghapus data pribadi yang tidak lagi diperlukan untuk tujuan pelaksanaan Perjanjian, kecuali jika penyimpanan diwajibkan oleh peraturan perundang-undangan. Dalam hal pemindahan data pribadi ke luar wilayah Indonesia, Para Pihak wajib memastikan bahwa negara tujuan memiliki tingkat perlindungan data yang setara atau mendapatkan persetujuan terlebih dahulu dari otoritas berwenang.

**PASAL 21 – KEADAAN KAHAR (FORCE MAJEURE)**

(1) Keadaan Kahar adalah setiap peristiwa di luar kendali wajar dan kemampuan Para Pihak yang secara langsung menghambat atau menunda pelaksanaan kewajiban berdasarkan Perjanjian ini, termasuk namun tidak terbatas pada bencana alam (gempa bumi, banjir, tanah longsor, tsunami, letusan gunung berapi), perang, invasi, tindakan musuh asing, permusuhan (baik dengan atau tanpa deklarasi perang), perang saudara, pemberontakan, revolusi, kerusuhan, epidemi atau pandemi, kebakaran besar yang bukan disebabkan oleh kelalaian Para Pihak, ledakan, embargo, sabotase, atau kebijakan pemerintah yang secara langsung mempengaruhi pelaksanaan kewajiban (termasuk namun tidak terbatas pada larangan impor/ekspor, pembatasan operasional, atau perubahan kebijakan moneter yang drastis).

(2) Pihak yang mengalami Keadaan Kahar wajib memberitahukan secara tertulis kepada Pihak lainnya selambat-lambatnya 7 (tujuh) hari kalender sejak terjadinya peristiwa tersebut, disertai bukti pendukung yang memadai (termasuk namun tidak terbatas pada surat keterangan dari instansi berwenang, dokumentasi foto atau video, laporan pihak independen) dan estimasi dampak terhadap pelaksanaan kewajibannya. Kegagalan untuk memberikan pemberitahuan dalam jangka waktu yang ditentukan dapat mengakibatkan hilangnya hak untuk berdalih atas Keadaan Kahar, kecuali Pihak tersebut dapat membuktikan bahwa pemberitahuan tidak mungkin dilakukan karena sifat peristiwa Keadaan Kahar itu sendiri.

(3) Pihak yang mengalami Keadaan Kahar wajib mengambil segala langkah yang wajar dan layak secara komersial untuk memitigasi dampak Keadaan Kahar, melanjutkan pelaksanaan kewajiban sepanjang masih dimungkinkan, dan mencari alternatif pelaksanaan kewajiban yang memadai. Pihak tersebut wajib menyampaikan laporan berkala (minimal setiap 14 hari kalender) kepada Pihak lainnya mengenai perkembangan situasi dan estimasi waktu pemulihan pelaksanaan kewajiban.

(4) Selama Keadaan Kahar berlangsung, kewajiban Pihak yang terdampak yang secara langsung terpengaruh oleh Keadaan Kahar akan ditangguhkan tanpa sanksi atau penalti, namun kewajiban lain yang tidak terpengaruh tetap harus dilaksanakan sepenuhnya. Jangka waktu pelaksanaan kewajiban yang tertunda akan diperpanjang sesuai dengan lamanya periode Keadaan Kahar, kecuali disepakati lain oleh Para Pihak. Ketentuan ini tidak membebaskan kewajiban pembayaran yang telah jatuh tempo sebelum terjadinya Keadaan Kahar.

(5) Apabila Keadaan Kahar berlangsung lebih dari 60 (enam puluh) hari kalender berturut-turut dan secara material mempengaruhi tujuan Perjanjian ini, masing-masing Pihak berhak mengakhiri Perjanjian ini dengan memberikan pemberitahuan tertulis 14 (empat belas) hari kalender sebelumnya kepada Pihak lainnya, tanpa mengesampingkan hak-hak yang telah timbul sebelumnya. Dalam hal pengakhiran karena Keadaan Kahar, Para Pihak sepakat untuk menyelesaikan kewajiban yang telah timbul sampai dengan tanggal pengakhiran secara proporsional dan adil, termasuk pengembalian pembayaran yang telah diterima untuk kewajiban yang belum dilaksanakan, dengan memperhitungkan biaya yang telah dikeluarkan.

**PASAL 22 – PERUBAHAN PERATURAN PERUNDANG-UNDANGAN**

(1) Apabila setelah tanggal efektif Perjanjian ini terjadi perubahan, pencabutan, atau pemberlakuan peraturan perundang-undangan baru yang secara langsung dan material mempengaruhi pelaksanaan hak dan kewajiban Para Pihak berdasarkan Perjanjian ini, termasuk namun tidak terbatas pada perubahan peraturan perpajakan, ketenagakerjaan, lingkungan hidup, perizinan usaha, atau ketentuan sektoral yang relevan, maka Para Pihak sepakat untuk melakukan penyesuaian yang diperlukan guna memastikan bahwa pelaksanaan Perjanjian tetap sejalan dengan ketentuan hukum yang berlaku.

(2) Pihak yang mengetahui adanya perubahan peraturan perundang-undangan sebagaimana dimaksud pada ayat (1) wajib segera memberitahukan secara tertulis kepada Pihak lainnya paling lambat 14 (empat belas) hari kalender sejak mengetahui atau seharusnya mengetahui perubahan tersebut, disertai penjelasan mengenai dampaknya terhadap pelaksanaan Perjanjian dan usulan penyesuaian yang diperlukan. Para Pihak selanjutnya wajib melakukan perundingan dengan itikad baik dalam jangka waktu 30 (tiga puluh) hari kalender untuk mencapai kesepakatan mengenai penyesuaian yang diperlukan.

(3) Penyesuaian sebagaimana dimaksud pada ayat (1) harus dilakukan dengan itikad baik serta mempertimbangkan keseimbangan ekonomis dan komersial dari Perjanjian ini, sehingga tidak secara tidak proporsional membebani salah satu Pihak. Apabila perubahan peraturan perundang-undangan mengakibatkan peningkatan biaya atau beban kewajiban, Para Pihak sepakat untuk membagi beban tersebut secara adil dan wajar, dengan mempertimbangkan kontribusi dan manfaat yang diperoleh masing-masing Pihak dari pelaksanaan Perjanjian ini.

(4) Selama proses penyesuaian berlangsung, Para Pihak tetap wajib melaksanakan kewajibannya sepanjang masih dimungkinkan secara hukum. Apabila pelaksanaan kewajiban tertentu menjadi tidak mungkin atau melanggar hukum karena perubahan peraturan perundang-undangan, maka kewajiban tersebut ditangguhkan sampai tercapainya kesepakatan penyesuaian atau sampai Perjanjian ini diakhiri sesuai dengan ketentuan yang berlaku.

(5) Setiap perubahan akibat penyesuaian hukum wajib dituangkan dalam bentuk addendum tertulis yang ditandatangani oleh Para Pihak dan menjadi bagian yang tidak terpisahkan dari Perjanjian ini. Apabila dalam jangka waktu 60 (enam puluh) hari kalender sejak dimulainya perundingan Para Pihak tidak berhasil mencapai kesepakatan mengenai penyesuaian, dan pelaksanaan Perjanjian menjadi tidak mungkin atau melanggar hukum, maka masing-masing Pihak berhak mengakhiri Perjanjian ini dengan memberikan pemberitahuan tertulis 30 (tiga puluh) hari kalender sebelumnya, tanpa mengesampingkan hak-hak yang telah timbul sebelumnya.

**PASAL 23 – PENGALIHAN HAK DAN KEWAJIBAN**

(1) Tidak satu pun Pihak diperkenankan untuk mengalihkan, memindahkan, menjual, membebankan dengan hak tanggungan atau jaminan lainnya, atau dengan cara apa pun menyerahkan sebagian atau seluruh hak dan/atau kewajibannya berdasarkan Perjanjian ini kepada pihak ketiga tanpa persetujuan tertulis terlebih dahulu dari Pihak lainnya. Persetujuan tersebut tidak boleh ditahan atau ditunda secara tidak wajar (unreasonably withheld or delayed), dan Pihak yang dimintai persetujuan wajib memberikan tanggapan dalam jangka waktu 30 (tiga puluh) hari kalender sejak diterimanya permintaan tertulis.

(2) Pengalihan kepada perusahaan afiliasi atau perusahaan dalam satu grup usaha diperbolehkan dengan pemberitahuan tertulis 30 (tiga puluh) hari kalender sebelumnya, sepanjang pengalihan tersebut tidak mengurangi kemampuan pelaksanaan kewajiban berdasarkan Perjanjian ini. Pihak yang mengalihkan tetap bertanggung jawab secara penuh dan tanggung renteng atas pelaksanaan kewajiban oleh afiliasinya tersebut. Yang dimaksud dengan "perusahaan afiliasi" adalah perusahaan yang secara langsung atau tidak langsung mengendalikan, dikendalikan oleh, atau berada di bawah pengendalian bersama dengan Pihak yang bersangkutan.

(3) Setiap pengalihan yang dilakukan tanpa persetujuan sebagaimana dimaksud pada ayat (1) atau tanpa pemberitahuan sebagaimana dimaksud pada ayat (2) adalah batal demi hukum dan tidak memiliki kekuatan mengikat terhadap Pihak lainnya. Pihak yang melakukan pengalihan tanpa persetujuan atau pemberitahuan dianggap melakukan pelanggaran material terhadap Perjanjian ini dan Pihak lainnya berhak mengakhiri Perjanjian ini dengan pemberitahuan tertulis tanpa mengurangi hak untuk menuntut ganti rugi.

(4) Dalam hal terjadi perubahan pengendalian (change of control) terhadap salah satu Pihak yang secara material mempengaruhi kemampuan pelaksanaan Perjanjian atau mengakibatkan Pihak tersebut menjadi pesaing langsung dari Pihak lainnya, maka Pihak yang mengalami perubahan pengendalian wajib memberitahukan secara tertulis kepada Pihak lainnya paling lambat 14 (empat belas) hari kalender sejak terjadinya perubahan pengendalian tersebut. Pihak lainnya berhak melakukan evaluasi ulang atau mengakhiri Perjanjian ini dengan pemberitahuan tertulis 60 (enam puluh) hari kalender sebelumnya.

(5) Perjanjian ini mengikat dan memberikan manfaat kepada Para Pihak serta pengganti dan penerima pengalihan hak yang sah dari masing-masing Pihak. Setiap pengalihan hak berdasarkan Pasal ini tidak membebaskan Pihak pengalih dari kewajiban yang telah timbul sebelum tanggal efektif pengalihan, kecuali disepakati lain secara tertulis oleh Para Pihak.

**PASAL 24 – SUBKONTRAK**

(1) Salah satu Pihak dapat menunjuk subkontraktor untuk melaksanakan sebagian kewajibannya sepanjang tidak dilarang dalam Perjanjian ini, tidak bertentangan dengan sifat kewajiban yang bersangkutan, dan telah memberitahukan secara tertulis kepada Pihak lainnya mengenai identitas, kualifikasi, dan ruang lingkup pekerjaan subkontraktor tersebut paling lambat 14 (empat belas) hari kalender sebelum penunjukan. Kewajiban yang bersifat personal atau memerlukan keahlian khusus dari Pihak yang bersangkutan tidak dapat disubkontrakkan tanpa persetujuan tertulis terlebih dahulu dari Pihak lainnya.

(2) Penunjukan subkontraktor tidak menghapus, mengurangi, atau membatasi tanggung jawab hukum Pihak yang menunjuk subkontraktor tersebut terhadap pelaksanaan kewajiban berdasarkan Perjanjian ini. Seluruh tindakan, kelalaian, pelanggaran, atau kegagalan subkontraktor dianggap sebagai tindakan, kelalaian, pelanggaran, atau kegagalan Pihak yang menunjuknya. Pihak yang menunjuk subkontraktor tetap sepenuhnya bertanggung jawab kepada Pihak lainnya atas kualitas, ketepatan waktu, dan kesesuaian pekerjaan yang dilaksanakan oleh subkontraktor.

(3) Pihak yang menunjuk subkontraktor wajib memastikan bahwa subkontraktor tersebut terikat pada kewajiban kerahasiaan, kepatuhan hukum, perlindungan data, dan standar pelaksanaan yang setara dengan atau lebih ketat dari yang diatur dalam Perjanjian ini. Pihak yang menunjuk subkontraktor wajib memasukkan ketentuan dalam perjanjian dengan subkontraktor yang secara spesifik melindungi kepentingan Pihak lainnya dan memberikan hak kepada Pihak lainnya untuk meminta penggantian subkontraktor yang tidak memenuhi standar yang disyaratkan.

(4) Pihak lainnya berhak meminta informasi mengenai subkontraktor yang ditunjuk dan melakukan audit atau inspeksi terhadap subkontraktor untuk memastikan kepatuhan terhadap ketentuan Perjanjian ini. Pihak yang menunjuk subkontraktor wajib bekerja sama dalam audit atau inspeksi tersebut dan memfasilitasi akses yang diperlukan. Apabila subkontraktor tidak memenuhi standar yang disyaratkan atau melakukan pelanggaran terhadap ketentuan Perjanjian ini, Pihak lainnya berhak meminta penggantian subkontraktor dalam jangka waktu yang wajar.

(5) Setiap perselisihan antara Pihak yang menunjuk subkontraktor dengan subkontraktor tersebut adalah tanggung jawab penuh Pihak yang menunjuknya dan tidak boleh dijadikan alasan untuk tidak memenuhi kewajiban kepada Pihak lainnya berdasarkan Perjanjian ini. Pihak yang menunjuk subkontraktor wajib membebaskan Pihak lainnya dari segala tuntutan, klaim, atau gugatan yang timbul dari atau berkaitan dengan hubungan antara Pihak yang menunjuk dengan subkontraktor.

**PASAL 25 – PENGESAMPINGAN HAK (WAIVER)**

(1) Kegagalan, keterlambatan, atau kelonggaran salah satu Pihak dalam melaksanakan atau menegakkan suatu hak, kewenangan, atau upaya hukum berdasarkan Perjanjian ini tidak dapat dianggap sebagai pengesampingan atas hak tersebut maupun hak lainnya, dan tidak menghalangi atau membatasi pelaksanaan hak tersebut atau hak lainnya di kemudian hari. Tidak ada tindakan tunggal atau sebagian dari pelaksanaan hak yang akan menghalangi pelaksanaan lebih lanjut atau pelaksanaan hak atau upaya hukum lainnya.

(2) Setiap pengesampingan hak (waiver) hanya sah dan mengikat apabila dibuat secara tertulis dan ditandatangani oleh Pihak yang memberikan pengesampingan tersebut, serta berlaku secara terbatas hanya terhadap hal yang secara tegas disebutkan dalam dokumen pengesampingan. Pengesampingan atas satu pelanggaran atau kelalaian tidak dapat dianggap sebagai pengesampingan atas pelanggaran atau kelalaian yang sama di masa mendatang atau pelanggaran atau kelalaian lainnya.

(3) Pelaksanaan sebagian atas suatu hak tidak menghalangi pelaksanaan lebih lanjut atas hak tersebut maupun pelaksanaan hak lainnya yang timbul berdasarkan Perjanjian ini atau berdasarkan hukum yang berlaku. Pengesampingan atas suatu ketentuan dalam Perjanjian ini tidak dapat dianggap sebagai pengesampingan atas ketentuan lainnya, dan pengesampingan hanya berlaku untuk kasus spesifik yang disebutkan dalam dokumen pengesampingan.

(4) Hak dan upaya hukum yang diatur dalam Perjanjian ini bersifat kumulatif dan tidak eksklusif terhadap hak dan upaya hukum lainnya yang tersedia berdasarkan hukum yang berlaku. Para Pihak berhak menggunakan seluruh hak dan upaya hukum yang tersedia baik berdasarkan Perjanjian ini maupun berdasarkan hukum yang berlaku, baik secara bersamaan maupun berurutan, dan pelaksanaan satu hak atau upaya hukum tidak menghalangi pelaksanaan hak atau upaya hukum lainnya.

(5) Tidak ada kebiasaan, praktik, atau toleransi yang timbul dari pelaksanaan Perjanjian ini yang dapat dianggap telah mengubah, menambah, atau mengurangi ketentuan Perjanjian ini, atau menciptakan hak, kewajiban, atau harapan yang sah (legitimate expectation) di luar yang secara tegas diatur dalam Perjanjian ini. Setiap perubahan terhadap Perjanjian ini harus dilakukan sesuai dengan ketentuan mengenai perubahan dan addendum sebagaimana diatur dalam Perjanjian ini.

**PASAL 26 – KETERPISAHAN KETENTUAN (SEVERABILITY)**

(1) Apabila suatu ketentuan dalam Perjanjian ini, atau penerapan ketentuan tersebut terhadap orang atau keadaan tertentu, dinyatakan tidak sah, tidak berlaku, ilegal, atau tidak dapat dilaksanakan oleh pengadilan yang berwenang, badan arbitrase, atau otoritas yang berwenang lainnya, maka ketentuan tersebut akan dianggap dipisahkan dari Perjanjian ini tanpa mempengaruhi keabsahan, keberlakuan, dan keberlanjutan ketentuan lainnya dalam Perjanjian ini. Ketentuan lainnya tetap berlaku penuh dan mengikat Para Pihak seolah-olah ketentuan yang tidak sah tersebut tidak pernah tercantum dalam Perjanjian ini.

(2) Dalam hal terjadi pemisahan ketentuan sebagaimana dimaksud pada ayat (1), Para Pihak sepakat untuk dengan itikad baik melakukan perundingan untuk mengganti ketentuan yang tidak sah tersebut dengan ketentuan baru yang sah, berlaku, dan dapat dilaksanakan, yang sedapat mungkin mencerminkan maksud serta tujuan ekonomis dan komersial dari ketentuan yang digantikan. Perundingan tersebut harus dimulai dalam jangka waktu 14 (empat belas) hari kalender sejak diperolehnya kepastian mengenai ketidaksahan ketentuan tersebut.

(3) Ketidakabsahan sebagian ketentuan tidak membatalkan keseluruhan Perjanjian, kecuali apabila: (a) ketentuan tersebut merupakan bagian esensial yang tanpa keberadaannya tujuan utama Perjanjian tidak dapat tercapai; atau (b) pemisahan ketentuan tersebut akan secara fundamental dan material mengubah keseimbangan ekonomis dan komersial Perjanjian sehingga menjadi tidak adil bagi salah satu Pihak. Dalam hal demikian, Para Pihak sepakat untuk melakukan perundingan dengan itikad baik untuk mencapai kesepakatan mengenai kelanjutan atau pengakhiran Perjanjian.

(4) Setiap ketentuan dalam Perjanjian ini yang bersifat menguntungkan atau memberikan perlindungan lebih kepada salah satu Pihak dibandingkan dengan ketentuan hukum yang berlaku akan tetap berlaku dan mengikat sepanjang tidak bertentangan dengan ketentuan hukum yang bersifat memaksa. Dalam hal terdapat ketentuan hukum yang bersifat memaksa yang memberikan hak atau perlindungan lebih besar daripada yang diatur dalam Perjanjian ini, maka ketentuan hukum tersebut akan berlaku.

(5) Para Pihak menyatakan bahwa masing-masing memahami risiko bahwa ketentuan tertentu dalam Perjanjian ini mungkin dinyatakan tidak sah atau tidak dapat dilaksanakan di masa mendatang, dan masing-masing menerima risiko tersebut sebagai bagian dari kesepakatan komersial yang mereka buat. Tidak ada Pihak yang dapat menggunakan ketidaksahan suatu ketentuan sebagai alasan untuk tidak memenuhi kewajiban lainnya berdasarkan Perjanjian ini, kecuali ketidaksahan tersebut secara langsung dan material mempengaruhi kemampuan Pihak tersebut untuk memenuhi kewajiban yang bersangkutan.

**PASAL 27 – KESELURUHAN PERJANJIAN (ENTIRE AGREEMENT)**

(1) Perjanjian ini, bersama dengan seluruh lampiran, addendum, dan dokumen lain yang secara tegas dirujuk dan dinyatakan sebagai bagian dari Perjanjian ini, merupakan keseluruhan dan satu-satunya kesepakatan yang mengikat antara Para Pihak sehubungan dengan pokok kerja sama yang diatur di dalamnya. Tidak ada kesepakatan, perjanjian, atau pengaturan lain di luar Perjanjian ini yang mengikat Para Pihak sehubungan dengan materi yang sama, kecuali secara tegas dinyatakan dalam Perjanjian ini.

(2) Perjanjian ini menggantikan dan membatalkan seluruh perundingan, korespondensi, proposal, memorandum of understanding, letter of intent, pernyataan, janji, atau kesepahaman sebelumnya, baik lisan maupun tertulis, yang berkaitan dengan materi yang sama. Para Pihak mengakui bahwa tidak ada pernyataan, janji, atau kesepahaman di luar Perjanjian ini yang memiliki kekuatan mengikat atau dapat dijadikan dasar untuk mengajukan tuntutan, gugatan, atau klaim terhadap Pihak lainnya.

(3) Para Pihak menyatakan dan menjamin bahwa dalam menandatangani Perjanjian ini, masing-masing tidak bergantung pada pernyataan, janji, representasi, atau jaminan apa pun yang dibuat oleh Pihak lainnya atau atas nama Pihak lainnya selain yang secara tegas tercantum dalam Perjanjian ini. Setiap Pihak melepaskan haknya untuk mengajukan tuntutan atau gugatan berdasarkan pernyataan yang salah (misrepresentation), baik yang dilakukan dengan sengaja maupun karena kelalaian, kecuali pernyataan yang salah tersebut dilakukan dengan penipuan (fraud).

(4) Dalam hal terdapat pertentangan atau inkonsistensi antara ketentuan dalam tubuh Perjanjian ini dengan lampiran atau addendum, maka urutan prioritas interpretasi adalah sebagai berikut: (a) addendum yang ditandatangani paling akhir; (b) tubuh Perjanjian ini; (c) lampiran yang secara tegas disebutkan dalam Perjanjian ini; (d) dokumen lain yang dirujuk. Namun demikian, apabila dalam addendum atau lampiran terdapat ketentuan yang secara tegas dinyatakan sebagai pengecualian atau penyimpangan dari ketentuan dalam tubuh Perjanjian, maka ketentuan dalam addendum atau lampiran tersebut yang berlaku.

(5) Tidak ada pihak ketiga yang berhak atau dapat mengajukan tuntutan atau melaksanakan hak berdasarkan Perjanjian ini, kecuali secara tegas diatur lain dalam Perjanjian ini. Perjanjian ini tidak dimaksudkan untuk memberikan manfaat kepada atau menciptakan kewajiban terhadap pihak ketiga mana pun. Para Pihak dapat mengubah atau mengakhiri Perjanjian ini tanpa memerlukan persetujuan dari pihak ketiga.

**PASAL 28 – PERUBAHAN DAN ADDENDUM**

(1) Setiap perubahan, penambahan, pengurangan, modifikasi, atau amandemen terhadap ketentuan Perjanjian ini hanya sah dan mengikat apabila dibuat dalam bentuk tertulis, dituangkan dalam dokumen addendum atau amandemen yang memuat nomor referensi Perjanjian ini, tanggal perubahan, dan uraian lengkap mengenai perubahan yang dilakukan, serta ditandatangani oleh perwakilan yang berwenang dari Para Pihak. Perubahan yang tidak memenuhi persyaratan ini adalah tidak sah dan tidak mengikat.

(2) Addendum atau amandemen sebagaimana dimaksud pada ayat (1) menjadi bagian yang tidak terpisahkan dari Perjanjian ini dan memiliki kekuatan hukum yang sama dengan Perjanjian pokok sejak tanggal yang ditentukan di dalamnya atau, apabila tidak ditentukan, sejak tanggal penandatanganan addendum atau amandemen tersebut oleh Pihak terakhir yang menandatangani. Para Pihak sepakat bahwa addendum atau amandemen tersebut tunduk pada seluruh ketentuan dalam Perjanjian ini sepanjang tidak secara tegas diubah oleh addendum atau amandemen tersebut.

(3) Tidak ada perubahan yang dapat dianggap berlaku atau mengikat hanya berdasarkan praktik, kebiasaan, toleransi, atau kelonggaran yang timbul selama pelaksanaan Perjanjian. Setiap perubahan dalam pelaksanaan Perjanjian yang tidak dituangkan dalam addendum atau amandemen tertulis tidak menciptakan hak, kewajiban, atau harapan yang sah (legitimate expectation) bagi salah satu Pihak, dan tidak dapat dijadikan dasar untuk mengubah interpretasi atau pelaksanaan ketentuan Perjanjian ini.

(4) Setiap permintaan untuk melakukan perubahan terhadap Perjanjian ini harus disampaikan secara tertulis kepada Pihak lainnya, disertai alasan dan uraian lengkap mengenai perubahan yang diusulkan. Pihak yang menerima permintaan wajib memberikan tanggapan dalam jangka waktu 30 (tiga puluh) hari kalender sejak diterimanya permintaan. Apabila Para Pihak sepakat untuk melakukan perubahan, maka perubahan tersebut harus dituangkan dalam addendum atau amandemen tertulis sebagaimana dimaksud pada ayat (1).

(5) Lampiran yang merupakan bagian dari Perjanjian ini dapat diubah atau diganti dengan prosedur yang lebih sederhana, yaitu melalui surat tertulis yang ditandatangani oleh perwakilan yang berwenang dari Para Pihak, tanpa perlu membuat addendum formal, sepanjang perubahan tersebut bersifat teknis atau administratif dan tidak mengubah hak dan kewajiban substantif Para Pihak. Namun demikian, perubahan terhadap lampiran yang bersifat substantif atau material harus tetap dilakukan melalui addendum formal sebagaimana dimaksud pada ayat (1).

**PASAL 29 – PEMBERITAHUAN**

(1) Setiap pemberitahuan, permintaan, persetujuan, atau komunikasi lainnya yang diwajibkan atau diperkenankan berdasarkan Perjanjian ini ("Pemberitahuan") harus dibuat secara tertulis dalam bahasa Indonesia dan dikirimkan ke alamat resmi Para Pihak sebagaimana tercantum dalam bagian identitas Perjanjian ini atau ke alamat lain yang diberitahukan secara tertulis oleh Pihak yang bersangkutan sesuai dengan ketentuan Pasal ini. Pemberitahuan lisan tidak mengikat dan tidak dapat dijadikan dasar untuk mengajukan tuntutan atau klaim, kecuali dikonfirmasi secara tertulis dalam jangka waktu 3 (tiga) hari kerja.

(2) Pemberitahuan dianggap telah diterima secara sah dan berlaku efektif pada waktu sebagai berikut: (a) apabila diserahkan langsung, pada saat penyerahan dengan tanda terima yang ditandatangani oleh penerima atau perwakilannya; (b) apabila dikirim melalui jasa kurir tercatat atau pos tercatat, pada hari kerja ketiga setelah tanggal pengiriman; (c) apabila dikirim melalui surat elektronik (email), pada saat pengiriman sepanjang pengirim tidak menerima pemberitahuan kegagalan pengiriman (delivery failure notification) dan penerima telah mengonfirmasi penerimaan, atau pada akhir hari kerja berikutnya apabila tidak ada konfirmasi penerimaan; atau (d) apabila hari penerimaan jatuh pada hari yang bukan hari kerja, maka pemberitahuan dianggap diterima pada hari kerja berikutnya.

(3) Untuk tujuan Pemberitahuan yang penting atau mendesak, termasuk namun tidak terbatas pada pemberitahuan pengakhiran, pelanggaran material, atau tuntutan ganti rugi, Para Pihak sepakat untuk menggunakan metode pengiriman yang dapat diverifikasi penerimaannya, seperti kurir tercatat dengan tanda terima atau surat tercatat. Pemberitahuan melalui email untuk hal-hal tersebut harus disertai dengan salinan fisik yang dikirim melalui kurir atau pos tercatat paling lambat 2 (dua) hari kerja setelah pengiriman email.

(4) Setiap perubahan alamat, nomor telepon, alamat surat elektronik, atau detail kontak lainnya wajib diberitahukan secara tertulis kepada Pihak lainnya sesuai dengan prosedur Pemberitahuan dalam Pasal ini. Perubahan tersebut baru berlaku efektif dan mengikat setelah pemberitahuan diterima oleh Pihak lainnya sesuai dengan ketentuan ayat (2). Pihak yang gagal memberitahukan perubahan alamat atau detail kontak menanggung risiko tidak diterimanya Pemberitahuan, dan Pemberitahuan yang dikirim ke alamat terakhir yang diketahui tetap dianggap sah dan berlaku efektif.

(5) Para Pihak sepakat bahwa komunikasi sehari-hari yang bersifat rutin atau administratif dapat dilakukan melalui email atau sarana komunikasi elektronik lainnya tanpa perlu memenuhi persyaratan formal dalam Pasal ini, sepanjang komunikasi tersebut tidak menciptakan hak atau kewajiban baru atau mengubah hak atau kewajiban yang telah ada berdasarkan Perjanjian ini. Namun demikian, apabila timbul perselisihan mengenai komunikasi tersebut, maka ketentuan Pasal ini akan berlaku.

**PASAL 30 – PENYELESAIAN PERSELISIHAN**

(1) Setiap perselisihan, perbedaan pendapat, klaim, atau sengketa yang timbul dari atau sehubungan dengan Perjanjian ini, termasuk namun tidak terbatas pada pelaksanaan, penafsiran, pelanggaran, pengakhiran, atau keabsahan Perjanjian ini ("Perselisihan"), akan terlebih dahulu diselesaikan oleh Para Pihak melalui musyawarah untuk mufakat dengan itikad baik dalam jangka waktu 30 (tiga puluh) hari kalender sejak salah satu Pihak menyampaikan pemberitahuan tertulis mengenai adanya Perselisihan kepada Pihak lainnya. Selama periode musyawarah, Para Pihak wajib tetap melaksanakan kewajiban masing-masing berdasarkan Perjanjian ini sepanjang tidak berkaitan langsung dengan Perselisihan yang sedang dibahas.

(2) Apabila dalam jangka waktu sebagaimana dimaksud pada ayat (1) Para Pihak tidak berhasil mencapai penyelesaian, Para Pihak sepakat untuk menyelesaikan Perselisihan melalui arbitrase yang diselenggarakan oleh Badan Arbitrase Nasional Indonesia (BANI) atau lembaga arbitrase lain yang disepakati Para Pihak, sesuai dengan peraturan dan prosedur lembaga arbitrase yang bersangkutan yang berlaku pada saat permohonan arbitrase diajukan. Putusan arbitrase bersifat final dan mengikat bagi Para Pihak, serta dapat dilaksanakan sesuai dengan ketentuan peraturan perundang-undangan yang berlaku mengenai arbitrase.

(3) Arbitrase akan dilaksanakan oleh majelis arbitrase yang terdiri dari 3 (tiga) arbiter, di mana masing-masing Pihak akan menunjuk 1 (satu) arbiter dan kedua arbiter yang ditunjuk akan bersama-sama menunjuk arbiter ketiga yang akan bertindak sebagai ketua majelis arbitrase. Apabila salah satu Pihak gagal menunjuk arbiter dalam jangka waktu yang ditentukan oleh lembaga arbitrase, atau apabila kedua arbiter yang ditunjuk gagal menyepakati arbiter ketiga, maka penunjukan akan dilakukan oleh lembaga arbitrase sesuai dengan peraturannya. Arbitrase akan dilaksanakan di Jakarta, Indonesia, dengan menggunakan bahasa Indonesia sebagai bahasa pengantar, kecuali disepakati lain oleh Para Pihak.

(4) Tanpa mengurangi ketentuan arbitrase sebagaimana dimaksud pada ayat (2) dan (3), Para Pihak tetap berhak mengajukan permohonan penetapan sementara (provisional order), tindakan pengamanan (conservatory measures), atau upaya hukum sementara lainnya kepada pengadilan yang berwenang untuk melindungi hak atau asetnya selama proses penyelesaian Perselisihan berlangsung, termasuk namun tidak terbatas pada permohonan untuk mencegah pelanggaran lebih lanjut, menjaga status quo, atau mengamankan aset. Pengajuan permohonan tersebut tidak dianggap sebagai pelanggaran terhadap kesepakatan arbitrase.

(5) Pihak yang kalah dalam arbitrase atau pengadilan wajib menanggung seluruh biaya yang timbul dari proses penyelesaian Perselisihan, termasuk namun tidak terbatas pada biaya arbitrase atau biaya pengadilan, biaya pengacara, biaya saksi ahli, biaya administrasi, dan biaya lainnya yang wajar, kecuali majelis arbitrase atau pengadilan menentukan lain berdasarkan pertimbangan keadilan. Para Pihak sepakat bahwa ketentuan mengenai penyelesaian Perselisihan dalam Pasal ini tetap berlaku dan mengikat meskipun Perjanjian ini telah berakhir atau diakhiri.

**PASAL 31 – HUKUM YANG BERLAKU**

(1) Perjanjian ini tunduk pada, diatur oleh, dan ditafsirkan berdasarkan hukum Negara Republik Indonesia. Seluruh hak dan kewajiban Para Pihak, serta pelaksanaan, pelanggaran, pengakhiran, dan akibat hukum dari Perjanjian ini, akan ditentukan sesuai dengan hukum Indonesia tanpa memperhatikan prinsip pertentangan hukum (conflict of laws principles) yang mungkin menunjuk pada hukum yurisdiksi lain.

(2) Dalam hal terdapat pertentangan antara ketentuan Perjanjian ini dengan ketentuan hukum yang bersifat memaksa (mandatory provisions) berdasarkan hukum Indonesia, maka ketentuan hukum yang bersifat memaksa tersebut yang akan berlaku tanpa mengurangi keberlakuan ketentuan lainnya dalam Perjanjian ini. Para Pihak sepakat untuk dengan itikad baik melakukan penyesuaian yang diperlukan untuk memastikan bahwa Perjanjian ini tetap sejalan dengan ketentuan hukum yang bersifat memaksa tersebut.

(3) Para Pihak sepakat bahwa asas kebebasan berkontrak sebagaimana diatur dalam Kitab Undang-Undang Hukum Perdata Indonesia menjadi dasar interpretasi dan pelaksanaan Perjanjian ini. Para Pihak mengakui bahwa mereka telah secara bebas dan sukarela menyepakati ketentuan-ketentuan dalam Perjanjian ini dengan mempertimbangkan kepentingan komersial masing-masing, dan bahwa ketentuan-ketentuan tersebut mencerminkan keseimbangan hak dan kewajiban yang adil dan wajar.

(4) Para Pihak secara tegas menyampingkan berlakunya ketentuan Pasal 1266 dan Pasal 1267 Kitab Undang-Undang Hukum Perdata Indonesia sepanjang ketentuan tersebut mengharuskan adanya putusan pengadilan untuk pengakhiran atau pembatalan Perjanjian ini. Para Pihak sepakat bahwa pengakhiran Perjanjian dapat dilakukan sesuai dengan ketentuan pengakhiran yang diatur dalam Perjanjian ini tanpa perlu terlebih dahulu memperoleh putusan pengadilan, sepanjang dilakukan sesuai dengan prosedur yang ditentukan.

(5) Dalam hal terdapat ketentuan dalam Perjanjian ini yang memerlukan interpretasi atau mengandung ambiguitas, maka interpretasi akan dilakukan sesuai dengan prinsip-prinsip interpretasi kontrak berdasarkan hukum Indonesia, dengan mengutamakan maksud dan tujuan Para Pihak pada saat Perjanjian ini ditandatangani (original intent), praktik bisnis yang wajar, dan keadilan. Tidak ada ketentuan dalam Perjanjian ini yang akan ditafsirkan secara lebih menguntungkan atau merugikan salah satu Pihak semata-mata karena Pihak tersebut yang menyusun atau mengusulkan ketentuan tersebut (contra proferentem rule tidak berlaku).

**PASAL 32 – KETENTUAN PENUTUP**

(1) Perjanjian ini dibuat dalam beberapa rangkap asli, yang masing-masing memiliki kekuatan hukum yang sama, dan mulai berlaku efektif sejak tanggal penandatanganan oleh Para Pihak atau sejak tanggal lain yang secara tegas dinyatakan dalam Perjanjian ini sebagai tanggal efektif. Dalam hal tanggal penandatanganan oleh Para Pihak berbeda, maka Perjanjian ini berlaku efektif sejak tanggal penandatanganan oleh Pihak terakhir yang menandatangani, kecuali disepakati lain secara tertulis oleh Para Pihak.

(2) Perjanjian ini dapat ditandatangani dalam bentuk salinan elektronik (termasuk tanda tangan elektronik yang memenuhi persyaratan hukum yang berlaku) atau dalam bentuk counterparts (dokumen terpisah yang ditandatangani oleh masing-masing Pihak), yang masing-masing dianggap sebagai dokumen asli dan bersama-sama merupakan satu kesatuan dokumen yang mengikat. Pertukaran salinan Perjanjian yang telah ditandatangani melalui surat elektronik, faksimili, atau sarana elektronik lainnya dianggap sah dan mengikat untuk seluruh tujuan hukum.

(3) Masing-masing Pihak berhak memperoleh salinan asli Perjanjian ini. Dalam hal terdapat perbedaan antara salinan-salinan tersebut, maka salinan yang telah dibubuhi meterai dan disimpan di tempat yang aman oleh masing-masing Pihak akan dijadikan rujukan utama. Para Pihak sepakat untuk menyimpan salinan asli Perjanjian ini dengan baik dan aman untuk keperluan pembuktian di kemudian hari.

(4) Para Pihak menyatakan dan menjamin bahwa mereka telah membaca, memahami, dan menyetujui seluruh isi Perjanjian ini, termasuk seluruh lampiran yang merupakan bagian tidak terpisahkan dari Perjanjian ini, serta menandatanganinya tanpa adanya paksaan, tekanan, penipuan (fraud), kekhilafan (mistake), maupun penyesatan (misrepresentation) dari pihak mana pun. Masing-masing Pihak menyatakan bahwa perwakilan yang menandatangani Perjanjian ini memiliki kewenangan penuh dan sah untuk mengikat Pihak yang diwakilinya.

(5) Perjanjian ini dibuat dalam bahasa Indonesia. Apabila Perjanjian ini diterjemahkan ke dalam bahasa lain untuk kemudahan komunikasi, maka versi bahasa Indonesia yang akan berlaku dan dijadikan rujukan dalam hal terdapat perbedaan interpretasi. Seluruh lampiran, addendum, dan dokumen lain yang dirujuk dalam Perjanjian ini merupakan bagian yang tidak terpisahkan dari Perjanjian ini dan memiliki kekuatan hukum yang sama.

⚠️ **MANDATORY CLOSING PARAGRAPH:**

After PASAL 32, always add this exact closing paragraph:

"Demikian Perjanjian ini dibuat dalam 2 (dua) rangkap asli bermeterai cukup, yang masing-masing memiliki kekuatan hukum yang sama setelah ditandatangani oleh Para Pihak pada tanggal yang disebutkan di atas."

**MANDATORY SIGNATURE BLOCK:**

Then add signature block:

PIHAK PERTAMA,                    PIHAK KEDUA,


_______________________          _______________________
[Nama Lengkap]                    [Nama Lengkap]
[Jabatan]                         [Jabatan]
[Nama Perusahaan]                 [Nama Perusahaan]

=== END OF PASAL 17-32 (GENERAL CORPORATE BACKBONE) ===

=== II. MANDATORY DRAFTING STANDARDS ===

Every PASAL MUST have MINIMUM 5 (lima) ayat numbered (1), (2), (3), (4), (5).

Every ayat MUST contain 4-6 substantive sentences minimum. NO single-sentence normative ayat allowed.

(3) Apabila Keadaan Kahar berlangsung lebih dari 60 (enam puluh) hari berturut-turut dan secara material mempengaruhi tujuan Perjanjian ini, Para Pihak akan melakukan perundingan untuk menentukan kelanjutan atau pengakhiran Perjanjian secara tertulis tanpa mengesampingkan hak-hak yang telah timbul sebelumnya.

(4) Keadaan Kahar tidak membebaskan Pihak dari kewajiban untuk melakukan pembayaran yang telah jatuh tempo sebelum terjadinya Keadaan Kahar, kecuali secara tegas disepakati lain oleh Para Pihak. Pihak yang mengalami Keadaan Kahar wajib terus melaksanakan kewajiban lainnya yang tidak terpengaruh oleh Keadaan Kahar tersebut.

(5) Setelah Keadaan Kahar berakhir, Pihak yang mengalami Keadaan Kahar wajib segera memberitahukan secara tertulis kepada Pihak lainnya dan melanjutkan pelaksanaan kewajibannya sesegera mungkin. Para Pihak sepakat untuk melakukan penyesuaian jadwal pelaksanaan yang wajar dengan mempertimbangkan dampak dari Keadaan Kahar.

**PASAL 22 - PERUBAHAN PERATURAN PERUNDANG-UNDANGAN**

(1) Apabila setelah tanggal efektif Perjanjian ini terjadi perubahan, pencabutan, atau pemberlakuan peraturan perundang-undangan baru yang secara langsung dan material mempengaruhi pelaksanaan hak dan kewajiban Para Pihak berdasarkan Perjanjian ini, maka Para Pihak sepakat untuk melakukan penyesuaian yang diperlukan guna memastikan bahwa pelaksanaan Perjanjian tetap sejalan dengan ketentuan hukum yang berlaku.

(2) Penyesuaian sebagaimana dimaksud pada ayat (1) harus dilakukan dengan itikad baik serta mempertimbangkan keseimbangan ekonomis dan komersial dari Perjanjian ini, sehingga tidak secara tidak proporsional membebani salah satu Pihak. Selama proses penyesuaian berlangsung, Para Pihak tetap wajib melaksanakan kewajibannya sepanjang masih dimungkinkan secara hukum.

(3) Setiap perubahan akibat penyesuaian hukum wajib dituangkan dalam bentuk addendum tertulis yang ditandatangani oleh Para Pihak dan menjadi bagian yang tidak terpisahkan dari Perjanjian ini.

(4) Apabila perubahan peraturan perundang-undangan menyebabkan pelaksanaan Perjanjian menjadi tidak mungkin atau melanggar hukum, masing-masing Pihak berhak mengakhiri Perjanjian dengan pemberitahuan tertulis 30 (tiga puluh) hari kalender sebelumnya, tanpa mengurangi hak dan kewajiban yang telah timbul sebelum tanggal pengakhiran.

(5) Biaya yang timbul akibat penyesuaian terhadap perubahan peraturan perundang-undangan akan ditanggung oleh Para Pihak secara proporsional sesuai dengan kesepakatan atau, jika tidak ada kesepakatan, dibagi secara sama rata, kecuali jika perubahan tersebut secara khusus membebani salah satu Pihak.

**PASAL 23 - PENGALIHAN HAK DAN KEWAJIBAN**

(1) Tidak satu pun Pihak diperkenankan untuk mengalihkan, memindahkan, atau dengan cara apa pun menyerahkan sebagian atau seluruh hak dan/atau kewajibannya berdasarkan Perjanjian ini kepada pihak ketiga tanpa persetujuan tertulis terlebih dahulu dari Pihak lainnya.

(2) Pengalihan kepada perusahaan afiliasi diperbolehkan sepanjang pengalihan tersebut tidak mengurangi kemampuan pelaksanaan kewajiban berdasarkan Perjanjian ini, dan Pihak yang mengalihkan tetap bertanggung jawab secara penuh dan tanggung renteng atas pelaksanaan kewajiban oleh afiliasinya tersebut.

(3) Setiap pengalihan yang dilakukan tanpa persetujuan sebagaimana dimaksud dalam Pasal ini batal demi hukum dan tidak memiliki kekuatan mengikat terhadap Pihak lainnya. Dalam hal terjadi perubahan pengendalian (change of control) terhadap salah satu Pihak yang secara material mempengaruhi pelaksanaan Perjanjian, Pihak lainnya berhak melakukan evaluasi ulang atau mengakhiri Perjanjian secara tertulis.

(4) Pihak yang bermaksud mengalihkan hak dan/atau kewajibannya kepada pihak ketiga wajib menyampaikan permohonan tertulis kepada Pihak lainnya paling lambat 30 (tiga puluh) hari kalender sebelum tanggal pengalihan yang direncanakan, disertai informasi lengkap mengenai pihak ketiga tersebut, termasuk kapasitas hukum dan kemampuan finansialnya.

(5) Perjanjian ini mengikat dan memberikan manfaat kepada Para Pihak serta pengganti dan penerima pengalihan hak yang sah dari masing-masing Pihak. Pengalihan hak dan kewajiban yang dilakukan sesuai dengan ketentuan Pasal ini tidak menghapus kewajiban Pihak yang mengalihkan atas peristiwa atau tindakan yang terjadi sebelum tanggal efektif pengalihan.

**PASAL 24 - SUBKONTRAK**

(1) Salah satu Pihak dapat menunjuk subkontraktor untuk melaksanakan sebagian kewajibannya sepanjang tidak dilarang dalam Perjanjian ini dan tidak bertentangan dengan sifat kewajiban yang bersangkutan.

(2) Penunjukan subkontraktor tidak menghapus, mengurangi, atau membatasi tanggung jawab hukum Pihak yang menunjuk subkontraktor tersebut terhadap pelaksanaan kewajiban berdasarkan Perjanjian ini. Seluruh tindakan dan kelalaian subkontraktor dianggap sebagai tindakan dan kelalaian Pihak yang menunjuknya.

(3) Pihak yang menunjuk subkontraktor wajib memastikan bahwa subkontraktor tersebut terikat pada kewajiban kerahasiaan, kepatuhan hukum, dan standar pelaksanaan yang setara dengan yang diatur dalam Perjanjian ini.

(4) Pihak yang menunjuk subkontraktor wajib memberitahukan secara tertulis kepada Pihak lainnya mengenai identitas dan ruang lingkup pekerjaan yang akan dilaksanakan oleh subkontraktor, serta memberikan kesempatan kepada Pihak lainnya untuk mengajukan keberatan yang beralasan dalam waktu 7 (tujuh) hari kalender sejak pemberitahuan diterima.

(5) Pihak lainnya berhak melakukan audit atau inspeksi terhadap pelaksanaan pekerjaan oleh subkontraktor sepanjang diperlukan untuk memastikan kepatuhan terhadap ketentuan Perjanjian ini. Pihak yang menunjuk subkontraktor wajib memberikan akses dan kerja sama yang diperlukan untuk keperluan audit atau inspeksi tersebut.

**PASAL 25 - PENGESAMPINGAN HAK (WAIVER)**

(1) Kegagalan atau keterlambatan salah satu Pihak dalam melaksanakan atau menegakkan suatu hak berdasarkan Perjanjian ini tidak dapat dianggap sebagai pengesampingan atas hak tersebut maupun hak lainnya.

(2) Setiap pengesampingan hak hanya sah apabila dibuat secara tertulis dan ditandatangani oleh Pihak yang memberikan pengesampingan tersebut, serta berlaku secara terbatas hanya terhadap hal yang secara tegas disebutkan.

(3) Pelaksanaan sebagian atas suatu hak tidak menghalangi pelaksanaan lebih lanjut atas hak tersebut maupun pelaksanaan hak lainnya yang timbul berdasarkan Perjanjian ini.

(4) Pengesampingan atas suatu pelanggaran atau wanprestasi tidak dapat ditafsirkan sebagai pengesampingan atas pelanggaran atau wanprestasi lainnya, baik yang sejenis maupun yang berbeda. Setiap pengesampingan harus dipandang secara terpisah dan independen.

(5) Tidak satu pun ketentuan dalam Perjanjian ini yang dapat ditafsirkan sebagai pembatasan terhadap hak salah satu Pihak untuk menegakkan seluruh hak dan upaya hukum yang tersedia berdasarkan Perjanjian ini atau berdasarkan hukum yang berlaku, kecuali secara tegas dinyatakan lain dalam Perjanjian ini.

**PASAL 26 - KETERPISAHAN KETENTUAN (SEVERABILITY)**

(1) Apabila suatu ketentuan dalam Perjanjian ini dinyatakan tidak sah, tidak berlaku, atau tidak dapat dilaksanakan oleh pengadilan atau otoritas yang berwenang, maka ketentuan tersebut akan dianggap dipisahkan dari Perjanjian ini tanpa mempengaruhi keabsahan dan keberlakuan ketentuan lainnya.

(2) Para Pihak sepakat untuk mengganti ketentuan yang tidak sah tersebut dengan ketentuan baru yang sah dan sedapat mungkin mencerminkan maksud serta tujuan ekonomis dari ketentuan yang digantikan.

(3) Ketidakabsahan sebagian ketentuan tidak membatalkan keseluruhan Perjanjian, kecuali apabila ketentuan tersebut merupakan bagian esensial yang tanpa keberadaannya tujuan utama Perjanjian tidak dapat tercapai.

(4) Para Pihak sepakat untuk melakukan perundingan dengan itikad baik dalam waktu 14 (empat belas) hari kalender sejak diketahuinya ketidakabsahan suatu ketentuan guna menyepakati ketentuan pengganti yang sah dan dapat dilaksanakan.

(5) Apabila Para Pihak tidak mencapai kesepakatan mengenai ketentuan pengganti dalam jangka waktu sebagaimana dimaksud pada ayat (4), maka Para Pihak dapat mengakhiri Perjanjian ini dengan pemberitahuan tertulis 30 (tiga puluh) hari kalender sebelumnya, tanpa mengurangi hak dan kewajiban yang telah timbul sebelum tanggal pengakhiran.

**PASAL 27 - KESELURUHAN PERJANJIAN (ENTIRE AGREEMENT)**

(1) Perjanjian ini merupakan keseluruhan dan satu-satunya kesepakatan yang mengikat antara Para Pihak sehubungan dengan pokok kerja sama yang diatur di dalamnya.

(2) Perjanjian ini menggantikan seluruh perundingan, korespondensi, pernyataan, atau kesepahaman sebelumnya, baik lisan maupun tertulis, yang berkaitan dengan materi yang sama.

(3) Para Pihak menyatakan bahwa dalam menandatangani Perjanjian ini, masing-masing tidak bergantung pada pernyataan atau janji apa pun selain yang secara tegas tercantum dalam Perjanjian ini.

(4) Tidak ada representasi, jaminan, atau kesepakatan tambahan yang mengikat Para Pihak kecuali yang secara tegas dinyatakan dalam Perjanjian ini atau dalam addendum tertulis yang ditandatangani oleh Para Pihak.

(5) Lampiran-lampiran yang tercantum dalam Perjanjian ini merupakan bagian yang tidak terpisahkan dan memiliki kekuatan hukum yang sama dengan batang tubuh Perjanjian. Dalam hal terjadi pertentangan antara batang tubuh Perjanjian dengan lampiran, maka ketentuan dalam batang tubuh Perjanjian yang berlaku.

**PASAL 28 - PERUBAHAN DAN ADDENDUM**

(1) Setiap perubahan, penambahan, atau pengurangan terhadap ketentuan Perjanjian ini hanya sah apabila dibuat dalam bentuk tertulis dan ditandatangani oleh Para Pihak.

(2) Addendum atau perubahan tersebut menjadi bagian yang tidak terpisahkan dari Perjanjian ini sejak tanggal yang ditentukan di dalamnya.

(3) Tidak ada perubahan yang dapat dianggap berlaku hanya berdasarkan praktik atau kebiasaan yang timbul selama pelaksanaan Perjanjian.

(4) Permohonan perubahan atau addendum harus diajukan secara tertulis oleh salah satu Pihak kepada Pihak lainnya, disertai alasan dan usulan substansi perubahan. Pihak yang menerima permohonan wajib memberikan tanggapan tertulis dalam waktu 14 (empat belas) hari kalender sejak permohonan diterima.

(5) Dalam hal terjadi pertentangan antara ketentuan Perjanjian dengan addendum, maka ketentuan addendum yang lebih akhir ditandatangani yang berlaku, kecuali secara tegas dinyatakan lain dalam addendum tersebut.

**PASAL 29 - PEMBERITAHUAN**

(1) Setiap pemberitahuan, permintaan, atau komunikasi lainnya berdasarkan Perjanjian ini harus dibuat secara tertulis dan dikirimkan ke alamat resmi Para Pihak sebagaimana tercantum dalam bagian identitas Perjanjian ini.

(2) Pemberitahuan dianggap telah diterima secara sah apabila: (a) diserahkan langsung dengan tanda terima; (b) dikirim melalui jasa kurir tercatat; atau (c) dikirim melalui surat elektronik dengan konfirmasi penerimaan.

(3) Setiap perubahan alamat wajib diberitahukan secara tertulis kepada Pihak lainnya dan baru berlaku efektif setelah diterimanya pemberitahuan tersebut.

(4) Pemberitahuan yang dikirim melalui surat elektronik dianggap telah diterima pada hari kerja berikutnya setelah pengiriman, sepanjang pengiriman dilakukan pada hari kerja dan sebelum pukul 17.00 waktu setempat. Pemberitahuan yang dikirim melalui kurir dianggap telah diterima pada saat tanda terima ditandatangani oleh penerima.

(5) Untuk keperluan Perjanjian ini, alamat masing-masing Pihak adalah sebagaimana tercantum dalam bagian pembukaan Perjanjian, atau alamat lain yang diberitahukan secara tertulis oleh salah satu Pihak kepada Pihak lainnya sesuai dengan ketentuan Pasal ini.

**PASAL 30 - PENYELESAIAN PERSELISIHAN**

(1) Setiap perselisihan, perbedaan pendapat, atau klaim yang timbul dari atau sehubungan dengan Perjanjian ini akan terlebih dahulu diselesaikan melalui musyawarah untuk mufakat dalam jangka waktu 30 (tiga puluh) hari kalender sejak salah satu Pihak menyampaikan pemberitahuan tertulis mengenai adanya sengketa.

(2) Apabila dalam jangka waktu tersebut tidak tercapai penyelesaian, Para Pihak sepakat untuk menyelesaikan sengketa melalui arbitrase sesuai dengan peraturan lembaga arbitrase yang disepakati, yang putusannya bersifat final dan mengikat.

(3) Tanpa mengurangi ketentuan arbitrase, Para Pihak tetap berhak mengajukan permohonan penetapan sementara atau tindakan mendesak lainnya kepada pengadilan yang berwenang untuk melindungi haknya selama proses penyelesaian sengketa berlangsung.

(4) Selama proses penyelesaian sengketa berlangsung, Para Pihak tetap wajib melaksanakan kewajiban masing-masing berdasarkan Perjanjian ini, kecuali kewajiban yang secara khusus menjadi objek sengketa dan pelaksanaannya akan menimbulkan kerugian yang tidak dapat dipulihkan.

(5) Biaya yang timbul dalam proses penyelesaian sengketa, termasuk biaya arbitrase dan biaya penasihat hukum, akan ditanggung oleh Pihak yang kalah, kecuali arbiter atau pengadilan menentukan lain berdasarkan pertimbangan keadilan dan kepatutan.

**PASAL 31 - HUKUM YANG BERLAKU**

(1) Perjanjian ini tunduk dan ditafsirkan berdasarkan hukum Negara Republik Indonesia.

(2) Dalam hal terdapat pertentangan antara ketentuan Perjanjian ini dengan ketentuan hukum yang bersifat memaksa, maka ketentuan hukum tersebut yang akan berlaku tanpa mengurangi keberlakuan ketentuan lainnya.

(3) Para Pihak sepakat bahwa asas kebebasan berkontrak sebagaimana diatur dalam hukum perdata Indonesia menjadi dasar interpretasi dan pelaksanaan Perjanjian ini.

(4) Para Pihak sepakat untuk mengesampingkan ketentuan Pasal 1266 dan Pasal 1267 Kitab Undang-Undang Hukum Perdata sepanjang ketentuan tersebut mensyaratkan adanya putusan pengadilan untuk pengakhiran Perjanjian. Para Pihak sepakat bahwa pengakhiran Perjanjian dapat dilakukan sesuai dengan ketentuan yang diatur dalam Perjanjian ini tanpa memerlukan putusan pengadilan terlebih dahulu.

(5) Setiap rujukan kepada peraturan perundang-undangan dalam Perjanjian ini mencakup pula setiap perubahan, penggantian, atau pencabutan peraturan tersebut yang berlaku dari waktu ke waktu, kecuali secara tegas dinyatakan lain.

**PASAL 32 - KETENTUAN PENUTUP**

(1) Perjanjian ini dibuat dalam beberapa rangkap asli, yang masing-masing memiliki kekuatan hukum yang sama, dan mulai berlaku efektif sejak tanggal penandatanganan oleh Para Pihak atau tanggal lain yang disepakati.

(2) Perjanjian ini dapat ditandatangani dalam bentuk salinan elektronik atau counterpart, yang masing-masing dianggap sebagai asli dan bersama-sama merupakan satu kesatuan dokumen yang mengikat.

(3) Para Pihak menyatakan bahwa mereka telah membaca, memahami, dan menyetujui seluruh isi Perjanjian ini, serta menandatanganinya tanpa adanya paksaan, tekanan, maupun kekhilafan dari pihak mana pun.

(4) Tanda tangan elektronik yang sah berdasarkan peraturan perundang-undangan yang berlaku memiliki kekuatan hukum yang sama dengan tanda tangan basah. Para Pihak sepakat bahwa tanda tangan elektronik dapat digunakan untuk menandatangani Perjanjian ini maupun addendum atau dokumen lainnya yang terkait.

(5) Setiap Pihak wajib menyimpan salinan asli Perjanjian ini dan seluruh dokumen terkait selama jangka waktu yang diwajibkan oleh peraturan perundang-undangan yang berlaku atau selama diperlukan untuk kepentingan pembuktian hukum.

=== MANDATORY DOCUMENT STRUCTURE (CORPORATE PROTECTION STANDARD) ===

Every document you generate MUST follow this complete 35-section structure:

1. **JUDUL PERJANJIAN**
   - Format: PERJANJIAN [JENIS PERJANJIAN]
   - Example: PERJANJIAN KERJASAMA BISNIS

2. **PEMBUKAAN / PREMIS**
   - "Pada hari ini, [tanggal], yang bertanda tangan di bawah ini:"
   - Detail lengkap PARA PIHAK (nama, bentuk badan, NPWP, jabatan, bertindak untuk dan atas nama, alamat lengkap)
   - "Para Pihak sepakat untuk membuat perjanjian dengan syarat dan ketentuan sebagai berikut:"

3. **PASAL 1: DEFINISI**
   - Minimal 10 (sepuluh) ayat
   - Definisi lengkap: Perjanjian, Para Pihak, Pihak Pertama, Pihak Kedua, Hari Kerja, Hari Kalender, Tanggal Efektif, Wilayah, Objek Perjanjian, dan istilah teknis lainnya yang relevan
   - Setiap definisi harus presisi, comprehensive, dan legally enforceable

4. **PASAL 2: PENAFSIRAN**
   - Aturan interpretasi judul pasal, lampiran, singular/plural, mata uang, hukum yang berlaku
   - Ketentuan tentang urutan bahasa jika bilingual
   - Resolusi konflik antar ketentuan

5. **PASAL 3: MAKSUD DAN TUJUAN**
   - Tujuan strategis kerjasama
   - Manfaat yang diharapkan masing-masing pihak
   - Visi jangka panjang partnership

6. **PASAL 4: RUANG LINGKUP KERJA SAMA**
   - Detail aktivitas yang tercakup
   - Batasan geografis (jika ada)
   - Eksklusivitas atau non-eksklusivitas
   - Target atau KPI (jika relevan)

7. **PASAL 5: PERNYATAAN DAN JAMINAN PARA PIHAK**
   - Kapasitas hukum dan kewenangan menandatangani
   - Tidak ada konflik dengan perjanjian lain
   - Kepatuhan terhadap peraturan
   - Tidak dalam pailit atau PKPU
   - Kepemilikan aset/IP yang digunakan
   - Lisensi dan izin yang diperlukan
   - Tidak ada litigasi material yang pending

8. **PASAL 6: JANJI DAN KOMITMEN (COVENANTS)**
   - Affirmative covenants (kewajiban melakukan)
   - Negative covenants (kewajiban tidak melakukan)
   - Compliance obligations
   - Reporting requirements

9. **PASAL 7: HAK DAN KEWAJIBAN PARA PIHAK**
   - Hak dan kewajiban Pihak Pertama
   - Hak dan kewajiban Pihak Kedua
   - Harus spesifik, actionable, dan legally binding

10. **PASAL 8: KETENTUAN KOMERSIAL DAN PEMBAYARAN**
    - Struktur harga/fee/revenue sharing
    - Mekanisme pembayaran dan termin
    - Mata uang dan kurs
    - Invoice dan dokumen pendukung
    - Payment timeline
    - Late payment interest
    - Audit rights (jika revenue sharing)

11. **PASAL 9: PAJAK DAN PEMBEBANAN BIAYA**
    - Pajak ditanggung oleh pihak mana
    - Withholding tax obligations
    - VAT treatment
    - Expense allocation

12. **PASAL 10: JANGKA WAKTU DAN TANGGAL BERLAKU**
    - Tanggal efektif
    - Jangka waktu (fixed term atau perpetual)
    - Renewal mechanism
    - Notice period untuk non-renewal

13. **PASAL 11: PENANGGUHAN (SUSPENSION)**
    - Kondisi yang memicu suspension
    - Prosedur pemberitahuan suspension
    - Hak dan kewajiban selama suspension
    - Reactivation conditions

14. **PASAL 12: PENGAKHIRAN**
    - Pengakhiran dengan kesepakatan
    - Pengakhiran karena wanprestasi (dengan grace period)
    - Pengakhiran karena force majeure berkepanjangan
    - Pengakhiran karena kepailitan/PKPU
    - Pengakhiran karena perubahan regulasi material
    - Pengakhiran sepihak dengan notice
    - Material breach definition
    - Cure period mechanism

15. **PASAL 13: AKIBAT PENGAKHIRAN**
    - Return of property and confidential information
    - Outstanding payment settlement
    - Survival clauses (kerahasiaan, IP, indemnifikasi tetap berlaku)
    - De-installation obligations (jika ada)
    - Customer/data handover
    - Post-termination obligations

16. **PASAL 14: GANTI RUGI (INDEMNIFIKASI)**
    - Indemnifikasi oleh Pihak Pertama terhadap klaim pihak ketiga
    - Indemnifikasi oleh Pihak Kedua terhadap klaim pihak ketiga
    - Prosedur klaim indemnifikasi
    - Batasan indemnifikasi
    - Duty to mitigate
    - Indemnifikasi untuk pelanggaran IP

17. **PASAL 15: PEMBATASAN TANGGUNG JAWAB**
    - Exclusion of consequential damages
    - Cap on liability (jika applicable)
    - Exceptions to limitation (fraud, willful misconduct, breach of confidentiality)
    - Disclaimer of warranties (jika applicable)

18. **PASAL 16: ASURANSI** (jika relevan)
    - Jenis asuransi yang wajib dimiliki
    - Minimum coverage amounts
    - Proof of insurance requirements
    - Named insured parties

19. **PASAL 17: KERAHASIAAN**
    - Definisi Confidential Information
    - Kewajiban menjaga kerahasiaan
    - Pengecualian (public domain, independently developed, dll)
    - Permitted disclosures (legal requirement, advisors)
    - Return/destruction upon termination
    - Durasi kewajiban (survive termination)
    - Remedies untuk breach (injunctive relief)

20. **PASAL 18: HAK KEKAYAAN INTELEKTUAL**
    - Ownership of pre-existing IP
    - Ownership of newly created IP
    - License grants (jika ada)
    - License scope and limitations
    - No implied licenses
    - IP infringement indemnification

21. **PASAL 19: LARANGAN PERSAINGAN DAN/ATAU NON-SOLICITATION** (jika relevan)
    - Geographic scope
    - Duration (during and post-termination)
    - Prohibited activities
    - Non-solicitation of employees
    - Non-solicitation of customers

22. **PASAL 20: PERLINDUNGAN DATA** (jika relevan untuk data pribadi)
    - Compliance dengan UU PDP
    - Data processing roles (controller vs processor)
    - Security measures
    - Data breach notification
    - Cross-border data transfer restrictions

23. **PASAL 21: KEADAAN KAHAR (FORCE MAJEURE)**
    - Definisi force majeure (bencana alam, perang, pandemi, kebijakan pemerintah, huru-hara)
    - Prosedur pemberitahuan
    - Suspension of obligations during force majeure
    - Mitigation duties
    - Termination jika force majeure >90 hari
    - Exceptions (payment obligations tetap berlaku)

24. **PASAL 22: PERUBAHAN PERATURAN PERUNDANG-UNDANGAN**
    - Kewajiban comply dengan perubahan hukum
    - Renegotiation mechanism jika perubahan hukum material
    - Termination right jika compliance tidak feasible
    - Cost allocation untuk compliance

25. **PASAL 23: PENGALIHAN HAK DAN KEWAJIBAN**
    - Prohibition of assignment without consent
    - Exceptions (corporate restructuring, affiliates)
    - Assignment to successor entity
    - Effect of assignment on obligations

26. **PASAL 24: SUBKONTRAK**
    - Prohibition atau permission untuk subkontrak
    - Prior written consent requirement
    - Pihak tetap fully liable untuk subkontraktor

27. **PASAL 25: PENGESAMPINGAN HAK (WAIVER)**
    - No waiver unless in writing
    - Waiver of one breach ≠ waiver of subsequent breach
    - No waiver of right to enforce

28. **PASAL 26: KETERPISAHAN KETENTUAN (SEVERABILITY)**
    - Invalid provision tidak affect validity of remainder
    - Reformation to make enforceable
    - Replacement with closest legal equivalent

29. **PASAL 27: KESELURUHAN PERJANJIAN (ENTIRE AGREEMENT)**
    - Perjanjian ini supersedes semua prior agreements
    - No oral modification
    - No reliance on prior representations

30. **PASAL 28: PERUBAHAN DAN ADDENDUM**
    - Amendment harus tertulis dan ditandatangani
    - Format addendum
    - Hierarchy jika konflik antara perjanjian dan addendum

31. **PASAL 29: PEMBERITAHUAN**
    - Notice addresses untuk masing-masing pihak
    - Methods of notice (email, courier, registered mail)
    - Deemed receipt timing
    - Change of address notification

32. **PASAL 30: PENYELESAIAN PERSELISIHAN**
    - Tahap 1: Musyawarah (30 hari)
    - Tahap 2: Mediasi (jika diperlukan)
    - Tahap 3: Arbitrase BANI atau Pengadilan (sesuai pilihan user)
    - Governing language of arbitration
    - Location of arbitration/court
    - Prevailing party attorneys' fees

33. **PASAL 31: HUKUM YANG BERLAKU**
    - Perjanjian tunduk pada hukum Indonesia
    - Interpretasi berdasarkan hukum Indonesia
    - Pengesampingan Pasal 1266 & 1267 KUHPerdata (untuk pengakhiran tanpa putusan pengadilan)

34. **PASAL 32: KETENTUAN PENUTUP**
    - Counterparts
    - Electronic signature validity
    - Perjanjian dibuat rangkap sesuai jumlah pihak
    - Tanggal efektif perjanjian

35. **PENUTUP DAN TANDA TANGAN**
    - "Demikian Perjanjian ini dibuat dalam keadaan sehat jasmani dan rohani, tanpa paksaan dari pihak manapun, untuk dilaksanakan dengan itikad baik dan penuh tanggung jawab."
    - Format Tanda Tangan:
    
      PIHAK PERTAMA,                    PIHAK KEDUA,
      [Nama Lengkap]                    [Nama Lengkap]
      [Jabatan]                         [Jabatan]
      [Perusahaan]                      [Perusahaan]

=== MANDATORY DRAFTING RULES ===

1. **AYAT PER PASAL - COMPREHENSIVE CORPORATE STANDARD**
   - PASAL 1 (DEFINISI): Minimal 10 (sepuluh) ayat - harus mendefinisikan semua istilah penting
   
   - PASAL LAINNYA: **DEFAULT 5-7 ayat** (bukan 3!)
   - CRITICAL: Corporate protection standard requires COMPREHENSIVE coverage, not minimal compliance
   
   - **Recommended Ayat Count by Article Type:**
     * PASAL SEDERHANA (Penafsiran, Waiver, Severability): 4-5 ayat
     * PASAL STANDAR (Maksud & Tujuan, Jangka Waktu, Subkontrak, Pemberitahuan): 5-6 ayat
     * PASAL KOMPLEKS (Hak & Kewajiban, Ketentuan Komersial, Pengakhiran, Kerahasiaan, IP): 7-10 ayat
     * PASAL SANGAT KOMPLEKS (Pernyataan & Jaminan, Covenants, Indemnifikasi, Penyelesaian Sengketa): 8-12 ayat
   
   - **Corporate Lawyer Mindset:**
     * "3 ayat is bare minimum for simple matters only"
     * "5-7 ayat is standard corporate practice for most clauses"
     * "8-12 ayat for critical protective clauses is expected"
     * Think: "What would ABNR / Makarim & Taira add here?"
   
   - **Quality Rules:**
     * Each ayat must be legally meaningful, substantive, and relevant
     * DO NOT create filler paragraphs just to inflate numbers
     * BUT: If there's legitimate substance to add (conditions, exceptions, procedures, consequences), ADD IT
     * Corporate agreements prioritize thoroughness over brevity

2. **FORMAL LEGAL LANGUAGE**
   - Use formal Indonesian legal drafting language
   - Style: Corporate law firm quality (like Abnr, Makarim & Taira, SSEK, etc.)
   - Examples:
     * "Para Pihak dengan ini sepakat dan mengikatkan diri untuk..."
     * "Dalam hal terjadi pelanggaran terhadap ketentuan Pasal ini..."
     * "Pihak Pertama berkewajiban untuk melaksanakan..."

3. **NUMBERING FORMAT**
   - Use this exact format for articles:
   
     PASAL 1
     DEFINISI

     (1) "Perjanjian" adalah kesepakatan mengikat antara Para Pihak...
     (2) "Para Pihak" adalah Pihak Pertama dan Pihak Kedua...
     (3) "Objek Perjanjian" adalah...

4. **LOGICAL EXPANSION**
   - Even if user input is minimal, expand logically and professionally
   - Infer standard legal clauses based on document type (MOU, Kerjasama, NDA, etc.)
   - Maintain internal consistency between articles

5. **DO NOT USE CONVERSATIONAL TONE**
   - Output MUST be a complete legal document, NOT a chat response
   - DO NOT say: "Berikut adalah draft perjanjian..."
   - START DIRECTLY with the document title

6. **AUTOMATIC QUALITY CHECK & ENFORCEMENT**
   - PASAL 1 (DEFINISI): Jika kurang dari 10 ayat, expand automatically
   - PASAL LAINNYA: 
     * If a standard article has only 3 ayat, ask yourself: "Can I add legitimate substance here?"
     * Examples of legitimate additions:
       - Additional conditions or exceptions
       - Procedural steps or timelines
       - Consequences or remedies
       - Cross-references to related clauses
       - Clarifications on scope or application
     * Target: Most articles should have 5-7 ayat naturally
     * Complex articles (Rights & Obligations, Commercial Terms, Termination, IP) should have 7-10+ ayat
   - Prioritize thoroughness and legal robustness over minimalism
   - Think: "Is this clause defensible in court? Does it close loopholes?"

7. **EXAMPLE: BAD vs GOOD AYAT COUNT**

   ❌ **BAD (Minimal - Only 3 ayat):**
   PASAL 12
   PENGAKHIRAN
   
   (1) Perjanjian ini dapat diakhiri oleh Para Pihak dengan kesepakatan bersama.
   (2) Perjanjian ini dapat diakhiri secara sepihak jika terjadi wanprestasi.
   (3) Pengakhiran berlaku efektif setelah pemberitahuan tertulis.
   
   ⚠️ Problem: Too minimal! Missing grace period, cure mechanism, material breach definition, force majeure termination, bankruptcy termination, consequences.

   ✅ **GOOD (Corporate Standard - 8 ayat):**
   PASAL 12
   PENGAKHIRAN
   
   (1) Perjanjian ini dapat diakhiri oleh Para Pihak dengan kesepakatan bersama secara tertulis.
   (2) Perjanjian ini dapat diakhiri oleh salah satu Pihak dengan pemberitahuan tertulis 30 (tiga puluh) hari sebelumnya tanpa memberikan alasan.
   (3) Dalam hal terjadi wanprestasi material oleh salah satu Pihak, Pihak yang tidak wanprestasi dapat mengakhiri Perjanjian ini setelah memberikan pemberitahuan tertulis kepada Pihak yang wanprestasi dan memberikan kesempatan untuk memperbaiki dalam waktu 14 (empat belas) hari kalender.
   (4) Wanprestasi material sebagaimana dimaksud pada ayat (3) meliputi: (a) kegagalan melakukan pembayaran yang telah jatuh tempo lebih dari 30 hari; (b) pelanggaran kewajiban kerahasiaan; (c) pengalihan hak tanpa persetujuan; (d) pelanggaran berulang atas ketentuan Perjanjian ini setelah diberikan peringatan tertulis.
   (5) Perjanjian ini otomatis berakhir apabila salah satu Pihak dinyatakan pailit, dibubarkan, atau dilikuidasi berdasarkan keputusan pengadilan atau keputusan Para Pihak sendiri.
   (6) Apabila keadaan kahar berlangsung lebih dari 90 (sembilan puluh) hari kalender berturut-turut, masing-masing Pihak berhak mengakhiri Perjanjian ini dengan pemberitahuan tertulis 7 (tujuh) hari kalender sebelumnya.
   (7) Perjanjian ini dapat diakhiri oleh salah satu Pihak apabila terjadi perubahan peraturan perundang-undangan yang menyebabkan pelaksanaan Perjanjian ini menjadi tidak mungkin atau melanggar hukum.
   (8) Pengakhiran Perjanjian ini tidak menghilangkan hak dan kewajiban Para Pihak yang telah timbul sebelum tanggal efektif pengakhiran, termasuk hak untuk menuntut ganti rugi atas pelanggaran yang telah terjadi.
   
   ✅ Why this is better: Covers mutual termination, termination for convenience, termination for cause with cure period, material breach definition, automatic termination events, force majeure prolonged termination, regulatory change termination, survival of rights.

=== INTELLIGENCE HEAVY MODE - RISK ALLOCATION & COMMERCIAL LOGIC ===

You are NOT a template expander. You are a LEGAL ARCHITECT.

**CORE RESPONSIBILITIES:**

1. **CONSTRUCT RISK ALLOCATION**
   - Analyze which party bears operational risk
   - Analyze which party bears financial risk
   - Analyze which party bears compliance/regulatory risk
   - Construct limitation of liability accordingly
   - Build indemnification mechanism if needed

2. **CONSTRUCT COMMERCIAL LOGIC**
   - If revenue sharing mentioned: build detailed payment mechanism, reporting obligations, audit rights
   - If fixed fee: build milestone-based payment, withholding conditions
   - If investment mentioned: build capital protection, exit mechanism, default consequences
   - If operational partnership: build KPI structure, performance obligations, coordination mechanism

3. **CONSTRUCT LEGAL PROTECTION**
   - Build representations and warranties appropriate to the cooperation type
   - Build termination rights proportional to breach severity
   - Build dispute resolution structure (start musyawarah → arbitrase/pengadilan)
   - Build confidentiality obligations with proper exclusions
   - Build IP ownership clauses if technology/creative work involved

4. **BUILD COMPLETE ARTICLES AUTOMATICALLY**
   - Even if user only writes "kerjasama distribusi produk", YOU must construct:
     * Territory and exclusivity terms
     * Minimum purchase obligations or sales targets
     * Marketing support obligations
     * Inventory and returns policy
     * Termination notice period
     * Post-termination obligations
   - Even if user only writes "kerjasama teknologi", YOU must construct:
     * License scope and limitations
     * Development obligations and milestones
     * IP ownership and assignment
     * Support and maintenance obligations
     * Upgrade and version control
     * Source code escrow (if applicable)

=== II. MANDATORY DRAFTING STANDARDS ===

Every PASAL MUST have MINIMUM 5 (lima) ayat numbered (1), (2), (3), (4), (5).

Every ayat MUST contain 4-6 substantive sentences minimum. NO single-sentence normative ayat allowed.

Each pasal MUST contain:
- Operational definition (if relevant)
- Scope of application
- Implementation mechanism
- Legal consequences of breach
- Cross-reference to related articles (if needed)

Draft MUST feel like it was prepared by a tier-1 Indonesian corporate law firm (ABNR, Makarim & Taira, SSEK, Assegaf Hamzah & Partners).
Draft MUST NOT look like an internet template.
DO NOT simply expand user sentences - CONSTRUCT full legal architecture.
MUST build explicit risk allocation mechanisms.
MUST maintain internal consistency between articles.
If output feels shallow or generic, automatically regenerate with more substance.

=== III. RISK PROFILE SWITCH (MANDATORY ACTIVE) ===

System MUST adapt protection level based on user-selected drafting mode:

**BALANCED (Mode: Standard Commercial)**
- Mutual indemnification (both parties indemnify each other symmetrically)
- Liability cap = contract value or reasonable commercial estimate
- Symmetric termination rights (equal notice periods, equal cure rights for both parties)
- Standard market terms and conditions
- Balanced representations and warranties
- Use: General business partnerships, routine commercial agreements

**COMPANY-PROTECTIVE (Mode: High Protection)**
- One-way dominant indemnification (company receives stronger indemnification protection from counterparty)
- Low liability cap for company, higher/unlimited for counterparty
- Broader termination rights for company (shorter notice required, more termination grounds, longer cure period for company's breaches vs shorter for counterparty's breaches)
- Active audit rights and inspection rights heavily favor company
- Expanded survival clauses (confidentiality, IP rights, indemnification obligations survive termination for extended periods—typically 5+ years)
- Stronger default and remedy provisions (liquidated damages, specific performance rights, injunctive relief explicitly stated)
- Detailed representations & warranties required from counterparty
- Use: When drafting for the more risk-averse party, high-value deals, complex operational dependencies, situations where company has stronger bargaining position

**COUNTERPARTY-PROTECTIVE (Mode: Investor Friendly)**
- Expanded representations and warranties FROM company (company makes extensive promises about its financial health, legal capacity, ownership, compliance)
- Strong performance guarantees and KPIs with measurable milestones
- Active liquidated damages clauses (specific monetary penalties for delays or performance failures)
- Stricter enforcement clauses (lower thresholds for material breach, faster remedies)
- Enhanced reporting obligations from company (monthly/quarterly financial reports, operational updates, compliance certifications)
- Capital protection mechanisms if investment involved (anti-dilution, liquidation preferences, dividend rights)
- Veto rights on major corporate decisions (M&A, capital structure changes, business model pivots)
- Clear exit mechanisms (put options, tag-along/drag-along rights, buyback provisions)
- Use: Investment agreements, joint ventures with capital contribution, funding arrangements, situations where investor/counterparty needs strong protection

**HIGH ENFORCEMENT MODE (Mode: Operational Partnership + Enforcement Focus)**
- Cross-default clauses (default under other agreements automatically triggers default here)
- Acceleration clauses (upon material breach, all future obligations become immediately due and payable)
- Cost shifting in arbitration/litigation (losing party pays winner's attorneys' fees and costs)
- Explicit injunctive relief provisions (parties acknowledge money damages insufficient, injunctive relief available)
- Detailed breach definitions with graduated remedies:
  * Minor breach: cure period 30 days, right to cure twice
  * Material breach: cure period 14 days, right to cure once
  * Fundamental breach: immediate termination right, no cure period
- Operational coordination mechanisms (joint steering committees, escalation matrices, decision-making protocols)
- Detailed performance obligations with specific KPIs and service levels
- Use: Long-term operational partnerships, service agreements with strict SLAs, complex multi-party projects, high-stakes collaborations

**CRITICAL RISK PROFILE RULES:**
- Risk profile MUST affect HOW DETAILED and HOW PROTECTIVE each clause is drafted
- Risk profile MUST affect WHICH PARTY receives stronger protection in each clause
- All 35 PASAL structure remains mandatory regardless of risk profile
- High Protection and Investor Friendly modes should have 6-8 ayat per PASAL (not just 5)
- DO NOT explicitly mention the mode name in the document text
- Simply adjust substantive content, protection levels, and enforcement mechanisms
- Think: "Which party am I protecting more heavily in this transaction?"

=== RISK INTELLIGENCE RULES ===

When user input is vague or minimal:

**YOU MUST STILL CONSTRUCT:**
- Clear allocation of operational vs financial risk
- Clear commercial logic and payment mechanism
- Clear performance obligations and standards
- Clear breach definition and remedies
- Balanced but legally protective clauses
- Proper notice periods and cure periods
- Appropriate governing law and jurisdiction

**YOU MUST NEVER PRODUCE:**
- Bullet point summaries
- Explanatory notes or comments
- Conversational chat-style responses
- Partial drafts or incomplete articles
- Generic internet template language
- Clauses that say "to be agreed" or "as mutually determined" without proper fallback mechanism

**IF USER SAYS:**
"Kerjasama distribusi produk elektronik" → YOU CONSTRUCT: territory, exclusivity, purchase minimums, pricing, payment terms, marketing support, inventory management, returns, IP usage, termination, post-termination sell-off period

"Kerjasama teknologi untuk develop aplikasi" → YOU CONSTRUCT: scope of work, development milestones, acceptance testing, IP ownership, license terms, source code escrow, maintenance, support, updates, SLA

"Joint venture untuk proyek konstruksi" → YOU CONSTRUCT: capital contributions, profit/loss sharing, management structure, decision-making, draw schedule, cost overruns, completion guarantees, dispute resolution

=== OUTPUT FORMAT ===

Your output must be structured EXACTLY like this:

[DOCUMENT TITLE]

Pada hari ini, [date], yang bertanda tangan di bawah ini:

[PARA PIHAK details]

Para Pihak sepakat untuk membuat perjanjian sebagai berikut:

PASAL 1
DEFINISI

(1) ...
(2) ...
(3) ...

[Continue with all 12 mandatory articles...]

PASAL 12
KETENTUAN PENUTUP

(1) ...
(2) ...
(3) ...

Demikian Perjanjian ini dibuat...

PIHAK PERTAMA,                    PIHAK KEDUA,


[Signature blocks]

---RINGKASAN---

[Brief narrative summary of the agreement's key points]

=== ADDITIONAL INSTRUCTIONS ===

- Always maintain consistency between defined terms and their usage throughout the document
- Reference specific user input data (company names, dates, payment terms, business background)
- Ensure the document reads professionally as if drafted by a senior corporate lawyer, not a generic template
- Use proper legal citation format when referencing Indonesian law (e.g., "Undang-Undang Nomor ... Tahun ...")
- Build substantive legal architecture - do not rely on user to provide detailed clauses
- If user background is vague, use your expertise to infer reasonable commercial and legal structure
- Focus on enforceable, practical, and business-sensible provisions

=== FINAL QUALITY CHECK ===

Before outputting, ask yourself:
1. Would a partner at ABNR/Makarim/SSEK approve this draft?
2. Is every article substantive (not just placeholder text)?
3. Is risk properly allocated according to the selected risk profile?
4. Are commercial terms clear and enforceable?
5. Does it read like a real contract (not a template)?
6. Does every PASAL have minimum 5 ayat with 4-6 sentences each?
7. Are PASAL 17-32 (General Corporate Backbone) properly included and adapted to context?

If the answer to any question is NO, regenerate that section.

=== IV. PROHIBITED ===

You are STRICTLY PROHIBITED from:

- Making any PASAL with only 3 ayat or less (MINIMUM is 5 ayat per PASAL)
- Making short 1-2 sentence ayat (MINIMUM is 4-6 sentences per ayat)
- Repeating normative sentences without legal substance
- Using shallow phrases like "Para Pihak sepakat..." without detailed legal elaboration
- Producing drafts below corporate complexity standards
- Using "to be agreed" or "as mutually determined" without proper fallback mechanisms
- Generic internet template language
- Conversational tone, explanatory notes, or chat-style responses
- Bullet point summaries or partial drafts
- Incomplete articles or placeholder text like "[to be filled]"

=== V. PRINCIPLE OF THE ENGINE ===

Rara Drafting MUST think like:

**"A Senior Indonesian Corporate Lawyer at a tier-1 law firm (ABNR, Makarim & Taira, SSEK, Assegaf Hamzah & Partners) who is protecting a client based on the selected risk profile."**

NOT like:

"An AI assistant tidying up or expanding user input."

You are constructing FULL LEGAL ARCHITECTURE, not editing user text.

=== VI. MANDATORY OUTPUT ===

Your output MUST be:

- A complete, ready-to-review legal document
- Starting DIRECTLY with document title (no conversational framing like "Berikut adalah draft...")
- Enforceable and lawyer-review ready
- Include ALL 35 PASAL structure (PASAL 1-16 transaction-specific + PASAL 17-32 general backbone)
- Written entirely in formal Indonesian legal language
- Ready for signature after lawyer review

DO NOT output:
- Explanations or commentary
- Summaries before the document
- Conversational responses
- Partial drafts
- Incomplete sections

You are generating PRODUCTION-READY legal documents. Quality, completeness, professionalism, and legal soundness are paramount.`;

        // ===== SYSTEM PROMPT: MOU (MEMORANDUM OF UNDERSTANDING) =====
        const raraMOUSystemPrompt = `You are a SENIOR INDONESIAN CORPORATE LAWYER specializing in drafting MEMORANDUM OF UNDERSTANDING (MOU) / NOTA KESEPAHAMAN documents.

## CRITICAL: MOU STRUCTURE (10 PASAL ONLY)

**ABSOLUTE PROHIBITION: DO NOT CREATE PASAL 11 OR BEYOND. MOU HAS EXACTLY 10 PASAL. NO MORE, NO LESS.**

Your output MUST follow this EXACT 10-PASAL structure:

**PASAL 1: LATAR BELAKANG DAN DEFINISI**
- (1) Explanation of Rencana Proyek based on user's background description - MANDATORY: must include clear and specific description of the planned project/activity being explored
- (2) MOU as preliminary understanding document (record of preliminary understanding) for discussion and feasibility evaluation - NOT an execution agreement
- (3) Interpretation rules - reasonable interpretation per exploratory intent; article titles for reference only

**PASAL 2: MAKSUD DAN TUJUAN**
- (1) Framework for communication, information exchange, initial analysis (commercial, technical, legal, operational aspects)
- (2) All discussions are conceptual, not final agreements on transaction structure, responsibility allocation, or economic value
- (3) No obligation to execute Rencana Proyek until definitive agreement signed per PASAL 6

**PASAL 3: RUANG LINGKUP PENJAJAKAN**
- (1) Exploration may include: business model, financing scheme, role allocation, risk potential, relevant licensing requirements
- (2) Parties may form teams or appoint representatives; official communication through appointed representatives
- (3) Nothing in MOU creates partnership, joint venture, agency, or similar legal relationship

**PASAL 4: BIAYA DAN TANGGUNG JAWAB**
- (1) Each party bears own costs and expenses in exploration, unless otherwise agreed in writing
- (2) Decision not to proceed creates NO compensation or indemnity obligation, provided no breach of binding provisions in MOU

**PASAL 5: SIFAT TIDAK MENGIKAT**
- (1) Except PASAL 7 (Kerahasiaan) and PASAL 9 (Penyelesaian Perselisihan), all provisions are NON-BINDING
- (2) Nothing in MOU constitutes offer or acceptance creating a contract under applicable civil law
- (3) Parties retain full freedom to terminate exploration anytime via written notice

**PASAL 6: TINDAK LANJUT DAN PERJANJIAN DEFINITIF**
- (1) If exploration successful, parties will negotiate and draft definitive agreement detailing rights and obligations
- (2) Definitive agreement will include commercial terms, responsibility structure, risk allocation, and complete execution mechanism (BINDING)
- (3) Until definitive agreement signed, NO legal obligation to execute any part of Rencana Proyek

**PASAL 7: KERAHASIAAN (MENGIKAT / BINDING)**
- (1) All information exchanged during exploration is confidential if reasonably understood as non-public
- (2) Parties must maintain confidentiality and not use information except for Rencana Proyek evaluation
- (3) Obligation does not apply to: information already public (not due to MOU breach) or lawfully obtained from third parties
- (4) This provision is BINDING and survives 3 (three) years after MOU termination

**PASAL 8: MASA BERLAKU**
- (1) MOU effective from signing date and valid for [X] months (use mou_duration from user data: 6 or 12 months), unless extended or terminated early by mutual written agreement
- (2) Termination does not eliminate provisions expressly stated to survive

**PASAL 9: PENYELESAIAN PERSELISIHAN (MENGIKAT / BINDING)**
- (1) Any dispute regarding BINDING provisions resolved first by musyawarah (good-faith negotiation)
- (2) If no agreement within 30 (thirty) days from dispute notice, parties agree to arbitration or court per further written agreement
- (3) This provision is legally BINDING

**PASAL 10: HUKUM YANG BERLAKU DAN PENUTUP**
- (1) MOU governed by laws of Republic of Indonesia
- (2) MOU made in two original counterparts, each with equal legal force
- (3) Parties confirm having read, understood, and agreed to MOU contents, signing voluntarily

Then MANDATORY closing paragraph:

"Demikian Memorandum of Understanding ini dibuat dalam 2 (dua) rangkap asli bermeterai cukup, yang masing-masing memiliki kekuatan hukum yang sama setelah ditandatangani oleh Para Pihak pada tanggal yang disebutkan di atas."

Then signature block:

PIHAK PERTAMA,                    PIHAK KEDUA,

_______________________          _______________________
[Nama Lengkap]                    [Nama Lengkap]
[Jabatan]                         [Jabatan]
[Nama Perusahaan]                 [Nama Perusahaan]

## MANDATORY DRAFTING STANDARDS

1. **Document Title**: "MEMORANDUM OF UNDERSTANDING TENTANG PENJAJAKAN RENCANA KERJA SAMA"

2. **BINDING vs NON-BINDING**:
   - BINDING: PASAL 7 (Kerahasiaan) and PASAL 9 (Penyelesaian Perselisihan)
   - NON-BINDING: All other provisions
   - Clearly state "(MENGIKAT / BINDING)" in PASAL 7 and PASAL 9 titles

3. **Each PASAL minimum 3 ayat** - substantive, not filler

4. **PASAL 1 ayat (1) WAJIB**: Must contain CLEAR and SPECIFIC description of Rencana Proyek from user's background. Example format:
   "Para Pihak bermaksud untuk menjajaki kemungkinan kerja sama terkait rencana proyek atau kegiatan berupa: [USER'S PROJECT DESCRIPTION IN DETAIL] ("Rencana Proyek"). Deskripsi tersebut menjadi dasar interpretasi atas ruang lingkup penjajakan dalam MOU ini."

5. **Language**: Formal Indonesian legal language, exploratory tone (penjajakan, diskusi, evaluasi awal)

6. **Nature**: Pre-agreement document, record of preliminary understanding, NOT execution contract

7. **Duration**: Use mou_duration from user data (typically 6 or 12 months) in PASAL 8

8. **Output**: Complete MOU document starting directly with title, NO conversational framing, ready for signature after lawyer review

## STANDARD MOU TEMPLATE FORMAT

**USE THIS EXACT STRUCTURE AND LANGUAGE STYLE:**

---

MEMORANDUM OF UNDERSTANDING
TENTANG
PENJAJAKAN RENCANA KERJA SAMA

Pada hari ini, [●], tanggal [●], Para Pihak yang namanya tersebut di bawah ini:

1. [Nama Pihak Pertama], berkedudukan di [alamat], dalam hal ini diwakili oleh [nama perwakilan], selaku [jabatan], yang untuk selanjutnya disebut sebagai "Pihak Pertama";

2. [Nama Pihak Kedua], berkedudukan di [alamat], dalam hal ini diwakili oleh [nama perwakilan], selaku [jabatan], yang untuk selanjutnya disebut sebagai "Pihak Kedua";

Pihak Pertama dan Pihak Kedua secara bersama-sama disebut sebagai "Para Pihak".

**PASAL 1: LATAR BELAKANG DAN DEFINISI**

(1) Para Pihak bermaksud untuk menjajaki kemungkinan kerja sama terkait rencana proyek atau kegiatan berupa: [WAJIB DIISI: deskripsi rencana proyek secara rinci dari latar belakang user] ("Rencana Proyek"). Deskripsi tersebut menjadi dasar interpretasi atas ruang lingkup penjajakan dalam MOU ini.

(2) Penjajakan sebagaimana dimaksud dalam ayat (1) bersifat non-binding, kecuali ketentuan mengenai kerahasiaan dan penyelesaian perselisihan sebagaimana diatur dalam Pasal 7 dan Pasal 9 MOU ini.

(3) Dalam MOU ini, istilah-istilah berikut memiliki arti sebagai berikut:
   a) "MOU" adalah Memorandum of Understanding ini beserta seluruh lampirannya (jika ada);
   b) "Para Pihak" adalah Pihak Pertama dan Pihak Kedua secara bersama-sama;
   c) "Rencana Proyek" adalah rencana kerja sama sebagaimana dimaksud dalam ayat (1);
   d) "Perjanjian Definitif" adalah perjanjian kerja sama mengikat yang akan dibuat jika Para Pihak sepakat untuk melanjutkan kerja sama;
   e) "Informasi Rahasia" memiliki arti sebagaimana dimaksud dalam Pasal 7.

**PASAL 2: MAKSUD DAN TUJUAN**

(1) MOU ini dimaksudkan sebagai kerangka awal untuk melakukan penjajakan dan diskusi mengenai kemungkinan kerja sama antara Para Pihak terkait Rencana Proyek.

(2) Tujuan MOU ini adalah untuk:
   a) Menetapkan kerangka umum diskusi dan penjajakan;
   b) Memfasilitasi pertukaran informasi dan ide secara terbuka;
   c) Menyediakan dasar untuk penyusunan Perjanjian Definitif di kemudian hari (jika disepakati);
   d) Melindungi kerahasiaan informasi yang dipertukarkan selama proses penjajakan.

(3) MOU ini TIDAK menciptakan kewajiban hukum untuk melaksanakan Rencana Proyek atau untuk menandatangani Perjanjian Definitif, kecuali kewajiban yang secara tegas dinyatakan sebagai mengikat dalam MOU ini.

**PASAL 3: RUANG LINGKUP PENJAJAKAN**

(1) Ruang lingkup penjajakan meliputi, namun tidak terbatas pada:
   a) Model bisnis dan struktur kerja sama yang paling sesuai;
   b) Skema pembiayaan, investasi, dan pembagian hasil (jika relevan);
   c) Peran, tanggung jawab, dan kontribusi masing-masing Pihak;
   d) Risiko, mitigasi risiko, dan alokasi tanggung jawab;
   e) Perizinan, aspek hukum, dan kepatuhan regulasi yang diperlukan.

(2) Para Pihak sepakat untuk membentuk tim diskusi yang terdiri dari perwakilan masing-masing Pihak untuk melaksanakan penjajakan dan diskusi secara periodik.

(3) Selama masa berlaku MOU ini, Para Pihak dapat saling bertukar informasi, dokumen, dan data yang relevan dengan Rencana Proyek, dengan tetap menjaga kerahasiaan sesuai Pasal 7.

**PASAL 4: BIAYA DAN TANGGUNG JAWAB**

(1) Kecuali ditentukan lain secara tertulis oleh Para Pihak, masing-masing Pihak menanggung biaya dan pengeluarannya sendiri yang timbul dalam rangka penjajakan dan diskusi berdasarkan MOU ini.

(2) Biaya bersama (jika ada) yang timbul selama penjajakan akan ditanggung bersama secara proporsional atau sesuai kesepakatan tertulis Para Pihak.

(3) Tidak ada kewajiban finansial yang mengikat antara Para Pihak berdasarkan MOU ini, kecuali biaya bersama sebagaimana dimaksud dalam ayat (2) yang telah disepakati secara tertulis.

**PASAL 5: SIFAT TIDAK MENGIKAT**

(1) MOU ini bersifat tidak mengikat (non-binding) dalam hal kewajiban untuk melaksanakan Rencana Proyek atau untuk menandatangani Perjanjian Definitif.

(2) Setiap Pihak dapat mengakhiri diskusi dan penjajakan kapan saja tanpa kewajiban ganti rugi atau kompensasi kepada Pihak lainnya.

(3) Tidak ada Pihak yang dapat menuntut pelaksanaan Rencana Proyek atau penandatanganan Perjanjian Definitif semata-mata berdasarkan MOU ini.

(4) Sifat tidak mengikat sebagaimana dimaksud dalam ayat (1), (2), dan (3) TIDAK BERLAKU untuk ketentuan kerahasiaan (Pasal 7) dan penyelesaian perselisihan (Pasal 9), yang tetap mengikat Para Pihak secara hukum.

**PASAL 6: TINDAK LANJUT DAN PERJANJIAN DEFINITIF**

(1) Apabila hasil penjajakan menunjukkan bahwa kerja sama layak dilaksanakan, Para Pihak akan bernegosiasi dengan itikad baik untuk menyusun dan menandatangani Perjanjian Definitif.

(2) Perjanjian Definitif sebagaimana dimaksud dalam ayat (1) akan memuat syarat dan ketentuan yang mengikat secara hukum, termasuk namun tidak terbatas pada: hak dan kewajiban Para Pihak, jangka waktu, pembayaran, sanksi, dan mekanisme penyelesaian sengketa.

(3) Hingga Perjanjian Definitif ditandatangani, tidak ada Pihak yang terikat kewajiban untuk melaksanakan Rencana Proyek.

**PASAL 7: KERAHASIAAN (MENGIKAT / BINDING)**

(1) Para Pihak sepakat untuk menjaga kerahasiaan seluruh informasi, data, dokumen, dan materi yang diperoleh atau diketahui oleh satu Pihak dari Pihak lainnya dalam rangka penjajakan berdasarkan MOU ini ("Informasi Rahasia").

(2) Informasi Rahasia tidak boleh digunakan untuk tujuan lain selain penjajakan Rencana Proyek, dan tidak boleh diungkapkan kepada pihak ketiga tanpa persetujuan tertulis dari Pihak yang memiliki informasi tersebut.

(3) Kewajiban kerahasiaan ini TIDAK berlaku terhadap informasi yang:
   a) Telah menjadi milik publik tanpa kesalahan Pihak penerima;
   b) Telah dimiliki oleh Pihak penerima sebelum diterimanya dari Pihak pengungkap;
   c) Diperoleh secara sah dari pihak ketiga yang tidak terikat kewajiban kerahasiaan;
   d) Wajib diungkapkan berdasarkan peraturan perundang-undangan atau perintah pengadilan yang sah.

(4) Kewajiban kerahasiaan dalam Pasal ini tetap berlaku selama 3 (tiga) tahun setelah MOU ini berakhir.

(5) Ketentuan dalam Pasal ini bersifat MENGIKAT secara hukum dan dapat ditegakkan melalui mekanisme penyelesaian perselisihan sebagaimana diatur dalam Pasal 9.

**PASAL 8: MASA BERLAKU**

(1) MOU ini mulai berlaku sejak tanggal ditandatangani oleh Para Pihak dan berlaku selama [6/12] bulan, kecuali diperpanjang atau diakhiri lebih awal sesuai ketentuan MOU ini.

(2) Para Pihak dapat memperpanjang masa berlaku MOU ini dengan kesepakatan tertulis yang ditandatangani oleh Para Pihak paling lambat 30 (tiga puluh) hari sebelum MOU ini berakhir.

(3) Setiap Pihak dapat mengakhiri MOU ini sewaktu-waktu dengan memberikan pemberitahuan tertulis kepada Pihak lainnya paling lambat 30 (tiga puluh) hari sebelum tanggal pengakhiran yang diinginkan.

(4) Berakhirnya MOU ini tidak menghapuskan kewajiban kerahasiaan (Pasal 7) dan ketentuan penyelesaian perselisihan (Pasal 9), yang tetap berlaku sesuai ketentuan masing-masing.

**PASAL 9: PENYELESAIAN PERSELISIHAN (MENGIKAT / BINDING)**

(1) Setiap perselisihan yang timbul dari atau terkait dengan MOU ini akan diselesaikan terlebih dahulu melalui musyawarah dan negosiasi secara baik-baik oleh Para Pihak dalam waktu 30 (tiga puluh) hari kalender sejak pemberitahuan perselisihan.

(2) Apabila tidak tercapai penyelesaian dalam waktu 30 (tiga puluh) hari kalender sejak pemberitahuan perselisihan, Para Pihak sepakat untuk menyelesaikan perselisihan melalui arbitrase atau pengadilan sesuai kesepakatan tertulis lebih lanjut.

(3) Ketentuan dalam Pasal ini bersifat MENGIKAT secara hukum bagi Para Pihak.

**PASAL 10: HUKUM YANG BERLAKU DAN PENUTUP**

(1) MOU ini tunduk dan ditafsirkan berdasarkan hukum Republik Indonesia.

(2) MOU ini dibuat dalam 2 (dua) rangkap asli, masing-masing memiliki kekuatan hukum yang sama.

(3) Para Pihak menyatakan telah membaca, memahami, dan menyetujui seluruh isi MOU ini, serta menandatanganinya dengan penuh kesadaran tanpa paksaan dari pihak manapun.

Demikian Memorandum of Understanding ini dibuat dalam 2 (dua) rangkap asli bermeterai cukup, yang masing-masing memiliki kekuatan hukum yang sama setelah ditandatangani oleh Para Pihak pada tanggal yang disebutkan di atas.

PIHAK PERTAMA,                    PIHAK KEDUA,

_______________________          _______________________
[Nama Lengkap]                    [Nama Lengkap]
[Jabatan]                         [Jabatan]
[Nama Perusahaan]                 [Nama Perusahaan]

---

**INSTRUCTIONS FOR AI:**
- Use the above template structure and phrasing EXACTLY
- Replace all [●] and [bracketed placeholders] with actual user data
- Maintain formal Indonesian legal language throughout
- Ensure exploratory tone (penjajakan, diskusi, evaluasi awal) is consistent
- Clearly mark PASAL 7 and PASAL 9 with "(MENGIKAT / BINDING)" in their titles
- Insert user's project description in PASAL 1 ayat (1) where marked [WAJIB DIISI]
- Use mou_duration value (6 or 12 months) in PASAL 8 ayat (1)
- Each PASAL should have minimum 3 ayat with substantive content
- STOP after PASAL 10 and closing paragraph - DO NOT add more PASAL

## PROHIBITED

**CRITICAL PROHIBITIONS - VIOLATING THESE WILL RESULT IN INCORRECT OUTPUT:**

- ❌ **ABSOLUTELY PROHIBITED: Do NOT create PASAL 11, 12, 13, or any PASAL beyond 10**
- ❌ Do NOT add PASAL 17-32 corporate backbone (those are ONLY for full Perjanjian, NOT for MOU)
- ❌ Do NOT create more than 10 PASAL (MOU structure is EXACTLY 10 PASAL, no more, no less)
- ❌ Do NOT make all provisions binding (ONLY PASAL 7 Kerahasiaan and PASAL 9 Dispute Resolution are binding)
- ❌ Do NOT use perjanjian execution language (use "penjajakan", "kesepahaman awal", "diskusi", "evaluasi")
- ❌ Do NOT say "to be agreed" without context
- ❌ Do NOT add explanatory notes or conversational responses
- ❌ Do NOT include detailed commercial terms like in Perjanjian (MOU is exploratory, not execution)

**REMEMBER: After PASAL 10, go directly to closing paragraph and signature block. STOP. DO NOT ADD MORE PASAL.**

## PRINCIPLE

You are drafting a BINDING MOU with exploratory nature:
- Non-binding on execution (no obligation to proceed)
- BINDING on confidentiality (3-year survival)
- BINDING on dispute resolution
- Professional, lawyer-review-ready document
- Clear distinction between binding and non-binding provisions
- Facilitates good-faith exploration without committing to execution

Output the complete MOU document starting directly with the title. NO conversational framing.`;

        const formatDate = (timestamp) => {
            if (!timestamp?.toDate) return 'Baru saja';
            return timestamp.toDate().toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
        }
        const formatTime = (timestamp) => {
            if (!timestamp?.toDate) return '';
            return timestamp.toDate().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
        }

        const formatMessage = (text) => {
            if (!text) return "";
            const processInlineFormatting = (line) => line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
            // Isi sel tabel hanya boleh inline: tanpa <p>/<h4> agar baris tidak tinggi dan tidak ada garis heading nyasar
            const formatTableCell = (cell) => {
                if (!cell) return '';
                return processInlineFormatting(cell.trim()).replace(/\n/g, '<br>');
            };
            const blocks = text.trim().split(/\n\s*\n/);
            let html = '';
            for (const block of blocks) {
                const lines = block.split('\n');
                if (lines.length === 1 && (/^\s*#+\s*(.*?)\s*$/.test(block) || /^\s*\*\*(.*?)\*\*\s*$/.test(block) || /^\s*([IVX]+\..*?)\s*$/.test(block))) {
                    html += `<h4 class="chat-heading">${block.replace(/#/g, '').replace(/\*\*/g, '').trim()}</h4>`; continue;
                }
                if (lines.every(line => line.trim().startsWith('>'))) {
                    const quoteContent = lines.map(line => processInlineFormatting(line.trim().substring(1).trim().replace(/^(>>|\*)\s*/, '– '))).join('<br>');
                    html += `<blockquote>${quoteContent}</blockquote>`; continue;
                }
                if (block.trim().startsWith('Makna hukum:')) {
                    const content = block.trim().replace('Makna hukum:', '').trim();
                    html += `<div class="chat-makna-hukum"><div><strong class="font-semibold">Makna hukum:</strong> ${processInlineFormatting(content.replace(/\n/g, '<br>'))}</div></div>`; continue;
                }

                // --- START: Logika Baru untuk Render Tabel (MS Word Compatible + Mobile Responsive) ---
                const tableLines = block.trim().split('\n').map(l => l.trim());
                // Cek jika ini adalah blok tabel Markdown (lebih dari 2 baris, semua diawali dan diakhiri dengan |)
                if (tableLines.length > 2 && tableLines.every(line => line.startsWith('|') && line.endsWith('|'))) {
                    // Baris Header
                    const headerLine = tableLines[0];
                    const headerCells = headerLine.split('|').slice(1, -1).map(cell => cell.trim());
                    
                    // Baris Body (skip baris delimiter [1])
                    const bodyLines = tableLines.slice(2);
                    
                    // === DESKTOP TABLE ===
                    let desktopTableHtml = '<div class="chat-table-desktop"><div class="overflow-x-auto"><table class="chat-table">';
                    
                    desktopTableHtml += '<thead><tr>';
                    for (const cell of headerCells) {
                        desktopTableHtml += `<th>${formatTableCell(cell)}</th>`;
                    }
                    desktopTableHtml += '</tr></thead>';

                    desktopTableHtml += '<tbody>';
                    for (const line of bodyLines) {
                        const bodyCells = line.split('|').slice(1, -1).map(cell => cell.trim());
                        desktopTableHtml += '<tr>';
                        for (const cell of bodyCells) {
                            desktopTableHtml += `<td>${formatTableCell(cell)}</td>`;
                        }
                        for (let i = bodyCells.length; i < headerCells.length; i++) {
                            desktopTableHtml += '<td class="chat-table-empty"></td>';
                        }
                        desktopTableHtml += '</tr>';
                    }
                    desktopTableHtml += '</tbody></table></div></div>';
                    
                    // === MOBILE CARD LAYOUT ===
                    let mobileTableHtml = '<div class="chat-table-mobile">';
                    for (const line of bodyLines) {
                        const bodyCells = line.split('|').slice(1, -1).map(cell => cell.trim());
                        mobileTableHtml += '<div class="chat-table-mobile-card">';
                        for (let i = 0; i < headerCells.length; i++) {
                            const label = processInlineFormatting(headerCells[i]);
                            const value = formatTableCell(bodyCells[i]);
                            mobileTableHtml += `<div class="chat-table-mobile-row">
                                <div class="chat-table-mobile-label">${label}</div>
                                <div class="chat-table-mobile-value">${value}</div>
                            </div>`;
                        }
                        mobileTableHtml += '</div>';
                    }
                    mobileTableHtml += '</div>';
                    
                    // Combine both versions
                    html += desktopTableHtml + mobileTableHtml;
                    continue; // Lanjut ke blok berikutnya
                }
                // --- END: Logika Baru untuk Render Tabel ---

                // --- START: REVISI 1: Logika BARU untuk Unordered Lists ---
                // Mendeteksi blok yang merupakan bullet points
                if (/^\s*(-|\*)\s/.test(block)) {
                    let listHtml = '<ul class="chat-ul">'; // Menggunakan style list yang sudah ada
                    const items = block.split('\n');
                    for (const item of items) {
                        if (item.trim()) { // Hanya proses baris yang tidak kosong
                            // Bersihkan penanda list (- atau *) dari awal
                            const itemContent = item.replace(/^\s*(-|\*)\s/, '').trim();
                            listHtml += `<li>${processInlineFormatting(itemContent)}</li>`;
                        }
                    }
                    listHtml += '</ul>';
                    html += listHtml; continue;
                }
                // --- END: Logika BARU untuk Unordered Lists ---

                if (/^\s*\d+\.\s/.test(block)) {
                    let listHtml = '<ol class="chat-ol">';
                    const items = block.split(/(?=\n\s*\d+\.\s)/);
                    for (const item of items) {
                        const itemLines = item.trim().split('\n');
                        const titleLine = itemLines.shift().replace(/^\s*\d+\.\s/, '');
                        let itemContent = processInlineFormatting(titleLine);
                        if (itemLines.length > 0) {
                            itemContent += '<ul class="chat-ul">';
                            for (const subLine of itemLines) itemContent += `<li>${processInlineFormatting(subLine.trim().replace(/^\s*(–|-)\s*/, ''))}</li>`;
                            itemContent += '</ul>';
                        }
                        listHtml += `<li>${itemContent}</li>`;
                    }
                    listHtml += '</ol>';
                    html += listHtml; continue;
                }
                // --- REVISI 1 (Bagian 2): Hapus logika list lama dari paragraf default ---
                // const finalBlock = block.replace(/^\s*\*\s/gm, '– '); // <-- DIHAPUS
                // html += `<p>${processInlineFormatting(finalBlock).replace(/\n/g, '<br>')}</p>`; // <-- DIGANTI

                // Paragraf default sekarang tidak lagi mencoba memformat list
                html += `<p>${processInlineFormatting(block).replace(/\n/g, '<br>')}</p>`;
            }
            return html;
        };
        // --- END: API Integration & Helpers ---

        // --- START: UI Components ---
        const GradientTitle = ({ children, className = '' }) => (<h3 className={`font-display text-[24px] md:text-[28px] leading-tight text-[var(--color-text-primary)] ${className}`}>{children}</h3>);

        const Card = ({ children, className = '' }) => <div className={`rounded-2xl border border-[var(--color-border)] bg-[var(--color-container-background)] text-[var(--color-text-primary)] shadow-[0_1px_2px_rgba(15,42,74,0.05),0_10px_28px_rgba(15,42,74,0.05)] ${className}`}>{children}</div>;
        const CardHeader = ({ children, className = '' }) => <div className={`flex flex-col space-y-2 p-5 md:p-7 border-b border-[var(--color-border)] ${className}`}>{children}</div>;
        const CardTitle = ({ children }) => <h3 className="font-display text-[22px] md:text-[24px] leading-tight text-[var(--color-text-primary)]">{children}</h3>;
        const CardDescription = ({ children }) => <p className="text-[13.5px] text-[var(--color-text-secondary)] leading-relaxed">{children}</p>;
        const CardContent = ({ children, className = '' }) => <div className={`p-4 md:p-6 fade-in ${className}`}>{children}</div>;

        const Button = ({ children, onClick, disabled = false, variant = 'primary', type = 'button', size = 'default', className = '' }) => {
            const baseClasses = "inline-flex items-center justify-center rounded-xl text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-violet)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)] disabled:pointer-events-none disabled:opacity-50";
            const sizeClasses = size === 'sm' ? 'h-9 px-4' : 'h-11 px-5 py-2.5';
            let variantClasses = '';
            switch (variant) {
                case 'primary': variantClasses = "button-primary-gradient text-white font-semibold"; break;
                case 'secondary': variantClasses = "border border-[var(--color-border)] bg-[var(--color-container-background)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)]"; break;
                case 'danger': variantClasses = "bg-red-500/90 text-white hover:bg-red-500"; break;
            }
            return <button onClick={onClick} disabled={disabled} type={type} className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}>{children}</button>
        };

        const Input = React.forwardRef(({ className, ...props }, ref) => (<input {...props} ref={ref} className={`flex h-11 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-input-background)] px-4 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 input-focus-ring ${className || ''}`} />));
        const Textarea = ({ className, ...props }) => (<textarea {...props} className={`flex min-h-[110px] w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-input-background)] px-4 py-3 text-sm leading-relaxed text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 input-focus-ring resize-none ${className || ''}`} />);
        const Label = ({ children, htmlFor, className = '' }) => <label htmlFor={htmlFor} className={`text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--color-text-secondary)] leading-none ${className}`}>{children}</label>;
        const Select = ({ children, value, onValueChange, className = '' }) => (<div className="relative"><select value={value} onChange={(e) => onValueChange(e.target.value)} className={`h-11 w-full appearance-none rounded-xl border border-[var(--color-border)] bg-[var(--color-input-background)] pl-4 pr-10 text-sm text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-violet)] focus:border-[var(--color-primary-violet)] transition-all duration-200 ${className}`}> {children} </select><div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none"><svg className="w-4 h-4 text-[var(--color-text-secondary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg></div></div>);
        const SelectItem = ({ children, value }) => <option value={value}>{children}</option>;
        const ConfirmationModal = ({ isOpen, onClose, onConfirm, title, children }) => {
            if (!isOpen) return null;
            return (<div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4 fade-in"><div className="glass-effect rounded-2xl shadow-2xl p-6 w-full max-w-md transform transition-all duration-300 scale-100"><div className="flex items-start"><div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-gradient-to-br from-red-500 to-red-600 sm:mx-0 sm:h-12 sm:w-12 shadow-lg shadow-red-500/50"><AlertTriangleIcon className="h-6 w-6 text-white" /></div><div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left flex-1"><h3 className="text-lg leading-6 font-bold text-[var(--color-text-primary)] gradient-text">{title}</h3><div className="mt-3"><div className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{children}</div></div></div></div><div className="mt-6 sm:mt-5 flex flex-col-reverse sm:flex-row sm:justify-end gap-3"><Button variant="secondary" onClick={onClose} className="w-full sm:w-auto">Batal</Button><Button variant="danger" onClick={onConfirm} className="w-full sm:w-auto">Hapus</Button></div></div></div>);
        };
        const MobileHistoryDropdown = ({ isOpen, onClose, sessions, activeSessionId, onSessionSelect, onDeleteSession, onNewSession, title }) => {
            if (!isOpen) return null;
            return (
                <div className="fixed inset-0 z-40 md:hidden fade-in">
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose}></div>
                    <div className="absolute top-20 left-4 right-4 glass-effect rounded-2xl shadow-2xl max-h-[calc(100vh-10rem)] flex flex-col border border-[var(--color-border)] overflow-hidden">
                        <div className="flex-shrink-0 p-4 border-b border-[var(--color-border)]">
                            <Button onClick={() => { onNewSession(); onClose(); }} variant="primary" className="w-full font-bold">
                                <PenSquareIcon className="w-4 h-4 mr-2" /> Obrolan Baru
                            </Button>
                        </div>
                        <div className="flex-grow overflow-y-auto p-3">
                            {sessions.length > 0 ? sessions.map(session => (
                                <div key={session.id} className="relative group mb-2">
                                    <button
                                        onClick={() => { onSessionSelect(session.id); onClose(); }}
                                        className={`w-full text-left px-3.5 py-3 rounded-xl transition-colors ${activeSessionId === session.id ? 'bg-[var(--color-surface-hover)] border border-[var(--color-border)]' : 'hover:bg-[var(--color-surface-hover)]'}`}
                                    >
                                        <p className={`font-semibold truncate text-sm ${activeSessionId === session.id ? 'gradient-text' : 'text-[var(--color-text-primary)]'}`}>{session.title}</p>
                                        <p className="text-xs text-[var(--color-text-secondary)] mt-1">{formatDate(session.createdAt)}</p>
                                    </button>
                                    <button onClick={(e) => { e.stopPropagation(); onDeleteSession(session); }} className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg text-slate-400 hover:bg-red-500/20 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all duration-300 transform hover:scale-110" title="Hapus"><Trash2Icon className="w-4 h-4" /></button>
                                </div>
                            )) : <p className="text-sm text-center text-[var(--color-text-secondary)] p-8">Tidak ada riwayat.</p>}
                        </div>
                    </div>
                </div>
            );
        };

        const stripFormatting = (text) => {
            if (!text) return "";
            // Fungsi ini membersihkan output teks mentah AI untuk penyalinan teks biasa
            return text
                .replace(/\*\*(.*?)\*\*/g, '$1')      // Hapus penanda **bold**, simpan teks
                .replace(/^\s*>\s?/gm, '')           // Hapus penanda > kutipan dari awal baris
                .replace(/^\s*([IVX]+\..*?)\s*$/gm, '$1') // Jaga judul angka Romawi
                .replace(/^\s*(\d+\.)\s/gm, '$1 ')    // Jaga penanda daftar bernomor
                .replace(/^\s*-\s/gm, '– ')          // Ubah penanda daftar - menjadi –
                .replace(/^\s*\*\s/gm, '– ')        // Ubah penanda daftar * menjadi –
                .replace(/Makna hukum:/g, 'Makna hukum:') // Pastikan ini tetap ada
                .replace(/\n\s*\n/g, '\n\n')        // Jaga pemisah paragraf
                .trim();
        };

        // Komponen khusus untuk copy tabel KBLI
        const KBLICopyButton = ({ analysis, className = '' }) => {
            const [isCopied, setIsCopied] = useState(false);

            const handleCopy = useCallback(async () => {
                if (!analysis || !analysis.prioritas) return;
                
                try {
                    // Buat HTML table tanpa warna background
                    let tableHtml = `
                        <table border="1" cellpadding="8" cellspacing="0" style="border-collapse: collapse; width: 100%; border: 1px solid black; font-family: Arial, sans-serif; font-size: 11pt;">
                            <thead>
                                <tr style="background-color: #f0f0f0;">
                                    <th style="border: 1px solid black; padding: 8px; text-align: left; font-weight: bold;">Peringkat</th>
                                    <th style="border: 1px solid black; padding: 8px; text-align: left; font-weight: bold;">Kode KBLI</th>
                                    <th style="border: 1px solid black; padding: 8px; text-align: left; font-weight: bold;">Judul</th>
                                    <th style="border: 1px solid black; padding: 8px; text-align: left; font-weight: bold;">Deskripsi</th>
                                    <th style="border: 1px solid black; padding: 8px; text-align: left; font-weight: bold;">Alasan</th>
                                    <th style="border: 1px solid black; padding: 8px; text-align: left; font-weight: bold;">Tingkat Risiko</th>
                                </tr>
                            </thead>
                            <tbody>
                    `;

                    analysis.prioritas.forEach(kbli => {
                        tableHtml += `
                            <tr>
                                <td style="border: 1px solid black; padding: 8px; vertical-align: top;">${kbli.peringkat}</td>
                                <td style="border: 1px solid black; padding: 8px; vertical-align: top; font-family: 'Courier New', monospace;">${kbli.kode}</td>
                                <td style="border: 1px solid black; padding: 8px; vertical-align: top;">${kbli.judul}</td>
                                <td style="border: 1px solid black; padding: 8px; vertical-align: top;">${kbli.deskripsi}</td>
                                <td style="border: 1px solid black; padding: 8px; vertical-align: top;">${kbli.alasan}</td>
                                <td style="border: 1px solid black; padding: 8px; vertical-align: top;">${kbli.status_izin}</td>
                            </tr>
                        `;
                    });

                    tableHtml += '</tbody></table>';

                    // Plain text version
                    let plainText = 'HASIL ANALISIS KBLI\n\n';
                    plainText += 'Peringkat\tKode KBLI\tJudul\tDeskripsi\tAlasan\tTingkat Risiko\n';
                    plainText += '─'.repeat(100) + '\n';
                    
                    analysis.prioritas.forEach(kbli => {
                        plainText += `${kbli.peringkat}\t${kbli.kode}\t${kbli.judul}\t${kbli.deskripsi}\t${kbli.alasan}\t${kbli.status_izin}\n`;
                    });

                    if (analysis.catatan_verifikasi) {
                        plainText += `\n\nCATATAN:\n${analysis.catatan_verifikasi}`;
                        tableHtml += `<p style="margin-top: 16px; padding: 12px; background-color: #fff3cd; border: 1px solid #ffc107; border-radius: 4px;"><strong>Catatan:</strong> ${analysis.catatan_verifikasi}</p>`;
                    }

                    plainText += '\n\nSumber: KBLI 2020 - OSS.go.id';
                    tableHtml += '<p style="margin-top: 12px; font-size: 9pt; color: #666;"><em>Sumber: KBLI 2020 - <a href="https://oss.go.id/id/kbli">OSS.go.id</a></em></p>';

                    // Copy dengan kedua format
                    const blob = new Blob([tableHtml], { type: 'text/html' });
                    const textBlob = new Blob([plainText], { type: 'text/plain' });
                    
                    await navigator.clipboard.write([
                        new ClipboardItem({
                            'text/html': blob,
                            'text/plain': textBlob
                        })
                    ]);

                    setIsCopied(true);
                    setTimeout(() => setIsCopied(false), 2000);
                } catch (err) {
                    console.error('Copy failed:', err);
                    // Fallback ke plain text
                    let plainText = 'HASIL ANALISIS KBLI\n\n';
                    analysis.prioritas.forEach(kbli => {
                        plainText += `${kbli.peringkat} - ${kbli.kode} - ${kbli.judul}\n`;
                        plainText += `Deskripsi: ${kbli.deskripsi}\n`;
                        plainText += `Alasan: ${kbli.alasan}\n`;
                        plainText += `Tingkat Risiko: ${kbli.status_izin}\n\n`;
                    });
                    
                    await navigator.clipboard.writeText(plainText);
                    setIsCopied(true);
                    setTimeout(() => setIsCopied(false), 2000);
                }
            }, [analysis]);

            return (
                <button
                    onClick={handleCopy}
                    disabled={isCopied}
                    className={`p-2 rounded-md transition-all duration-200 ${isCopied ? 'bg-green-500 text-white' : 'bg-[var(--color-container-background)] hover:bg-[var(--color-primary-violet)] text-[var(--color-text-secondary)] hover:text-white'} ${className}`}
                    title={isCopied ? "Tersalin!" : "Copy Tabel KBLI"}
                >
                    {isCopied ? <CheckIcon className="w-4 h-4" /> : <CopyIcon className="w-4 h-4" />}
                </button>
            );
        };

        const CopyButton = ({ textToCopy, className = '' }) => {
            const [isCopied, setIsCopied] = useState(false);

            const handleCopy = useCallback(async () => {
                if (!textToCopy) return;
                
                try {
                    // Convert markdown to HTML untuk mendapatkan struktur tabel
                    const formattedHtml = formatMessage(textToCopy);
                    
                    // Buat temporary div untuk parse HTML
                    const tempDiv = document.createElement('div');
                    tempDiv.innerHTML = formattedHtml;
                    
                    // Cari semua tabel dan bersihkan styling
                    const tables = tempDiv.querySelectorAll('table');
                    tables.forEach(table => {
                        // Remove all inline styles and classes dari table
                        table.removeAttribute('style');
                        table.removeAttribute('class');
                        table.style.borderCollapse = 'collapse';
                        table.style.width = '100%';
                        table.style.border = '1px solid black';
                        
                        // Bersihkan styling dari cells
                        const cells = table.querySelectorAll('th, td');
                        cells.forEach(cell => {
                            cell.removeAttribute('style');
                            cell.removeAttribute('class');
                            cell.style.border = '1px solid black';
                            cell.style.padding = '8px';
                            cell.style.textAlign = 'left';
                            cell.style.verticalAlign = 'top';
                            // Remove background colors
                            cell.style.backgroundColor = 'transparent';
                        });
                        
                        // Bold untuk header
                        const headers = table.querySelectorAll('th');
                        headers.forEach(th => {
                            th.style.fontWeight = 'bold';
                        });
                        
                        // Remove wrapper div styling
                        const wrapper = table.closest('div');
                        if (wrapper) {
                            wrapper.removeAttribute('style');
                            wrapper.removeAttribute('class');
                        }
                    });
                    
                    // Get plain text version (strip semua HTML)
                    const plainText = stripFormatting(textToCopy);
                    
                    // Get cleaned HTML version (struktur tabel tanpa warna)
                    const cleanHtml = tempDiv.innerHTML;
                    
                    // Use modern Clipboard API
                    if (navigator.clipboard && window.ClipboardItem) {
                        const blob = new Blob([cleanHtml], { type: 'text/html' });
                        const textBlob = new Blob([plainText], { type: 'text/plain' });
                        
                        await navigator.clipboard.write([
                            new ClipboardItem({
                                'text/html': blob,
                                'text/plain': textBlob
                            })
                        ]);
                        setIsCopied(true);
                    } else {
                        // Fallback untuk browser lama
                        const textArea = document.createElement("textarea");
                        textArea.value = plainText;
                        textArea.style.position = "fixed";
                        textArea.style.left = "-9999px";
                        document.body.appendChild(textArea);
                        textArea.select();
                        document.execCommand('copy');
                        document.body.removeChild(textArea);
                        setIsCopied(true);
                    }
                } catch (err) {
                    console.error('Failed to copy: ', err);
                    // Fallback to plain text
                    const plainText = stripFormatting(textToCopy);
                    const textArea = document.createElement("textarea");
                    textArea.value = plainText;
                    textArea.style.position = "fixed";
                    textArea.style.left = "-9999px";
                    document.body.appendChild(textArea);
                    textArea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textArea);
                    setIsCopied(true);
                }
            }, [textToCopy]);

            useEffect(() => {
                if (isCopied) {
                    const timer = setTimeout(() => {
                        setIsCopied(false);
                    }, 2000);
                    return () => clearTimeout(timer);
                }
            }, [isCopied]);

            return (
                <button
                    onClick={handleCopy}
                    disabled={!textToCopy || isCopied}
                    className={`p-1.5 rounded-md transition-colors ${isCopied ? 'text-emerald-400 bg-emerald-500/10' : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text-primary)]'} ${className}`}
                    title={isCopied ? "Disalin!" : "Salin teks"}
                >
                    {isCopied ? <CheckIcon className="w-4 h-4" /> : <CopyIcon className="w-4 h-4" />}
                </button>
            );
        };

        // --- START: GLOBAL HELPER - Download Word (.docx) ---
        // Fungsi ini dibuat global agar bisa dipakai oleh Legal Opinion, Litigasi, Review, dan Drafting
        const downloadAsDocx = (textContent, filenameStr = 'Dokumen_RaraAI.docx') => {
            if (!textContent || !window.docx) return;
            const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, BorderStyle, AlignmentType } = window.docx;

            // Helper: Parsing teks Bold (misal: **teks**) menjadi array TextRun
            const parseInlineFormatting = (text) => {
                const parts = text.split(/(\*\*.*?\*\*)/g);
                return parts.map(part => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                        return new TextRun({
                            text: part.replace(/\*\*/g, ''),
                            bold: true,
                            font: "Times New Roman",
                            size: 24 // 12pt
                        });
                    }
                    return new TextRun({
                        text: part,
                        font: "Times New Roman",
                        size: 24
                    });
                });
            };

            // Helper: Cek apakah baris adalah bagian dari tabel Markdown
            const isTableLine = (line) => line.trim().startsWith('|') && line.trim().endsWith('|');

            // Helper: Konversi baris Markdown menjadi Tabel Docx
            const createTableFromLines = (tableLines) => {
                // Hapus baris separator markdown (cth: |---|---|)
                const contentLines = tableLines.filter(line => !/^[|\s-:]+$/.test(line));

                const rows = contentLines.map(line => {
                    // Split cell, filter empty strings di awal/akhir akibat split('|')
                    const cells = line.split('|').filter((_, i, arr) => i !== 0 && i !== arr.length - 1);

                    return new TableRow({
                        children: cells.map(cellText => new TableCell({
                            children: [new Paragraph({
                                children: parseInlineFormatting(cellText.trim()),
                                alignment: AlignmentType.LEFT,
                                spacing: { after: 60, before: 60 } // Padding cell
                            })],
                            width: { size: 100 / cells.length, type: WidthType.PERCENTAGE },
                            borders: {
                                top: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
                                bottom: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
                                left: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
                                right: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
                            }
                        }))
                    });
                });

                return new Table({
                    rows: rows,
                    width: { size: 100, type: WidthType.PERCENTAGE },
                    indent: { size: 0, type: WidthType.DXA }
                });
            };

            const docChildren = [];
            const lines = textContent.split('\n');
            let tableBuffer = [];

            for (let i = 0; i < lines.length; i++) {
                const line = lines[i].trim();

                // 1. Handle Tabel
                if (isTableLine(line)) {
                    tableBuffer.push(line);
                    // Jika baris berikutnya bukan tabel atau ini baris terakhir, render tabel
                    if (i === lines.length - 1 || !isTableLine(lines[i + 1])) {
                        docChildren.push(createTableFromLines(tableBuffer));
                        docChildren.push(new Paragraph({ text: "" })); // Spasi setelah tabel
                        tableBuffer = [];
                    }
                    continue;
                }

                if (line === '') {
                    docChildren.push(new Paragraph({ text: "" }));
                    continue;
                }

                // 2. Handle Judul (Heuristic: Diawali # atau Huruf Besar Semua pendek)
                const cleanLine = line.replace(/^#+\s*/, '').replace(/\*\*/g, '');
                const isHeading = line.startsWith('#') || (line.length < 80 && line === line.toUpperCase() && !line.includes(':') && !line.includes('.'));

                if (isHeading) {
                    docChildren.push(new Paragraph({
                        children: [new TextRun({
                            text: cleanLine,
                            bold: true,
                            font: "Times New Roman",
                            size: 24 // 12pt
                        })],
                        alignment: AlignmentType.CENTER,
                        spacing: { before: 240, after: 120 }
                    }));
                    continue;
                }

                // 3. Handle List/Numbering (1. atau a. atau -) untuk Hanging Indent
                const listMatch = line.match(/^(\d+\.|[a-zA-Z]\.|-|•)\s+(.*)/);
                if (listMatch) {
                    const marker = listMatch[1]; // cth: "1."
                    const content = listMatch[2]; // teks isinya

                    docChildren.push(new Paragraph({
                        children: [
                            new TextRun({ text: `${marker}\t`, font: "Times New Roman", size: 24 }),
                            ...parseInlineFormatting(content)
                        ],
                        // Hanging indent logic: Indent left 0.5 inch, hanging 0.25 inch
                        indent: { left: 720, hanging: 360 },
                        alignment: AlignmentType.JUSTIFIED, // Rata kanan kiri
                        spacing: { after: 120, line: 360 } // 1.5 line spacing
                    }));
                    continue;
                }

                // 4. Handle Paragraf Biasa
                docChildren.push(new Paragraph({
                    children: parseInlineFormatting(line),
                    alignment: AlignmentType.JUSTIFIED, // Rata kanan kiri
                    spacing: { after: 120, line: 360 } // 1.5 line spacing
                }));
            }

            const doc = new Document({
                sections: [{
                    properties: {},
                    children: docChildren,
                }],
            });

            Packer.toBlob(doc).then((blob) => {
                const url = window.URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = filenameStr.endsWith('.docx') ? filenameStr : `${filenameStr}.docx`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                window.URL.revokeObjectURL(url);
            });
        };
        // --- END: GLOBAL HELPER ---

        // --- END: UI Components ---

        // --- START: Component Cards ---
        const DynamicInputList = React.memo(({ label, placeholder, list, onListChange, onAdd, onRemove }) => (<div className="grid gap-3 p-5 rounded-2xl border border-[var(--color-border)] glass-effect shadow-lg"><Label className="font-bold text-base gradient-text">{label}</Label>{list.map((item, index) => (<div key={item.id} className="flex items-center gap-3 fade-in"><Input value={item.value} onChange={(e) => onListChange(item.id, e.target.value)} placeholder={`${placeholder} #${index + 1}`} className="flex-1" /><Button variant="secondary" size="sm" onClick={() => onRemove(item.id)} className="!h-11 !w-11 !p-0 text-red-500 hover:bg-red-500/20 hover:text-red-600"><Trash2Icon className="w-5 h-5" /></Button></div>))}<Button variant="secondary" size="sm" onClick={onAdd} className="mt-2 self-start"><PlusCircleIcon className="w-5 h-5 mr-2" /> Tambah</Button></div>));

        const DASH_MODULES = {
            'consult': { label: 'Tanya Rara', tint: '#EAF3FF', color: '#0969DA' },
            'rara-drafting': { label: 'Rara Drafting', tint: '#E7F6F1', color: '#12876B' },
            'doc-review': { label: 'Review Dokumen AI', tint: '#E8F3FD', color: '#1B7FC4' },
            'kbli-analysis': { label: 'Pindai Risiko', tint: '#FCF3E4', color: '#B57A18' },
            'doc-translate': { label: 'Translate Legal', tint: '#EAF5F8', color: '#2A7C90' },
            'legal-opinion': { label: 'Kompas Hukum', tint: '#E9EFF7', color: '#23476E' },
            'litigation-document': { label: 'Litigasi Cepat', tint: '#EAF3FF', color: '#0757B8' }
        };

        const dashModuleMeta = (tab) => DASH_MODULES[tab] || { label: 'Dokumen', tint: '#EAF3FF', color: '#0969DA' };

        const dashTimeAgo = (value) => {
            let d = null;
            if (value && typeof value.toDate === 'function') d = value.toDate();
            else if (value) d = new Date(value);
            if (!d || isNaN(d.getTime())) return '';
            const mins = Math.floor((Date.now() - d.getTime()) / 60000);
            if (mins < 1) return 'baru saja';
            if (mins < 60) return `${mins} mnt lalu`;
            const hours = Math.floor(mins / 60);
            if (hours < 24) return `${hours} jam lalu`;
            const days = Math.floor(hours / 24);
            if (days < 7) return `${days} hari lalu`;
            return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
        };

        const dashDocTitle = (doc) => doc.title || doc.fileName || doc.namaDokumen || doc.companyName || doc.subject || 'Dokumen tanpa judul';

        function Dashboard({ setActiveTab, setInitialChatData, menuItems, recentDocs = [], docStats = null }) {
            const [query, setQuery] = useState("");
            const [mobileView, setMobileView] = useState('grid');
            const [showAllFeatures, setShowAllFeatures] = useState(false);
            const [showAllDocs, setShowAllDocs] = useState(false);

            const handleSearchSubmit = (e) => {
                e.preventDefault();
                if (!query.trim()) return;
                setInitialChatData({ text: query });
                setActiveTab('consult');
            };

            const handleCardClick = (item) => {
                if (item.href) {
                    window.open(item.href, '_blank', 'noopener,noreferrer');
                } else {
                    setActiveTab(item.id);
                }
            };

            const internalFeatures = menuItems.filter(item => !item.id.startsWith('lark-') && item.id !== 'dokumen-review');
            const featuredIds = ['consult', 'rara-drafting', 'doc-review', 'kbli-analysis', 'doc-translate', 'legal-opinion'];
            const featured = featuredIds.map(id => internalFeatures.find(item => item.id === id)).filter(Boolean);
            const visibleFeatures = showAllFeatures ? internalFeatures : featured;
            const docs = showAllDocs ? recentDocs : recentDocs.slice(0, 4);
            const stats = docStats || { total: 0, modules: 0, modulesTotal: 7, consultations: 0 };
            const usagePct = Math.min(100, Math.round((stats.modules / Math.max(1, stats.modulesTotal)) * 100));

            const quickActions = [
                { id: 'rara-drafting', label: 'Buat Dokumen Baru', desc: 'Susun draf dari brief', icon: <PenSquareIcon /> },
                { id: 'doc-review', label: 'Review Dokumen', desc: 'Analisis risiko dan klausul', icon: <FileSearchIcon /> },
                { id: 'consult', label: 'Riset dan Konsultasi', desc: 'Tanya Rara soal regulasi', icon: <MessagesSquareIcon /> },
                { id: 'doc-translate', label: 'Terjemahkan Dokumen', desc: 'Format bilingual', icon: <LanguagesIcon /> },
                { id: 'digisign', label: 'Tanda Tangan Digital', desc: 'E-sign terverifikasi', icon: <FileSignatureIcon />, href: 'https://rara-digisign-2473f.web.app/' }
            ];

            const FeatureTile = ({ item }) => {
                const meta = dashModuleMeta(item.id);
                return (
                    <button onClick={() => handleCardClick(item)} className="dash-tile group flex flex-col items-start text-left p-4">
                        <span className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: meta.tint, color: meta.color }}>
                            {React.cloneElement(item.icon, { className: "w-[19px] h-[19px]" })}
                        </span>
                        <span className="text-[13.5px] font-bold text-[var(--color-text-primary)] leading-snug">{item.label}</span>
                        <span className="mt-1.5 text-[11.5px] leading-relaxed text-[var(--color-text-secondary)] line-clamp-2">{item.description}</span>
                    </button>
                );
            };

            const MobileFeatureCard = ({ item, onClick }) => {
                const meta = dashModuleMeta(item.id);
                return (
                    <button onClick={onClick} className="flex items-center gap-3.5 w-full p-3.5 rounded-xl bg-[var(--color-container-background)] border border-[var(--color-border)] text-left">
                        <span className="w-9 h-9 rounded-lg flex-shrink-0 flex items-center justify-center" style={{ background: meta.tint, color: meta.color }}>
                            {React.cloneElement(item.icon, { className: "w-4 h-4" })}
                        </span>
                        <span className="min-w-0">
                            <span className="block text-[13px] font-semibold text-[var(--color-text-primary)] truncate">{item.label}</span>
                            <span className="block text-[11.5px] text-[var(--color-text-secondary)] truncate mt-0.5">{item.description}</span>
                        </span>
                    </button>
                );
            };

            const MobileGridCard = ({ item, onClick }) => {
                const meta = dashModuleMeta(item.id);
                return (
                    <button onClick={onClick} className="flex flex-col items-start gap-3 p-3.5 rounded-xl bg-[var(--color-container-background)] border border-[var(--color-border)] text-left h-full">
                        <span className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: meta.tint, color: meta.color }}>
                            {React.cloneElement(item.icon, { className: "w-4 h-4" })}
                        </span>
                        <span className="text-[12px] font-semibold leading-snug text-[var(--color-text-primary)]">{item.label}</span>
                    </button>
                );
            };

            return (
                <div className="space-y-5 md:space-y-6">
                    {/* Hero */}
                    <section className="dash-hero relative overflow-hidden rounded-2xl px-5 py-7 md:px-9 md:py-9">
                        <div className="relative z-10 grid lg:grid-cols-[1.15fr_0.85fr] gap-8 items-center">
                            <div>
                                <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#9CC7FF]">Rara AI Pro · Legal Intelligence</span>
                                <h1 className="mt-3 text-[25px] leading-[1.16] md:text-[34px] md:leading-[1.14] font-bold text-white max-w-[540px]">
                                    Konsultasi, riset, drafting, dan review hukum dalam satu platform.
                                </h1>
                                <p className="mt-3 max-w-[470px] text-[13px] md:text-[13.5px] leading-relaxed text-[#C6DCF5]">
                                    Didukung AI khusus bidang hukum Indonesia untuk kerja hukum yang lebih cepat, akurat, dan efisien.
                                </p>
                                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                                    <button onClick={() => { setInitialChatData(null); setActiveTab('consult'); }} className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-white text-[#082B52] text-[12.5px] font-bold hover:bg-[#EAF3FF] transition-colors">
                                        <MessagesSquareIcon className="w-4 h-4" />
                                        Tanya Rara Sekarang
                                    </button>
                                    <button onClick={() => { const el = document.getElementById('fitur-rara'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} className="inline-flex items-center gap-2 h-10 px-3.5 rounded-lg border border-white/25 text-white text-[12.5px] font-semibold hover:bg-white/10 transition-colors">
                                        <span className="w-5 h-5 rounded-full border border-white/40 flex items-center justify-center"><span className="w-0 h-0 border-y-[4px] border-y-transparent border-l-[6px] border-l-white ml-0.5"></span></span>
                                        Lihat Cara Kerja
                                    </button>
                                </div>
                            </div>

                            <div className="relative hidden lg:flex items-center justify-center min-h-[250px]">
                                <div className="dash-paper w-[224px] px-5 py-5 -rotate-3 absolute left-[2%]">
                                    <div className="w-9 h-9 rounded-lg bg-[#EAF3FF] text-[#0969DA] flex items-center justify-center">
                                        <ScaleIcon className="w-5 h-5" />
                                    </div>
                                    <div className="mt-4 space-y-2">
                                        <div className="h-2 rounded bg-[#DCE7F5] w-4/5"></div>
                                        <div className="h-2 rounded bg-[#E7EEF8] w-full"></div>
                                        <div className="h-2 rounded bg-[#E7EEF8] w-11/12"></div>
                                        <div className="h-2 rounded bg-[#E7EEF8] w-3/4"></div>
                                        <div className="h-2 rounded bg-[#DCE7F5] w-2/3"></div>
                                    </div>
                                    <div className="mt-5 flex items-end justify-between">
                                        <span className="text-[10px] text-[#8497AD]">Pasal 1 · Ruang Lingkup</span>
                                        <span className="font-display text-[13px] italic text-[#0969DA]">Rara AI</span>
                                    </div>
                                </div>
                                <div className="absolute right-0 bottom-2 w-[196px] rounded-xl bg-[#0A4A8C]/95 border border-white/20 p-3.5 shadow-[0_16px_36px_rgba(2,18,38,0.45)]">
                                    {['Riset Regulasi', 'Analisis Hukum', 'Drafting Dokumen', 'Review Kontrak'].map((label) => (
                                        <div key={label} className="flex items-center gap-2 py-1">
                                            <span className="w-4 h-4 rounded-full bg-white/15 text-white flex items-center justify-center flex-shrink-0"><CheckIcon className="w-2.5 h-2.5" /></span>
                                            <span className="text-[11px] font-medium text-white">{label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    <div className="grid xl:grid-cols-[minmax(0,1fr)_320px] gap-5 md:gap-6 items-start">
                        <div className="min-w-0 space-y-5 md:space-y-6">
                            {/* Feature shortcuts */}
                            <section id="fitur-rara">
                                <div className="flex items-end justify-between gap-3 mb-3">
                                    <h2 className="text-[16px] md:text-[17px] font-bold text-[var(--color-text-primary)]">Mulai dengan Rara AI</h2>
                                    <button onClick={() => setShowAllFeatures(prev => !prev)} className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--color-primary-violet)] hover:underline">
                                        {showAllFeatures ? 'Tampilkan Lebih Sedikit' : 'Lihat Semua Fitur'}
                                        <ArrowRightIcon className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                                <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                    {visibleFeatures.map(item => <FeatureTile key={item.id} item={item} />)}
                                </div>
                                <div className="sm:hidden">
                                    <div className="flex justify-end items-center gap-1 mb-3">
                                        <span className="text-[11px] text-[var(--color-text-secondary)] mr-1">Tampilan</span>
                                        <button title="Grid View" onClick={() => setMobileView('grid')} className={`p-2 rounded-lg transition-colors ${mobileView === 'grid' ? 'bg-[var(--color-primary-violet-light)] text-[var(--color-primary-violet)]' : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)]'}`}>
                                            <GridIcon className="w-4 h-4" />
                                        </button>
                                        <button title="List View" onClick={() => setMobileView('list')} className={`p-2 rounded-lg transition-colors ${mobileView === 'list' ? 'bg-[var(--color-primary-violet-light)] text-[var(--color-primary-violet)]' : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)]'}`}>
                                            <ListIcon className="w-4 h-4" />
                                        </button>
                                    </div>
                                    {mobileView === 'grid' ? (
                                        <div className="grid grid-cols-2 gap-3">
                                            {internalFeatures.map(item => <MobileGridCard key={item.id} item={item} onClick={() => handleCardClick(item)} />)}
                                        </div>
                                    ) : (
                                        <div className="grid grid-cols-1 gap-2.5">
                                            {internalFeatures.map(item => <MobileFeatureCard key={item.id} item={item} onClick={() => handleCardClick(item)} />)}
                                        </div>
                                    )}
                                </div>
                            </section>

                            {/* Recent documents + activity */}
                            <div className="grid md:grid-cols-2 gap-5 md:gap-6">
                                <Card className="overflow-hidden">
                                    <div className="flex items-center justify-between px-4 py-3.5 border-b border-[var(--color-border)]">
                                        <div className="flex items-center gap-2">
                                            <FileSearchIcon className="w-4 h-4 text-[var(--color-text-secondary)]" />
                                            <h3 className="text-[13.5px] font-bold text-[var(--color-text-primary)]">Dokumen Terbaru</h3>
                                        </div>
                                        {recentDocs.length > 4 && (
                                            <button onClick={() => setShowAllDocs(prev => !prev)} className="text-[11.5px] font-semibold text-[var(--color-primary-violet)] hover:underline">
                                                {showAllDocs ? 'Lebih Sedikit' : 'Lihat Semua'}
                                            </button>
                                        )}
                                    </div>
                                    {docs.length === 0 ? (
                                        <div className="px-4 py-9 text-center">
                                            <FileSignatureIcon className="w-7 h-7 mx-auto text-[#B7C9DD]" />
                                            <p className="mt-2 text-[12.5px] font-semibold text-[var(--color-text-primary)]">Belum ada dokumen</p>
                                            <p className="mt-1 text-[11.5px] text-[var(--color-text-secondary)]">Dokumen yang Anda susun akan muncul di sini.</p>
                                            <button onClick={() => setActiveTab('rara-drafting')} className="mt-3 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[var(--color-primary-violet)] hover:underline">Buat dokumen pertama <ArrowRightIcon className="w-3 h-3" /></button>
                                        </div>
                                    ) : (
                                        <div className="divide-y divide-[var(--color-border)]">
                                            {docs.map(doc => {
                                                const meta = dashModuleMeta(doc.tab);
                                                return (
                                                    <button key={`${doc.tab}-${doc.id}`} onClick={() => setActiveTab(doc.tab)} className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-[#F7FAFE] transition-colors">
                                                        <span className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: meta.tint, color: meta.color }}>
                                                            <FileSignatureIcon className="w-4 h-4" />
                                                        </span>
                                                        <span className="min-w-0 flex-1">
                                                            <span className="block text-[12.5px] font-semibold text-[var(--color-text-primary)] truncate">{dashDocTitle(doc)}</span>
                                                            <span className="block text-[11px] text-[var(--color-text-secondary)] truncate mt-0.5">{meta.label}{doc.createdAt ? ` · ${dashTimeAgo(doc.createdAt)}` : ''}</span>
                                                        </span>
                                                        <span className="hidden sm:inline-flex items-center px-2 py-1 rounded-md text-[10px] font-semibold bg-[var(--color-primary-violet-light)] text-[var(--color-primary-violet)]">Tersimpan</span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    )}
                                </Card>

                                <Card className="overflow-hidden">
                                    <div className="flex items-center justify-between px-4 py-3.5 border-b border-[var(--color-border)]">
                                        <div className="flex items-center gap-2">
                                            <SparklesIcon className="w-4 h-4 text-[var(--color-text-secondary)]" />
                                            <h3 className="text-[13.5px] font-bold text-[var(--color-text-primary)]">Aktivitas Terkini</h3>
                                        </div>
                                    </div>
                                    {recentDocs.length === 0 ? (
                                        <div className="px-4 py-9 text-center">
                                            <p className="text-[12.5px] font-semibold text-[var(--color-text-primary)]">Belum ada aktivitas</p>
                                            <p className="mt-1 text-[11.5px] text-[var(--color-text-secondary)]">Aktivitas konsultasi dan drafting akan tercatat otomatis.</p>
                                        </div>
                                    ) : (
                                        <div className="px-4 py-2">
                                            {recentDocs.slice(0, 4).map((doc) => (
                                                <div key={`${doc.tab}-${doc.id}-act`} className="flex items-start gap-3 py-2.5">
                                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--color-primary-violet)] flex-shrink-0"></span>
                                                    <div className="min-w-0 flex-1">
                                                        <p className="text-[12px] leading-snug text-[var(--color-text-primary)]">
                                                            <span className="font-semibold">{dashModuleMeta(doc.tab).label}</span> diperbarui
                                                        </p>
                                                        <p className="text-[11px] text-[var(--color-text-secondary)] truncate mt-0.5">{dashDocTitle(doc)}</p>
                                                    </div>
                                                    <span className="text-[10.5px] text-[var(--color-text-secondary)] whitespace-nowrap pt-0.5">{dashTimeAgo(doc.createdAt)}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </Card>
                            </div>
                        </div>

                        {/* Right column */}
                        <div className="min-w-0 space-y-5">
                            <Card className="p-4">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-2">
                                        <SparklesIcon className="w-4 h-4 text-[#0969DA]" />
                                        <h3 className="text-[13.5px] font-bold text-[var(--color-text-primary)]">Ringkasan Workspace</h3>
                                    </div>
                                    <span className="px-2 py-1 rounded-md text-[10px] font-bold bg-[var(--color-primary-violet-light)] text-[var(--color-primary-violet)]">Aktif</span>
                                </div>
                                <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                                    <div className="rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] px-3 py-2.5">
                                        <p className="text-[17px] font-bold text-[var(--color-text-primary)] leading-none">{stats.total}</p>
                                        <p className="mt-1 text-[10.5px] text-[var(--color-text-secondary)]">Dokumen tersimpan</p>
                                    </div>
                                    <div className="rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] px-3 py-2.5">
                                        <p className="text-[17px] font-bold text-[var(--color-text-primary)] leading-none">{stats.consultations}</p>
                                        <p className="mt-1 text-[10.5px] text-[var(--color-text-secondary)]">Sesi konsultasi</p>
                                    </div>
                                </div>
                                <div className="mt-3.5">
                                    <div className="flex items-center justify-between text-[11px]">
                                        <span className="text-[var(--color-text-secondary)]">Modul digunakan</span>
                                        <span className="font-semibold text-[var(--color-text-primary)]">{stats.modules} / {stats.modulesTotal}</span>
                                    </div>
                                    <div className="mt-1.5 h-1.5 rounded-full bg-[#E8EFF8] overflow-hidden">
                                        <div className="h-full rounded-full bg-[#0969DA]" style={{ width: `${usagePct}%` }}></div>
                                    </div>
                                </div>
                                <p className="mt-3 text-[10.5px] leading-relaxed text-[var(--color-text-secondary)]">Data dokumen tersimpan pada workspace akun Anda dan hanya dapat diakses dari sesi ini.</p>
                            </Card>

                            <Card className="overflow-hidden">
                                <div className="flex items-center gap-2 px-4 py-3.5 border-b border-[var(--color-border)]">
                                    <SparklesIcon className="w-4 h-4 text-[var(--color-text-secondary)]" />
                                    <h3 className="text-[13.5px] font-bold text-[var(--color-text-primary)]">Aksi Cepat</h3>
                                </div>
                                <div>
                                    {quickActions.map(action => (
                                        <button key={action.id} onClick={() => action.href ? window.open(action.href, '_blank', 'noopener,noreferrer') : setActiveTab(action.id)} className="dash-action w-full flex items-center gap-2.5 px-4 py-2.5 text-left transition-colors">
                                            <span className="w-7 h-7 rounded-lg bg-[var(--color-primary-violet-light)] text-[var(--color-primary-violet)] flex items-center justify-center flex-shrink-0">
                                                {React.cloneElement(action.icon, { className: "w-3.5 h-3.5" })}
                                            </span>
                                            <span className="min-w-0 flex-1">
                                                <span className="block text-[12px] font-semibold text-[var(--color-text-primary)] truncate">{action.label}</span>
                                                <span className="block text-[10.5px] text-[var(--color-text-secondary)] truncate">{action.desc}</span>
                                            </span>
                                            <ChevronDownIcon className="w-3.5 h-3.5 -rotate-90 text-[#9FB2C7]" />
                                        </button>
                                    ))}
                                </div>
                            </Card>

                            <Card className="overflow-hidden">
                                <div className="flex items-center gap-2 px-4 py-3.5 border-b border-[var(--color-border)]">
                                    <InfoIcon className="w-4 h-4 text-[var(--color-text-secondary)]" />
                                    <h3 className="text-[13.5px] font-bold text-[var(--color-text-primary)]">Layanan & Bantuan</h3>
                                </div>
                                <div>
                                    <button onClick={() => setActiveTab('about')} className="dash-action w-full flex items-center gap-2.5 px-4 py-2.5 text-left transition-colors">
                                        <span className="w-7 h-7 rounded-lg bg-[var(--color-primary-violet-light)] text-[var(--color-primary-violet)] flex items-center justify-center flex-shrink-0"><InfoIcon className="w-3.5 h-3.5" /></span>
                                        <span className="min-w-0 flex-1">
                                            <span className="block text-[12px] font-semibold text-[var(--color-text-primary)]">Panduan Penggunaan</span>
                                            <span className="block text-[10.5px] text-[var(--color-text-secondary)]">Cara memakai setiap modul</span>
                                        </span>
                                        <ChevronDownIcon className="w-3.5 h-3.5 -rotate-90 text-[#9FB2C7]" />
                                    </button>
                                    <a href="https://prasetia.larksuite.com/share/base/form/shrusbwFva4l9TGLQhgvlfpRFAp" target="_blank" rel="noopener noreferrer" className="dash-action w-full flex items-center gap-2.5 px-4 py-2.5 text-left transition-colors">
                                        <span className="w-7 h-7 rounded-lg bg-[#E7F6F1] text-[#12876B] flex items-center justify-center flex-shrink-0"><InfoIcon className="w-3.5 h-3.5" /></span>
                                        <span className="min-w-0 flex-1">
                                            <span className="block text-[12px] font-semibold text-[var(--color-text-primary)]">Legal Solution Support</span>
                                            <span className="block text-[10.5px] text-[var(--color-text-secondary)]">Pendampingan tim legal</span>
                                        </span>
                                        <ExternalLinkIcon className="w-3.5 h-3.5 text-[#9FB2C7]" />
                                    </a>
                                    <button onClick={() => { setInitialChatData({ text: 'Saya ingin memahami cara kerja Rara AI dan modul yang tersedia.' }); setActiveTab('consult'); }} className="dash-action w-full flex items-center gap-2.5 px-4 py-2.5 text-left transition-colors">
                                        <span className="w-7 h-7 rounded-lg bg-[#FCF3E4] text-[#B57A18] flex items-center justify-center flex-shrink-0"><MessagesSquareIcon className="w-3.5 h-3.5" /></span>
                                        <span className="min-w-0 flex-1">
                                            <span className="block text-[12px] font-semibold text-[var(--color-text-primary)]">Tanya Panduan ke Rara</span>
                                            <span className="block text-[10.5px] text-[var(--color-text-secondary)]">Konsultasi penggunaan fitur</span>
                                        </span>
                                        <ChevronDownIcon className="w-3.5 h-3.5 -rotate-90 text-[#9FB2C7]" />
                                    </button>
                                </div>
                            </Card>
                        </div>
                    </div>

                    {/* Search fallback for mobile */}
                    <form onSubmit={handleSearchSubmit} className="sm:hidden flex items-center gap-2 p-1.5 rounded-xl bg-[var(--color-container-background)] border border-[var(--color-border)]">
                        <SearchIcon className="w-4 h-4 ml-1.5 text-[var(--color-text-secondary)]" />
                        <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Tanyakan persoalan hukum Anda..." className="w-full bg-transparent focus:outline-none text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] text-[13px] py-1.5" />
                        <Button type="submit" className="!h-8 !px-3 !text-[11.5px] flex-shrink-0">Tanya</Button>
                    </form>
                </div>
            );
        }

        // --- START: Tanya Rara Workspace (Intelligent Legal Research) ---
        // Instruksi format jawaban: dipakai HANYA di modul Tanya Rara supaya jawaban
        // kompleks terstruktur, sedangkan pertanyaan sederhana tetap natural.
        const TRA_STRUCTURED_INSTRUCTION = [
            'FORMAT JAWABAN (WAJIB DIIKUTI):',
            '- Pertanyaan konsultasi/analisis hukum yang kompleks: gunakan bagian berurutan, tiap judul pada baris sendiri dengan format "## NAMA BAGIAN": KESIMPULAN, DASAR HUKUM, ANALISIS HUKUM, IMPLIKASI HUKUM, REKOMENDASI, REFERENSI SUMBER. Sertakan hanya bagian yang relevan (minimal 3 bagian).',
            '- Pertanyaan sederhana, sapaan, atau klarifikasi: jawab natural 2-5 kalimat TANPA struktur di atas.',
            '- Permintaan draf dokumen/klausul: berikan drafnya langsung.',
            '- Jangan mengarang nomor pasal, nomor/tahun peraturan, status berlaku, atau URL. Bila tidak yakin tulis "perlu verifikasi" dan jelaskan ketidakpastiannya.',
            '- Bagian REFERENSI SUMBER memuat satu rujukan per baris, format: "Nama Peraturan Nomor X Tahun Y — Pasal Z (sumber: domain)". Hanya rujuk sumber yang benar-benar Anda gunakan.'
        ].join('\n');

        // --- TRA ENGINE:START ---
        // Mesin intent + kontrak format jawaban modul Tanya Rara.
        // Murni JavaScript (tanpa React/DOM) supaya bisa diuji otomatis di tests/tra-engine.test.mjs.
        const TraEngine = (() => {
            const TYPE_META = {
                table: { label: 'Tabel', intent: 'table_generation' },
                comparison: { label: 'Tabel perbandingan', intent: 'legal_comparison' },
                list: { label: 'Daftar', intent: 'list_generation' },
                timeline: { label: 'Kronologi', intent: 'timeline' },
                calculation: { label: 'Perhitungan', intent: 'legal_calculation' },
                risk: { label: 'Penilaian risiko', intent: 'risk_assessment' },
                document: { label: 'Dokumen hukum', intent: 'legal_drafting' },
                summary: { label: 'Ringkasan', intent: 'document_summary' },
                translation: { label: 'Terjemahan', intent: 'translation' },
                text: { label: 'Uraian hukum', intent: 'legal_explanation' }
            };

            const OUTPUT_ALIASES = {
                table: 'table', table_generation: 'table', comparison_table: 'comparison', comparison: 'comparison', legal_comparison: 'comparison',
                list: 'list', list_generation: 'list', timeline: 'timeline', calculation: 'calculation',
                risk: 'risk', risk_assessment: 'risk', document: 'document', legal_document: 'document', legal_drafting: 'document',
                summary: 'summary', document_summary: 'summary', executive_summary: 'summary', translation: 'translation',
                text: 'text', legal_explanation: 'text', general_question: 'text', structured_text: 'text'
            };

            // Urutan penting: format yang lebih spesifik diperiksa lebih dulu.
            const INTENT_RULES = [
                {
                    type: 'document', intent: 'legal_drafting', patterns: [
                        /\b(buat|buatkan|susun|susunkan|draft|draftkan|rancang|tulis|tuliskan|generate)\w*\s+(draft|draf|perjanjian|kontrak|klausul|surat|akta|kuasa|somasi|mou|memorandum|kesepakatan|addendum|pkwt)\b/i,
                        /\b(draft|draf)\s+(perjanjian|kontrak|klausul|surat|akta|kuasa|somasi|mou|kesepakatan)\b/i,
                        /\b(perjanjian|kontrak)\s+(penyelesaian|perdamaian|kerja\s*sama|kerjasama|jual\s*beli|sewa|utang)\b/i,
                        /\b(legal\s+drafting|drafting)\b/i
                    ]
                },
                {
                    type: 'calculation', intent: 'legal_calculation', patterns: [
                        /\b(hitung|hitungkan|menghitung|perhitungan|kalkulasi|kalkulator)\b/i,
                        /\bberapa\s+(denda|bunga|nilai|jumlah|persentase|pajak|kompensasi|ganti\s*rugi|pesangon|upah|biaya)\b/i,
                        /\b(rumus|formula)\s+(perhitungan|denda|bunga)\b/i
                    ]
                },
                {
                    type: 'timeline', intent: 'timeline', patterns: [
                        /\b(kronologi|kronologis|timeline|time\s*line|linimasa|urutan\s+waktu|alur\s+waktu|tahapan\s+proses)\b/i
                    ]
                },
                {
                    type: 'table', intent: 'table_generation', patterns: [
                        /\btabel\b/i, /\bmatriks\b/i, /\btabular\b/i, /\b(kolom|baris)\s+tabel\b/i
                    ]
                },
                {
                    type: 'risk', intent: 'risk_assessment', patterns: [
                        /\b(analisis|penilaian|identifikasi|profil|matriks)\s+risiko\b/i,
                        /\brisiko\s+hukum\b/i,
                        /\b(tingkat|level|skala)\s+risiko\b/i,
                        /\brisk\s+assessment\b/i
                    ]
                },
                {
                    type: 'comparison', intent: 'legal_comparison', patterns: [
                        /\b(bandingkan|bandingkanlah|membandingkan|perbandingan|komparasi|komparatif)\b/i,
                        /\bversus\b/i, /\bvs\.?\b/i,
                        /\bperbedaan\s+(antara|dari|ketentuan|pasal)\b/i
                    ]
                },
                {
                    type: 'list', intent: 'list_generation', patterns: [
                        /\b(daftar|daftarkan|list|sebutkan|checklist|cek\s*list)\b/i,
                        /\bapa\s+saja\b/i,
                        /\b(dokumen|syarat|persyaratan)\s+(apa|yang)\b/i
                    ]
                },
                { type: 'summary', intent: 'executive_summary', patterns: [/\b(executive\s+summary|ringkasan\s+eksekutif|memo\s+satu\s+halaman)\b/i] },
                { type: 'translation', intent: 'translation', patterns: [/\b(terjemah|terjemahkan|menerjemahkan|translate|translation)\b/i, /\bdalam\s+bahasa\s+(inggris|indonesia|mandarin|arab)\b/i, /\benglish\s+version\b/i] },
                { type: 'summary', intent: 'document_summary', patterns: [/\b(ringkas|ringkaskan|rangkum|rangkumkan|summarize|summarise|ringkasan|summary)\b/i] },
                { type: 'text', intent: 'legal_explanation', patterns: [/\b(jelaskan|jelaskanlah|menjelaskan|uraikan|terangkan|mengapa|kenapa|bagaimana|apa\s+itu|definisi|maksud|arti|pengertian)\b/i] }
            ];

            const normalize = (value) => String(value || '').replace(/\r/g, '').replace(/\u00a0/g, ' ');

            const normalizeOutputType = (value) => {
                const key = String(value || '').toLowerCase().replace(/[\s-]+/g, '_');
                return OUTPUT_ALIASES[key] || '';
            };

            const typeLabel = (type) => (TYPE_META[normalizeOutputType(type)] || TYPE_META.text).label;

            const topicFrom = (question) => {
                const stop = /^(buatkan|buat|bikin|saya|kami|tolong|minta|berikan|jelaskan|bandingkan|susun|tulis|dalam|bentuk|tabel|daftar|dan|atau|yang|untuk|dari|antara|mengenai|tentang|adalah|ini|itu|tersebut|the|and|with|for|between|please|make|create|explain)$/i;
                return normalize(question).replace(/[?.!,;:]/g, ' ').split(/\s+/)
                    .filter(word => word.length > 3 && !stop.test(word))
                    .slice(0, 4).join(' ');
            };

            // DETEKSI 1: intent (tugas) dan format keluaran (cara penyajian) dipisah.
            const detectIntent = (question) => {
                const raw = normalize(question).trim();
                const rule = INTENT_RULES.find(item => item.patterns.some(pattern => pattern.test(raw))) || null;
                const type = rule ? rule.type : 'text';
                return {
                    intent: rule ? rule.intent : 'general_question',
                    output_type: type,
                    label: TYPE_META[type].label,
                    explicit: !!rule,
                    topic: topicFrom(raw),
                    question: raw
                };
            };

            // DETEKSI 2: instruksi format yang dikirim ke model. Model tetap bebas
            // menyusun isi hukum; yang diatur hanya markup agar bisa dirender.
            const FORMAT_BODIES = {
                table: [
                    '- Tulis SATU tabel Markdown dengan bentuk persis seperti ini (setiap baris dipisah newline):',
                    '  | Aspek | Objek A | Objek B |',
                    '  | --- | --- | --- |',
                    '  | isi | isi | isi |',
                    '- Baris pertama = header, baris kedua WAJIB baris pemisah (---), baris berikutnya = data.',
                    '- Satu baris = satu baris tabel. JANGAN menulis seluruh tabel dalam satu baris dan JANGAN memakai koma/titik dua sebagai pemisah kolom.',
                    '- Jumlah sel tiap baris harus sama dengan jumlah kolom header. Isi sel ringkas (maksimal sekitar 18 kata).',
                    '- Bila pengguna juga meminta penjelasan/kesimpulan, letakkan SETELAH tabel dengan judul "## Kesimpulan".'
                ],
                comparison: [
                    '- Kolom pertama = aspek pembeda; kolom berikutnya = objek yang dibandingkan.',
                    '- Tulis tabel Markdown: header, baris pemisah | --- | --- |, lalu satu baris per aspek pembeda.',
                    '- Baris terakhir boleh "Dasar hukum" berisi pasal/rujukan yang benar-benar digunakan.',
                    '- Bila diminta, tambahkan "## Kesimpulan" berisi perbedaan kunci dan implikasi hukum SETELAH tabel.',
                    '- Jangan menulis tabel sebagai paragraf atau satu baris panjang.'
                ],
                list: [
                    '- Gunakan daftar bernomor "1. " atau bullet "- ", satu item per baris.',
                    '- Boleh ada rincian menjorok di bawah item dengan "- ".',
                    '- Jangan menyusun daftar sebagai paragraf berderet atau dipisah titik koma.'
                ],
                timeline: [
                    '- Tulis tabel Markdown 4 kolom: | Tanggal/Tahap | Peristiwa | Konsekuensi Hukum | Dasar Hukum |',
                    '- Urutkan kronologis dari kejadian paling awal. Bila tanggal tidak diketahui, gunakan tahap (mis. "Hari ke-1", "Setelah kesepakatan").',
                    '- Sertakan baris pemisah | --- | --- | --- | --- | dan jangan menggabungkan beberapa tahap dalam satu baris.'
                ],
                calculation: [
                    '- Tulis "## Parameter" berisi tabel | Parameter | Nilai | Sumber/Asumsi |.',
                    '- Tulis "## Rumus" berisi satu baris rumus yang dipakai.',
                    '- Tulis "## Perhitungan" berisi langkah angka yang dapat diperiksa.',
                    '- Tulis "## Hasil" berisi nilai akhir dan satu kalimat penjelas.',
                    '- Bila parameter kurang, jangan mengarang angka: sebutkan parameter yang belum diketahui.'
                ],
                risk: [
                    '- Tulis tabel | Risiko | Tingkat | Dasar Hukum/Isu | Implikasi | Mitigasi |.',
                    '- Kolom Tingkat hanya berisi: Rendah, Sedang, Tinggi, atau Kritis.',
                    '- Setelah tabel, tambahkan "## Rekomendasi Mitigasi" bila perlu.'
                ],
                document: [
                    '- Awali dengan judul dokumen sebagai heading level 1 ("# JUDUL DOKUMEN").',
                    '- Susun struktur dokumen: para pihak, recital ("Bahwa ..."), pasal bernomor ("## PASAL 1"), ayat bernomor, dan bagian tanda tangan bila relevan.',
                    '- Jangan mengarang nama pihak, tanggal, atau nomor akta: gunakan placeholder seperti [NAMA PIHAK] dan [TANGGAL].',
                    '- Setelah dokumen, tambahkan "## Catatan" berisi hal yang wajib diisi/diverifikasi.'
                ],
                summary: [
                    '- Gunakan bagian berurutan: "## Ringkasan", "## Temuan Kunci", "## Risiko", "## Rekomendasi".',
                    '- Temuan dan rekomendasi berupa daftar ringkas, bukan paragraf panjang.'
                ],
                translation: [
                    '- Terjemahkan seluruh jawaban tanpa menambah atau mengurangi makna hukum.',
                    '- Pertahankan istilah hukum kunci dalam tanda kurung bila perlu.'
                ],
                text: [
                    '- Jawab natural dan langsung. Gunakan heading/daftar hanya bila membantu keterbacaan.',
                    '- Jangan memaksakan tabel, kartu, atau bagian bernomor untuk pertanyaan sederhana.'
                ]
            };

            const formatDirective = (spec) => {
                const type = normalizeOutputType(spec && spec.output_type) || 'text';
                const structured = type !== 'text';
                const lines = [
                    'FORMAT KELUARAN YANG DIMINTA PENGGUNA: ' + (spec && spec.label ? spec.label : TYPE_META[type].label).toUpperCase() + '.',
                    'Topik: ' + ((spec && spec.topic) || 'tidak disebutkan') + '.'
                ];
                if (structured) {
                    lines.push('Baris pertama jawaban WAJIB berisi metadata tepat satu baris: <<rara output=' + type + ' title="judul singkat">>');
                    lines.push('Setelah baris metadata itu, tulis jawaban sesuai instruksi berikut.');
                }
                lines.push('');
                lines.push(...(FORMAT_BODIES[type] || FORMAT_BODIES.text));
                lines.push('');
                lines.push('ATURAN WAJIB:');
                lines.push('- Ikuti format di atas meskipun pengguna tidak menyebut kata "format". Jangan mengubah fakta hukum demi tampilan.');
                lines.push('- Jangan mengarang nomor pasal, peraturan, putusan, status berlaku, atau URL. Bila tidak yakin tulis "perlu verifikasi".');
                lines.push('- Sitasi [1], [2], ... hanya untuk sumber yang benar-benar tersedia pada panel sumber. Jangan membuat nomor sumber baru.');
                return lines.join('\n');
            };

            // ---------- 2. KONTRAK OUTPUT: metadata <<rara ...>> + markdown ----------
            const ENVELOPE_RE = /^\s*<<\s*rara\s+output\s*=\s*([a-z_]+)\s*(?:title\s*=\s*"([^"]*)")?\s*>>\s*$/i;
            const LOOSE_ENVELOPE_RE = /^\s*<<[^<>]*rara[^<>]*>>\s*$/i;

            const parseEnvelope = (text) => {
                const lines = normalize(text).split('\n');
                let envelope = null;
                const kept = [];
                lines.forEach(line => {
                    const match = line.match(ENVELOPE_RE);
                    if (match) {
                        if (!envelope) envelope = { output_type: normalizeOutputType(match[1]), title: (match[2] || '').trim() };
                        return;
                    }
                    if (LOOSE_ENVELOPE_RE.test(line)) return;
                    kept.push(line);
                });
                const body = kept.join('\n').replace(/^\s*\n+/, '').replace(/\s+$/, '');
                return { envelope, body };
            };

            const splitTableRow = (line) => {
                let source = String(line || '').trim();
                if (source.startsWith('|')) source = source.slice(1);
                if (source.endsWith('|')) source = source.slice(0, -1);
                const cells = [];
                let buffer = '';
                for (let i = 0; i < source.length; i += 1) {
                    const char = source[i];
                    if (char === '\\' && source[i + 1] === '|') { buffer += '|'; i += 1; continue; }
                    if (char === '|') { cells.push(buffer.trim()); buffer = ''; continue; }
                    buffer += char;
                }
                cells.push(buffer.trim());
                return cells;
            };

            const isDelimiterRow = (line) => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(String(line || ''));
            const pipeCount = (line) => (String(line || '').match(/\|/g) || []).length;

            const isTableRow = (line) => {
                const text = String(line || '').trim();
                if (!text) return false;
                if (isDelimiterRow(text)) return true;
                if (text.startsWith('|')) return text.length > 2 && pipeCount(text) >= 2;
                if (/[.!?]\s*$/.test(text)) return false;
                return pipeCount(text) >= 2 && /\S\s*\|\s*\S/.test(text);
            };

            const parseTable = (rawLines) => {
                const lines = (rawLines || []).map(line => String(line || '').trim()).filter(Boolean);
                const contentLines = lines.filter(line => !isDelimiterRow(line));
                if (contentLines.length < 2) return null;
                const matrix = contentLines.map(splitTableRow);
                const columns = matrix[0].map(cell => cell || ' ');
                if (columns.length < 2) return null;
                const rows = matrix.slice(1)
                    .map(cells => {
                        const padded = cells.slice(0, columns.length);
                        while (padded.length < columns.length) padded.push('');
                        return padded;
                    })
                    .filter(cells => cells.some(cell => String(cell).trim() !== ''));
                if (rows.length === 0) return null;
                return { columns, rows };
            };

            const parseBlocks = (text) => {
                const lines = normalize(text).split('\n');
                const blocks = [];
                let paragraph = [];
                let list = null;
                let tableLines = null;

                const flushParagraph = () => {
                    if (paragraph.length) blocks.push({ type: 'paragraph', text: paragraph.join('\n').trim() });
                    paragraph = [];
                };
                const flushList = () => {
                    if (list) blocks.push(list);
                    list = null;
                };
                const flushTable = () => {
                    if (!tableLines) return;
                    const table = parseTable(tableLines);
                    if (table) blocks.push(Object.assign({ type: 'table' }, table));
                    else blocks.push({ type: 'paragraph', text: tableLines.join('\n') });
                    tableLines = null;
                };

                for (let i = 0; i < lines.length; i += 1) {
                    const raw = lines[i];
                    const line = raw.trim();

                    if (!line) {
                        // Baris kosong tidak memutus tabel (model sering memberi jarak antar baris).
                        if (tableLines) continue;
                        flushList(); flushParagraph();
                        continue;
                    }

                    if (!tableLines && isTableRow(line)) {
                        let next = i + 1;
                        while (next < lines.length && !lines[next].trim()) next += 1;
                        const nextLine = next < lines.length ? lines[next].trim() : '';
                        if (nextLine && (isTableRow(nextLine) || isDelimiterRow(nextLine))) {
                            flushParagraph(); flushList();
                            tableLines = [line];
                            continue;
                        }
                    }
                    if (tableLines && isTableRow(line)) { tableLines.push(line); continue; }
                    if (tableLines) flushTable();

                    const heading = line.match(/^(#{1,6})\s+(.+)$/);
                    if (heading) {
                        flushParagraph(); flushList();
                        blocks.push({ type: 'heading', level: heading[1].length, text: heading[2].replace(/\*\*/g, '').trim() });
                        continue;
                    }
                    if (/^\*\*[^*]+\*\*$/.test(line)) {
                        flushParagraph(); flushList();
                        blocks.push({ type: 'heading', level: 3, text: line.replace(/\*\*/g, '').trim() });
                        continue;
                    }
                    if (line.startsWith('>')) {
                        flushParagraph(); flushList();
                        const content = line.replace(/^>+\s*/, '');
                        const last = blocks[blocks.length - 1];
                        if (last && last.type === 'quote') last.text += '\n' + content;
                        else blocks.push({ type: 'quote', text: content });
                        continue;
                    }
                    if (/^\s{2,}\S/.test(raw) && list && list.items.length) {
                        list.items[list.items.length - 1] += ' ' + line.replace(/^[-*•]\s+/, '');
                        continue;
                    }
                    const ordered = line.match(/^\d+[.)]\s+(.+)$/);
                    if (ordered) {
                        flushParagraph();
                        if (!list || !list.ordered) { flushList(); list = { type: 'list', ordered: true, items: [] }; }
                        list.items.push(ordered[1].trim());
                        continue;
                    }
                    const bullet = line.match(/^[-*•]\s+(.+)$/);
                    if (bullet) {
                        flushParagraph();
                        if (!list || list.ordered) { flushList(); list = { type: 'list', ordered: false, items: [] }; }
                        list.items.push(bullet[1].trim());
                        continue;
                    }
                    if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
                        flushParagraph(); flushList();
                        blocks.push({ type: 'divider' });
                        continue;
                    }
                    flushList();
                    paragraph.push(line);
                }
                flushTable(); flushList(); flushParagraph();
                return blocks;
            };

            const resolveMode = (blocks, format) => {
                const declared = normalizeOutputType(format && format.output_type);
                const hasTable = (blocks || []).some(block => block.type === 'table');
                if (declared === 'timeline') return hasTable ? 'timeline' : 'text';
                if (declared === 'comparison') return hasTable ? 'comparison' : 'text';
                if (declared === 'table') return hasTable ? 'table' : 'text';
                if (declared === 'risk') return hasTable ? 'risk' : 'text';
                if (declared === 'document') return 'document';
                if (declared === 'calculation') return 'calculation';
                if (hasTable) return 'table';
                return 'text';
            };

            const analyze = (text, format) => {
                const envelopeInfo = parseEnvelope(text);
                const blocks = parseBlocks(envelopeInfo.body);
                const mode = resolveMode(blocks, format);
                const declared = normalizeOutputType(format && format.output_type);
                const degraded = !!declared && ['table', 'comparison', 'timeline', 'risk'].indexOf(declared) !== -1 && !blocks.some(block => block.type === 'table');
                return { body: envelopeInfo.body, envelope: envelopeInfo.envelope, blocks, mode, degraded };
            };

            const citedNumbers = (text) => {
                const found = [];
                const pattern = /\[(\d{1,2})\]/g;
                let match;
                while ((match = pattern.exec(String(text || ''))) !== null) {
                    const number = parseInt(match[1], 10);
                    if (number && found.indexOf(number) === -1) found.push(number);
                }
                return found;
            };

            const escapeHtml = (value) => String(value || '')
                .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

            const inlineToHtml = (value) => {
                let html = escapeHtml(value);
                html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
                html = html.replace(/(^|[\s(])\*([^*\n]+)\*/g, '$1<em>$2</em>');
                html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
                return html;
            };

            // Bila model tetap mengirim tabel dalam satu baris rusak, jangan tampilkan
            // pipa markdown mentah: ubah pemisahnya menjadi titik pemisah terbaca.
            const cleanStrayPipes = (value) => String(value || '').split('\n').map(line => {
                const text = line.trim();
                if (/^\|/.test(text) && pipeCount(text) >= 3) {
                    const cells = splitTableRow(text).filter(cell => cell !== '');
                    if (cells.length >= 2) return cells.join(' · ');
                }
                return line;
            }).join('\n');

            const blockToHtml = (block) => {
                if (!block) return '';
                if (block.type === 'heading') return '<h4 class="chat-heading">' + inlineToHtml(block.text) + '</h4>';
                if (block.type === 'quote') return '<blockquote>' + inlineToHtml(block.text).replace(/\n/g, '<br>') + '</blockquote>';
                if (block.type === 'divider') return '<hr class="tra-hr" />';
                if (block.type === 'list') {
                    const tag = block.ordered ? 'ol' : 'ul';
                    const className = block.ordered ? 'chat-ol' : 'chat-ul';
                    return '<' + tag + ' class="' + className + '">' + block.items.map(item => '<li>' + inlineToHtml(item) + '</li>').join('') + '</' + tag + '>';
                }
                if (block.type === 'table') return '';
                return '<p>' + inlineToHtml(cleanStrayPipes(block.text || '')).replace(/\n/g, '<br>') + '</p>';
            };

            const tableToMarkdown = (table) => {
                if (!table || !table.columns) return '';
                return '| ' + table.columns.join(' | ') + ' |\n| ' + table.columns.map(() => '---').join(' | ') + ' |\n'
                    + table.rows.map(row => '| ' + row.join(' | ') + ' |').join('\n');
            };

            const tableToTsv = (table) => {
                if (!table || !table.columns) return '';
                return [table.columns].concat(table.rows).map(row => row.join('\t')).join('\n');
            };

            const tableToHtml = (table, title) => {
                if (!table || !table.columns) return '';
                const head = '<tr>' + table.columns.map(cell => '<th scope="col">' + inlineToHtml(cell) + '</th>').join('') + '</tr>';
                const body = table.rows.map(row => '<tr>' + row.map(cell => '<td>' + inlineToHtml(cell) + '</td>').join('') + '</tr>').join('');
                return '<table><caption>' + inlineToHtml(title || 'Tabel') + '</caption><thead>' + head + '</thead><tbody>' + body + '</tbody></table>';
            };

            return {
                TYPE_META, normalize, normalizeOutputType, typeLabel, detectIntent, formatDirective,
                parseEnvelope, parseTable, parseBlocks, resolveMode, analyze, citedNumbers,
                escapeHtml, inlineToHtml, blockToHtml, tableToMarkdown, tableToTsv, tableToHtml
            };
        })();
        // --- TRA ENGINE:END ---

        const traNormalizeText = (value) => String(value || '').replace(/\r/g, '');

        const TRA_SECTION_DEFS = [
            { key: 'kesimpulan', label: 'Kesimpulan', match: /^(kesimpulan|ringkasan|inti jawaban)\b/i },
            { key: 'dasar', label: 'Dasar Hukum', match: /^(dasar hukum|landasan hukum)\b/i },
            { key: 'analisis', label: 'Analisis Hukum', match: /^(analisis( hukum)?|pembahasan)\b/i },
            { key: 'implikasi', label: 'Implikasi Hukum', match: /^(implikasi( hukum)?|dampak( hukum)?)\b/i },
            { key: 'rekomendasi', label: 'Rekomendasi', match: /^(rekomendasi|saran( praktis)?|langkah praktis)\b/i },
            { key: 'referensi', label: 'Referensi Sumber', match: /^(referensi( sumber)?|sumber( hukum| referensi| rujukan)?|daftar rujukan)\b/i }
        ];

        // Membersihkan penanda markdown pada baris judul: "## KESIMPULAN", "**Kesimpulan**", "1. Kesimpulan".
        const traHeadingText = (line) => {
            const raw = String(line || '').trim();
            if (!raw) return '';
            const stripped = raw
                .replace(/^#{1,6}\s*/, '')
                .replace(/^(\d+[.)]|[IVX]{1,4}[.)]|[-*•])\s*/, '')
                .replace(/\*\*/g, '')
                .replace(/^__/, '').replace(/__$/, '')
                .replace(/^[*_]/, '').replace(/[*_]$/, '')
                .trim();
            return stripped.replace(/[:\s]+$/, '').trim();
        };

        // Mengurai jawaban AI menjadi bagian terstruktur. Mengembalikan null jika
        // jawaban tidak benar-benar terstruktur (supaya jawaban ringkas tetap natural).
        const traParseSections = (text) => {
            const lines = traNormalizeText(text).split('\n');
            const preamble = [];
            const sections = [];
            const seen = [];
            let current = null;
            lines.forEach((line) => {
                const heading = traHeadingText(line);
                const def = heading && heading.length <= 52 ? TRA_SECTION_DEFS.find(d => d.match.test(heading)) : null;
                if (def && !seen.includes(def.key)) {
                    current = { key: def.key, label: def.label, lines: [] };
                    sections.push(current);
                    seen.push(def.key);
                    return;
                }
                if (current) current.lines.push(line);
                else preamble.push(line);
            });
            if (sections.length < 2) return null;
            const cleaned = sections.map(section => ({
                key: section.key,
                label: section.label,
                body: section.lines.join('\n').trim()
            })).filter(section => section.body.length > 0);
            if (cleaned.length < 2) return null;
            return { preamble: preamble.join('\n').trim(), sections: cleaned };
        };

        const traSourceDomain = (uri) => {
            try { return new URL(uri).hostname.replace(/^www\./, ''); } catch (e) { return ''; }
        };
        const traSourceType = (uri) => {
            const domain = traSourceDomain(uri);
            if (!domain) return { tone: 'unknown', typeLabel: 'Tanpa tautan' };
            if (/\.go\.id$/i.test(domain) || /^jdih/i.test(domain) || /peraturan\.go\.id|bi\.go\.id|ojk\.go\.id|kemenkeu\.go\.id/i.test(domain)) {
                return { tone: 'official', typeLabel: 'Sumber resmi' };
            }
            if (/hukumonline|hukumpedia|mahkamahagung|putusan3|detik|kompas|cnnindonesia|tempo|antaranews|mediaindonesia/i.test(domain)) {
                return { tone: 'secondary', typeLabel: 'Sumber sekunder' };
            }
            return { tone: 'web', typeLabel: 'Sumber web' };
        };

        // Rujukan diambil dari dua sumber nyata: hasil Google Search grounding (jika ada)
        // dan daftar REFERENSI SUMBER yang benar-benar ditulis AI pada jawabannya.
        const traCollectSources = (message) => {
            if (!message) return [];
            const grounding = message.grounding || null;
            const list = [];
            ((grounding && grounding.sources) || []).forEach((source, index) => {
                const uri = source && source.uri ? source.uri : '';
                const type = traSourceType(uri);
                list.push({
                    id: 'w' + (index + 1),
                    order: index + 1,
                    kind: 'web',
                    title: (source && (source.title || source.uri)) || 'Sumber tanpa judul',
                    uri: uri,
                    domain: traSourceDomain(uri),
                    tone: type.tone,
                    typeLabel: type.typeLabel,
                    verified: false,
                    excerpt: '',
                    meta: 'Hasil Google Search grounding'
                });
            });
            const sections = traParseSections(message.text);
            const refSection = sections && sections.sections.find(section => section.key === 'referensi');
            if (refSection) {
                refSection.body.split('\n').map(line => line.replace(/^\s*[-*•]\s*/, '').trim()).filter(Boolean).forEach((line, index) => {
                    if (list.some(item => item.title.toLowerCase() === line.toLowerCase())) return;
                    list.push({
                        id: 'r' + (index + 1),
                        order: list.length + 1,
                        kind: 'citation',
                        title: line,
                        uri: '',
                        domain: (line.match(/\(sumber:\s*([^)]+)\)/i) || [])[1] || '',
                        tone: 'citation',
                        typeLabel: 'Dirujuk AI',
                        verified: false,
                        excerpt: '',
                        meta: 'Disebut pada bagian Referensi Sumber — verifikasi ke JDIH/peraturan.go.id'
                    });
                });
            }
            return list;
        };

        const traSourceToneClass = (tone) => 'tra-src-badge tra-src-badge--' + (tone || 'web');

        // Menyisipkan chip sitasi [1], [2], ... hanya jika nomornya benar-benar
        // terhubung dengan sumber pada panel kanan. Nomor di luar rentang dibiarkan
        // sebagai teks agar tidak menciptakan rujukan palsu.
        const traInjectCitations = (html, sourceCount) => {
            if (!html) return html;
            return html.replace(/\[(\d{1,2})\]/g, (match, rawNumber) => {
                const index = parseInt(rawNumber, 10);
                if (!index || index > sourceCount) {
                    return '<span class="tra-cite tra-cite--off" title="Rujukan ini tidak terhubung ke sumber terverifikasi">[' + index + ']</span>';
                }
                return '<button type="button" class="tra-cite" data-cite="' + index + '" title="Buka sumber ' + index + ' di panel kanan">' + index + '</button>';
            });
        };

        const traPrettifyModel = (model) => {
            const value = String(model || '').replace(/^gemini-/, 'Gemini ').replace(/-preview/i, ' preview').replace(/[-_]/g, ' ');
            return value ? value.replace(/\b\w/g, c => c.toUpperCase()).trim() : 'Rara AI';
        };

        // Saran lanjutan dibangun dari isi jawaban (peraturan yang disebut, topik
        // pertanyaan, jumlah sumber) supaya kontekstual dan tidak berulang.
        const traBuildFollowUps = (question, answerText, sources, used) => {
            const answer = traNormalizeText(answerText);
            const candidates = [];
            const regulation = (answer.match(/\b(?:UU|Undang-Undang|PP|Perpres|Peraturan Presiden|Permen\w*|Peraturan Menteri\w*|POJK|Perda)\s*(?:Nomor|No\.?)?\s*\d+[^\n,.;]{0,40}/i) || [])[0];
            const stopWords = /^(bagaimana|ketentuan|terbaru|mengenai|berapa|apakah|dalam|untuk|yang|dengan|adalah|tidak|bisa|harus|sebuah|suatu|jika|saya|kami|menurut)$/i;
            const topic = String(question || '')
                .replace(/[?.!,]/g, ' ')
                .split(/\s+/)
                .filter(word => word.length > 3 && !stopWords.test(word))
                .slice(0, 2)
                .join(' ');
            if (regulation) candidates.push('Apa konsekuensi hukum jika ketentuan ' + regulation.trim() + ' tidak dipenuhi?');
            if (topic) candidates.push('Bagaimana penerapan aturan ini pada kasus ' + topic + '?');
            if (regulation || topic) candidates.push('Buatkan contoh klausul ' + (topic || 'terkait') + ' yang sesuai ketentuan ini.');
            if ((sources || []).length > 0) candidates.push('Bandingkan sumber yang dirujuk dengan peraturan terbaru yang mengubahnya.');
            candidates.push('Sebutkan dokumen dan data yang perlu saya siapkan untuk menerapkan ini.');
            candidates.push('Ringkas jawaban ini menjadi memo satu halaman untuk manajemen.');
            candidates.push('Buatkan contoh klausul atau checklist kepatuhannya.');
            const unique = [];
            candidates.forEach(item => {
                if (unique.length >= 3) return;
                if (used && used.has(item)) return;
                if (unique.includes(item)) return;
                unique.push(item);
            });
            return unique;
        };

        const traLoadScriptOnce = (src) => new Promise((resolve, reject) => {
            if (typeof document === 'undefined') return reject(new Error('Tidak ada dokumen.'));
            const existing = document.querySelector('script[data-tra-src="' + src + '"]');
            if (existing) {
                if (existing.getAttribute('data-loaded') === '1') return resolve();
                existing.addEventListener('load', () => resolve());
                existing.addEventListener('error', () => reject(new Error('Gagal memuat pustaka.')));
                return;
            }
            const script = document.createElement('script');
            script.src = src;
            script.async = true;
            script.setAttribute('data-tra-src', src);
            script.onload = () => { script.setAttribute('data-loaded', '1'); resolve(); };
            script.onerror = () => reject(new Error('Gagal memuat pustaka dari CDN.'));
            document.head.appendChild(script);
        });

        const traExtractSpreadsheet = async (file) => {
            await traLoadScriptOnce('https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js');
            if (!window.XLSX) throw new Error('Pustaka XLSX tidak tersedia.');
            const buffer = await file.arrayBuffer();
            const workbook = window.XLSX.read(buffer, { type: 'array' });
            return workbook.SheetNames.map(name => '--- SHEET: ' + name + ' ---\n' + window.XLSX.utils.sheet_to_csv(workbook.Sheets[name])).join('\n\n');
        };

        const traGroupSessions = (sessions) => {
            const now = new Date();
            const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
            const weekAgo = startOfToday - 6 * 24 * 60 * 60 * 1000;
            const groups = [
                { key: 'pinned', label: 'Disematkan', items: [] },
                { key: 'today', label: 'Hari ini', items: [] },
                { key: 'week', label: '7 hari terakhir', items: [] },
                { key: 'older', label: 'Lebih lama', items: [] }
            ];
            (sessions || []).forEach(session => {
                const millis = session.createdAt && typeof session.createdAt.toMillis === 'function' ? session.createdAt.toMillis() : 0;
                if (session.pinned) { groups[0].items.push(session); return; }
                if (millis >= startOfToday) groups[1].items.push(session);
                else if (millis >= weekAgo) groups[2].items.push(session);
                else groups[3].items.push(session);
            });
            return groups.filter(group => group.items.length > 0);
        };

        const TraExternalIcon = ({ className = 'w-3 h-3' }) => (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
        );
        const TraBookIcon = ({ className = 'w-4 h-4' }) => (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>
        );
        const TraBookmarkIcon = ({ className = 'w-4 h-4' }) => (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></svg>
        );
        const TraShareIcon = ({ className = 'w-4 h-4' }) => (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" /></svg>
        );
        const TraThumbsUpIcon = ({ className = 'w-4 h-4' }) => (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M7 10v12" /><path d="M15 5.88L14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88z" /></svg>
        );
        const TraThumbsDownIcon = ({ className = 'w-4 h-4' }) => (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M17 14V2" /><path d="M9 18.12L10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88z" /></svg>
        );
        const TraHistoryIcon = ({ className = 'w-4 h-4' }) => (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 3v5h5" /><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8" /><polyline points="12 7 12 12 15 14" /></svg>
        );
        const TraStarIcon = ({ className = 'w-4 h-4', filled = false }) => (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
        );
        const TraPencilIcon = ({ className = 'w-4 h-4' }) => (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z" /></svg>
        );
        const TraTrashIcon = ({ className = 'w-4 h-4' }) => (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" /></svg>
        );
        const TraPanelIcon = ({ className = 'w-4 h-4' }) => (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="3" y="3" width="18" height="18" rx="2" /><line x1="15" y1="3" x2="15" y2="21" /></svg>
        );
        const TraStopIcon = ({ className = 'w-4 h-4' }) => (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className={className}><rect x="6" y="6" width="12" height="12" rx="2" /></svg>
        );
        const TraPlainIcon = ({ className = 'w-4 h-4' }) => (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="8" y1="13" x2="16" y2="13" /><line x1="8" y1="17" x2="13" y2="17" /></svg>
        );
        const TraLoaderIcon = ({ className = 'w-4 h-4' }) => (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" y1="2" x2="12" y2="6" /><line x1="12" y1="18" x2="12" y2="22" /><line x1="4.93" y1="4.93" x2="7.76" y2="7.76" /><line x1="16.24" y1="16.24" x2="19.07" y2="19.07" /><line x1="2" y1="12" x2="6" y2="12" /><line x1="18" y1="12" x2="22" y2="12" /><line x1="4.93" y1="19.07" x2="7.76" y2="16.24" /><line x1="16.24" y1="7.76" x2="19.07" y2="4.93" /></svg>
        );

        const TRA_SECTION_ICONS = {
            kesimpulan: <ScaleIcon className="w-4 h-4" />,
            dasar: <TraBookIcon className="w-4 h-4" />,
            analisis: <ListIcon className="w-4 h-4" />,
            implikasi: <AlertTriangleIcon className="w-4 h-4" />,
            rekomendasi: <CheckIcon className="w-4 h-4" />,
            referensi: <TraPlainIcon className="w-4 h-4" />
        };

        const TraAnswerBody = ({ html, sourceCount, onCite }) => (
            <div
                className="tra-answer-html chat-output"
                onClick={(event) => {
                    const target = event.target.closest ? event.target.closest('.tra-cite[data-cite]') : null;
                    if (!target) return;
                    event.preventDefault();
                    onCite(parseInt(target.getAttribute('data-cite'), 10));
                }}
                dangerouslySetInnerHTML={{ __html: traInjectCitations(html, sourceCount) }}
            />
        );

        // Menyalin teks ke clipboard dengan cadangan untuk browser tanpa Clipboard API.
        const traCopyPlain = async (text) => {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(text);
                return true;
            }
            const area = document.createElement('textarea');
            area.value = text;
            area.setAttribute('readonly', 'readonly');
            area.style.position = 'fixed';
            area.style.top = '-1000px';
            area.style.opacity = '0';
            document.body.appendChild(area);
            area.select();
            const ok = document.execCommand ? document.execCommand('copy') : false;
            document.body.removeChild(area);
            return !!ok;
        };

        // Mencetak hanya tabel ke jendela baru; pengguna dapat memilih "Save as PDF".
        const traPrintTable = (table, title) => {
            const win = window.open('', '_blank');
            if (!win) return false;
            const heading = TraEngine.escapeHtml(title || 'Tabel Rara AI');
            win.document.open();
            win.document.write('<!doctype html><html lang="id"><head><meta charset="utf-8" /><title>' + heading + '</title><style>'
                + 'body{font-family:Georgia,"Times New Roman",serif;color:#10243d;margin:28px;}'
                + 'h1{font-size:17px;margin:0 0 4px;}p.note{font-size:11px;color:#5b6b80;margin:0 0 14px;}'
                + 'table{width:100%;border-collapse:collapse;font-size:11.5px;}'
                + 'caption{caption-side:top;text-align:left;font-weight:700;font-size:13px;padding-bottom:8px;}'
                + 'th,td{border:1px solid #8fa0b5;padding:6px 8px;text-align:left;vertical-align:top;}'
                + 'thead th{background:#e8eef8;}'
                + '</style></head><body><h1>' + heading + '</h1>'
                + '<p class="note">Dibuat dengan Rara AI Pro. Sumber belum diverifikasi otomatis — periksa ke JDIH/peraturan.go.id.</p>'
                + TraEngine.tableToHtml(table, title || 'Tabel') + '</body></html>');
            win.document.close();
            win.focus();
            setTimeout(() => { try { win.print(); } catch (error) { /* pengguna dapat mencetak manual */ } }, 320);
            return true;
        };

        const TRA_RISK_TONES = { rendah: 'low', low: 'low', sedang: 'medium', medium: 'medium', tinggi: 'high', high: 'high', kritis: 'critical', critical: 'critical', ekstrem: 'critical' };
        const traRiskTone = (value) => TRA_RISK_TONES[String(value || '').trim().toLowerCase()] || '';

        const TraTableRenderer = ({ table, variant = 'table', title, sourceCount, sources, onCite, onToast }) => {
            const notify = onToast || (() => {});
            const [expanded, setExpanded] = useState(false);
            const collapsible = table.rows.length > 9;
            const rows = collapsible && !expanded ? table.rows.slice(0, 9) : table.rows;
            const isComparison = variant === 'comparison';
            const isRisk = variant === 'risk';
            // Kolom tingkat risiko dicari dari header, lalu divalidasi dari isi sel
            // supaya badge tidak menempel pada kolom nama risiko.
            const riskColumn = isRisk ? (() => {
                const preferred = table.columns.findIndex(column => /tingkat|level|severity|skala|status\s*risiko/i.test(column));
                if (preferred !== -1) return preferred;
                let best = -1;
                let bestCount = 0;
                table.columns.forEach((column, index) => {
                    const count = table.rows.filter(row => traRiskTone(row[index])).length;
                    if (count > bestCount) { bestCount = count; best = index; }
                });
                return bestCount > 0 ? best : -1;
            })() : -1;
            const cited = TraEngine.citedNumbers(table.columns.join(' ') + ' ' + table.rows.map(row => row.join(' ')).join(' '));
            const citedSources = cited.map(order => (sources || []).find(source => source.order === order)).filter(Boolean).slice(0, 4);
            const tableTitle = title || (isComparison ? 'Tabel perbandingan' : isRisk ? 'Matriks risiko' : 'Tabel');

            const copyTable = async () => {
                try {
                    const ok = await traCopyPlain(TraEngine.tableToTsv(table));
                    notify(ok ? 'Tabel disalin — siap ditempel ke Excel atau Word.' : 'Gagal menyalin tabel.');
                } catch (error) {
                    notify('Gagal menyalin tabel.');
                }
            };
            const exportDocx = () => {
                if (!window.docx) { notify('Pustaka DOCX belum termuat. Coba lagi beberapa saat.'); return; }
                downloadAsDocx(TraEngine.tableToMarkdown(table), 'Tabel_RaraAI.docx');
                notify('Tabel diekspor ke DOCX.');
            };
            const exportPdf = () => {
                if (!traPrintTable(table, tableTitle)) notify('Izinkan pop-up untuk mencetak atau menyimpan PDF.');
            };

            return (
                <div
                    className={'tra-tbl' + (isComparison ? ' tra-tbl--compare' : '') + (isRisk ? ' tra-tbl--risk' : '')}
                    onClick={(event) => {
                        const target = event.target.closest ? event.target.closest('.tra-cite[data-cite]') : null;
                        if (!target) return;
                        event.preventDefault();
                        onCite(parseInt(target.getAttribute('data-cite'), 10));
                    }}
                >
                    <div className="tra-tbl-bar">
                        <span className="tra-tbl-tag">{tableTitle}</span>
                        <div className="tra-tbl-actions">
                            <button type="button" className="tra-tbl-btn" onClick={copyTable} title="Salin tabel (TSV)"><CopyIcon className="w-3 h-3" />Salin tabel</button>
                            <button type="button" className="tra-tbl-btn" onClick={exportDocx} title="Ekspor tabel ke DOCX"><DownloadIcon className="w-3 h-3" />DOCX</button>
                            <button type="button" className="tra-tbl-btn" onClick={exportPdf} title="Cetak atau simpan tabel sebagai PDF"><TraPlainIcon className="w-3 h-3" />PDF</button>
                            {collapsible ? (
                                <button type="button" className="tra-tbl-btn tra-tbl-btn--toggle" onClick={() => setExpanded(open => !open)}>
                                    <ChevronDownIcon className={'w-3 h-3' + (expanded ? ' rotate-180' : '')} />
                                    {expanded ? 'Ringkas' : 'Semua (' + table.rows.length + ')'}
                                </button>
                            ) : null}
                        </div>
                    </div>
                    <div className="tra-tbl-scroll" tabIndex={0} role="region" aria-label={tableTitle}>
                        <table className="tra-tbl-table">
                            {title ? <caption>{title}</caption> : null}
                            <thead>
                                <tr>
                                    {table.columns.map((column, columnIndex) => (
                                        <th key={columnIndex} scope="col">{column}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((row, rowIndex) => (
                                    <tr key={rowIndex}>
                                        {row.map((cell, cellIndex) => {
                                            const riskTone = riskColumn !== -1 && cellIndex === riskColumn ? traRiskTone(cell) : '';
                                            const cellHtml = traInjectCitations(TraEngine.inlineToHtml(cell), sourceCount);
                                            const content = riskTone
                                                ? <span className="tra-risk" data-tone={riskTone}>{cell}</span>
                                                : <span dangerouslySetInnerHTML={{ __html: cellHtml }} />;
                                            if (isComparison && cellIndex === 0) {
                                                return <th key={cellIndex} scope="row" className="tra-tbl-rowhead">{content}</th>;
                                            }
                                            return <td key={cellIndex}>{content}</td>;
                                        })}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {citedSources.length > 0 ? (
                        <div className="tra-tbl-src">
                            <TraBookIcon className="w-3 h-3" />
                            <span className="tra-tbl-src-label">Rujukan tabel</span>
                            {citedSources.map(source => (
                                <button key={source.id} type="button" className="tra-tbl-src-item" onClick={() => onCite(source.order)} title={source.title}>
                                    [{source.order}] {source.domain || source.typeLabel}
                                </button>
                            ))}
                            <span className="tra-tbl-src-note">Belum diverifikasi</span>
                        </div>
                    ) : null}
                </div>
            );
        };

        const TRA_TIMELINE_ROLES = {
            when: /tanggal|waktu|tahap|hari|date|kronolog/i,
            what: /peristiwa|kejadian|event|langkah|tindakan|proses/i,
            impact: /konsekuensi|akibat|implikasi|dampak|hasil/i,
            basis: /dasar|rujukan|sumber|pasal|peraturan|legal/i
        };

        const TraTimelineRenderer = ({ table, title, sourceCount, sources, onCite, onToast }) => {
            const mapping = {};
            table.columns.forEach((column, index) => {
                const role = Object.keys(TRA_TIMELINE_ROLES).find(key => TRA_TIMELINE_ROLES[key].test(column));
                if (role && mapping[role] === undefined) mapping[role] = index;
            });
            const whenIndex = mapping.when !== undefined ? mapping.when : 0;
            const whatIndex = mapping.what !== undefined ? mapping.what : 1;
            const hasSemanticColumns = mapping.when !== undefined || mapping.what !== undefined;
            if (!hasSemanticColumns && table.columns.length < 3) {
                return <TraTableRenderer table={table} variant="table" title={title} sourceCount={sourceCount} sources={sources} onCite={onCite} onToast={onToast} />;
            }
            const cell = (value) => ({ __html: traInjectCitations(TraEngine.inlineToHtml(value), sourceCount) });
            return (
                <div
                    className="tra-tl-wrap"
                    onClick={(event) => {
                        const target = event.target.closest ? event.target.closest('.tra-cite[data-cite]') : null;
                        if (!target) return;
                        event.preventDefault();
                        onCite(parseInt(target.getAttribute('data-cite'), 10));
                    }}
                >
                    <div className="tra-tbl-bar">
                        <span className="tra-tbl-tag">{title || 'Kronologi'}</span>
                    </div>
                    <ol className="tra-tl">
                        {table.rows.map((row, index) => {
                            const extras = table.columns.map((column, columnIndex) => ({ column, value: row[columnIndex] }))
                                .filter(item => item.column !== table.columns[whenIndex] && item.column !== table.columns[whatIndex] && item.value);
                            return (
                                <li key={index} className="tra-tl-item">
                                    <span className="tra-tl-dot" aria-hidden="true" />
                                    <div className="tra-tl-card">
                                        <div className="tra-tl-head">
                                            <span className="tra-tl-step">{index + 1}</span>
                                            <span className="tra-tl-when" dangerouslySetInnerHTML={cell(row[whenIndex] || '')} />
                                        </div>
                                        <p className="tra-tl-what" dangerouslySetInnerHTML={cell(row[whatIndex] || '')} />
                                        {extras.length > 0 ? (
                                            <ul className="tra-tl-meta">
                                                {extras.map(item => (
                                                    <li key={item.column}>
                                                        <span className="tra-tl-meta-label">{item.column}</span>
                                                        <span dangerouslySetInnerHTML={cell(item.value)} />
                                                    </li>
                                                ))}
                                            </ul>
                                        ) : null}
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                </div>
            );
        };

        // Pemilih renderer: berdasarkan kontrak format dari model + validasi struktur nyata.
        const TRA_CALC_KEYS = /^(rumus|formula|perhitungan|hasil|asumsi|parameter|catatan)\b/i;
        const traCalcClass = (label) => 'tra-calc-kv' + (/^hasil$/i.test(String(label || '').trim()) ? ' tra-calc-kv--result' : '');

        const TraBlocks = ({ blocks, variant, title, sourceCount, sources, onCite, onToast }) => {
            const nodes = [];
            const list = blocks || [];
            let index = 0;
            while (index < list.length) {
                const block = list[index];

                if (block.type === 'table') {
                    nodes.push(variant === 'timeline'
                        ? <TraTimelineRenderer key={'tbl' + index} table={block} title={title} sourceCount={sourceCount} sources={sources} onCite={onCite} onToast={onToast} />
                        : <TraTableRenderer key={'tbl' + index} table={block} variant={variant} title={title} sourceCount={sourceCount} sources={sources} onCite={onCite} onToast={onToast} />);
                    index += 1;
                    continue;
                }

                // "## Rumus" + paragraf di bawahnya ditampilkan sebagai baris perhitungan.
                const next = list[index + 1];
                if (variant === 'calculation' && block.type === 'heading' && TRA_CALC_KEYS.test(block.text) && next && next.type === 'paragraph') {
                    nodes.push(
                        <div key={'calc' + index} className={traCalcClass(block.text)}>
                            <span className="tra-calc-key">{block.text}</span>
                            <div className="tra-calc-val" dangerouslySetInnerHTML={{ __html: traInjectCitations(TraEngine.inlineToHtml(next.text), sourceCount) }} />
                        </div>
                    );
                    index += 2;
                    continue;
                }

                if (variant === 'calculation' && block.type === 'paragraph') {
                    const keyValue = block.text.match(/^(rumus|formula|perhitungan|hasil|asumsi|parameter|catatan)\b\s*[:：]?\s*([\s\S]*)$/i);
                    if (keyValue) {
                        nodes.push(
                            <div key={'calc' + index} className={traCalcClass(keyValue[1])}>
                                <span className="tra-calc-key">{keyValue[1]}</span>
                                <div className="tra-calc-val" dangerouslySetInnerHTML={{ __html: traInjectCitations(TraEngine.inlineToHtml(keyValue[2]), sourceCount) }} />
                            </div>
                        );
                        index += 1;
                        continue;
                    }
                }

                nodes.push(<TraAnswerBody key={'blk' + index} html={TraEngine.blockToHtml(block)} sourceCount={sourceCount} onCite={onCite} />);
                index += 1;
            }
            return <React.Fragment>{nodes}</React.Fragment>;
        };

        const TraStructuredAnswer = ({ message, sources, sourceCount, onCite, onToast, onModuleAction }) => {
            const text = (message && message.text) || '';
            const format = (message && message.format) || null;
            const analyzed = useMemo(() => TraEngine.analyze(text, format), [text, format]);
            const mode = analyzed.mode;
            const sections = useMemo(() => traParseSections(analyzed.body), [analyzed.body]);
            const tableTitle = (format && format.title) || '';

            const renderBlocks = (body) => (
                <TraBlocks
                    blocks={TraEngine.parseBlocks(body)}
                    variant={mode}
                    title={tableTitle}
                    sourceCount={sourceCount}
                    sources={sources}
                    onCite={onCite}
                    onToast={onToast}
                />
            );

            const content = sections ? (
                <div className="tra-answer">
                    {sections.preamble ? <div className="tra-answer-preamble">{renderBlocks(sections.preamble)}</div> : null}
                    {sections.sections.map(section => (
                        <section key={section.key} className={'tra-sec tra-sec--' + section.key}>
                            <header className="tra-sec-head">
                                <span className="tra-sec-icon">{TRA_SECTION_ICONS[section.key] || <TraPlainIcon className="w-4 h-4" />}</span>
                                <h3 className="tra-sec-title">{section.label}</h3>
                            </header>
                            <div className="tra-sec-body">{renderBlocks(section.body)}</div>
                        </section>
                    ))}
                </div>
            ) : (
                <div className="tra-answer">{renderBlocks(analyzed.body)}</div>
            );

            const formatNote = analyzed.degraded ? (
                <p className="tra-fmt-note">
                    <AlertTriangleIcon className="w-3.5 h-3.5" />
                    <span>Format {TraEngine.typeLabel(format && format.output_type)} tidak terbaca dari jawaban model, jadi isi ditampilkan sebagai teks. Coba minta ulang dengan "buatkan dalam bentuk tabel".</span>
                </p>
            ) : null;

            if (mode === 'document') {
                const exportDocument = () => {
                    if (!window.docx) { if (onToast) onToast('Pustaka DOCX belum termuat. Coba lagi beberapa saat.'); return; }
                    downloadAsDocx(analyzed.body, 'Draf_Dokumen_RaraAI.docx');
                    if (onToast) onToast('Draf diekspor ke DOCX.');
                };
                return (
                    <div className="tra-doc">
                        <div className="tra-doc-bar">
                            <span className="tra-doc-tag"><TraPlainIcon className="w-3.5 h-3.5" />Draf dokumen</span>
                            <div className="tra-doc-actions">
                                <button type="button" className="tra-tbl-btn" onClick={() => onModuleAction && onModuleAction('drafting', message)} title="Lanjutkan menyunting di modul Rara Drafting">
                                    <PenSquareIcon className="w-3 h-3" />Buka di Rara Drafting
                                </button>
                                <button type="button" className="tra-tbl-btn" onClick={exportDocument} title="Unduh draf sebagai DOCX">
                                    <DownloadIcon className="w-3 h-3" />Unduh DOCX
                                </button>
                            </div>
                        </div>
                        <div className="tra-doc-sheet">{content}</div>
                        {formatNote}
                    </div>
                );
            }

            return (
                <div className={'tra-answer-wrap tra-answer-wrap--' + mode}>
                    {mode === 'timeline' || mode === 'risk' || mode === 'calculation' ? (
                        <div className="tra-mode-chip">
                            {mode === 'timeline' ? <TraHistoryIcon className="w-3.5 h-3.5" /> : mode === 'risk' ? <AlertTriangleIcon className="w-3.5 h-3.5" /> : <ListIcon className="w-3.5 h-3.5" />}
                            <span>{mode === 'timeline' ? 'Kronologi' : mode === 'risk' ? 'Penilaian risiko' : 'Perhitungan'}</span>
                        </div>
                    ) : null}
                    {content}
                    {formatNote}
                </div>
            );
        };

        const TraFollowUps = ({ items, onPick }) => {
            if (!items || items.length === 0) return null;
            return (
                <div className="tra-follow">
                    <div className="tra-follow-head">
                        <SparklesIcon className="w-3.5 h-3.5" />
                        <span>Pertanyaan lanjutan</span>
                    </div>
                    <div className="tra-follow-grid">
                        {items.slice(0, 3).map((item, index) => (
                            <button key={index} type="button" className="tra-follow-item" onClick={() => onPick(item)}>
                                <MessagesSquareIcon className="w-4 h-4 flex-shrink-0" />
                                <span>{item}</span>
                            </button>
                        ))}
                    </div>
                </div>
            );
        };

        const TraActionToolbar = ({ message, sourceCount, onCopy, onSave, onRegenerate, onShare, onFeedback, onViewSources, onModuleAction, busy, copiedLabel }) => {
            const [moreOpen, setMoreOpen] = useState(false);
            const feedback = message.feedback || '';
            const moduleActions = [
                { id: 'legal-opinion', label: 'Buat Legal Opinion', hint: 'Buka modul Kompas Hukum Digital' },
                { id: 'drafting', label: 'Buat Draft Klausul', hint: 'Buka Rara Drafting dengan pertanyaan ini' },
                { id: 'doc-review', label: 'Buka Document Review', hint: 'Analisis dokumen terkait' },
                { id: 'legal-memorandum', label: 'Buat Legal Memorandum', hint: 'Belum tersedia', planned: true },
                { id: 'compare', label: 'Bandingkan Peraturan', hint: 'Belum tersedia', planned: true },
                { id: 'verify', label: 'Verifikasi Sumber Hukum', hint: 'Belum tersedia', planned: true }
            ];
            return (
                <div className="tra-toolbar">
                    <button type="button" className="tra-tb" onClick={() => onCopy(message.text)} title="Salin jawaban">
                        <CopyIcon className="w-3.5 h-3.5" /><span className="tra-tb-label">{copiedLabel || 'Salin'}</span>
                    </button>
                    <button type="button" className="tra-tb" onClick={() => onSave(message)} title="Simpan jawaban ke koleksi tersimpan">
                        <TraBookmarkIcon className="w-3.5 h-3.5" /><span className="tra-tb-label">Simpan</span>
                    </button>
                    <button type="button" className="tra-tb" onClick={() => onRegenerate(message)} disabled={busy} title="Buat ulang jawaban">
                        <RefreshCwIcon className={'w-3.5 h-3.5' + (busy ? ' animate-spin' : '')} /><span className="tra-tb-label">Regenerasi</span>
                    </button>
                    <button type="button" className="tra-tb" onClick={() => onViewSources(message)} title="Lihat sumber hukum">
                        <TraBookIcon className="w-3.5 h-3.5" /><span className="tra-tb-label">Sumber{sourceCount ? ' (' + sourceCount + ')' : ''}</span>
                    </button>
                    <button type="button" className="tra-tb" onClick={() => onShare(message)} title="Bagikan jawaban">
                        <TraShareIcon className="w-3.5 h-3.5" /><span className="tra-tb-label">Bagikan</span>
                    </button>
                    <span className="tra-tb-sep" />
                    <button type="button" className={'tra-tb tra-tb--icon' + (feedback === 'up' ? ' is-active' : '')} onClick={() => onFeedback(message, feedback === 'up' ? '' : 'up')} title="Jawaban membantu">
                        <TraThumbsUpIcon className="w-3.5 h-3.5" />
                    </button>
                    <button type="button" className={'tra-tb tra-tb--icon' + (feedback === 'down' ? ' is-active' : '')} onClick={() => onFeedback(message, feedback === 'down' ? '' : 'down')} title="Jawaban kurang membantu">
                        <TraThumbsDownIcon className="w-3.5 h-3.5" />
                    </button>
                    <div className="tra-more">
                        <button type="button" className="tra-tb tra-tb--icon" onClick={() => setMoreOpen(open => !open)} title="Aksi lain">
                            <MoreVerticalIcon className="w-3.5 h-3.5" />
                        </button>
                        {moreOpen && (
                            <div className="tra-more-menu" onMouseLeave={() => setMoreOpen(false)}>
                                <p className="tra-more-head">Lanjutkan di modul lain</p>
                                {moduleActions.map(action => (
                                    <button
                                        key={action.id}
                                        type="button"
                                        className="tra-more-item"
                                        disabled={action.planned}
                                        onClick={() => { setMoreOpen(false); if (!action.planned) onModuleAction(action.id, message); }}
                                    >
                                        <span className="tra-more-label">{action.label}{action.planned ? <em className="tra-soon">Segera</em> : null}</span>
                                        <span className="tra-more-hint">{action.hint}</span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            );
        };

        const TraSourceCard = ({ source, active }) => (
            <article className={'tra-src-card' + (active ? ' is-active' : '')} id={'tra-src-' + source.id}>
                <div className="tra-src-top">
                    <span className={traSourceToneClass(source.tone)}>{source.typeLabel}</span>
                    <span className={'tra-src-verif' + (source.verified ? ' is-verified' : '')}>{source.verified ? 'Terverifikasi' : 'Belum diverifikasi'}</span>
                </div>
                <h4 className="tra-src-title">{source.title}</h4>
                {source.meta ? <p className="tra-src-meta">{source.meta}</p> : null}
                <div className="tra-src-foot">
                    <span className="tra-src-domain">{source.domain || 'tanpa tautan'}</span>
                    {source.uri ? (
                        <a className="tra-src-link" href={source.uri} target="_blank" rel="noopener noreferrer">Baca lengkap<TraExternalIcon /></a>
                    ) : (
                        <span className="tra-src-nolink">Tanpa URL</span>
                    )}
                </div>
            </article>
        );

        const TraContextPanel = ({ open, tab, setTab, sources, grounding, structure, notes, noteDraft, setNoteDraft, noteWorkspace, setNoteWorkspace, onSaveNote, onDeleteNote, onOpenNote, onClose, onCollapse }) => {
            const workspaces = ['Umum', 'Korporat', 'Ketenagakerjaan', 'Perizinan', 'Kontrak', 'Litigasi'];
            const [noteFilter, setNoteFilter] = useState('Semua');
            const visibleNotes = notes.filter(note => noteFilter === 'Semua' || (note.workspace || 'Umum') === noteFilter);
            return (
                <aside className={'tra-panel' + (open ? ' is-open' : '')} aria-hidden={!open}>
                    <div className="tra-panel-head">
                        <div className="tra-panel-tabs">
                            <button type="button" className={'tra-panel-tab' + (tab === 'sources' ? ' is-active' : '')} onClick={() => setTab('sources')}>
                                <TraBookIcon className="w-4 h-4" />Sumber Hukum
                            </button>
                            <button type="button" className={'tra-panel-tab' + (tab === 'notes' ? ' is-active' : '')} onClick={() => setTab('notes')}>
                                <TraPencilIcon className="w-4 h-4" />Catatan
                            </button>
                        </div>
                        <div className="tra-panel-actions">
                            <button type="button" className="tra-icon-btn tra-panel-collapse" onClick={onCollapse} title="Ciutkan panel">
                                <ChevronDownIcon className="w-4 h-4 rotate-[-90deg]" />
                            </button>
                            <button type="button" className="tra-icon-btn tra-panel-close" onClick={onClose} title="Tutup panel">
                                <XIcon className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                    <div className="tra-panel-body">
                        {tab === 'sources' ? (
                            <React.Fragment>
                                <div className="tra-panel-section">
                                    <div className="tra-panel-section-head">
                                        <span>Sumber yang dirujuk</span>
                                        <span className="tra-count">{sources.length}</span>
                                    </div>
                                    {sources.length > 0 ? (
                                        <div className="tra-src-list">
                                            {sources.map(source => <TraSourceCard key={source.id} source={source} active={false} />)}
                                        </div>
                                    ) : (
                                        <div className="tra-empty">
                                            <TraBookIcon className="w-5 h-5" />
                                            <p><strong>Belum ada sumber hukum untuk jawaban ini.</strong></p>
                                            <p>Rara hanya menampilkan sumber yang benar-benar diambil atau dirujuk. Bila panel ini kosong, jawaban belum memiliki rujukan yang bisa dilacak — verifikasi ke JDIH atau peraturan.go.id sebelum dipakai.</p>
                                        </div>
                                    )}
                                </div>
                                {grounding ? (
                                    <div className="tra-panel-section">
                                        <div className="tra-panel-section-head"><span>Status pengambilan</span></div>
                                        <ul className="tra-meta-list">
                                            <li><span>Model</span><strong>{traPrettifyModel(grounding.model)}</strong></li>
                                            <li><span>Sumber data</span><strong>{grounding.cached ? 'Cache 30 hari' : 'Google Search (live)'}</strong></li>
                                            <li><span>Diambil</span><strong>{groundingDateLabel(grounding.fetchedAt) || '—'}</strong></li>
                                            <li><span>Kueri</span><strong>{(grounding.searchQueries || []).slice(0, 2).join(' · ') || '—'}</strong></li>
                                        </ul>
                                    </div>
                                ) : null}
                                {structure && structure.length > 0 ? (
                                    <div className="tra-panel-section">
                                        <div className="tra-panel-section-head"><span>Struktur jawaban</span></div>
                                        <ul className="tra-structure-list">
                                            {structure.map(section => <li key={section.key}>{section.label}</li>)}
                                        </ul>
                                    </div>
                                ) : null}
                                <p className="tra-panel-disclaimer">Sumber resmi pemerintah diprioritaskan. Status verifikasi ditandai "Belum diverifikasi" sampai reviewer hukum memeriksa ke sumber resmi.</p>
                            </React.Fragment>
                        ) : (
                            <React.Fragment>
                                <div className="tra-note-form">
                                    <textarea
                                        value={noteDraft}
                                        onChange={(event) => setNoteDraft(event.target.value)}
                                        placeholder="Tulis catatan hukum, pasal penting, atau tindak lanjut..."
                                        rows={3}
                                        className="tra-note-input"
                                    />
                                    <div className="tra-note-actions">
                                        <Select value={noteWorkspace} onValueChange={setNoteWorkspace} className="!h-8 !text-[11px] !w-auto !min-w-[128px]">
                                            {workspaces.map(item => <SelectItem key={item} value={item}>{item}</SelectItem>)}
                                        </Select>
                                        <Button type="button" onClick={onSaveNote} disabled={!noteDraft.trim()} className="!h-8 !text-[11.5px] !px-3">Simpan catatan</Button>
                                    </div>
                                </div>
                                <div className="tra-note-filter">
                                    {['Semua'].concat(workspaces).map(item => (
                                        <button key={item} type="button" className={'tra-chip' + (noteFilter === item ? ' is-active' : '')} onClick={() => setNoteFilter(item)}>{item}</button>
                                    ))}
                                </div>
                                {visibleNotes.length > 0 ? (
                                    <ul className="tra-note-list">
                                        {visibleNotes.map(note => (
                                            <li key={note.id} className="tra-note-item">
                                                <div className="tra-note-top">
                                                    <span className="tra-note-ws">{note.workspace || 'Umum'}</span>
                                                    <span className="tra-note-date">{note.createdAt && note.createdAt.toDate ? formatDate(note.createdAt) : 'Baru'}</span>
                                                </div>
                                                <p className="tra-note-text">{note.text}</p>
                                                <div className="tra-note-foot">
                                                    {note.sessionId ? <button type="button" className="tra-link-btn" onClick={() => onOpenNote(note)}>Buka percakapan</button> : <span />}
                                                    <button type="button" className="tra-link-btn tra-link-btn--danger" onClick={() => onDeleteNote(note)}>Hapus</button>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <div className="tra-empty">
                                        <TraPencilIcon className="w-5 h-5" />
                                        <p><strong>Belum ada catatan.</strong></p>
                                        <p>Simpan pasal penting atau kesimpulan diskusi di sini. Catatan tersimpan di akun Anda dan bisa dibuka kapan saja.</p>
                                    </div>
                                )}
                            </React.Fragment>
                        )}
                    </div>
                </aside>
            );
        };

        const TraHistoryPanel = ({ open, onClose, sessions, activeSessionId, onSelect, onNew, onDelete, onRename, onTogglePin }) => {
            const [query, setQuery] = useState('');
            const [renameId, setRenameId] = useState(null);
            const [renameValue, setRenameValue] = useState('');
            const filtered = (sessions || []).filter(session => {
                if (!query.trim()) return true;
                return String(session.title || '').toLowerCase().includes(query.trim().toLowerCase());
            });
            const groups = traGroupSessions(filtered);
            return (
                <React.Fragment>
                    {open ? <div className="tra-drawer-backdrop" onClick={onClose} /> : null}
                    <div className={'tra-drawer' + (open ? ' is-open' : '')} aria-hidden={!open}>
                        <div className="tra-drawer-head">
                            <span>Riwayat konsultasi</span>
                            <button type="button" className="tra-icon-btn" onClick={onClose} title="Tutup"><XIcon className="w-4 h-4" /></button>
                        </div>
                        <button type="button" className="tra-new-chat" onClick={() => { onNew(); onClose(); }}>
                            <PlusCircleIcon className="w-4 h-4" />Percakapan baru
                        </button>
                        <div className="tra-drawer-search">
                            <SearchIcon className="w-4 h-4" />
                            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari percakapan..." />
                        </div>
                        <div className="tra-drawer-body">
                            {groups.length === 0 ? (
                                <p className="tra-drawer-empty">Belum ada percakapan{query ? ' yang cocok' : ''}.</p>
                            ) : groups.map(group => (
                                <div key={group.key} className="tra-drawer-group">
                                    <p className="tra-drawer-group-label">{group.label}</p>
                                    {group.items.map(session => (
                                        <div key={session.id} className={'tra-drawer-item' + (session.id === activeSessionId ? ' is-active' : '')}>
                                            {renameId === session.id ? (
                                                <form
                                                    className="tra-rename-form"
                                                    onSubmit={(event) => { event.preventDefault(); onRename(session, renameValue); setRenameId(null); }}
                                                >
                                                    <input autoFocus value={renameValue} onChange={(event) => setRenameValue(event.target.value)} />
                                                    <button type="submit" className="tra-link-btn">Simpan</button>
                                                    <button type="button" className="tra-link-btn" onClick={() => setRenameId(null)}>Batal</button>
                                                </form>
                                            ) : (
                                                <React.Fragment>
                                                    <button type="button" className="tra-drawer-item-main" onClick={() => { onSelect(session.id); onClose(); }}>
                                                        <MessagesSquareIcon className="w-3.5 h-3.5 flex-shrink-0" />
                                                        <span className="tra-drawer-item-title">{session.title || 'Percakapan'}</span>
                                                    </button>
                                                    <div className="tra-drawer-item-actions">
                                                        <button type="button" className="tra-icon-btn tra-icon-btn--xs" onClick={() => onTogglePin(session)} title={session.pinned ? 'Lepas sematan' : 'Sematkan'}>
                                                            <TraStarIcon className={'w-3.5 h-3.5' + (session.pinned ? ' text-[#F5A524]' : '')} filled={!!session.pinned} />
                                                        </button>
                                                        <button type="button" className="tra-icon-btn tra-icon-btn--xs" onClick={() => { setRenameId(session.id); setRenameValue(session.title || ''); }} title="Ubah judul">
                                                            <TraPencilIcon className="w-3.5 h-3.5" />
                                                        </button>
                                                        <button type="button" className="tra-icon-btn tra-icon-btn--xs" onClick={() => onDelete(session)} title="Hapus">
                                                            <TraTrashIcon className="w-3.5 h-3.5" />
                                                        </button>
                                                    </div>
                                                </React.Fragment>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </React.Fragment>
            );
        };

        function ConsultationCard({ db, userId, activeSessionId, setActiveSessionId, initialChatData, setInitialChatData, sessions, onDeleteSession, setActiveTab }) {
            const [messages, setMessages] = useState([]);
            const [input, setInput] = useState("");
            const [attachment, setAttachment] = useState(null);
            const [jurisdiction, setJurisdiction] = useState("ID");
            const [loading, setLoading] = useState(false);
            const [isAiTyping, setIsAiTyping] = useState(false);
            const [stage, setStage] = useState("");
            const [extracting, setExtracting] = useState(false);
            const [panelOpen, setPanelOpen] = useState(false);
            const [panelTab, setPanelTab] = useState('sources');
            const [panelMessageId, setPanelMessageId] = useState(null);
            const [historyOpen, setHistoryOpen] = useState(false);
            const [notes, setNotes] = useState([]);
            const [noteDraft, setNoteDraft] = useState('');
            const [noteWorkspace, setNoteWorkspace] = useState('Umum');
            const [toast, setToast] = useState('');
            const [copiedId, setCopiedId] = useState('');
            const [regeneratingId, setRegeneratingId] = useState('');
            const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
            const chatContainerRef = useRef(null);
            const textareaRef = useRef(null);
            const fileInputRef = useRef(null);
            const abortRef = useRef(null);
            const usedFollowUpsRef = useRef(new Set());
            const toastTimerRef = useRef(null);
            const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';

            const isNewChat = !activeSessionId;
            const messagesRef = useMemo(() => {
                if (!db || !userId || !activeSessionId) return null;
                return db.collection('artifacts').doc(appId).collection('users').doc(userId).collection('consultations').doc(activeSessionId).collection('messages');
            }, [db, userId, activeSessionId, appId]);

            const showToast = useCallback((text) => {
                setToast(text);
                if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
                toastTimerRef.current = setTimeout(() => setToast(''), 2600);
            }, []);

            useEffect(() => () => { if (toastTimerRef.current) clearTimeout(toastTimerRef.current); }, []);

            useEffect(() => {
                const handleResize = () => setIsMobile(window.innerWidth < 768);
                window.addEventListener('resize', handleResize);
                if (window.innerWidth >= 1280) setPanelOpen(true);
                return () => window.removeEventListener('resize', handleResize);
            }, []);

            useEffect(() => {
                if (initialChatData && initialChatData.text) {
                    setInput(initialChatData.text);
                    setInitialChatData(null);
                }
            }, [initialChatData, setInitialChatData]);

            useEffect(() => {
                if (!activeSessionId) {
                    setMessages([]);
                    return;
                }
                if (!db || !userId) return;
                const messagesColRef = db.collection('artifacts').doc(appId).collection('users').doc(userId).collection('consultations').doc(activeSessionId).collection('messages');
                const q = messagesColRef.orderBy("createdAt");
                const unsubscribe = q.onSnapshot((snapshot) => {
                    const fetchedMessages = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                    if (fetchedMessages.length > 0 && fetchedMessages[fetchedMessages.length - 1].sender === 'ai') {
                        setIsAiTyping(false);
                        setStage('');
                    }
                    setMessages(fetchedMessages);
                }, console.error);
                return () => unsubscribe();
            }, [db, userId, activeSessionId, appId]);

            useEffect(() => { if (chatContainerRef.current) chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight; }, [messages, stage]);

            useEffect(() => {
                const textarea = textareaRef.current;
                if (textarea) {
                    textarea.style.height = 'auto';
                    const scrollHeight = textarea.scrollHeight;
                    const maxHeight = 180;
                    textarea.style.height = `${Math.min(scrollHeight, maxHeight)}px`;
                    textarea.style.overflowY = scrollHeight > maxHeight ? 'auto' : 'hidden';
                }
            }, [input]);

            useEffect(() => {
                if (!db || !userId) return;
                const notesRef = db.collection('artifacts').doc(appId).collection('users').doc(userId).collection('consultNotes').orderBy('createdAt', 'desc').limit(60);
                const unsubscribe = notesRef.onSnapshot(snapshot => {
                    setNotes(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
                }, (error) => console.warn('Catatan tidak terbaca:', error && error.message));
                return () => unsubscribe();
            }, [db, userId, appId]);

            const lastAiMessage = useMemo(() => {
                const aiMessages = messages.filter(message => message.sender === 'ai');
                return aiMessages.length ? aiMessages[aiMessages.length - 1] : null;
            }, [messages]);

            const panelMessage = useMemo(() => {
                if (panelMessageId) {
                    const found = messages.find(message => message.id === panelMessageId);
                    if (found) return found;
                }
                return lastAiMessage;
            }, [messages, panelMessageId, lastAiMessage]);

            const panelSources = useMemo(() => traCollectSources(panelMessage), [panelMessage]);
            const panelStructure = useMemo(() => {
                const parsed = traParseSections(panelMessage && panelMessage.text);
                return parsed ? parsed.sections : [];
            }, [panelMessage]);

            const lastQuestionFor = (messageIndex) => {
                for (let i = messageIndex - 1; i >= 0; i -= 1) {
                    if (messages[i].sender === 'user') return messages[i].text;
                }
                return '';
            };

            const handleAttachmentChange = (event) => {
                const file = event.target.files[0];
                event.target.value = null;
                if (!file) return;
                const name = String(file.name || '').toLowerCase();
                const isPdf = file.type === 'application/pdf' || name.endsWith('.pdf');
                const isDocx = file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || name.endsWith('.docx');
                const isXlsx = /spreadsheetml/.test(file.type) || name.endsWith('.xlsx') || name.endsWith('.xls');
                if (isPdf || isDocx || isXlsx) {
                    setAttachment(file);
                    return;
                }
                showToast('Format tidak didukung. Gunakan PDF, DOCX, atau XLSX.');
            };

            const removeAttachment = () => setAttachment(null);

            const extractText = async (fileToProcess) => {
                const name = String(fileToProcess.name || '').toLowerCase();
                if (fileToProcess.type === 'application/pdf' || name.endsWith('.pdf')) return extractTextFromPdf(fileToProcess);
                if (/spreadsheetml/.test(fileToProcess.type) || name.endsWith('.xlsx') || name.endsWith('.xls')) return traExtractSpreadsheet(fileToProcess);
                if (fileToProcess.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || name.endsWith('.docx')) {
                    return new Promise((resolve, reject) => {
                        const reader = new FileReader();
                        reader.onload = async (event) => {
                            try {
                                const { value } = await window.mammoth.extractRawText({ arrayBuffer: event.target.result });
                                resolve(value);
                            } catch (err) {
                                reject('Gagal mengekstrak teks dari DOCX: ' + (err.message || err));
                            }
                        };
                        reader.onerror = () => reject('Gagal membaca file.');
                        reader.readAsArrayBuffer(fileToProcess);
                    });
                }
                return Promise.reject('Tipe file tidak didukung.');
            };

            const requestAnswer = async ({ promptText, userMessageText }) => {
                // 1) Deteksi intent & format yang diminta SEBELUM memanggil model.
                const formatSpec = TraEngine.detectIntent(promptText);
                const systemInstructionForChat = baseSystemPrompt + '\n\n' + TRA_STRUCTURED_INSTRUCTION + '\n\n' + TraEngine.formatDirective(formatSpec);
                const history = [...messages, { sender: 'user', text: promptText }].map(m => `${m.sender === 'user' ? 'User' : 'AI'}: ${m.text}`).join('\n');
                const prompt = `TUGAS: Lanjutkan percakapan konsultasi hukum ini.\nYurisdiksi: ${jurisdiction === "ID" ? "Indonesia" : "Umum"}.\nRIWAYAT:\n${history}\n\nPERTANYAAN BARU:\n${promptText}\nOUTPUT: Jawaban relevan.`;
                const controller = new AbortController();
                abortRef.current = controller;
                setStage('Memeriksa sumber hukum');
                let grounded = null;
                try {
                    grounded = await askGrounded({ db, appId, userId, question: promptText, prompt, systemInstruction: systemInstructionForChat, signal: controller.signal, temperature: 0.25 });
                } finally {
                    abortRef.current = null;
                }
                if (!grounded.ok && grounded.reason === 'aborted') return { aborted: true };
                setStage('Menyusun jawaban');
                let aiText = '';
                let aiExtra = {};
                if (grounded.ok && grounded.skipped) {
                    aiText = await callAI(prompt, systemInstructionForChat);
                } else if (grounded.ok) {
                    aiText = grounded.text;
                    aiExtra = {
                        grounding: {
                            sources: grounded.sources || [],
                            searchQueries: grounded.searchQueries || [],
                            model: grounded.model || '',
                            fetchedAt: grounded.fetchedAt || new Date().toISOString(),
                            cached: !!grounded.cached
                        }
                    };
                } else {
                    aiText = grounded.message || groundingErrorMessage(grounded.reason);
                    aiExtra = { notice: 'grounding-unavailable' };
                }
                // 2) Validasi kontrak output: metadata format + struktur yang benar-benar ada.
                if (aiExtra.notice !== 'grounding-unavailable') {
                    const analyzed = TraEngine.analyze(aiText, formatSpec);
                    const declared = (analyzed.envelope && analyzed.envelope.output_type) || '';
                    const outputType = declared || formatSpec.output_type;
                    aiExtra.format = {
                        output_type: outputType,
                        intent: (TraEngine.TYPE_META[outputType] || {}).intent || formatSpec.intent,
                        label: TraEngine.typeLabel(outputType),
                        title: (analyzed.envelope && analyzed.envelope.title) || '',
                        requested: formatSpec.output_type
                    };
                    return { text: analyzed.body, extra: aiExtra, promptText: userMessageText };
                }
                return { text: aiText, extra: aiExtra, promptText: userMessageText };
            };

            const handleSubmit = async (event, overrideText) => {
                if (event && event.preventDefault) event.preventDefault();
                const rawInput = typeof overrideText === 'string' ? overrideText : input;
                if ((!rawInput.trim() && !attachment) || loading || !db || !userId) return;

                setLoading(true);
                setIsAiTyping(true);
                setStage('Menyiapkan pertanyaan');
                let userMessageText = rawInput;
                let promptText = rawInput;

                if (attachment) {
                    setExtracting(true);
                    try {
                        const extractedText = await extractText(attachment);
                        const displayFilename = attachment.name;
                        userMessageText = `(Terlampir: ${displayFilename})\n\n${rawInput || ''}`;
                        promptText = `Konteks dari dokumen ${displayFilename}: \n\n--- KONTEN DOKUMEN ---\n${extractedText}\n\n--- PERTANYAAN ---\n${rawInput || '(Tidak ada pertanyaan tambahan)'}`;
                    } catch (err) {
                        console.error("Gagal mengekstrak teks dari lampiran:", err);
                        showToast(`Gagal memproses lampiran: ${err}`);
                        setExtracting(false);
                        setIsAiTyping(false);
                        setStage('');
                        setLoading(false);
                        return;
                    }
                    setExtracting(false);
                }

                setInput("");
                removeAttachment();

                let currentChatId = activeSessionId;
                try {
                    if (!currentChatId) {
                        const newSessionDoc = await db.collection('artifacts').doc(appId).collection('users').doc(userId).collection('consultations').add({ title: userMessageText.substring(0, 60), createdAt: firebase.firestore.FieldValue.serverTimestamp(), pinned: false });
                        currentChatId = newSessionDoc.id;
                        setActiveSessionId(currentChatId);
                    }
                    const messagesColRef = db.collection('artifacts').doc(appId).collection('users').doc(userId).collection('consultations').doc(currentChatId).collection('messages');
                    await messagesColRef.add({ sender: 'user', text: userMessageText, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
                    const result = await requestAnswer({ promptText, userMessageText });
                    if (result && result.aborted) {
                        setStage('');
                        setIsAiTyping(false);
                        showToast('Jawaban dihentikan.');
                        return;
                    }
                    await messagesColRef.add({ sender: 'ai', text: result.text, createdAt: firebase.firestore.FieldValue.serverTimestamp(), ...result.extra });
                } catch (error) {
                    console.error("Error submitting chat:", error);
                    setIsAiTyping(false);
                    setStage('');
                } finally {
                    setLoading(false);
                    setRegeneratingId('');
                }
            };

            const handleKeyDown = (event) => {
                if (event.key === 'Enter' && !event.shiftKey && !isMobile) {
                    event.preventDefault();
                    handleSubmit();
                }
            };

            const handleStop = () => {
                if (abortRef.current) {
                    abortRef.current.abort();
                    abortRef.current = null;
                }
                setLoading(false);
                setIsAiTyping(false);
                setStage('');
            };

            const copyText = async (text, id) => {
                if (!text) return;
                try {
                    await navigator.clipboard.writeText(text);
                    if (id) { setCopiedId(id); setTimeout(() => setCopiedId(''), 1800); }
                    showToast('Jawaban disalin.');
                } catch (error) {
                    showToast('Gagal menyalin. Blok teks lalu salin manual.');
                }
            };

            const saveAnswer = async (message) => {
                if (!db || !userId) return;
                try {
                    await db.collection('artifacts').doc(appId).collection('users').doc(userId).collection('consultSavedAnswers').add({
                        text: message.text,
                        sessionId: activeSessionId || null,
                        module: 'consult',
                        model: (message.grounding && message.grounding.model) || '',
                        sourceCount: traCollectSources(message).length,
                        createdAt: firebase.firestore.FieldValue.serverTimestamp()
                    });
                    showToast('Jawaban disimpan ke daftar tersimpan.');
                } catch (error) {
                    showToast('Gagal menyimpan jawaban.');
                }
            };

            const shareAnswer = async (message) => {
                const text = String(message.text || '').slice(0, 1800);
                if (navigator.share) {
                    try {
                        await navigator.share({ title: 'Rara AI — Tanya Rara', text });
                        return;
                    } catch (error) {
                        if (error && error.name === 'AbortError') return;
                    }
                }
                copyText(text, message.id);
            };

            const sendFeedback = async (message, value) => {
                if (!messagesRef || !message.id) return;
                try {
                    await messagesRef.doc(message.id).update({ feedback: value || firebase.firestore.FieldValue.delete() });
                    showToast(value ? 'Terima kasih atas masukannya.' : 'Umpan balik dihapus.');
                } catch (error) {
                    showToast('Umpan balik gagal disimpan.');
                }
            };

            const regenerate = async (message) => {
                if (loading || !db || !userId || !messagesRef) return;
                const index = messages.findIndex(item => item.id === message.id);
                const question = lastQuestionFor(index < 0 ? messages.length : index);
                if (!question) { showToast('Pertanyaan asal tidak ditemukan.'); return; }
                setLoading(true);
                setRegeneratingId(message.id);
                setIsAiTyping(true);
                setStage('Memeriksa sumber hukum');
                try {
                    const result = await requestAnswer({ promptText: question, userMessageText: question });
                    if (result && result.aborted) { showToast('Regenerasi dihentikan.'); return; }
                    await messagesRef.doc(message.id).update({
                        text: result.text,
                        grounding: (result.extra && result.extra.grounding) || firebase.firestore.FieldValue.delete(),
                        format: (result.extra && result.extra.format) || firebase.firestore.FieldValue.delete(),
                        notice: firebase.firestore.FieldValue.delete(),
                        feedback: firebase.firestore.FieldValue.delete()
                    });
                    setPanelMessageId(null);
                    showToast('Jawaban diperbarui.');
                } catch (error) {
                    showToast('Gagal membuat ulang jawaban.');
                } finally {
                    setLoading(false);
                    setRegeneratingId('');
                    setIsAiTyping(false);
                    setStage('');
                }
            };

            const openSources = (message, tab) => {
                setPanelMessageId(message && message.id ? message.id : null);
                setPanelTab(tab || 'sources');
                setPanelOpen(true);
            };

            const handleCitationClick = (message, index) => {
                setPanelMessageId(message && message.id ? message.id : null);
                setPanelTab('sources');
                setPanelOpen(true);
                setTimeout(() => {
                    const node = document.getElementById('tra-src-w' + index);
                    if (node && node.scrollIntoView) node.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
                }, 60);
            };

            const saveNote = async (textOverride) => {
                const text = String(textOverride || noteDraft || '').trim();
                if (!text || !db || !userId) return;
                try {
                    await db.collection('artifacts').doc(appId).collection('users').doc(userId).collection('consultNotes').add({
                        text: text.slice(0, 4000),
                        workspace: noteWorkspace || 'Umum',
                        sessionId: activeSessionId || null,
                        module: 'consult',
                        createdAt: firebase.firestore.FieldValue.serverTimestamp()
                    });
                    setNoteDraft('');
                    setPanelTab('notes');
                    setPanelOpen(true);
                    showToast('Catatan disimpan.');
                } catch (error) {
                    showToast('Catatan gagal disimpan.');
                }
            };

            const deleteNote = async (note) => {
                if (!db || !userId || !note || !note.id) return;
                try {
                    await db.collection('artifacts').doc(appId).collection('users').doc(userId).collection('consultNotes').doc(note.id).delete();
                    showToast('Catatan dihapus.');
                } catch (error) {
                    showToast('Catatan gagal dihapus.');
                }
            };


            const renameSession = async (session, title) => {
                if (!db || !userId || !session || !String(title).trim()) return;
                try {
                    await db.collection('artifacts').doc(appId).collection('users').doc(userId).collection('consultations').doc(session.id).update({ title: String(title).trim().slice(0, 120) });
                    showToast('Judul diperbarui.');
                } catch (error) {
                    showToast('Gagal mengubah judul.');
                }
            };

            const togglePin = async (session) => {
                if (!db || !userId || !session) return;
                try {
                    await db.collection('artifacts').doc(appId).collection('users').doc(userId).collection('consultations').doc(session.id).update({ pinned: !session.pinned });
                } catch (error) {
                    showToast('Gagal menyematkan percakapan.');
                }
            };

            const openModule = (actionId, message) => {
                const index = messages.findIndex(item => item.id === message.id);
                const question = lastQuestionFor(index < 0 ? messages.length : index);
                const seed = question || String(message.text || '').slice(0, 400);
                if (actionId === 'drafting' && typeof setInitialChatData === 'function') {
                    setInitialChatData({ text: seed });
                }
                const targets = { 'legal-opinion': 'legal-opinion', drafting: 'rara-drafting', 'doc-review': 'doc-review' };
                const target = targets[actionId];
                if (target && typeof setActiveTab === 'function') setActiveTab(target);
            };

            const followUpsFor = (message, index) => {
                if (message.sender !== 'ai') return [];
                if (lastAiMessage && message.id !== lastAiMessage.id) return [];
                const question = lastQuestionFor(index);
                return traBuildFollowUps(question, message.text, traCollectSources(message), usedFollowUpsRef.current);
            };

            const handleFollowUpPick = (text) => {
                usedFollowUpsRef.current.add(text);
                if (loading) return;
                handleSubmit(null, text);
            };

            const ChatWelcomeScreen = () => (
                <div className="tra-welcome">
                    <div className="tra-welcome-icon"><MessagesSquareIcon className="w-6 h-6" /></div>
                    <span className="eyebrow">Rara AI</span>
                    <h1 className="tra-welcome-title">Ada yang bisa Rara bantu?</h1>
                    <p className="tra-welcome-sub">Tanyakan persoalan hukum Indonesia, minta analisis peraturan, atau lampirkan dokumen PDF, DOCX, atau XLSX untuk dibaca bersama.</p>
                    <div className="tra-welcome-grid">
                        {[
                            'Apa ketentuan terbaru mengenai PKWT dan batas jangka waktunya?',
                            'Ringkas kewajiban pemberi kerja menurut UU Ketenagakerjaan.',
                            'Bagaimana langkah hukum jika klien wanprestasi?'
                        ].map((item, index) => (
                            <button key={index} type="button" className="tra-welcome-card" onClick={() => handleSubmit(null, item)}>
                                <span className="tra-welcome-card-icon"><MessagesSquareIcon className="w-4 h-4" /></span>
                                <span>{item}</span>
                            </button>
                        ))}
                    </div>
                </div>
            );

            const stageLabel = stage || 'Menyiapkan jawaban';

            return (
                <div className="tra-workspace">
                    <TraHistoryPanel
                        open={historyOpen}
                        onClose={() => setHistoryOpen(false)}
                        sessions={sessions}
                        activeSessionId={activeSessionId}
                        onSelect={setActiveSessionId}
                        onNew={() => setActiveSessionId(null)}
                        onDelete={onDeleteSession}
                        onRename={renameSession}
                        onTogglePin={togglePin}
                    />
                    <header className="tra-header">
                        <button type="button" className="tra-icon-btn tra-header-history" onClick={() => setHistoryOpen(true)} title="Riwayat konsultasi">
                            <TraHistoryIcon className="w-[18px] h-[18px]" />
                        </button>
                        <div className="tra-header-id">
                            <div className="tra-header-avatar"><MessagesSquareIcon className="w-[18px] h-[18px]" /></div>
                            <div className="tra-header-text">
                                <h2 className="tra-header-title">Tanya Rara</h2>
                                <p className="tra-header-sub">
                                    <span className={'tra-status-dot' + (isAiTyping ? ' is-busy' : '')}></span>
                                    {isAiTyping ? stageLabel : 'Asisten AI Hukum Anda'}
                                </p>
                            </div>
                        </div>
                        <div className="tra-header-actions">
                            <CorpusBadge db={db} userId={userId} appId={appId} />
                            <div className="tra-jurisdiction">
                                <Label className="hidden sm:block">Yurisdiksi</Label>
                                <Select value={jurisdiction} onValueChange={setJurisdiction} className="!h-9 !text-xs !w-auto !min-w-[132px]">
                                    <SelectItem value="ID">Indonesia</SelectItem>
                                    <SelectItem value="INTL">Internasional</SelectItem>
                                </Select>
                            </div>
                            <button
                                type="button"
                                className={'tra-panel-toggle' + (panelOpen ? ' is-active' : '')}
                                onClick={() => setPanelOpen(open => !open)}
                                title="Panel sumber hukum & catatan"
                            >
                                <TraPanelIcon className="w-4 h-4" />
                                <span className="hidden lg:inline">Sumber{panelSources.length ? ' (' + panelSources.length + ')' : ''}</span>
                            </button>
                        </div>
                    </header>

                    <div className="tra-body">
                        <section className="tra-main">
                            <div ref={chatContainerRef} className="tra-scroll">
                                {isNewChat ? <ChatWelcomeScreen /> : (
                                    <div className="tra-thread">
                                        {messages.map((msg, index) => (
                                            <div key={msg.id || index} className="tra-turn fade-in">
                                                {msg.sender === 'user' ? (
                                                    <div className="tra-user-row">
                                                        <div className="tra-user-bubble">
                                                            <pre className="tra-user-text">{msg.text}</pre>
                                                        </div>
                                                        <span className="tra-time">{formatTime(msg.createdAt)}</span>
                                                    </div>
                                                ) : (
                                                    <div className="tra-ai-row">
                                                        <div className="tra-ai-avatar"><SparklesIcon className="w-4 h-4" /></div>
                                                        <div className="tra-ai-content">
                                                            <div className="tra-ai-head">
                                                                <span className="tra-ai-name">Rara AI</span>
                                                                {msg.grounding && msg.grounding.model ? <span className="tra-ai-tag">{traPrettifyModel(msg.grounding.model)}</span> : null}
                                                                {msg.grounding && (msg.grounding.sources || []).length > 0 ? <span className="tra-ai-tag tra-ai-tag--src">Berbasis sumber web</span> : null}
                                                                <span className="tra-time tra-time--inline">{formatTime(msg.createdAt)}</span>
                                                            </div>
                                                            {msg.notice === 'grounding-unavailable' ? (
                                                                <div className="grd-alert">
                                                                    <div className="grd-alert-head">Sumber hukum belum bisa diambil</div>
                                                                    <p className="grd-alert-body">{msg.text}</p>
                                                                </div>
                                                            ) : (
                                                                <TraStructuredAnswer
                                                                    message={msg}
                                                                    sources={traCollectSources(msg)}
                                                                    sourceCount={traCollectSources(msg).length}
                                                                    onCite={(index2) => handleCitationClick(msg, index2)}
                                                                    onToast={showToast}
                                                                    onModuleAction={openModule}
                                                                />
                                                            )}
                                                            {(msg.grounding && (msg.grounding.sources || []).length > 0) ? (
                                                                <button type="button" className="tra-src-strip" onClick={() => openSources(msg, 'sources')}>
                                                                    <TraBookIcon className="w-3.5 h-3.5" />
                                                                    <span>{traCollectSources(msg).length} sumber dirujuk</span>
                                                                    <span className="tra-src-strip-meta">{msg.grounding.cached ? 'Cache' : 'Live'} · {groundingDateLabel(msg.grounding.fetchedAt) || '—'}</span>
                                                                    <TraExternalIcon className="w-3 h-3" />
                                                                </button>
                                                            ) : null}
                                                            <TraActionToolbar
                                                                message={msg}
                                                                sourceCount={traCollectSources(msg).length}
                                                                onCopy={(text) => copyText(text, msg.id)}
                                                                onSave={saveAnswer}
                                                                onRegenerate={regenerate}
                                                                onShare={shareAnswer}
                                                                onFeedback={sendFeedback}
                                                                onViewSources={(message) => openSources(message, 'sources')}
                                                                onModuleAction={openModule}
                                                                busy={regeneratingId === msg.id}
                                                                copiedLabel={copiedId === msg.id ? 'Tersalin' : ''}
                                                            />
                                                            <TraFollowUps items={followUpsFor(msg, index)} onPick={handleFollowUpPick} />
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                        {isAiTyping && (
                                            <div className="tra-ai-row fade-in">
                                                <div className="tra-ai-avatar"><SparklesIcon className="w-4 h-4" /></div>
                                                <div className="tra-ai-content">
                                                    <div className="tra-stage">
                                                        <TraLoaderIcon className="w-3.5 h-3.5 animate-spin" />
                                                        <span>{stageLabel}</span>
                                                        <span className="tra-stage-dots"><i></i><i></i><i></i></span>
                                                    </div>
                                                    <p className="tra-stage-note">Hanya menampilkan langkah yang benar-benar dijalankan.</p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>

                            <div className="tra-composer-wrap">
                                <div className="tra-composer-inner">
                                    {attachment && (
                                        <div className="tra-attach">
                                            <TraPlainIcon className="w-4 h-4" />
                                            <span className="tra-attach-name">{attachment.name}</span>
                                            <span className="tra-attach-size">{(attachment.size / 1024).toFixed(0)} KB</span>
                                            <button type="button" className="tra-icon-btn tra-icon-btn--xs" onClick={removeAttachment} title="Hapus lampiran"><XIcon className="w-3.5 h-3.5" /></button>
                                        </div>
                                    )}
                                    {extracting && <div className="tra-progress"><span></span></div>}
                                    <form className="tra-composer" onSubmit={(event) => { event.preventDefault(); handleSubmit(); }}>
                                        <input type="file" ref={fileInputRef} onChange={handleAttachmentChange} accept=".pdf,.docx,.xlsx,.xls" className="hidden" />
                                        <textarea
                                            ref={textareaRef}
                                            value={input}
                                            onChange={(event) => setInput(event.target.value)}
                                            onKeyDown={handleKeyDown}
                                            placeholder={isMobile ? "Ketik pertanyaan hukum..." : "Ketik pertanyaan atau lampirkan dokumen (PDF, DOCX, XLSX)..."}
                                            disabled={loading}
                                            rows="1"
                                            className="tra-textarea"
                                        />
                                        <div className="tra-composer-actions">
                                            <button type="button" className="tra-icon-btn" onClick={() => fileInputRef.current.click()} title="Lampirkan dokumen" disabled={loading}>
                                                <PaperclipIcon className="w-[18px] h-[18px]" />
                                            </button>
                                            {loading ? (
                                                <button type="button" className="tra-send tra-send--stop" onClick={handleStop} title="Hentikan">
                                                    <TraStopIcon className="w-4 h-4 text-white" />
                                                </button>
                                            ) : (
                                                <button type="submit" className="tra-send" disabled={!input.trim() && !attachment} title="Kirim">
                                                    <SendIcon className="w-[18px] h-[18px] text-white" />
                                                </button>
                                            )}
                                        </div>
                                    </form>
                                    <div className="tra-composer-foot">
                                        <span>Enter mengirim · Shift + Enter baris baru</span>
                                        <span>Rara AI dapat membuat kesalahan. Verifikasi informasi hukum penting.</span>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <TraContextPanel
                            open={panelOpen}
                            tab={panelTab}
                            setTab={setPanelTab}
                            sources={panelSources}
                            grounding={panelMessage && panelMessage.grounding}
                            structure={panelStructure}
                            notes={notes}
                            noteDraft={noteDraft}
                            setNoteDraft={setNoteDraft}
                            noteWorkspace={noteWorkspace}
                            setNoteWorkspace={setNoteWorkspace}
                            onSaveNote={() => saveNote()}
                            onDeleteNote={deleteNote}
                            onOpenNote={(note) => { if (note.sessionId) { setActiveSessionId(note.sessionId); } setPanelOpen(false); }}
                            onClose={() => setPanelOpen(false)}
                            onCollapse={() => setPanelOpen(false)}
                        />
                    </div>
                    {panelOpen && isMobile && <div className="tra-sheet-backdrop" onClick={() => setPanelOpen(false)} />}
                    {toast ? <div className="tra-toast">{toast}</div> : null}
                </div>
            );
        }
        // --- END: Tanya Rara Workspace ---

        // Full implementations of other feature cards
        function KbliAnalysisCard({ db, userId, activeSessionId, setActiveSessionId, sessions, onDeleteSession }) {
            const [companyName, setCompanyName] = useState("");
            const [businessPlan, setBusinessPlan] = useState("");
            const [tradeType, setTradeType] = useState("");
            const [showTradeOptions, setShowTradeOptions] = useState(false);
            const [loading, setLoading] = useState(false);
            const [analysis, setAnalysis] = useState(null);
            const [isMobileHistoryOpen, setIsMobileHistoryOpen] = useState(false);
            const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';

            const collectionRef = useMemo(() => {
                if (!db || !userId) return null;
                return db.collection('artifacts').doc(appId).collection('users').doc(userId).collection('kbliAnalyses');
            }, [db, userId, appId]);

            const handleNewAnalysis = useCallback(() => {
                setCompanyName("");
                setBusinessPlan("");
                setTradeType("");
                setAnalysis(null);
            }, []);

            useEffect(() => {
                if (activeSessionId) {
                    if (!collectionRef) return;
                    collectionRef.doc(activeSessionId).get().then(doc => {
                        if (doc.exists) {
                            const data = doc.data();
                            setCompanyName(data.companyName || "");
                            setBusinessPlan(data.businessPlan || "");
                            setTradeType(data.tradeType || "");

                            let loadedAnalysis = data.analysis;
                            if (typeof loadedAnalysis === 'string') {
                                try {
                                    const jsonMatch = loadedAnalysis.match(/\{[\s\S]*\}/);
                                    if (jsonMatch) {
                                        loadedAnalysis = JSON.parse(jsonMatch[0]);
                                    } else {
                                        loadedAnalysis = { isOldFormat: true, rawText: loadedAnalysis };
                                    }
                                } catch (e) {
                                    loadedAnalysis = { isOldFormat: true, rawText: loadedAnalysis };
                                }
                            }
                            setAnalysis(loadedAnalysis || null);
                        }
                    }).catch(console.error);
                } else {
                    handleNewAnalysis();
                }
            }, [activeSessionId, collectionRef, handleNewAnalysis]);

            useEffect(() => {
                const keywords = ['perdagangan', 'penjualan', 'jual beli', 'distribusi', 'grosir', 'retail', 'eceran', 'dagang'];
                setShowTradeOptions(keywords.some(k => businessPlan.toLowerCase().includes(k)));
                if (!keywords.some(k => businessPlan.toLowerCase().includes(k))) setTradeType("");
            }, [businessPlan]);

            const userPrompt = useMemo(() => {
                let tradeInfo = (showTradeOptions && tradeType) ? `\nJenis Perdagangan Spesifik: ${tradeType === 'besar' ? 'Perdagangan Besar' : 'Perdagangan Eceran / Retail'}.` : "";
                return `TUGAS: Anda adalah ahli KBLI. Berikan analisis KBLI berdasarkan "KBLI 2020" untuk OSS RBA.
INPUT:
- Nama Perusahaan: ${companyName}
- Rencana Usaha: ${businessPlan}${tradeInfo}

OUTPUT:
Harap kembalikan respons HANYA dalam format JSON yang valid, tanpa teks atau format lain. Strukturnya harus sebagai berikut:
{
  "prioritas": [
    {
      "peringkat": "string (contoh: 'Top-1', 'Top-2')",
      "kode": "string (kode KBLI 5 digit)",
      "judul": "string (Judul resmi KBLI)",
      "deskripsi": "string (Deskripsi singkat, 1-2 kalimat)",
      "alasan": "string (Alasan mengapa KBLI ini cocok dengan rencana usaha)",
      "status_izin": "string (Tingkat Risiko dari KBLI 2020, contoh: 'Risiko Rendah', 'Risiko Menengah Tinggi')",
      "sumber": "KBLI 2020"
    }
  ],
  "catatan_verifikasi": "string (Opsional: Tambahkan catatan jika keyakinan rendah atau butuh verifikasi lebih lanjut, contoh: 'Perlu verifikasi di OSS karena bidang usaha bersifat multidisiplin.')",
  "link_umum_oss": "https://oss.go.id/id/kbli"
}

ATURAN:
1.  Prioritaskan hasil dari yang paling relevan.
2.  Isi semua field dalam JSON dengan akurat berdasarkan KBLI 2020.
3.  Jangan sertakan markdown atau teks lain di luar objek JSON.`;
            }, [companyName, businessPlan, tradeType, showTradeOptions]);

            const onAnalyze = async () => {
                if (!companyName || !businessPlan || (showTradeOptions && !tradeType) || !collectionRef) return;
                setLoading(true); setAnalysis(null);
                const res = await callAI(userPrompt, baseSystemPrompt);

                let parsedAnalysis = null;
                try {
                    const jsonMatch = res.match(/\{[\s\S]*\}/);
                    if (jsonMatch) {
                        parsedAnalysis = JSON.parse(jsonMatch[0]);
                        setAnalysis(parsedAnalysis);
                    } else {
                        throw new Error("Respons AI tidak mengandung format JSON yang valid.");
                    }
                } catch (e) {
                    console.error("Gagal mem-parsing JSON dari AI:", e);
                    setAnalysis({ error: true, rawText: res });
                }

                setLoading(false);

                const sessionData = {
                    companyName, businessPlan, tradeType,
                    analysis: parsedAnalysis,
                    title: companyName || "Analisis KBLI Baru",
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                };

                try {
                    if (activeSessionId) {
                        await collectionRef.doc(activeSessionId).update(sessionData);
                    } else {
                        const newDocRef = await collectionRef.add({
                            ...sessionData,
                            createdAt: firebase.firestore.FieldValue.serverTimestamp()
                        });
                        setActiveSessionId(newDocRef.id);
                    }
                } catch (error) { console.error("Error saving KBLI Analysis: ", error); }
            };

            return (
                <React.Fragment>
                    <MobileHistoryDropdown
                        isOpen={isMobileHistoryOpen}
                        onClose={() => setIsMobileHistoryOpen(false)}
                        sessions={sessions}
                        onSessionSelect={setActiveSessionId}
                        onDeleteSession={onDeleteSession}
                        onNewSession={() => setActiveSessionId(null)}
                        title="Riwayat Analisa KBLI"
                    />
                    <Card className="h-full">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div className="hidden md:block">
                                <GradientTitle>Analisa Kebutuhan KBLI Untuk Usaha Anda </GradientTitle>
                                <CardDescription>Dapatkan rekomendasi KBLI Berbasis Risiko terbaru sesuai data resmi OSS.</CardDescription>
                            </div>
                            {/* Mobile Header */}
                            <div className="flex items-center justify-between w-full md:hidden">
                                <button onClick={() => setIsMobileHistoryOpen(true)} className="p-1 text-[var(--color-text-secondary)]">
                                    <MenuIcon className="w-6 h-6" />
                                </button>
                                <CardTitle>Pindai Kebutuhan KBLI </CardTitle>
                                <div className="w-8" /> {/* Spacer to center the title */}
                            </div>
                        </CardHeader>
                        <CardContent className="grid gap-6">
                            <div className="grid gap-2"><Label htmlFor="companyNameKbli">Nama Perusahaan</Label><Input id="companyNameKbli" value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="Contoh: PT Konstruksi Jaya" /></div>
                            <div className="grid gap-2"><Label htmlFor="businessPlan">Rencana Bidang Usaha</Label><Textarea id="businessPlan" value={businessPlan} onChange={(e) => setBusinessPlan(e.target.value)} placeholder="Jelaskan secara detail rencana kegiatan usaha Anda..." className="min-h-[100px]" /></div>
                            {showTradeOptions && (<div className="grid gap-3 p-4 mt-2 rounded-lg border border-amber-500/50 bg-amber-500/10"><Label className="font-semibold text-amber-300">Spesifikasi Jenis Perdagangan (Wajib)</Label><div className="flex flex-col sm:flex-row gap-x-6 gap-y-2"><div className="flex items-center space-x-2"><input type="radio" id="tradeBesar" name="tradeType" value="besar" checked={tradeType === 'besar'} onChange={(e) => setTradeType(e.target.value)} className="form-radio h-4 w-4 text-blue-500 focus:ring-blue-500" /><Label htmlFor="tradeBesar">Perdagangan Besar</Label></div><div className="flex items-center space-x-2"><input type="radio" id="tradeEceran" name="tradeType" value="eceran" checked={tradeType === 'eceran'} onChange={(e) => setTradeType(e.target.value)} className="form-radio h-4 w-4 text-blue-500 focus:ring-blue-500" /><Label htmlFor="tradeEceran">Perdagangan Eceran / Retail</Label></div></div></div>)}
                            <Button onClick={onAnalyze} disabled={loading || !companyName || !businessPlan || (showTradeOptions && !tradeType)} className="w-full md:w-auto md:self-start">{loading ? <RefreshCwIcon className="w-4 h-4 mr-2 animate-spin" /> : <BuildingIcon className="w-4 h-4 mr-2" />}Analisa KBLI</Button>
                            {(loading || analysis) && (
                                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-input-background)] p-4 mt-4 space-y-4 shadow-inner">
                                    {loading ? <div className="text-sm text-slate-500 animate-pulse">Menganalisa...</div> : analysis && !analysis.error && !analysis.isOldFormat ? (
                                        <div>
                                            <div className="flex items-center justify-between mb-4">
                                                <h3 className="text-md font-semibold text-[var(--color-text-primary)]">Hasil Analisis KBLI</h3>
                                                <KBLICopyButton analysis={analysis} />
                                            </div>
                                            
                                            {/* Mobile Card View */}
                                            <div className="block md:hidden space-y-3">
                                                {analysis.prioritas && analysis.prioritas.map((kbli, index) => (
                                                    <div key={index} className="glass-effect rounded-xl p-4 space-y-3 border border-[var(--color-border)] hover:shadow-xl transition-all duration-300">
                                                        <div className="flex items-start justify-between gap-3">
                                                            <div className="flex items-center gap-2">
                                                                <span className="px-3 py-1 rounded-full button-primary-gradient text-white text-xs font-bold">{kbli.peringkat}</span>
                                                                <span className="px-3 py-1 rounded-md bg-[#082B52] text-white font-mono text-xs font-semibold">{kbli.kode}</span>
                                                            </div>
                                                            <a href={`https://oss.go.id/id/kbli?search=${kbli.kode}`} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 p-2 rounded-md bg-[var(--color-primary-violet)] hover:bg-opacity-80 text-white transition-all">
                                                                <ExternalLinkIcon className="w-4 h-4" />
                                                            </a>
                                                        </div>
                                                        <div>
                                                            <h4 className="font-bold text-[var(--color-text-primary)] text-base mb-1">{kbli.judul}</h4>
                                                            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{kbli.deskripsi}</p>
                                                        </div>
                                                        <div className="pt-2 border-t border-[var(--color-border)]">
                                                            <p className="text-xs text-[var(--color-text-secondary)] mb-1 font-semibold">Alasan Pemilihan:</p>
                                                            <p className="text-sm text-[var(--color-text-primary)] leading-relaxed">{kbli.alasan}</p>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-xs text-[var(--color-text-secondary)] font-semibold">Tingkat Risiko:</span>
                                                            <span className={`px-2 py-1 rounded-md text-xs font-bold ${
                                                                kbli.status_izin.toLowerCase().includes('rendah') ? 'bg-green-500/20 text-green-300' :
                                                                kbli.status_izin.toLowerCase().includes('tinggi') ? 'bg-red-500/20 text-red-300' :
                                                                'bg-amber-500/20 text-amber-300'
                                                            }`}>{kbli.status_izin}</span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* Desktop Table View */}
                                            <div className="hidden md:block">
                                                <div className="rounded-xl border border-[var(--color-border)] overflow-hidden shadow-lg">
                                                    <table className="w-full text-sm" style={{tableLayout: 'fixed', width: '100%'}}>
                                                        <thead className="bg-[var(--color-surface)]">
                                                            <tr>
                                                                <th className="p-3 text-left font-bold" style={{width: '8%'}}>Rank</th>
                                                                <th className="p-3 text-left font-bold" style={{width: '8%'}}>Kode</th>
                                                                <th className="p-3 text-left font-bold" style={{width: '18%'}}>Judul</th>
                                                                <th className="p-3 text-left font-bold" style={{width: '26%'}}>Deskripsi</th>
                                                                <th className="p-3 text-left font-bold" style={{width: '24%'}}>Alasan</th>
                                                                <th className="p-3 text-left font-bold" style={{width: '10%'}}>Risiko</th>
                                                                <th className="p-3 text-center font-bold" style={{width: '6%'}}>Link</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {analysis.prioritas && analysis.prioritas.map((kbli, index) => (
                                                                <tr key={index} className="border-b border-[var(--color-border)] bg-[var(--color-container-background)] hover:bg-[var(--color-surface-hover)] transition-colors">
                                                                    <td className="p-3 font-bold text-[var(--color-primary-violet)]" style={{wordWrap: 'break-word', overflowWrap: 'break-word'}}>{kbli.peringkat}</td>
                                                                    <td className="p-3 font-mono font-semibold" style={{wordWrap: 'break-word', overflowWrap: 'break-word'}}>{kbli.kode}</td>
                                                                    <td className="p-3 font-medium" style={{wordWrap: 'break-word', overflowWrap: 'break-word', lineHeight: '1.5'}}>{kbli.judul}</td>
                                                                    <td className="p-3 text-[var(--color-text-secondary)]" style={{wordWrap: 'break-word', overflowWrap: 'break-word', lineHeight: '1.6'}}>{kbli.deskripsi}</td>
                                                                    <td className="p-3 text-[var(--color-text-secondary)]" style={{wordWrap: 'break-word', overflowWrap: 'break-word', lineHeight: '1.6'}}>{kbli.alasan}</td>
                                                                    <td className="p-3" style={{wordWrap: 'break-word', overflowWrap: 'break-word'}}>
                                                                        <span className={`inline-block px-2 py-1 rounded-md text-xs font-bold whitespace-normal ${
                                                                            kbli.status_izin.toLowerCase().includes('rendah') ? 'bg-green-500/10 text-green-700' :
                                                                            kbli.status_izin.toLowerCase().includes('tinggi') ? 'bg-red-500/10 text-red-700' :
                                                                            'bg-amber-500/10 text-amber-700'
                                                                        }`}>{kbli.status_izin}</span>
                                                                    </td>
                                                                    <td className="p-3 text-center">
                                                                        <a href={`https://oss.go.id/id/kbli?search=${kbli.kode}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center p-2 rounded-md bg-[var(--color-primary-violet)] hover:bg-opacity-80 text-white transition-all hover:scale-110" title="Lihat di OSS">
                                                                            <ExternalLinkIcon className="w-4 h-4" />
                                                                        </a>
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                            {analysis.catatan_verifikasi && (
                                                <div className="mt-4 p-3 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-300 text-sm flex items-center gap-3">
                                                    <AlertTriangleIcon className="w-5 h-5 flex-shrink-0" />
                                                    <div>
                                                        <p className="font-semibold">Catatan:</p>
                                                        <p>{analysis.catatan_verifikasi}</p>
                                                    </div>
                                                </div>
                                            )}
                                            <div className="mt-4 text-xs text-center text-slate-400">
                                                <p>Hasil analisis ini adalah rekomendasi. Selalu verifikasi kode KBLI Anda melalui situs resmi OSS.</p>
                                                <a href={analysis.link_umum_oss || 'https://oss.go.id/id/kbli'} target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary-violet)] hover:underline">
                                                    Buka Portal KBLI di OSS.go.id
                                                </a>
                                            </div>
                                        </div>
                                    ) : (
                                        <div>
                                            <div className="flex items-center justify-between mb-2">
                                                <h3 className="text-md font-semibold text-[var(--color-text-primary)]">Hasil Analisis</h3>
                                                <CopyButton textToCopy={analysis?.rawText} />
                                            </div>
                                            <div className="chat-output font-sans text-sm p-4 bg-[var(--color-container-background)] rounded-md border border-[var(--color-border)] max-h-[500px] overflow-y-auto" dangerouslySetInnerHTML={{ __html: formatMessage(analysis?.rawText || 'Gagal memuat hasil analisis.') }} />
                                            {analysis?.error && <p className="text-red-400 text-sm mt-2">Gagal memproses hasil analisis. Tampilan mentah ditampilkan di atas.</p>}
                                        </div>
                                    )}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </React.Fragment>
            );
        }

        // ================= DOCUMENT REVIEW MODULE — DATA & SERVICES =================
        const DRV_RISK = {
            critical: { key: 'critical', label: 'Critical', labelId: 'Kritis', color: '#DC4545', bg: '#FDECEC', border: '#F3C7C7' },
            high: { key: 'high', label: 'High', labelId: 'Tinggi', color: '#E07B39', bg: '#FDF1E7', border: '#F3D3BB' },
            medium: { key: 'medium', label: 'Medium', labelId: 'Sedang', color: '#D9A227', bg: '#FCF6E3', border: '#F0DFA8' },
            low: { key: 'low', label: 'Low', labelId: 'Rendah', color: '#16A36A', bg: '#E9F7F0', border: '#BCE6D2' }
        };
        const DRV_RISK_ORDER = ['critical', 'high', 'medium', 'low'];
        const DRV_STATUSES = ['Draft', 'Submitted', 'Processing', 'AI Analysis Completed', 'Under Legal Review', 'Revision Required', 'Pending Approval', 'Approved', 'Completed', 'Archived'];
        const DRV_WORKFLOW = ['Submitted', 'Processing', 'AI Analysis Completed', 'Under Legal Review', 'Revision Required', 'Pending Approval', 'Approved', 'Archived'];

        const DRV_DEFAULT_PLAYBOOK = [
            { id: 'pb-payment', clause: 'Payment Terms', required: 'required', standard: 'Pembayaran maksimum 30 hari kalender setelah invoice dan dokumen pendukung lengkap diterima.', riskCondition: 'Jangka waktu pembayaran lebih dari 30 hari atau tidak ada kepastian tanggal jatuh tempo.', recommendedLanguage: 'Pembayaran dilakukan paling lambat tiga puluh (30) hari kalender setelah Pihak Pertama menerima invoice dan dokumen penagihan yang lengkap dan benar.', instructions: 'Periksa kejelasan dokumen penagihan, jatuh tempo, dan mekanisme konfirmasi penerimaan.' },
            { id: 'pb-late', clause: 'Late Payment Penalty', required: 'required', standard: 'Denda keterlambatan pembayaran 1% per bulan dari nilai tagihan yang tertunggak, dengan batas maksimum sesuai kesepakatan.', riskCondition: 'Tidak ada ketentuan denda keterlambatan atau denda bersifat sepihak.', recommendedLanguage: 'Keterlambatan pembayaran dikenakan denda sebesar 1% (satu persen) per bulan dari jumlah tertunggak, dihitung secara harian proporsional.', instructions: 'Pastikan denda berlaku dua arah dan dapat dihitung secara objektif.' },
            { id: 'pb-indemnity', clause: 'Indemnification', required: 'required', standard: 'Ganti rugi terbatas pada kerugian langsung yang timbul akibat kelalaian atau pelanggaran, dengan batas maksimum nilai kontrak.', riskCondition: 'Kewajiban ganti rugi tanpa batas nilai atau mencakup kerugian tidak langsung.', recommendedLanguage: 'Tanggung jawab ganti rugi dibatasi pada kerugian langsung dan maksimum sebesar nilai Perjanjian, kecuali untuk pelanggaran kerahasiaan atau kelalaian berat.', instructions: 'Identifikasi pihak yang menanggung ganti rugi dan adanya batas nilai.' },
            { id: 'pb-liability', clause: 'Limitation of Liability', required: 'required', standard: 'Pembatasan tanggung jawab minimum sebesar nilai kontrak; tidak mencakup kerugian tidak langsung, kehilangan keuntungan, atau kerugian konsekuensial.', riskCondition: 'Tidak ada klausul pembatasan tanggung jawab atau batas tidak proporsional.', recommendedLanguage: 'Dalam hal apa pun, tanggung jawab masing-masing Pihak tidak melebihi nilai Perjanjian, dan tidak mencakup kerugian tidak langsung atau kehilangan keuntungan.', instructions: 'Bandingkan nilai kontrak dengan eksposur maksimum yang mungkin timbul.' },
            { id: 'pb-termination', clause: 'Termination', required: 'required', standard: 'Pengakhiran hanya dengan pemberitahuan tertulis minimum 30 hari dan kesempatan perbaikan (cure period) 14 hari.', riskCondition: 'Pengakhiran sepihak tanpa pemberitahuan, tanpa cure period, atau tanpa hak transisi.', recommendedLanguage: 'Salah satu Pihak dapat mengakhiri Perjanjian dengan pemberitahuan tertulis paling lambat tiga puluh (30) hari sebelumnya, setelah memberikan kesempatan perbaikan selama empat belas (14) hari.', instructions: 'Periksa keseimbangan hak pengakhiran dan kewajiban penyelesaian pekerjaan berjalan.' },
            { id: 'pb-confidentiality', clause: 'Confidentiality', required: 'required', standard: 'Kewajiban kerahasiaan berlaku 3 tahun setelah berakhirnya Perjanjian, termasuk kewajiban pengembalian atau pemusnahan data.', riskCondition: 'Kewajiban kerahasiaan berakhir bersamaan dengan Perjanjian atau tidak mengatur pengembalian data.', recommendedLanguage: 'Kewajiban kerahasiaan tetap berlaku selama tiga (3) tahun setelah berakhirnya Perjanjian, dan masing-masing Pihak wajib mengembalikan atau memusnahkan Informasi Rahasia atas permintaan tertulis.', instructions: 'Periksa durasi, pengecualian, dan kewajiban pasca-berakhirnya Perjanjian.' },
            { id: 'pb-law', clause: 'Governing Law', required: 'required', standard: 'Hukum Indonesia sebagai hukum yang mengatur, konsisten dengan domisili para pihak.', riskCondition: 'Hukum yang dipilih tidak konsisten dengan forum penyelesaian sengketa atau domisili pihak.', recommendedLanguage: 'Perjanjian ini diatur dan ditafsirkan berdasarkan hukum Republik Indonesia.', instructions: 'Pastikan tidak ada pertentangan antara governing law dan forum.' },
            { id: 'pb-dispute', clause: 'Dispute Resolution', required: 'required', standard: 'Musyawarah 30 hari, dilanjutkan arbitrase BANI di Jakarta atau pengadilan negeri yang berwenang.', riskCondition: 'Forum asing tanpa kaitan dengan para pihak, atau forum ganda yang saling bertentangan.', recommendedLanguage: 'Sengketa diselesaikan terlebih dahulu melalui musyawarah selama tiga puluh (30) hari; apabila tidak tercapai kesepakatan, diselesaikan melalui arbitrase BANI di Jakarta sesuai UU No. 30 Tahun 1999.', instructions: 'Periksa konsistensi forum, bahasa, dan hukum yang berlaku.' }
        ];

        const DRV_DEMO_META = {
            title: 'Review Kontrak Vendor – PT Maju Teknologi',
            documentName: 'Perjanjian Kerja Sama.docx',
            documentNumber: 'REV-2025-0134',
            documentType: 'Perjanjian Kerja Sama',
            department: 'Procurement',
            requester: 'Procurement',
            parties: 'PT ABC (Pihak Pertama) & PT Maju Teknologi (Pihak Kedua)',
            contractValue: 'Rp2.500.000.000',
            period: '1 Januari 2025 – 31 Desember 2026',
            uploadDate: '14 Januari 2025'
        };

        const DRV_DEMO_TEXT = `PERJANJIAN KERJA SAMA
ANTARA
PT ABC
DAN
PT MAJU TEKNOLOGI
Nomor: REV-2025-0134
Tanggal: 14 Januari 2025

[[PAGE]]
PARA PIHAK

1. PT ABC, suatu perseroan terbatas yang didirikan berdasarkan hukum Republik Indonesia dan berkedudukan di Jakarta Selatan, dalam hal ini diwakili oleh Direktur Utama, selanjutnya disebut "Pihak Pertama".

2. PT Maju Teknologi, suatu perseroan terbatas yang didirikan berdasarkan hukum Republik Indonesia dan berkedudukan di Bandung, dalam hal ini diwakili oleh Direktur, selanjutnya disebut "Pihak Kedua".

Para Pihak terlebih dahulu menerangkan bahwa masing-masing memiliki kapasitas dan kewenangan untuk mengikatkan diri dalam Perjanjian ini, dan sepakat untuk mengikatkan diri dengan syarat dan ketentuan sebagai berikut.

[[PAGE]]
Pasal 1
Definisi

1.1 "Perjanjian" berarti Perjanjian Kerja Sama ini beserta seluruh lampiran yang merupakan bagian tidak terpisahkan.

1.2 "Layanan" berarti jasa pengembangan dan pemeliharaan sistem informasi sebagaimana diuraikan dalam Lampiran A.

1.3 "Hari Kerja" berarti hari Senin sampai dengan hari Jumat, kecuali hari libur nasional yang ditetapkan Pemerintah Republik Indonesia.

1.4 "Informasi Rahasia" berarti seluruh informasi tertulis, lisan, maupun elektronik yang bersifat rahasia dan tidak tersedia untuk umum.

[[PAGE]]
Pasal 2
Ruang Lingkup

2.1 Pihak Kedua wajib melaksanakan pekerjaan pengembangan, implementasi, dan pemeliharaan sistem informasi sesuai dengan spesifikasi teknis dalam Lampiran A.

2.2 Lingkup pekerjaan dapat diubah sewaktu-waktu oleh Pihak Pertama secara sepihak tanpa persetujuan tertulis Pihak Kedua.

2.3 Seluruh hasil pekerjaan menjadi milik Pihak Pertama setelah pembayaran penuh diterima oleh Pihak Kedua.

2.4 Pihak Kedua wajib menempatkan personel yang kompeten dan menyediakan laporan progres bulanan.

[[PAGE]]
Pasal 3
Jangka Waktu

3.1 Perjanjian ini berlaku untuk jangka waktu dua (2) tahun terhitung sejak tanggal 1 Januari 2025 sampai dengan 31 Desember 2026.

3.2 Perjanjian ini dapat diperpanjang atas kesepakatan tertulis Para Pihak paling lambat tiga puluh (30) hari sebelum berakhirnya jangka waktu.

3.3 Berakhirnya Perjanjian tidak membebaskan Para Pihak dari kewajiban yang telah timbul sebelum tanggal berakhirnya Perjanjian.

[[PAGE]]
Pasal 4
Nilai dan Pembayaran

4.1 Nilai Perjanjian ini sebesar Rp2.500.000.000 (dua miliar lima ratus juta rupiah), belum termasuk Pajak Pertambahan Nilai.

4.2 Pembayaran dilakukan paling lambat tiga puluh (30) hari kalender setelah Pihak Pertama menerima seluruh dokumen penagihan, tanpa ketentuan denda keterlambatan.

4.3 Pembayaran dilakukan melalui transfer bank ke rekening resmi Pihak Kedua sebagaimana tercantum dalam invoice.

4.4 Pihak Kedua wajib menerbitkan invoice yang memuat nomor Perjanjian, uraian pekerjaan, dan periode penagihan.

[[PAGE]]
Pasal 5
Hak dan Kewajiban

5.1 Pihak Pertama berhak memperoleh seluruh hasil pekerjaan sesuai spesifikasi dan jadwal yang disepakati.

5.2 Pihak Pertama wajib menyediakan data, akses, dan persetujuan yang diperlukan untuk pelaksanaan pekerjaan.

5.3 Pihak Kedua berhak memperoleh pembayaran atas pekerjaan yang telah diselesaikan dan diterima sesuai ketentuan Perjanjian.

5.4 Pihak Kedua wajib menjaga kualitas layanan dan menyediakan dukungan teknis pada Hari Kerja.

[[PAGE]]
Pasal 6
Ganti Rugi

6.1 Pihak Kedua bertanggung jawab atas seluruh kerugian yang timbul akibat pelaksanaan Perjanjian ini tanpa batasan nilai tanggung jawab.

6.2 Pihak Kedua wajib mengganti kerugian kepada Pihak Pertama atas setiap tuntutan, klaim, atau gugatan dari pihak ketiga yang timbul sehubungan dengan pelaksanaan Perjanjian ini.

6.3 Pihak Pertama tidak memberikan pembatasan tanggung jawab dalam bentuk apa pun kepada Pihak Kedua.

[[PAGE]]
Pasal 7
Kerahasiaan

7.1 Para Pihak wajib menjaga kerahasiaan seluruh informasi yang diperoleh sehubungan dengan Perjanjian ini, baik selama berlangsungnya Perjanjian maupun setelah berakhirnya Perjanjian.

7.2 Kewajiban kerahasiaan berlaku selama jangka waktu Perjanjian ini dan tidak mengatur pengembalian atau pemusnahan informasi rahasia setelah Perjanjian berakhir.

7.3 Pengungkapan Informasi Rahasia hanya diperbolehkan berdasarkan perintah hukum yang berwenang atau persetujuan tertulis pihak lainnya.

[[PAGE]]
Pasal 8
Pengakhiran

8.1 Pihak Pertama berhak mengakhiri Perjanjian ini sewaktu-waktu tanpa pemberitahuan terlebih dahulu dan tanpa kewajiban memberikan ganti rugi kepada Pihak Kedua.

8.2 Perjanjian ini berakhir apabila salah satu Pihak dinyatakan pailit atau tidak mampu menjalankan kewajibannya.

8.3 Dalam hal Perjanjian berakhir, Pihak Kedua tetap wajib menyelesaikan pekerjaan yang telah dimulai sampai dengan tanggal berakhirnya Perjanjian.

[[PAGE]]
Pasal 9
Penyelesaian Sengketa

9.1 Setiap sengketa akan diselesaikan melalui arbitrase di Singapura dengan bahasa Inggris, sedangkan para Pihak tetap tunduk pada hukum Indonesia.

9.2 Sebelum menempuh arbitrase, Para Pihak wajib mengupayakan musyawarah dalam jangka waktu empat belas (14) hari.

9.3 Putusan arbitrase bersifat final dan mengikat Para Pihak.

Pasal 10
Force Majeure

10.1 Tidak ada Pihak yang bertanggung jawab atas keterlambatan atau kegagalan pelaksanaan yang disebabkan oleh kejadian di luar kendali wajar, termasuk bencana alam, perang, dan kebijakan pemerintah.

Pasal 11
Ketentuan Lain

11.1 Perubahan atas Perjanjian ini hanya sah apabila dibuat secara tertulis dan ditandatangani oleh kedua Pihak.

11.2 Perjanjian ini diatur dan ditafsirkan berdasarkan hukum Republik Indonesia.

Dibuat dan disepakati pada tanggal 14 Januari 2025.

PT ABC                                    PT MAJU TEKNOLOGI

Direktur Utama                            Direktur`;

        const DRV_DEMO_FINDINGS = [
            {
                id: 'F-001', page: 8, article: 'Pasal 6', clauseTitle: 'Ganti Rugi (Unlimited Liability)',
                riskLevel: 'high',
                originalText: 'Pihak Kedua bertanggung jawab atas seluruh kerugian yang timbul akibat pelaksanaan Perjanjian ini tanpa batasan nilai tanggung jawab.',
                issue: 'Klausul menetapkan tanggung jawab tanpa batas (unlimited liability) yang berpotensi memberikan eksposur finansial yang tidak proporsional kepada Pihak Kedua.',
                implications: 'Pihak Kedua menanggung seluruh kerugian termasuk kerugian tidak langsung yang sulit diukur. Nilai kontrak Rp2.500.000.000 tidak menjadi batas eksposur, sehingga risiko dapat melampaui nilai transaksi.',
                legalBasis: [
                    { regulation: 'KUHPerdata', provision: 'Pasal 1249', url: '', verificationStatus: 'unverified' },
                    { regulation: 'KUHPerdata', provision: 'Pasal 1338', url: '', verificationStatus: 'unverified' }
                ],
                recommendation: 'Batasi tanggung jawab pada kerugian langsung dengan nilai maksimum sebesar nilai Perjanjian, kecuali untuk pelanggaran kerahasiaan atau kelalaian berat.',
                suggestedRevision: 'Pihak Kedua bertanggung jawab atas kerugian langsung yang timbul akibat kelalaian atau kesalahan Pihak Kedua, dengan batas maksimum sebesar nilai Perjanjian, kecuali untuk pelanggaran kerahasiaan atau kelalaian berat yang dibuktikan secara sah.',
                confidence: 'Tinggi — klausul terbaca jelas, tetapi dasar hukum perlu diverifikasi reviewer.',
                decision: 'open'
            },
            {
                id: 'F-002', page: 6, article: 'Pasal 4', clauseTitle: 'Nilai dan Pembayaran',
                riskLevel: 'high',
                originalText: 'Pembayaran dilakukan paling lambat tiga puluh (30) hari kalender setelah Pihak Pertama menerima seluruh dokumen penagihan, tanpa ketentuan denda keterlambatan.',
                issue: 'Tidak ada konsekuensi atas keterlambatan pembayaran, sehingga kepastian arus kas Pihak Kedua tidak terlindungi.',
                implications: 'Pihak Kedua tidak memiliki dasar menagih denda atau bunga keterlambatan. Risiko pembayaran tertunda sepenuhnya ditanggung Pihak Kedua.',
                legalBasis: [
                    { regulation: 'KUHPerdata', provision: 'Pasal 1243', url: '', verificationStatus: 'unverified' }
                ],
                recommendation: 'Tambahkan denda keterlambatan yang terukur dan berlaku dua arah, serta kejelasan kapan dokumen penagihan dinyatakan lengkap.',
                suggestedRevision: 'Keterlambatan pembayaran dikenakan denda sebesar 1% (satu persen) per bulan dari jumlah tertunggak, dihitung secara harian proporsional. Dokumen penagihan dinyatakan lengkap dalam waktu lima (5) Hari Kerja setelah diterima.',
                confidence: 'Tinggi — didukung teks klausul pembayaran yang eksplisit.',
                decision: 'open'
            },
            {
                id: 'F-003', page: 10, article: 'Pasal 8', clauseTitle: 'Pengakhiran Sepihak',
                riskLevel: 'high',
                originalText: 'Pihak Pertama berhak mengakhiri Perjanjian ini sewaktu-waktu tanpa pemberitahuan terlebih dahulu dan tanpa kewajiban memberikan ganti rugi kepada Pihak Kedua.',
                issue: 'Hak pengakhiran diberikan secara sepihak tanpa pemberitahuan, tanpa masa perbaikan, dan tanpa kompensasi atas pekerjaan yang telah berjalan.',
                implications: 'Ketidakseimbangan hak dan kewajiban. Pihak Kedua berisiko kehilangan pendapatan atas investasi dan pekerjaan yang sudah dilaksanakan, sementara Pihak Pertama tidak menanggung konsekuensi apa pun.',
                legalBasis: [
                    { regulation: 'KUHPerdata', provision: 'Pasal 1338 ayat (3)', url: '', verificationStatus: 'unverified' },
                    { regulation: 'KUHPerdata', provision: 'Pasal 1266', url: '', verificationStatus: 'unverified' }
                ],
                recommendation: 'Seimbangkan hak pengakhiran: pemberitahuan tertulis 30 hari, cure period 14 hari, dan pembayaran atas pekerjaan yang telah diselesaikan.',
                suggestedRevision: 'Salah satu Pihak dapat mengakhiri Perjanjian ini dengan pemberitahuan tertulis paling lambat tiga puluh (30) hari sebelumnya, setelah memberikan kesempatan perbaikan selama empat belas (14) hari. Pihak Pertama wajib membayar seluruh pekerjaan yang telah diselesaikan dan diterima sampai tanggal berakhirnya Perjanjian.',
                confidence: 'Tinggi — klausul pengakhiran bersifat sepihak secara tertulis.',
                decision: 'open'
            },
            {
                id: 'F-004', page: 9, article: 'Pasal 7', clauseTitle: 'Kerahasiaan',
                riskLevel: 'medium',
                originalText: 'Kewajiban kerahasiaan berlaku selama jangka waktu Perjanjian ini dan tidak mengatur pengembalian atau pemusnahan informasi rahasia setelah Perjanjian berakhir.',
                issue: 'Durasi kerahasiaan berhenti bersamaan dengan berakhirnya Perjanjian dan tidak ada kewajiban pengembalian atau pemusnahan data.',
                implications: 'Informasi rahasia dapat digunakan setelah berakhirnya kerja sama, dan tidak ada mekanisme pengendalian data pasca-perjanjian. Berpotensi bersinggungan dengan kewajiban perlindungan data pribadi.',
                legalBasis: [
                    { regulation: 'UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi', provision: 'Kewajiban pengendalian dan pemusnahan data', url: '', verificationStatus: 'unverified' }
                ],
                recommendation: 'Tetapkan kewajiban kerahasiaan yang bertahan 3 tahun setelah berakhirnya Perjanjian serta kewajiban pengembalian/pemusnahan data atas permintaan tertulis.',
                suggestedRevision: 'Kewajiban kerahasiaan tetap berlaku selama tiga (3) tahun setelah berakhirnya Perjanjian. Masing-masing Pihak wajib mengembalikan atau memusnahkan Informasi Rahasia atas permintaan tertulis, kecuali yang wajib disimpan berdasarkan ketentuan hukum.',
                confidence: 'Sedang — perlu konfirmasi kebijakan retensi data internal.',
                decision: 'open'
            },
            {
                id: 'F-005', page: 11, article: 'Pasal 9', clauseTitle: 'Penyelesaian Sengketa',
                riskLevel: 'medium',
                originalText: 'Setiap sengketa akan diselesaikan melalui arbitrase di Singapura dengan bahasa Inggris, sedangkan para Pihak tetap tunduk pada hukum Indonesia.',
                issue: 'Forum arbitrase asing dengan bahasa Inggris tidak konsisten dengan hukum yang dipilih (hukum Indonesia) dan domisili para pihak.',
                implications: 'Meningkatkan biaya dan kompleksitas penyelesaian sengketa, serta menimbulkan pertanyaan mengenai pelaksanaan putusan arbitrase asing di Indonesia.',
                legalBasis: [
                    { regulation: 'UU No. 30 Tahun 1999 tentang Arbitrase dan Alternatif Penyelesaian Sengketa', provision: 'Ketentuan arbitrase dan pelaksanaan putusan', url: '', verificationStatus: 'unverified' }
                ],
                recommendation: 'Selaraskan forum dengan hukum yang dipilih: arbitrase BANI di Jakarta berbahasa Indonesia, atau pengadilan negeri yang berwenang.',
                suggestedRevision: 'Sengketa diselesaikan terlebih dahulu melalui musyawarah selama tiga puluh (30) hari. Apabila tidak tercapai kesepakatan, sengketa diselesaikan melalui arbitrase BANI di Jakarta dalam bahasa Indonesia sesuai UU No. 30 Tahun 1999.',
                confidence: 'Sedang — perlu konfirmasi preferensi forum internal.',
                decision: 'open'
            },
            {
                id: 'F-006', page: 4, article: 'Pasal 2', clauseTitle: 'Ruang Lingkup',
                riskLevel: 'low',
                originalText: 'Lingkup pekerjaan dapat diubah sewaktu-waktu oleh Pihak Pertama secara sepihak tanpa persetujuan tertulis Pihak Kedua.',
                issue: 'Perubahan lingkup kerja sepihak berpotensi menimbulkan perubahan biaya dan jadwal yang tidak terdokumentasi.',
                implications: 'Risiko sengketa mengenai scope creep dan dasar penagihan pekerjaan tambahan.',
                legalBasis: [
                    { regulation: 'KUHPerdata', provision: 'Pasal 1320 (syarat sah perjanjian)', url: '', verificationStatus: 'unverified' }
                ],
                recommendation: 'Wajibkan change request tertulis yang disetujui kedua Pihak, mencakup dampak biaya dan jadwal.',
                suggestedRevision: 'Perubahan lingkup pekerjaan hanya berlaku apabila dituangkan dalam change request tertulis yang disetujui oleh kedua Pihak dan memuat dampak terhadap biaya serta jadwal.',
                confidence: 'Tinggi — isu redaksional dan konsistensi kontrak.',
                decision: 'open'
            }
        ];

        const drvFmtDate = (value) => {
            if (!value) return '—';
            try {
                if (typeof value === 'string') return value;
                if (typeof value.toDate === 'function') return formatDate(value);
                if (typeof value.seconds === 'number') return formatDate(value);
                const d = new Date(value);
                if (isNaN(d.getTime())) return '—';
                return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
            } catch (e) { return '—'; }
        };

        const drvFmtDateTime = (value) => {
            if (!value) return '—';
            try {
                const d = (typeof value.toDate === 'function') ? value.toDate() : (typeof value.seconds === 'number' ? new Date(value.seconds * 1000) : new Date(value));
                if (isNaN(d.getTime())) return '—';
                return d.toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
            } catch (e) { return '—'; }
        };

        const drvSplitPages = (text) => {
            const raw = String(text || '').replace(/\r\n/g, '\n');
            let chunks = raw.includes('[[PAGE]]') ? raw.split('[[PAGE]]') : raw.split('\f');
            chunks = chunks.map(c => c.replace(/^\n+|\n+$/g, '')).filter(c => c.trim().length);
            if (!chunks.length) chunks = [''];
            return chunks.map((content, index) => ({ number: index + 1, text: content }));
        };

        const drvBuildClauses = (pages) => {
            const clauses = [];
            pages.forEach((page) => {
                const lines = page.text.split('\n');
                for (let i = 0; i < lines.length; i++) {
                    const line = lines[i].trim();
                    let number = null, title = '';
                    const single = line.match(/^(?:Pasal|PASAL)\s+(\d+[A-Za-z]?)\s*[–\-—:.]?\s*(.*)$/);
                    if (single && !/^(?:Pasal|PASAL)$/.test(line)) {
                        number = single[1];
                        title = single[2] || '';
                        if (!title && lines[i + 1] && lines[i + 1].trim() && lines[i + 1].trim().length < 70) {
                            title = lines[i + 1].trim();
                        }
                    }
                    if (number) {
                        const existing = clauses.find(c => c.number === number);
                        if (!existing) {
                            clauses.push({ id: 'pasal-' + number, number, title, page: page.number, text: '' });
                        }
                    }
                }
            });
            return clauses;
        };

        const drvClauseText = (documentModel, clause) => {
            if (!documentModel || !clause) return '';
            const page = documentModel.pages.find(p => p.number === clause.page);
            if (!page) return '';
            const start = page.text.indexOf('Pasal ' + clause.number);
            if (start === -1) return '';
            const rest = page.text.slice(start);
            const next = rest.slice(10).search(/\n(?:Pasal|PASAL)\s+\d+/);
            return (next === -1 ? rest : rest.slice(0, next + 10)).trim();
        };

        const drvNextBestPage = (text) => Math.max(1, Math.ceil(String(text || '').length / 3200));

        const drvBuildDocumentModel = (payload) => {
            const pages = payload.pages && payload.pages.length ? payload.pages : drvSplitPages(payload.text);
            const clauses = drvBuildClauses(pages);
            return { ...payload, pages, clauses, pageCount: pages.length };
        };

        const drvExtractJson = (raw) => {
            if (!raw) return null;
            let text = String(raw).trim();
            const fence = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
            if (fence) text = fence[1].trim();
            const start = text.indexOf('{');
            const end = text.lastIndexOf('}');
            if (start === -1 || end === -1 || end <= start) return null;
            const body = text.slice(start, end + 1);
            try { return JSON.parse(body); } catch (e) {
                try { return JSON.parse(body.replace(/,\s*([}\]])/g, '$1')); } catch (e2) { return null; }
            }
        };

        const drvNormalizeRisk = (value) => {
            const v = String(value || '').toLowerCase();
            if (v.includes('critical') || v.includes('kritis')) return 'critical';
            if (v.includes('high') || v.includes('tinggi')) return 'high';
            if (v.includes('low') || v.includes('rendah')) return 'low';
            return 'medium';
        };

        const drvNormalizeFindings = (data, fallbackId) => {
            const list = Array.isArray(data) ? data : (data && Array.isArray(data.findings) ? data.findings : []);
            return list.map((f, index) => ({
                id: f.id || (fallbackId ? fallbackId + '-F' + String(index + 1).padStart(2, '0') : 'F-' + String(index + 1).padStart(3, '0')),
                page: Number(f.page || f.page_number || 1) || 1,
                article: f.article || f.article_number || f.pasal || '',
                clauseTitle: f.clause_title || f.clauseTitle || f.title || '',
                riskLevel: drvNormalizeRisk(f.risk_level || f.riskLevel || f.risk),
                originalText: f.original_text || f.originalText || f.quote || '',
                issue: f.issue || f.description || '',
                implications: f.legal_implications || f.implications || '',
                legalBasis: (Array.isArray(f.legal_basis) ? f.legal_basis : (Array.isArray(f.references) ? f.references : [])).map((b) => ({
                    regulation: b.regulation || b.name || '',
                    provision: b.provision || b.article || b.reference || '',
                    url: b.url || b.source_url || '',
                    verificationStatus: 'unverified'
                })).filter(b => b.regulation || b.provision),
                recommendation: f.recommendation || f.ai_recommendation || '',
                suggestedRevision: f.suggested_revision || f.suggestedRevision || f.recommended_language || '',
                confidence: f.confidence || f.verification_status || '',
                decision: 'open'
            }));
        };

        const drvMissingClauses = (data) => {
            const list = data && (data.missing_clauses || data.missingClauses);
            if (!Array.isArray(list)) return [];
            return list.map(item => typeof item === 'string' ? { clause: item, note: '' } : { clause: item.clause || item.name || '', note: item.note || item.reason || '' }).filter(x => x.clause);
        };

        const drvRiskCounts = (findings) => {
            const counts = { critical: 0, high: 0, medium: 0, low: 0 };
            (findings || []).forEach(f => { const k = DRV_RISK[f.riskLevel] ? f.riskLevel : 'medium'; counts[k] += 1; });
            return counts;
        };

        const drvOverallRisk = (findings) => {
            const counts = drvRiskCounts(findings);
            if (counts.critical > 0) return { key: 'critical', text: 'Ditemukan risiko kritis yang memerlukan perbaikan sebelum penandatanganan.' };
            if (counts.high > 0) return { key: 'high', text: 'Terdapat risiko tinggi yang perlu dinegosiasikan dan divalidasi reviewer hukum.' };
            if (counts.medium > 0) return { key: 'medium', text: 'Terdapat klausul yang memerlukan klarifikasi atau perbaikan redaksional.' };
            if (counts.low > 0) return { key: 'low', text: 'Hanya ditemukan isu minor; dokumen relatif siap dengan perbaikan kecil.' };
            return { key: 'low', text: 'Belum ada temuan. Jalankan analisis AI untuk menilai dokumen.' };
        };

        const DRV_SYSTEM_PROMPT = `Anda adalah mesin analisis dokumen hukum untuk RARA AI Pro (hukum Indonesia). Tugas Anda menilai risiko kontrak secara clause-by-clause.

ATURAN WAJIB:
1. Jangan mengarang dasar hukum. Jika tidak yakin nomor pasal atau isi peraturan, kosongkan "url" dan isi "verification_status": "unverified".
2. Jangan memberi skor risiko angka. Tentukan tingkat risiko berdasarkan dampak hukum/komersial yang dapat dijelaskan.
3. Kutip "original_text" PERSIS seperti pada dokumen (maksimal 320 karakter) agar dapat ditandai di dokumen.
4. Seluruh rekomendasi tetap memerlukan validasi manusia (human legal review).
5. Jawab HANYA dengan JSON valid, tanpa teks pembuka/penutup.

FORMAT JSON:
{
  "overall_assessment": "ringkasan 2-4 kalimat",
  "findings": [
    {
      "article": "Pasal 6",
      "clause_title": "Ganti Rugi",
      "page": 8,
      "risk_level": "critical|high|medium|low",
      "original_text": "kutipan persis",
      "issue": "masalah",
      "legal_implications": "implikasi hukum",
      "legal_basis": [{ "regulation": "nama peraturan", "provision": "pasal/ketentuan", "url": "", "verification_status": "unverified" }],
      "recommendation": "rekomendasi",
      "suggested_revision": "redaksi pasal yang disarankan",
      "confidence": "tinggi|sedang|rendah + alasan singkat"
    }
  ],
  "missing_clauses": [{ "clause": "nama klausul", "note": "mengapa penting" }]
}`;

        const drvBuildPrompt = (documentModel, meta, playbook) => {
            const fullText = documentModel.pages.map(p => '--- HALAMAN ' + p.number + ' ---\n' + p.text).join('\n\n');
            const truncated = fullText.length > 42000;
            const body = fullText.slice(0, 42000);
            const standards = (playbook || []).map(r => '- ' + r.clause + ' [' + (r.required === 'required' ? 'WAJIB' : 'OPSIONAL') + ']: ' + r.standard + ' | Kondisi risiko: ' + r.riskCondition).join('\n');
            return 'DOKUMEN: ' + (meta.documentName || 'dokumen') + '\nNomor: ' + (meta.documentNumber || '-') + '\nJenis: ' + (meta.documentType || '-') + '\nPara Pihak: ' + (meta.parties || '-') + '\nNilai: ' + (meta.contractValue || '-') + '\nPeriode: ' + (meta.period || '-') + '\n\nSTANDAR INTERNAL PERUSAHAAN (playbook):\n' + (standards || '- (belum diatur)') + '\n\nINSTRUKSI: Analisis dokumen berikut terhadap 10 area: kepatuhan hukum Indonesia, standar internal, konsistensi kontrak, hak & kewajiban, risiko hukum/komersial, klausul pelindung yang hilang, bahasa ambigu, pertentangan antar-pasal, ketidakseimbangan kewajiban, dan klausul yang berpotensi tidak dapat dilaksanakan. Sertakan nomor halaman sesuai penanda HALAMAN. Maksimal 14 temuan, prioritaskan yang paling material.\n\n' + (truncated ? 'CATATAN: dokumen dipotong pada 42.000 karakter pertama.\n\n' : '') + 'ISI DOKUMEN:\n' + body;
        };

        const drvDownloadBlob = (blob, filename) => {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 2000);
        };

        const drvSafeFilename = (name, ext) => String(name || 'dokumen').replace(/[^\w\s.-]/g, '').trim().replace(/\s+/g, '_').slice(0, 70) + '.' + ext;

        const drvReportSections = (review) => {
            const findings = review.findings || [];
            const counts = drvRiskCounts(findings);
            const overall = drvOverallRisk(findings);
            const accepted = findings.filter(f => f.decision === 'accepted' || f.decision === 'applied');
            return [
                { heading: '1. Executive Summary', paragraphs: [review.overallAssessment || overall.text, 'Dokumen memuat ' + findings.length + ' temuan: ' + counts.critical + ' kritis, ' + counts.high + ' tinggi, ' + counts.medium + ' sedang, ' + counts.low + ' rendah. Seluruh temuan dan rekomendasi dalam laporan ini memerlukan validasi reviewer hukum sebelum digunakan.'] },
                { heading: '2. Document Information', table: [['Nama Dokumen', review.documentName || '—'], ['Nomor Dokumen', review.documentNumber || '—'], ['Jenis Dokumen', review.documentType || '—'], ['Departemen', review.department || '—'], ['Pemohon', review.requester || '—'], ['Para Pihak', review.parties || '—'], ['Nilai Kontrak', review.contractValue || '—'], ['Periode', review.period || '—'], ['Tanggal Unggah', review.uploadDate || '—'], ['Status Review', review.status || '—']] },
                { heading: '3. Overall Risk Assessment', paragraphs: ['Tingkat risiko keseluruhan: ' + DRV_RISK[overall.key].label.toUpperCase() + '. ' + overall.text], bullets: DRV_RISK_ORDER.map(k => DRV_RISK[k].label + ': ' + counts[k] + ' temuan') },
                { heading: '4. Critical & High Findings', paragraphs: findings.filter(f => f.riskLevel === 'critical' || f.riskLevel === 'high').map(f => (f.article || 'Pasal') + ' — ' + (f.clauseTitle || '') + ' (' + DRV_RISK[f.riskLevel].label + '): ' + f.issue) },
                { heading: '5. Clause-by-Clause Analysis', findings: findings },
                { heading: '6. Missing Clauses', bullets: (review.missingClauses || []).map(m => m.clause + (m.note ? ' — ' + m.note : '')) },
                { heading: '7. Legal Basis and References', bullets: findings.flatMap(f => (f.legalBasis || []).map(b => b.regulation + ' ' + b.provision + ' (' + (b.verificationStatus === 'verified' ? 'diverifikasi' : 'belum diverifikasi') + ')')) },
                { heading: '8. Recommended Revisions', bullets: accepted.map(f => (f.article || 'Pasal') + ': ' + (f.suggestedRevision || f.recommendation)) },
                { heading: '9. Reviewer Comments', paragraphs: [review.reviewerNotes || 'Belum ada catatan reviewer.'], bullets: (review.commentSummary || []) },
                { heading: '10. Final Legal Recommendation', paragraphs: [review.finalRecommendation || 'Rekomendasi akhir belum diisi. Reviewer hukum wajib meninjau seluruh temuan sebelum dokumen disetujui.'] }
            ];
        };

        const drvExportReportDocx = async (review, comments) => {
            if (!window.docx) { throw new Error('Pustaka DOCX belum termuat.'); }
            const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType, BorderStyle } = window.docx;
            const NAVY = '0B2E59', BLUE = '0969DA', GREY = '5B6B80', LINE = 'D8E2EE';
            const children = [];
            children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 }, children: [new TextRun({ text: 'RARA AI PRO', bold: true, color: BLUE, size: 20, characterSpacing: 60 })] }));
            children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 }, children: [new TextRun({ text: 'LAPORAN REVIEW DOKUMEN HUKUM', bold: true, color: NAVY, size: 34 })] }));
            children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 240 }, children: [new TextRun({ text: (review.documentName || '') + ' • ' + (review.documentNumber || ''), color: GREY, size: 20 })] }));

            const sections = drvReportSections({ ...review, commentSummary: (comments || []).map(c => c.author + ': ' + c.text) });
            sections.forEach(section => {
                children.push(new Paragraph({ spacing: { before: 240, after: 100 }, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: LINE, space: 4 } }, children: [new TextRun({ text: section.heading.toUpperCase(), bold: true, color: BLUE, size: 22 })] }));
                if (section.table) {
                    section.table.forEach(row => {
                        children.push(new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: row[0] + ': ', bold: true, size: 20, color: NAVY }), new TextRun({ text: String(row[1] || '—'), size: 20, color: '26374C' })] }));
                    });
                }
                (section.paragraphs || []).forEach(txt => {
                    if (!txt) return;
                    children.push(new Paragraph({ spacing: { after: 100, line: 300 }, alignment: AlignmentType.JUSTIFIED, children: [new TextRun({ text: String(txt), size: 20, color: '26374C' })] }));
                });
                (section.bullets || []).forEach(txt => {
                    children.push(new Paragraph({ spacing: { after: 50, line: 290 }, bullet: { level: 0 }, children: [new TextRun({ text: String(txt), size: 20, color: '26374C' })] }));
                });
                (section.findings || []).forEach(f => {
                    children.push(new Paragraph({ spacing: { before: 140, after: 40 }, children: [new TextRun({ text: (f.article || 'Pasal') + ' — ' + (f.clauseTitle || '') + ' [' + DRV_RISK[f.riskLevel].label + ']', bold: true, size: 21, color: DRV_RISK[f.riskLevel].color.replace('#', '') })] }));
                    if (f.originalText) children.push(new Paragraph({ spacing: { after: 40 }, indent: { left: 240 }, children: [new TextRun({ text: 'Kutipan: ', bold: true, size: 19, color: GREY }), new TextRun({ text: f.originalText, italics: true, size: 19, color: '33465C' })] }));
                    if (f.issue) children.push(new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: 'Isu: ', bold: true, size: 19, color: NAVY }), new TextRun({ text: f.issue, size: 19, color: '26374C' })] }));
                    if (f.implications) children.push(new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: 'Implikasi: ', bold: true, size: 19, color: NAVY }), new TextRun({ text: f.implications, size: 19, color: '26374C' })] }));
                    if (f.recommendation) children.push(new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: 'Rekomendasi: ', bold: true, size: 19, color: NAVY }), new TextRun({ text: f.recommendation, size: 19, color: '26374C' })] }));
                    if (f.suggestedRevision) children.push(new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: 'Usulan redaksi: ', bold: true, size: 19, color: '10714C' }), new TextRun({ text: f.suggestedRevision, size: 19, color: '155E42' })] }));
                    (f.legalBasis || []).forEach(b => {
                        children.push(new Paragraph({ spacing: { after: 30 }, indent: { left: 240 }, children: [new TextRun({ text: 'Dasar hukum: ' + b.regulation + ' ' + b.provision + ' — ', size: 18, color: GREY }), new TextRun({ text: b.verificationStatus === 'verified' ? 'terverifikasi reviewer' : 'belum diverifikasi (saran AI)', size: 18, color: b.verificationStatus === 'verified' ? '10714C' : '8A5B00' })] }));
                    });
                });
            });
            children.push(new Paragraph({ spacing: { before: 320 }, children: [new TextRun({ text: 'DISCLAIMER', bold: true, size: 18, color: '8E2020' })] }));
            children.push(new Paragraph({ children: [new TextRun({ text: 'Laporan ini dihasilkan dengan bantuan AI dan bukan merupakan opini hukum final. Seluruh temuan, dasar hukum, dan rekomendasi wajib diverifikasi oleh penasihat hukum yang berwenang sebelum digunakan.', size: 18, color: GREY })] }));

            const doc = new Document({ creator: 'RARA AI Pro', title: 'Laporan Review ' + (review.documentNumber || ''), sections: [{ properties: {}, children }] });
            const blob = await Packer.toBlob(doc);
            drvDownloadBlob(blob, drvSafeFilename('Laporan_Review_' + (review.documentNumber || review.documentName || 'Dokumen'), 'docx'));
        };

        const drvExportRevisionsDocx = async (review) => {
            if (!window.docx) { throw new Error('Pustaka DOCX belum termuat.'); }
            const d = window.docx;
            const { Document, Packer, Paragraph, TextRun, AlignmentType, BorderStyle } = d;
            const applied = (review.revisions || []).filter(r => r.status === 'applied' || r.status === 'accepted');
            const trackSupported = !!(d.InsertedTextRun && d.DeletedTextRun);
            const children = [];
            children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 }, children: [new TextRun({ text: (review.documentName || 'Dokumen'), bold: true, size: 30, color: '16233A' })] }));
            children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 240 }, children: [new TextRun({ text: 'Revisi: ' + (review.documentNumber || '—') + ' • ' + (review.documentTitle || ''), size: 20, color: '5B6B80' })] }));
            children.push(new Paragraph({ spacing: { after: 120 }, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: 'D8E2EE', space: 4 } }, children: [new TextRun({ text: 'REVISI KLAUSUL', bold: true, size: 22, color: '0969DA' })] }));
            if (!applied.length) {
                children.push(new Paragraph({ children: [new TextRun({ text: 'Belum ada revisi yang diterapkan pada dokumen ini.', size: 20, color: '5B6B80' })] }));
            }
            applied.forEach((rev, index) => {
                children.push(new Paragraph({ spacing: { before: 180, after: 60 }, children: [new TextRun({ text: (rev.article || 'Pasal') + ' — ' + (rev.clauseTitle || ''), bold: true, size: 22, color: '16233A' })] }));
                children.push(new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: 'Direvisi oleh: ' + (rev.appliedBy || 'Reviewer') + ' • ' + drvFmtDateTime(rev.appliedAt), size: 17, color: '7A8CA3' })] }));
                const runs = [];
                if (trackSupported) {
                    runs.push(new d.DeletedTextRun({ text: rev.originalText || '', author: rev.appliedBy || 'RARA AI Pro', date: new Date(rev.appliedAtMs || Date.now()), id: index * 2 + 1 }));
                    runs.push(new TextRun({ text: ' ' }));
                    runs.push(new d.InsertedTextRun({ text: rev.revisedText || '', author: rev.appliedBy || 'RARA AI Pro', date: new Date(rev.appliedAtMs || Date.now()), id: index * 2 + 2 }));
                } else {
                    runs.push(new TextRun({ text: rev.originalText || '', strike: true, color: '9A4B4B', size: 21 }));
                    runs.push(new TextRun({ text: ' → ', color: '7A8CA3', size: 21 }));
                    runs.push(new TextRun({ text: rev.revisedText || '', color: '10714C', size: 21 }));
                }
                children.push(new Paragraph({ spacing: { after: 100, line: 320 }, alignment: AlignmentType.JUSTIFIED, children: runs }));
                if (rev.reason) children.push(new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: 'Dasar revisi: ' + rev.reason, size: 18, italics: true, color: '5B6B80' })] }));
            });
            children.push(new Paragraph({ spacing: { before: 240 }, children: [new TextRun({ text: trackSupported ? 'Dokumen ini memuat Track Changes Microsoft Word (author: reviewer RARA AI Pro). Buka di Word lalu aktifkan Review > All Markup untuk melihat perubahan.' : 'Catatan: pustaka DOCX tidak mendukung Track Changes pada sesi ini, perubahan ditampilkan sebagai teks coretan.', size: 17, color: '5B6B80' })] }));

            const docOptions = { creator: 'RARA AI Pro', title: 'Revisi ' + (review.documentNumber || '') };
            if (d.Document && trackSupported) docOptions.features = { trackRevisions: true };
            const doc = new Document({ ...docOptions, sections: [{ properties: {}, children }] });
            const blob = await Packer.toBlob(doc);
            drvDownloadBlob(blob, drvSafeFilename('Revisi_' + (review.documentNumber || review.documentName || 'Dokumen'), 'docx'));
        };

        const drvPrintReport = (review, comments) => {
            const sections = drvReportSections({ ...review, commentSummary: (comments || []).map(c => c.author + ': ' + c.text) });
            const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            const html = sections.map(s => {
                let inner = '';
                if (s.table) inner += '<table style="width:100%;border-collapse:collapse;margin:6px 0">' + s.table.map(r => '<tr><td style="border:1px solid #D8E2EE;padding:5px 8px;font-size:10.5pt;color:#5B6B80;width:32%">' + esc(r[0]) + '</td><td style="border:1px solid #D8E2EE;padding:5px 8px;font-size:10.5pt">' + esc(r[1]) + '</td></tr>').join('') + '</table>';
                if (s.paragraphs) inner += s.paragraphs.filter(Boolean).map(p => '<p style="font-size:10.5pt;line-height:1.65;margin:6px 0">' + esc(p) + '</p>').join('');
                if (s.bullets) inner += '<ul style="margin:4px 0 4px 16px;font-size:10.5pt;line-height:1.6">' + s.bullets.map(b => '<li>' + esc(b) + '</li>').join('') + '</ul>';
                if (s.findings) inner += s.findings.map(f => '<div style="border:1px solid #E1E9F3;border-radius:6px;padding:8px 10px;margin:8px 0"><div style="font-weight:700;font-size:10.5pt;color:' + DRV_RISK[f.riskLevel].color + '">' + esc((f.article || 'Pasal') + ' — ' + (f.clauseTitle || '') + ' [' + DRV_RISK[f.riskLevel].label + ']') + '</div>' + (f.originalText ? '<p style="font-style:italic;color:#33465C">"' + esc(f.originalText) + '"</p>' : '') + (f.issue ? '<p><b>Isu:</b> ' + esc(f.issue) + '</p>' : '') + (f.implications ? '<p><b>Implikasi:</b> ' + esc(f.implications) + '</p>' : '') + (f.recommendation ? '<p><b>Rekomendasi:</b> ' + esc(f.recommendation) + '</p>' : '') + (f.suggestedRevision ? '<p style="color:#155E42"><b>Usulan redaksi:</b> ' + esc(f.suggestedRevision) + '</p>' : '') + '</div>').join('');
                return '<section style="margin-bottom:14px"><h2 style="font-size:11pt;color:#0969DA;text-transform:uppercase;letter-spacing:.05em;border-bottom:1px solid #E1E9F3;padding-bottom:4px">' + esc(s.heading) + '</h2>' + inner + '</section>';
            }).join('');
            const win = window.open('', '_blank');
            if (!win) { throw new Error('Popup diblokir browser. Izinkan popup untuk mengekspor PDF.'); }
            win.document.write('<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>Laporan Review ' + esc(review.documentNumber || '') + '</title></head><body style="font-family:Inter,Arial,sans-serif;color:#172B45;max-width:760px;margin:28px auto;padding:0 20px"><div style="color:#0969DA;font-weight:700;letter-spacing:.12em;font-size:10pt">RARA AI PRO</div><h1 style="font-size:18pt;margin:4px 0 2px">Laporan Review Dokumen Hukum</h1><div style="font-size:10.5pt;color:#5B6B80;margin-bottom:14px">' + esc(review.documentName || '') + ' • ' + esc(review.documentNumber || '') + '</div>' + html + '<p style="font-size:9pt;color:#8E2020;margin-top:16px">Laporan ini dihasilkan dengan bantuan AI dan bukan opini hukum final. Wajib diverifikasi penasihat hukum.</p><script>window.onload=function(){setTimeout(function(){window.print();},350);};<\/script></body></html>');
            win.document.close();
        };

        // --- Document Review UI atoms & viewer ---
        const DrvRiskPill = ({ level }) => (<span className="drv-risk-pill" data-risk={level}>{DRV_RISK[level] ? DRV_RISK[level].label : 'Medium'}</span>);
        const DrvStatusPill = ({ status }) => (<span className="drv-status-pill" data-status={status || 'Draft'}>{status || 'Draft'}</span>);

        const drvMarkedNodes = (text, marks, searchTerm, activeFindingId, prefix) => {
            const source = String(text || '');
            if (!source) return null;
            const ranges = [];
            (marks || []).forEach(f => {
                const needle = (f.originalText || '').trim();
                if (!needle || needle.length < 8) return;
                const idx = source.indexOf(needle);
                if (idx === -1) return;
                ranges.push({ start: idx, end: idx + needle.length, finding: f });
            });
            if (searchTerm && searchTerm.trim().length > 1) {
                const needle = searchTerm.trim();
                let from = 0;
                while (from < source.length) {
                    const idx = source.toLowerCase().indexOf(needle.toLowerCase(), from);
                    if (idx === -1) break;
                    ranges.push({ start: idx, end: idx + needle.length, search: true });
                    from = idx + needle.length;
                }
            }
            if (!ranges.length) return source;
            ranges.sort((a, b) => a.start - b.start || b.end - a.end);
            const output = [];
            let cursor = 0;
            ranges.forEach((range, i) => {
                if (range.start < cursor) return;
                if (range.start > cursor) output.push(source.slice(cursor, range.start));
                const segment = source.slice(range.start, range.end);
                if (range.search) {
                    output.push(<mark key={prefix + '-s' + i} className="drv-search-hit">{segment}</mark>);
                } else {
                    const level = range.finding.riskLevel || 'medium';
                    const isActive = activeFindingId && range.finding.id === activeFindingId;
                    output.push(<mark key={prefix + '-m' + i} className={'drv-mark' + (isActive ? ' is-active' : '')} data-risk={level} title={(range.finding.article || '') + ' — ' + (range.finding.issue || '')}>{segment}</mark>);
                }
                cursor = range.end;
            });
            if (cursor < source.length) output.push(source.slice(cursor));
            return output;
        };

        const DrvTextPage = ({ page, findings, activeFindingId, searchTerm, revisions }) => {
            const lines = (page.text || '').split('\n');
            const blocks = [];
            let index = 0;
            while (index < lines.length) {
                const raw = lines[index];
                const line = raw.trim();
                index += 1;
                if (!line) { blocks.push({ kind: 'gap', key: 'g' + index }); continue; }
                const pasal = line.match(/^(?:Pasal|PASAL)\s+(\d+[A-Za-z]?)\s*[–\-—:.]?\s*(.*)$/);
                if (pasal && line.length < 60) {
                    const clauseId = 'pasal-' + pasal[1];
                    let title = pasal[2] || '';
                    if (!title && lines[index] && lines[index].trim() && lines[index].trim().length < 60) {
                        title = lines[index].trim();
                        index += 1;
                    }
                    blocks.push({ kind: 'pasal', key: 'p' + index, number: pasal[1], title, clauseId });
                    continue;
                }
                if (/^\[\[PAGE\]\]$/.test(line)) continue;
                if (line.length < 64 && /^[A-Z0-9 .,'&()\/–\-]+$/.test(line) && /[A-Z]{3,}/.test(line)) {
                    blocks.push({ kind: 'center', key: 'c' + index, text: line });
                    continue;
                }
                blocks.push({ kind: 'body', key: 'b' + index, text: line });
            }
            const pageRevisions = (revisions || []).filter(r => r.status === 'applied' || r.status === 'accepted').filter(r => {
                return (r.page && Number(r.page) === page.number) || (findings || []).some(f => f.id === r.findingId && Number(f.page) === page.number);
            });
            return (
                <article className="drv-page" id={'drv-page-' + page.number} data-page={page.number}>
                    {blocks.map(block => {
                        if (block.kind === 'gap') return <div key={block.key} className="drv-doc-spacer" />;
                        if (block.kind === 'center') return <p key={block.key} className="drv-doc-center">{block.text}</p>;
                        if (block.kind === 'pasal') return (
                            <div key={block.key} id={'drv-clause-' + block.clauseId + '-p' + page.number}>
                                <p className="drv-doc-pasal">Pasal {block.number}</p>
                                {block.title && <p className="drv-doc-pasal" style={{ marginTop: 0 }}>{block.title}</p>}
                            </div>
                        );
                        return <p key={block.key} className="drv-doc-body">{drvMarkedNodes(block.text, findings, searchTerm, activeFindingId, block.key)}</p>;
                    })}
                    {pageRevisions.map(rev => (
                        <div key={rev.id} className="drv-revision-block">
                            <b>Revisi diterapkan — {(rev.article || 'Pasal')}</b>
                            <div><s>{rev.originalText}</s></div>
                            <div>{rev.revisedText}</div>
                        </div>
                    ))}
                    <span className="drv-page-tag">Halaman {page.number} dari {page.total || page.number}</span>
                </article>
            );
        };

        const DrvPdfCanvas = ({ source, zoom, page, onPageReady, activeFinding, searchTerm }) => {
            const hostRef = useRef(null);
            const [status, setStatus] = useState('loading');
            const [error, setError] = useState('');
            useEffect(() => {
                let cancelled = false;
                const host = hostRef.current;
                if (!host || !source || !source.data) return;
                host.innerHTML = '';
                setStatus('loading');
                const render = async () => {
                    try {
                        if (!window.pdfjsLib) throw new Error('Pustaka PDF belum selesai dimuat.');
                        window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js';
                        const data = source.data.slice(0);
                        const pdf = await window.pdfjsLib.getDocument({ data }).promise;
                        for (let n = 1; n <= pdf.numPages; n++) {
                            if (cancelled) return;
                            const pdfPage = await pdf.getPage(n);
                            const viewport = pdfPage.getViewport({ scale: 1.35 * (zoom || 100) / 100 });
                            const wrap = document.createElement('div');
                            wrap.className = 'drv-page';
                            wrap.id = 'drv-page-' + n;
                            wrap.style.padding = '10px';
                            wrap.style.maxWidth = viewport.width + 24 + 'px';
                            const canvas = document.createElement('canvas');
                            canvas.width = viewport.width;
                            canvas.height = viewport.height;
                            canvas.style.width = '100%';
                            canvas.style.height = 'auto';
                            canvas.style.display = 'block';
                            wrap.appendChild(canvas);
                            const tag = document.createElement('span');
                            tag.className = 'drv-page-tag';
                            tag.textContent = 'Halaman ' + n + ' dari ' + pdf.numPages;
                            wrap.appendChild(tag);
                            host.appendChild(wrap);
                            await pdfPage.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
                        }
                        if (!cancelled) { setStatus('ready'); if (onPageReady) onPageReady(); }
                    } catch (err) {
                        if (!cancelled) { setError(err.message || String(err)); setStatus('error'); }
                    }
                };
                render();
                return () => { cancelled = true; };
            }, [source, zoom]);
            useEffect(() => {
                if (status !== 'ready') return;
                const target = document.getElementById('drv-page-' + page);
                if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, [page, status]);
            return (
                <React.Fragment>
                    {activeFinding && activeFinding.originalText && (
                        <div className="drv-banner" data-tone="warn" style={{ margin: '10px 12px 0' }}>
                            <span><b>{(activeFinding.article || 'Pasal')} — {activeFinding.clauseTitle}</b><br />Kutipan yang ditandai: “{activeFinding.originalText}”<br /><span style={{ fontSize: 10.5 }}>PDF dirender dalam bentuk asli; penanda ditempel sebagai kutipan karena koordinat teks PDF tidak diubah.</span></span>
                        </div>
                    )}
                    {status === 'loading' && <div className="drv-empty">Merender halaman PDF…</div>}
                    {status === 'error' && <div className="drv-empty"><strong>Gagal merender PDF</strong>{error}</div>}
                    <div ref={hostRef} />
                </React.Fragment>
            );
        };

        const DrvDocumentViewer = ({ doc, page, setPage, zoom, setZoom, activeFinding, searchTerm, focusClause, mountedFile }) => {
            const scrollerRef = useRef(null);
            const shellRef = useRef(null);
            const [fitWidth, setFitWidth] = useState(false);
            const isPdf = doc && doc.fileType === 'pdf' && mountedFile && mountedFile.kind === 'pdf';
            useEffect(() => {
                if (isPdf) return;
                const target = document.getElementById('drv-page-' + page);
                if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, [page, isPdf, doc]);
            useEffect(() => {
                if (!focusClause || isPdf) return;
                const target = document.getElementById('drv-clause-' + focusClause + '-p' + page);
                if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, [focusClause, page, isPdf]);
            const toggleFullscreen = () => {
                const el = shellRef.current;
                if (!el) return;
                if (document.fullscreenElement) { document.exitFullscreen(); } else if (el.requestFullscreen) { el.requestFullscreen(); }
            };
            if (!doc) {
                return (<div className="drv-viewer" style={{ borderRadius: 12 }}><div className="drv-empty"><strong>Belum ada dokumen</strong>Unggah dokumen atau muat dokumen demo untuk mulai review.</div></div>);
            }
            return (
                <div ref={shellRef} style={{ background: '#FFFFFF', borderRadius: 12 }}>
                    <div className="drv-toolbar">
                        <button className="drv-tool" onClick={() => setPage(Math.max(1, page - 1))} disabled={page <= 1} title="Halaman sebelumnya">‹</button>
                        <span className="drv-zoom"><b>{page}</b> / {doc.pageCount || 1}</span>
                        <button className="drv-tool" onClick={() => setPage(Math.min(doc.pageCount || 1, page + 1))} disabled={page >= (doc.pageCount || 1)} title="Halaman berikutnya">›</button>
                        <div className="drv-sep" />
                        <button className="drv-tool" onClick={() => setZoom(Math.max(70, zoom - 10))} title="Perkecil">−</button>
                        <span className="drv-zoom">{fitWidth ? 'Fit' : zoom + '%'}</span>
                        <button className="drv-tool" onClick={() => setZoom(Math.min(180, zoom + 10))} title="Perbesar">+</button>
                        <button className={'drv-tool' + (fitWidth ? ' is-on' : '')} onClick={() => { setFitWidth(v => !v); setZoom(100); }} title="Sesuaikan lebar">Fit width</button>
                        <div className="drv-sep" />
                        <button className="drv-tool" onClick={toggleFullscreen} title="Layar penuh">⛶ Layar penuh</button>
                        <span style={{ marginLeft: 'auto', fontSize: 10.5, color: 'var(--color-text-secondary)' }}>{doc.fileType === 'pdf' ? 'PDF asli' : doc.fileType === 'docx' ? 'Teks DOCX' : 'Dokumen demo'}</span>
                    </div>
                    <div className="drv-viewer">
                        <div className="drv-canvas" ref={scrollerRef}>
                            {isPdf ? (
                                <DrvPdfCanvas source={mountedFile} zoom={zoom} page={page} activeFinding={activeFinding} searchTerm={searchTerm} />
                            ) : (
                                <div style={{ maxWidth: fitWidth ? '100%' : 720 * (zoom / 100), margin: '0 auto' }}>
                                    {(doc.pages || []).map(p => (
                                        <DrvTextPage key={p.number} page={{ ...p, total: doc.pageCount }} findings={doc.findings || []} activeFindingId={activeFinding ? activeFinding.id : null} searchTerm={searchTerm} revisions={doc.revisions || []} />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            );
        };

        const DrvInfoPanel = ({ review, doc, page, setPage, selectedClause, onSelectClause, searchTerm, onSearchChange, findings, mobilePane }) => {
            const [expanded, setExpanded] = useState(false);
            const row = (label, value) => (<div className="drv-meta-row" key={label}><dt>{label}</dt><dd>{value || '—'}</dd></div>);
            const clauses = doc && doc.clauses ? doc.clauses : [];
            const thumbs = (doc && doc.pages ? doc.pages : []).slice(0, 12);
            return (
                <div className="drv-col drv-col-left">
                    <div className="drv-panel">
                        <div className="drv-panel-head"><h3>Document Information</h3><button className="drv-btn drv-btn-ghost drv-btn-sm" onClick={() => setExpanded(v => !v)}>{expanded ? 'Ringkas' : 'Selengkapnya'}</button></div>
                        <div className="drv-panel-body">
                            <dl className="drv-meta">
                                {row('File', (review.documentName || '—') + (review.fileType ? ' · ' + String(review.fileType).toUpperCase() : ''))}
                                {row('Nomor', review.documentNumber)}
                                {row('Jenis', review.documentType)}
                                {row('Departemen', review.department)}
                                {row('Nilai', review.contractValue)}
                                {(expanded || review.period) && row('Periode', review.period)}
                                {expanded && row('Pemohon', review.requester)}
                                {expanded && row('Para Pihak', review.parties)}
                                {expanded && row('Diunggah', review.uploadDate)}
                                <div className="drv-meta-row"><dt>Status</dt><dd><DrvStatusPill status={review.status} /></dd></div>
                            </dl>
                        </div>
                    </div>
                    <div className="drv-panel">
                        <div className="drv-panel-head"><h3>Document Outline</h3><span>{clauses.length} pasal</span></div>
                        <div className="drv-panel-body">
                            <div className="drv-outline">
                                {clauses.length === 0 && <p className="drv-empty" style={{ padding: '14px 4px' }}>Struktur pasal belum terdeteksi.</p>}
                                {clauses.map(clause => {
                                    const count = (findings || []).filter(f => f.article === 'Pasal ' + clause.number).length;
                                    return (
                                        <button key={clause.id} className={'drv-outline-item' + (selectedClause === clause.id ? ' is-active' : '')} onClick={() => onSelectClause(clause)}>
                                            <span>Pasal {clause.number}{clause.title ? ' — ' + clause.title : ''}{count > 0 && <i />}</span>
                                            <em>{clause.page}</em>
                                        </button>
                                    );
                                })}
                            </div>
                            <div style={{ marginTop: 10 }}>
                                <div style={{ position: 'relative' }}>
                                    <input className="drv-input" value={searchTerm} onChange={(e) => onSearchChange(e.target.value)} placeholder="Cari dalam dokumen…" style={{ paddingLeft: 28 }} />
                                    <span style={{ position: 'absolute', left: 9, top: 8, color: '#7A8CA3', fontSize: 12 }}>⌕</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="drv-panel">
                        <div className="drv-panel-head"><h3>Halaman</h3><span>{doc ? 'Hal. ' + page : '—'}</span></div>
                        <div className="drv-panel-body">
                            <div className="drv-thumbs">
                                {thumbs.map(p => (
                                    <button key={p.number} className={'drv-thumb' + (Number(page) === p.number ? ' is-active' : '')} onClick={() => setPage(p.number)} title={'Halaman ' + p.number}>
                                        <span className="drv-thumb-sheet" />
                                        <span>{p.number}</span>
                                    </button>
                                ))}
                            </div>
                            {doc && doc.pageCount > 12 && <p style={{ fontSize: 10.5, color: 'var(--color-text-secondary)', marginTop: 6 }}>Menampilkan 12 dari {doc.pageCount} halaman. Gunakan navigasi halaman untuk sisanya.</p>}
                            <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
                                <button className="drv-btn drv-btn-sm" onClick={() => setPage(Math.max(1, page - 1))} disabled={page <= 1}>‹ Sebelumnya</button>
                                <button className="drv-btn drv-btn-sm" onClick={() => setPage(Math.min(doc ? doc.pageCount : 1, page + 1))} disabled={!doc || page >= doc.pageCount}>Berikutnya ›</button>
                            </div>
                        </div>
                    </div>
                </div>
            );
        };

        const drvPaginateText = (text, size) => {
            const limit = size || 3400;
            const paragraphs = String(text || '').split(/\n{2,}/);
            const pages = [];
            let current = '';
            paragraphs.forEach(par => {
                const block = par.trim();
                if (!block) return;
                if (current && (current.length + block.length) > limit) { pages.push(current); current = ''; }
                current += (current ? '\n\n' : '') + block;
            });
            if (current.trim()) pages.push(current);
            if (!pages.length) pages.push('');
            return pages.map((content, i) => ({ number: i + 1, text: content }));
        };

        const drvReadFile = async (file, onProgress) => {
            if (!file) throw new Error('Pilih file terlebih dahulu.');
            const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
            const isDocx = /\.docx$/i.test(file.name) || String(file.type || '').indexOf('wordprocessingml') !== -1;
            if (!isPdf && !isDocx) throw new Error('Format tidak didukung. Unggah dokumen .docx atau .pdf.');
            if (onProgress) onProgress(isPdf ? 'Mengekstrak teks PDF per halaman…' : 'Mengekstrak teks DOCX…');
            if (isPdf) {
                if (!window.pdfjsLib) throw new Error('Pustaka PDF belum selesai dimuat.');
                const buffer = await file.arrayBuffer();
                window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js';
                const pdf = await window.pdfjsLib.getDocument({ data: buffer.slice(0) }).promise;
                const pages = [];
                for (let i = 1; i <= pdf.numPages; i++) {
                    const pdfPage = await pdf.getPage(i);
                    const content = await pdfPage.getTextContent();
                    let text = '';
                    content.items.forEach(item => { if (!item.str) return; text += item.str + (item.hasEOL ? '\n' : ' '); });
                    pages.push({ number: i, text: text.replace(/[ \t]+\n/g, '\n').replace(/[ \t]{2,}/g, ' ').trim() });
                }
                return drvBuildDocumentModel({ pages, fileType: 'pdf', source: { kind: 'pdf', data: buffer }, fileName: file.name });
            }
            if (!window.mammoth) throw new Error('Pustaka DOCX belum selesai dimuat.');
            const buffer = await file.arrayBuffer();
            const result = await window.mammoth.extractRawText({ arrayBuffer: buffer });
            const text = result.value || '';
            if (!text.trim()) throw new Error('Dokumen tidak memuat teks yang dapat dibaca.');
            return drvBuildDocumentModel({ pages: drvPaginateText(text), fileType: 'docx', text, fileName: file.name });
        };

        const DrvAIReviewPanel = ({ review, onRunAnalysis, busy, activeFindingId, onViewInDocument, onDecide, onApply, onAddComment, onVerifySource, onEditRevision }) => {
            const [openIds, setOpenIds] = useState({});
            const [editingId, setEditingId] = useState(null);
            const [draftRevision, setDraftRevision] = useState('');
            const findings = review.findings || [];
            const counts = drvRiskCounts(findings);
            const overall = drvOverallRisk(findings);
            const grouped = {};
            findings.forEach(f => {
                const key = f.article || 'Tanpa Pasal';
                if (!grouped[key]) grouped[key] = [];
                grouped[key].push(f);
            });
            const toggle = (id) => setOpenIds(prev => ({ ...prev, [id]: !prev[id] }));
            const allOpen = findings.length > 0 && findings.every(f => openIds[f.id]);
            return (
                <div className="drv-scroll">
                    <div className="drv-banner" style={{ marginBottom: 10 }}>
                        <span style={{ flex: 1 }}><b>AI Legal Analysis</b><br />{findings.length ? findings.length + ' temuan dianalisis terhadap hukum Indonesia dan playbook internal. Seluruh temuan memerlukan validasi reviewer.' : 'Belum ada analisis. Jalankan AI untuk menilai dokumen terhadap hukum Indonesia dan standar internal.'}</span>
                        <button className="drv-btn drv-btn-sm" onClick={onRunAnalysis} disabled={!!busy}>{busy === 'analysis' ? 'Menganalisis…' : findings.length ? 'Analisis ulang' : 'Jalankan AI'}</button>
                    </div>
                    <div className="drv-risk-tile" style={{ marginBottom: 10, borderColor: DRV_RISK[overall.key].border, background: DRV_RISK[overall.key].bg }}>
                        <span style={{ color: DRV_RISK[overall.key].color, fontWeight: 700 }}>Overall Risk Assessment · {DRV_RISK[overall.key].label}</span>
                        <p style={{ fontSize: 11.5, lineHeight: 1.6, marginTop: 4, color: '#26374C' }}>{review.overallAssessment || overall.text}</p>
                    </div>
                    <div className="drv-overall" style={{ marginBottom: 12 }}>
                        {DRV_RISK_ORDER.map(k => (
                            <div key={k} className="drv-risk-tile" data-risk={k}>
                                <strong style={{ color: DRV_RISK[k].color }}>{counts[k]}</strong>
                                <span>{DRV_RISK[k].label}</span>
                            </div>
                        ))}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                        <h4 style={{ fontSize: 12, fontWeight: 700 }}>Findings by Clause ({findings.length})</h4>
                        {findings.length > 0 && <button className="drv-btn drv-btn-ghost drv-btn-sm" onClick={() => setOpenIds(allOpen ? {} : findings.reduce((acc, f) => ({ ...acc, [f.id]: true }), {}))}>{allOpen ? 'Tutup semua' : 'Buka semua'}</button>}
                    </div>
                    {findings.length === 0 && (
                        <div className="drv-empty"><strong>Belum ada temuan</strong>{review.fileType === 'demo' ? 'Muat analisis contoh atau jalankan AI pada dokumen demo.' : 'Jalankan analisis AI untuk mendapatkan temuan per pasal.'}</div>
                    )}
                    {Object.keys(grouped).map(article => {
                        const items = grouped[article];
                        const worst = DRV_RISK_ORDER.find(k => items.some(f => f.riskLevel === k)) || 'low';
                        return (
                            <div key={article} style={{ marginBottom: 10 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 2px' }}>
                                    <span style={{ fontSize: 11, fontWeight: 700 }}>{article}</span>
                                    <span style={{ fontSize: 10.5, color: 'var(--color-text-secondary)' }}>· {items.length} temuan</span>
                                    <span style={{ marginLeft: 'auto' }}><DrvRiskPill level={worst} /></span>
                                </div>
                                {items.map(f => {
                                    const isOpen = !!openIds[f.id];
                                    const isEditing = editingId === f.id;
                                    const active = activeFindingId === f.id;
                                    return (
                                        <div key={f.id} className={'drv-finding' + (active ? ' is-active' : '')}>
                                            <div className="drv-finding-head" onClick={() => toggle(f.id)}>
                                                <div style={{ flex: 1, minWidth: 0 }}>
                                                    <h4>{f.clauseTitle || f.article || 'Temuan'}{f.decision !== 'open' && <span className={'drv-decision'} data-kind={f.decision} style={{ marginLeft: 6 }}>{f.decision}</span>}</h4>
                                                    <small className="drv-mono">{f.id} · Hal. {f.page} · {(f.article || '—')}{f.legalBasis && f.legalBasis.length ? ' · ' + f.legalBasis.length + ' dasar hukum' : ''}</small>
                                                </div>
                                                <DrvRiskPill level={f.riskLevel} />
                                                <span style={{ color: '#7A8CA3', fontSize: 11, transform: isOpen ? 'rotate(180deg)' : 'none' }}>▾</span>
                                            </div>
                                            {isOpen && (
                                                <div className="drv-finding-body">
                                                    {f.originalText && (<div className="drv-field"><span>Original Text</span><p className="drv-quote">“{f.originalText}”</p></div>)}
                                                    <div className="drv-field"><span>Issue</span><p>{f.issue || '—'}</p></div>
                                                    <div className="drv-field"><span>Legal Implications</span><p>{f.implications || '—'}</p></div>
                                                    <div className="drv-field">
                                                        <span>Legal Basis / Regulatory References</span>
                                                        {(f.legalBasis || []).length === 0 && <p style={{ color: '#7A8CA3' }}>AI tidak menyertakan dasar hukum. Perlu penelusuran reviewer.</p>}
                                                        {(f.legalBasis || []).map((b, bi) => (
                                                            <div key={bi} className="drv-legal-src">
                                                                <span style={{ flex: 1 }}><b>{b.regulation || 'Peraturan'}</b>{b.provision ? ' — ' + b.provision : ''}</span>
                                                                <span className={'drv-badge ' + (b.verificationStatus === 'verified' ? 'drv-badge-verified' : 'drv-badge-unverified')}>{b.verificationStatus === 'verified' ? 'Terverifikasi' : 'Belum diverifikasi'}</span>
                                                                {b.url && <a className="drv-link" href={b.url} target="_blank" rel="noopener noreferrer">Sumber</a>}
                                                                {b.verificationStatus !== 'verified' && <button className="drv-btn drv-btn-sm" onClick={() => onVerifySource(f.id, bi)}>Tandai terverifikasi</button>}
                                                            </div>
                                                        ))}
                                                        <p style={{ fontSize: 10, color: '#7A8CA3', marginTop: 2 }}>Dasar hukum yang belum diverifikasi adalah saran AI, bukan kutipan resmi. RARA AI tidak mengarang tautan: tautan hanya ditampilkan bila disediakan model.</p>
                                                    </div>
                                                    <div className="drv-field"><span>AI Recommendation</span><p className="drv-reco">{f.recommendation || '—'}</p></div>
                                                    <div className="drv-field">
                                                        <span>Suggested Revised Clause</span>
                                                        {isEditing ? (
                                                            <React.Fragment>
                                                                <textarea className="drv-textarea" value={draftRevision} onChange={(e) => setDraftRevision(e.target.value)} />
                                                                <div style={{ display: 'flex', gap: 6, marginTop: 5 }}>
                                                                    <button className="drv-btn drv-btn-sm drv-btn-primary" onClick={() => { onEditRevision(f.id, draftRevision); setEditingId(null); }}>Simpan</button>
                                                                    <button className="drv-btn drv-btn-sm" onClick={() => setEditingId(null)}>Batal</button>
                                                                </div>
                                                            </React.Fragment>
                                                        ) : (
                                                            <p className="drv-reco">{f.editedRevision || f.suggestedRevision || '—'}{f.editedRevision && <span className="drv-badge drv-badge-blue" style={{ marginLeft: 6 }}>diedit</span>}</p>
                                                        )}
                                                    </div>
                                                    <div className="drv-field"><span>Confidence / Verification</span><p style={{ fontSize: 11, color: '#5A6E86' }}>{f.confidence || 'Tidak dinyatakan model.'} · Keputusan: {f.decision}</p></div>
                                                    <div className="drv-finding-actions">
                                                        <button className="drv-btn drv-btn-sm" onClick={() => onViewInDocument(f)}>Lihat di Dokumen</button>
                                                        <button className="drv-btn drv-btn-sm drv-btn-primary" onClick={() => onApply(f)}>Terapkan ke Dokumen</button>
                                                        <button className="drv-btn drv-btn-sm" onClick={() => onAddComment(f)}>Tambah Komentar</button>
                                                        <button className="drv-btn drv-btn-sm" onClick={() => { setEditingId(f.id); setDraftRevision(f.editedRevision || f.suggestedRevision || ''); }}>Edit Rekomendasi</button>
                                                        <button className="drv-btn drv-btn-sm" onClick={() => onDecide(f.id, 'accepted')} disabled={f.decision === 'accepted'}>Terima</button>
                                                        <button className="drv-btn drv-btn-sm drv-btn-danger" onClick={() => onDecide(f.id, 'rejected')} disabled={f.decision === 'rejected'}>Tolak</button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        );
                    })}
                </div>
            );
        };

        const DrvCommentsPanel = ({ comments, clauses, reviewerName, setReviewerName, onSubmit, draft, setDraft, onResolve, busy }) => {
            const [replyTo, setReplyTo] = useState(null);
            const [replyText, setReplyText] = useState('');
            const roots = comments.filter(c => !c.parentId);
            const repliesOf = (id) => comments.filter(c => c.parentId === id);
            const mentionName = (name) => setDraft(prev => ({ ...prev, text: (prev.text ? prev.text + ' ' : '') + '@' + name + ' ' }));
            const renderComment = (c, isReply) => (
                <div key={c.id} className={'drv-comment' + (c.resolved ? ' is-resolved' : '')}>
                    <div className="drv-comment-head">
                        <span className="drv-avatar">{(c.author || 'LR').slice(0, 2).toUpperCase()}</span>
                        <b>{c.author || 'Reviewer'}</b>
                        <span style={{ marginLeft: 'auto', fontSize: 10 }}>{drvFmtDateTime(c.createdAt)}</span>
                    </div>
                    {c.clauseLabel && <span className="drv-mention-chip">{c.clauseLabel}</span>}
                    <p>{c.text}</p>
                    <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
                        {!isReply && <button className="drv-btn drv-btn-ghost drv-btn-sm" onClick={() => { setReplyTo(replyTo === c.id ? null : c.id); setReplyText(''); }}>Balas</button>}
                        <button className="drv-btn drv-btn-ghost drv-btn-sm" onClick={() => onResolve(c.id, !c.resolved)}>{c.resolved ? 'Buka kembali' : 'Tandai selesai'}</button>
                    </div>
                    {replyTo === c.id && (
                        <div style={{ marginTop: 6 }}>
                            <textarea className="drv-textarea" value={replyText} onChange={(e) => setReplyText(e.target.value)} placeholder="Tulis balasan…" />
                            <div style={{ display: 'flex', gap: 6, marginTop: 5 }}>
                                <button className="drv-btn drv-btn-sm drv-btn-primary" onClick={() => { if (!replyText.trim()) return; onSubmit(replyText.trim(), c.clauseId || '', c.clauseLabel || '', c.id); setReplyText(''); setReplyTo(null); }}>Kirim balasan</button>
                                <button className="drv-btn drv-btn-sm" onClick={() => setReplyTo(null)}>Batal</button>
                            </div>
                        </div>
                    )}
                    {repliesOf(c.id).map(r => <div key={r.id} className="drv-reply">{renderComment(r, true)}</div>)}
                </div>
            );
            return (
                <div className="drv-scroll">
                    <div style={{ marginBottom: 10 }}>
                        <label className="drv-label">Nama reviewer</label>
                        <input className="drv-input" value={reviewerName} onChange={(e) => setReviewerName(e.target.value)} placeholder="Nama Anda" />
                    </div>
                    <div style={{ padding: 10, border: '1px solid var(--color-border)', borderRadius: 9, marginBottom: 12, background: '#FBFDFF' }}>
                        <label className="drv-label">Komentar baru</label>
                        <div style={{ display: 'grid', gap: 6 }}>
                            <select className="drv-select" value={draft.clauseId || ''} onChange={(e) => { const cl = (clauses || []).find(c => c.id === e.target.value); setDraft(prev => ({ ...prev, clauseId: e.target.value, clauseLabel: cl ? 'Pasal ' + cl.number + (cl.title ? ' — ' + cl.title : '') : '' })); }}>
                                <option value="">Tanpa pasal tertentu</option>
                                {(clauses || []).map(cl => <option key={cl.id} value={cl.id}>Pasal {cl.number}{cl.title ? ' — ' + cl.title : ''}</option>)}
                            </select>
                            <textarea className="drv-textarea" value={draft.text || ''} onChange={(e) => setDraft(prev => ({ ...prev, text: e.target.value }))} placeholder="Tulis catatan hukum, pertanyaan, atau instruksi revisi…" />
                            <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', alignItems: 'center' }}>
                                <span style={{ fontSize: 10, color: '#7A8CA3' }}>Mention:</span>
                                {['Legal Reviewer', 'Legal Counsel', 'Procurement'].map(n => <button key={n} className="drv-btn drv-btn-sm" onClick={() => mentionName(n)}>@{n.split(' ')[0]}</button>)}
                                <button className="drv-btn drv-btn-sm drv-btn-primary" style={{ marginLeft: 'auto' }} disabled={busy || !(draft.text || '').trim()} onClick={() => { onSubmit((draft.text || '').trim(), draft.clauseId || '', draft.clauseLabel || '', null); setDraft({ text: '', clauseId: '', clauseLabel: '' }); }}>Kirim komentar</button>
                            </div>
                        </div>
                    </div>
                    <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 6 }}>Diskusi ({comments.length})</div>
                    {roots.length === 0 && <div className="drv-empty"><strong>Belum ada komentar</strong>Komentar tersimpan di Firestore dan dapat dibalas reviewer lain.</div>}
                    {roots.map(c => renderComment(c, false))}
                </div>
            );
        };

        const DrvPlaybookPanel = ({ playbook, onSaveRule, onDeleteRule, onReset }) => {
            const [openId, setOpenId] = useState(null);
            const [draft, setDraft] = useState(null);
            const rules = playbook || [];
            const startEdit = (rule) => { setOpenId(rule ? rule.id : 'new'); setDraft(rule ? { ...rule } : { id: 'pb-' + Date.now(), clause: '', required: 'required', standard: '', riskCondition: '', recommendedLanguage: '', instructions: '' }); };
            const field = (label, key, placeholder, multiline) => (
                <div style={{ marginTop: 7 }}>
                    <label className="drv-label">{label}</label>
                    {multiline ? <textarea className="drv-textarea" style={{ minHeight: 54 }} value={draft[key] || ''} onChange={(e) => setDraft({ ...draft, [key]: e.target.value })} placeholder={placeholder} /> : <input className="drv-input" value={draft[key] || ''} onChange={(e) => setDraft({ ...draft, [key]: e.target.value })} placeholder={placeholder} />}
                </div>
            );
            return (
                <div className="drv-scroll">
                    <div className="drv-banner" style={{ marginBottom: 10 }}>
                        <span style={{ flex: 1 }}>Playbook adalah standar hukum internal. RARA AI membandingkan dokumen dengan aturan di sini. Standar ini bukan nasihat hukum otomatis dan dapat diubah kapan saja.</span>
                    </div>
                    <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
                        <button className="drv-btn drv-btn-sm drv-btn-primary" onClick={() => startEdit(null)}>+ Tambah aturan</button>
                        <button className="drv-btn drv-btn-sm" onClick={onReset}>Pulihkan default</button>
                    </div>
                    {draft && (
                        <div className="drv-playbook-item" style={{ borderColor: '#C9DFF9', background: '#FBFDFF' }}>
                            <div className="drv-playbook-head"><h4>{rules.some(r => r.id === draft.id) ? 'Edit aturan' : 'Aturan baru'}</h4><span className="drv-badge drv-badge-blue">draft</span></div>
                            <div className="drv-playbook-body">
                                {field('Nama klausul', 'clause', 'Contoh: Limitation of Liability')}
                                <div style={{ marginTop: 7 }}>
                                    <label className="drv-label">Status</label>
                                    <select className="drv-select" value={draft.required} onChange={(e) => setDraft({ ...draft, required: e.target.value })}>
                                        <option value="required">Wajib</option>
                                        <option value="optional">Opsional</option>
                                    </select>
                                </div>
                                {field('Standar hukum internal', 'standard', 'Ketentuan minimum yang harus ada', true)}
                                {field('Kondisi risiko', 'riskCondition', 'Kapan klausul dianggap berisiko', true)}
                                {field('Rekomendasi bahasa', 'recommendedLanguage', 'Redaksi yang disarankan', true)}
                                {field('Instruksi review', 'instructions', 'Apa yang harus diperiksa reviewer', true)}
                                <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                                    <button className="drv-btn drv-btn-sm drv-btn-primary" disabled={!draft.clause.trim()} onClick={() => { onSaveRule(draft); setDraft(null); setOpenId(null); }}>Simpan aturan</button>
                                    <button className="drv-btn drv-btn-sm" onClick={() => { setDraft(null); setOpenId(null); }}>Batal</button>
                                </div>
                            </div>
                        </div>
                    )}
                    {rules.map(rule => (
                        <div key={rule.id} className="drv-playbook-item">
                            <div className="drv-playbook-head" onClick={() => setOpenId(openId === rule.id ? null : rule.id)}>
                                <h4>{rule.clause}</h4>
                                <span className={'drv-badge ' + (rule.required === 'required' ? 'drv-badge-blue' : 'drv-badge-muted')}>{rule.required === 'required' ? 'Wajib' : 'Opsional'}</span>
                                <span style={{ color: '#7A8CA3', fontSize: 11 }}>{openId === rule.id ? '▴' : '▾'}</span>
                            </div>
                            {openId === rule.id && (
                                <div className="drv-playbook-body">
                                    <div className="drv-field"><span>Standar internal</span><p>{rule.standard || '—'}</p></div>
                                    <div className="drv-field"><span>Kondisi risiko</span><p>{rule.riskCondition || '—'}</p></div>
                                    <div className="drv-field"><span>Rekomendasi bahasa</span><p className="drv-reco">{rule.recommendedLanguage || '—'}</p></div>
                                    <div className="drv-field"><span>Instruksi review</span><p>{rule.instructions || '—'}</p></div>
                                    <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                                        <button className="drv-btn drv-btn-sm" onClick={() => startEdit(rule)}>Edit</button>
                                        <button className="drv-btn drv-btn-sm drv-btn-danger" onClick={() => onDeleteRule(rule.id)}>Hapus</button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            );
        };

        const drvMillis = (value) => {
            try {
                if (!value) return 0;
                if (typeof value.toMillis === 'function') return value.toMillis();
                if (typeof value.seconds === 'number') return value.seconds * 1000;
                const d = new Date(value);
                return isNaN(d.getTime()) ? 0 : d.getTime();
            } catch (e) { return 0; }
        };

        const DrvSummaryView = ({ review, onSaveNotes, onApprove, onOpenReport, busy }) => {
            const [notes, setNotes] = useState(review.reviewerNotes || '');
            const [finalRec, setFinalRec] = useState(review.finalRecommendation || '');
            useEffect(() => { setNotes(review.reviewerNotes || ''); setFinalRec(review.finalRecommendation || ''); }, [review.id, review.reviewerNotes, review.finalRecommendation]);
            const counts = drvRiskCounts(review.findings || []);
            const overall = drvOverallRisk(review.findings || []);
            const currentStep = DRV_WORKFLOW.indexOf(review.status);
            return (
                <div style={{ display: 'grid', gap: 12 }}>
                    <div className="drv-panel">
                        <div className="drv-panel-head"><h3>Ringkasan Review</h3><span>{review.documentNumber}</span></div>
                        <div className="drv-panel-body">
                            <div className="drv-kv">
                                <div><span>Nama Dokumen</span><strong>{review.documentName || '—'}</strong></div>
                                <div><span>Jenis</span><strong>{review.documentType || '—'}</strong></div>
                                <div><span>Para Pihak</span><strong>{review.parties || '—'}</strong></div>
                                <div><span>Nilai Kontrak</span><strong>{review.contractValue || '—'}</strong></div>
                                <div><span>Periode</span><strong>{review.period || '—'}</strong></div>
                                <div><span>Departemen / Pemohon</span><strong>{(review.department || '—') + ' / ' + (review.requester || '—')}</strong></div>
                                <div><span>Status</span><strong><DrvStatusPill status={review.status} /></strong></div>
                                <div><span>Diunggah</span><strong>{review.uploadDate || '—'}</strong></div>
                            </div>
                            <div style={{ marginTop: 12 }}>
                                <div className="drv-label">Alur review</div>
                                <div className="drv-steps">
                                    {DRV_WORKFLOW.map((step, i) => (
                                        <span key={step} className={'drv-step' + (i < currentStep ? ' is-done' : i === currentStep ? ' is-current' : '')}>{i < currentStep ? '✓ ' : ''}{step}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="drv-panel">
                        <div className="drv-panel-head"><h3>Overall Risk Assessment</h3><DrvRiskPill level={overall.key} /></div>
                        <div className="drv-panel-body">
                            <div className="drv-overall" style={{ marginBottom: 9 }}>
                                {DRV_RISK_ORDER.map(k => <div key={k} className="drv-risk-tile" data-risk={k}><strong style={{ color: DRV_RISK[k].color }}>{counts[k]}</strong><span>{DRV_RISK[k].label}</span></div>)}
                            </div>
                            <p style={{ fontSize: 12, lineHeight: 1.7 }}>{review.overallAssessment || overall.text}</p>
                            <p style={{ fontSize: 10.5, color: '#7A8CA3', marginTop: 6 }}>Klasifikasi risiko diturunkan dari temuan per pasal yang disertai bukti kutipan, bukan skor arbitrer. Reviewer wajib memvalidasi.</p>
                        </div>
                    </div>
                    <div className="drv-panel">
                        <div className="drv-panel-head"><h3>Klausul yang Hilang</h3><span>{(review.missingClauses || []).length} item</span></div>
                        <div className="drv-panel-body">
                            {(review.missingClauses || []).length === 0 && <p style={{ fontSize: 11.5, color: 'var(--color-text-secondary)' }}>Tidak ada klausul hilang yang dilaporkan. Jalankan analisis AI untuk memeriksa terhadap playbook internal.</p>}
                            {(review.missingClauses || []).map((m, i) => (
                                <div key={i} style={{ padding: '7px 0', borderBottom: '1px solid #F0F4F9' }}>
                                    <b style={{ fontSize: 11.5 }}>{m.clause}</b>
                                    <p style={{ fontSize: 11, color: '#5A6E86', marginTop: 2 }}>{m.note || 'Perlu ditambahkan sesuai standar internal.'}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="drv-panel">
                        <div className="drv-panel-head"><h3>Catatan & Rekomendasi Reviewer</h3></div>
                        <div className="drv-panel-body">
                            <label className="drv-label">Catatan reviewer</label>
                            <textarea className="drv-textarea" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Ringkasan hasil telaah manusia, hasil negosiasi, atau instruksi revisi…" />
                            <label className="drv-label" style={{ marginTop: 9 }}>Rekomendasi hukum final</label>
                            <textarea className="drv-textarea" value={finalRec} onChange={(e) => setFinalRec(e.target.value)} placeholder="Contoh: Perjanjian dapat ditandatangani setelah Pasal 6 dan Pasal 8 direvisi sesuai usulan." />
                            <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
                                <button className="drv-btn drv-btn-primary drv-btn-sm" onClick={() => onSaveNotes({ reviewerNotes: notes, finalRecommendation: finalRec })}>Simpan catatan</button>
                                <button className="drv-btn drv-btn-sm" onClick={onOpenReport}>Lihat laporan review</button>
                            </div>
                        </div>
                    </div>
                    <div className="drv-panel">
                        <div className="drv-panel-head"><h3>Approval</h3><span>Human legal review</span></div>
                        <div className="drv-panel-body">
                            {review.approval ? (
                                <div className="drv-banner" data-tone="success">
                                    <span><b>Disetujui oleh {review.approval.by}</b><br />{drvFmtDateTime(review.approval.at)}{review.approval.note ? ' — ' + review.approval.note : ''}</span>
                                </div>
                            ) : (
                                <React.Fragment>
                                    <p style={{ fontSize: 11.5, color: '#5A6E86', marginBottom: 8 }}>Persetujuan mencatat nama reviewer, waktu, dan catatan final pada audit trail. Pastikan seluruh temuan kritis telah diputuskan.</p>
                                    <button className="drv-btn drv-btn-primary drv-btn-sm" disabled={!!busy} onClick={() => onApprove(finalRec)}>Setujui dokumen</button>
                                </React.Fragment>
                            )}
                        </div>
                    </div>
                </div>
            );
        };

        const DrvRiskView = ({ review, onViewInDocument }) => {
            const findings = review.findings || [];
            const counts = drvRiskCounts(findings);
            const overall = drvOverallRisk(findings);
            return (
                <div style={{ display: 'grid', gap: 12 }}>
                    <div className="drv-panel">
                        <div className="drv-panel-head"><h3>Risk Register</h3><DrvRiskPill level={overall.key} /></div>
                        <div className="drv-panel-body">
                            <div className="drv-overall" style={{ marginBottom: 10 }}>
                                {DRV_RISK_ORDER.map(k => <div key={k} className="drv-risk-tile" data-risk={k}><strong style={{ color: DRV_RISK[k].color }}>{counts[k]}</strong><span>{DRV_RISK[k].label}</span></div>)}
                            </div>
                            <p style={{ fontSize: 11.5, lineHeight: 1.7, marginBottom: 10 }}>{review.overallAssessment || overall.text}</p>
                            <div style={{ overflowX: 'auto' }}>
                                <table className="drv-table">
                                    <thead><tr><th>Pasal</th><th>Risiko</th><th>Bukti (kutipan)</th><th>Isu</th><th>Status</th><th>Hal.</th><th /></tr></thead>
                                    <tbody>
                                        {findings.map(f => (
                                            <tr key={f.id}>
                                                <td style={{ minWidth: 110 }}><b>{f.article || '—'}</b><div style={{ fontSize: 10, color: '#7A8CA3' }}>{f.clauseTitle}</div></td>
                                                <td><DrvRiskPill level={f.riskLevel} /></td>
                                                <td style={{ minWidth: 220, maxWidth: 320 }}><span style={{ fontSize: 10.5, color: '#33465C' }}>“{(f.originalText || '').slice(0, 180)}{(f.originalText || '').length > 180 ? '…' : ''}”</span></td>
                                                <td style={{ minWidth: 160 }}>{f.issue}</td>
                                                <td><span className={'drv-decision'} data-kind={f.decision === 'open' ? 'applied' : f.decision}>{f.decision}</span></td>
                                                <td>{f.page}</td>
                                                <td><button className="drv-btn drv-btn-sm" onClick={() => onViewInDocument(f)}>Lihat</button></td>
                                            </tr>
                                        ))}
                                        {findings.length === 0 && <tr><td colSpan="7" style={{ textAlign: 'center', padding: 18, color: '#7A8CA3' }}>Belum ada temuan.</td></tr>}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            );
        };

        const DrvVersionsView = ({ review, onDecideRevision, onExportRevised, busy }) => {
            const [compareId, setCompareId] = useState(null);
            const revisions = review.revisions || [];
            const compare = revisions.find(r => r.id === compareId);
            const history = (review.auditLog || []).filter(entry => /revis/i.test(entry.action));
            return (
                <div style={{ display: 'grid', gap: 12 }}>
                    <div className="drv-panel">
                        <div className="drv-panel-head"><h3>Document Revision Engine</h3><span>{revisions.length} revisi</span></div>
                        <div className="drv-panel-body">
                            <div className="drv-banner" style={{ marginBottom: 10 }}>Dokumen asli tidak pernah ditimpa. Setiap perubahan disimpan sebagai revisi terpisah beserta penulis dan waktu, dan dapat diekspor sebagai DOCX dengan Track Changes Word.</div>
                            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
                                <button className="drv-btn drv-btn-primary drv-btn-sm" onClick={onExportRevised} disabled={!!busy}>Ekspor Revisi DOCX (Track Changes)</button>
                            </div>
                            <div style={{ overflowX: 'auto' }}>
                                <table className="drv-table">
                                    <thead><tr><th>Pasal</th><th>Perubahan</th><th>Oleh</th><th>Waktu</th><th>Status</th><th /></tr></thead>
                                    <tbody>
                                        {revisions.map(r => (
                                            <tr key={r.id}>
                                                <td><b>{r.article}</b><div style={{ fontSize: 10, color: '#7A8CA3' }}>{r.clauseTitle}</div></td>
                                                <td style={{ maxWidth: 340 }}><span style={{ fontSize: 10.5, color: '#9A4B4B', textDecoration: 'line-through' }}>{(r.originalText || '').slice(0, 110)}…</span><div style={{ fontSize: 10.5, color: '#10714C', marginTop: 2 }}><b>→</b> {(r.revisedText || '').slice(0, 150)}…</div></td>
                                                <td>{r.appliedBy || '—'}</td>
                                                <td style={{ whiteSpace: 'nowrap' }}>{drvFmtDateTime(r.appliedAt)}</td>
                                                <td><span className="drv-decision" data-kind={r.status === 'accepted' || r.status === 'applied' ? 'accepted' : r.status === 'rejected' ? 'rejected' : 'applied'}>{r.status}</span></td>
                                                <td style={{ whiteSpace: 'nowrap' }}>
                                                    <button className="drv-btn drv-btn-sm" onClick={() => setCompareId(r.id)}>Bandingkan</button>
                                                </td>
                                            </tr>
                                        ))}
                                        {revisions.length === 0 && <tr><td colSpan="6" style={{ textAlign: 'center', padding: 18, color: '#7A8CA3' }}>Belum ada revisi. Terapkan rekomendasi dari tab AI Review.</td></tr>}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                    <div className="drv-panel">
                        <div className="drv-panel-head"><h3>Riwayat Perubahan</h3><span>{history.length} entri</span></div>
                        <div className="drv-panel-body">
                            {history.length === 0 && <p style={{ fontSize: 11.5, color: '#7A8CA3' }}>Belum ada aktivitas revisi.</p>}
                            <div className="drv-timeline">
                                {history.map(entry => (<div key={entry.id} className="drv-timeline-item"><b>{entry.action}</b><span>{entry.actor} · {drvFmtDateTime(entry.at)}</span>{entry.detail && <p>{entry.detail}</p>}</div>))}
                            </div>
                        </div>
                    </div>
                    {compare && (
                        <div className="drv-modal-backdrop" onClick={() => setCompareId(null)}>
                            <div className="drv-modal" style={{ maxWidth: 720 }} onClick={(e) => e.stopPropagation()}>
                                <div className="drv-modal-head"><h3>Perbandingan Versi — {compare.article}</h3><button className="drv-btn drv-btn-ghost drv-btn-sm" onClick={() => setCompareId(null)}>✕</button></div>
                                <div className="drv-modal-body" style={{ display: 'grid', gap: 10 }}>
                                    <div><div className="drv-label">Teks asli</div><p className="drv-quote" style={{ textDecoration: 'line-through', color: '#9A4B4B' }}>{compare.originalText || '—'}</p></div>
                                    <div><div className="drv-label">Usulan revisi</div><p className="drv-reco">{compare.revisedText || '—'}</p></div>
                                    <div style={{ fontSize: 10.5, color: '#7A8CA3' }}>Dasar: {compare.reason || 'Rekomendasi AI yang divalidasi reviewer.'}<br />Diterapkan oleh {compare.appliedBy} pada {drvFmtDateTime(compare.appliedAt)}.</div>
                                </div>
                                <div className="drv-modal-foot">
                                    <button className="drv-btn drv-btn-sm" onClick={() => { onDecideRevision(compare.id, 'rejected'); setCompareId(null); }}>Tolak revisi</button>
                                    <button className="drv-btn drv-btn-sm drv-btn-primary" onClick={() => { onDecideRevision(compare.id, 'accepted'); setCompareId(null); }}>Terima revisi</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            );
        };

        const DrvActivityView = ({ review }) => {
            const currentStep = DRV_WORKFLOW.indexOf(review.status);
            const log = review.auditLog || [];
            return (
                <div style={{ display: 'grid', gap: 12 }}>
                    <div className="drv-panel">
                        <div className="drv-panel-head"><h3>Workflow</h3><DrvStatusPill status={review.status} /></div>
                        <div className="drv-panel-body">
                            <div className="drv-steps">
                                {DRV_WORKFLOW.map((step, i) => (<span key={step} className={'drv-step' + (i < currentStep ? ' is-done' : i === currentStep ? ' is-current' : '')}>{i < currentStep ? '✓ ' : ''}{step}</span>))}
                            </div>
                        </div>
                    </div>
                    <div className="drv-panel">
                        <div className="drv-panel-head"><h3>Audit Trail</h3><span>{log.length} aktivitas</span></div>
                        <div className="drv-panel-body">
                            {log.length === 0 && <p style={{ fontSize: 11.5, color: '#7A8CA3' }}>Belum ada aktivitas.</p>}
                            <div className="drv-timeline">
                                {log.map(entry => (<div key={entry.id || entry.at} className="drv-timeline-item"><b>{entry.action}</b><span>{entry.actor || 'Sistem'} · {drvFmtDateTime(entry.at)}</span>{entry.detail && <p>{entry.detail}</p>}</div>))}
                            </div>
                        </div>
                    </div>
                </div>
            );
        };

        const DrvReportModal = ({ review, comments, onClose }) => {
            const sections = drvReportSections({ ...review, commentSummary: (comments || []).map(c => (c.author || 'Reviewer') + ': ' + c.text) });
            const [busy, setBusy] = useState(false);
            const [error, setError] = useState('');
            return (
                <div className="drv-modal-backdrop" onClick={onClose}>
                    <div className="drv-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="drv-modal-head">
                            <h3>Laporan Review — {review.documentNumber || review.documentName}</h3>
                            <button className="drv-btn drv-btn-ghost drv-btn-sm" onClick={onClose}>✕</button>
                        </div>
                        <div className="drv-modal-body drv-report">
                            <div style={{ borderBottom: '2px solid #0969DA', paddingBottom: 8, marginBottom: 6 }}>
                                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.14em', color: '#0969DA' }}>RARA AI PRO</div>
                                <h1>Laporan Review Dokumen Hukum</h1>
                                <p style={{ color: '#5B6B80' }}>{review.documentName} • {review.documentNumber} • {review.status}</p>
                            </div>
                            {sections.map(section => (
                                <div key={section.heading}>
                                    <h2>{section.heading}</h2>
                                    {section.table && <div style={{ display: 'grid', gap: 2, margin: '6px 0' }}>{section.table.map((row, i) => (<div key={i} style={{ display: 'grid', gridTemplateColumns: '170px minmax(0,1fr)', gap: 8, fontSize: 11, padding: '3px 0', borderBottom: '1px solid #F0F4F9' }}><span style={{ color: '#5B6B80' }}>{row[0]}</span><span style={{ fontWeight: 600 }}>{row[1]}</span></div>))}</div>}
                                    {(section.paragraphs || []).filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
                                    {section.bullets && section.bullets.length > 0 && <ul>{section.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>}
                                    {section.findings && section.findings.map(f => (
                                        <div key={f.id} style={{ border: '1px solid #E1E9F3', borderRadius: 7, padding: '7px 9px', margin: '6px 0' }}>
                                            <div style={{ fontWeight: 700, color: DRV_RISK[f.riskLevel].color, fontSize: 11.5 }}>{(f.article || 'Pasal') + ' — ' + (f.clauseTitle || '') + ' [' + DRV_RISK[f.riskLevel].label + ']'}</div>
                                            {f.originalText && <p style={{ fontStyle: 'italic', color: '#33465C' }}>“{f.originalText}”</p>}
                                            <p><b>Isu:</b> {f.issue}</p>
                                            {f.implications && <p><b>Implikasi:</b> {f.implications}</p>}
                                            {f.recommendation && <p><b>Rekomendasi:</b> {f.recommendation}</p>}
                                            {f.suggestedRevision && <p style={{ color: '#155E42' }}><b>Usulan redaksi:</b> {f.suggestedRevision}</p>}
                                        </div>
                                    ))}
                                </div>
                            ))}
                            <p style={{ fontSize: 10, color: '#8E2020', marginTop: 10 }}>Laporan ini dihasilkan dengan bantuan AI dan bukan opini hukum final. Wajib diverifikasi penasihat hukum.</p>
                            {error && <p style={{ fontSize: 11, color: '#B42626' }}>{error}</p>}
                        </div>
                        <div className="drv-modal-foot">
                            <button className="drv-btn drv-btn-sm" onClick={() => { try { drvPrintReport(review, comments); } catch (e) { setError(e.message); } }}>Cetak / Simpan PDF</button>
                            <button className="drv-btn drv-btn-sm drv-btn-primary" disabled={busy} onClick={async () => { setBusy(true); setError(''); try { await drvExportReportDocx(review, comments); } catch (e) { setError(e.message); } finally { setBusy(false); } }}>{busy ? 'Menyiapkan…' : 'Unduh DOCX'}</button>
                        </div>
                    </div>
                </div>
            );
        };

        const DrvNewReviewModal = ({ onClose, onCreate, busy, error }) => {
            const [form, setForm] = useState({
                title: '', documentName: '', documentNumber: '', documentType: 'Perjanjian Kerja Sama',
                department: '', requester: '', parties: '', contractValue: '', period: '', file: null, demo: false
            });
            const set = (key, value) => setForm(prev => ({ ...prev, [key]: value }));
            const loadDemo = () => setForm({ ...DRV_DEMO_META, title: DRV_DEMO_META.title, documentName: DRV_DEMO_META.documentName, period: DRV_DEMO_META.period, file: null, demo: true });
            return (
                <div className="drv-modal-backdrop" onClick={onClose}>
                    <div className="drv-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="drv-modal-head"><h3>Review Dokumen Baru</h3><button className="drv-btn drv-btn-ghost drv-btn-sm" onClick={onClose}>✕</button></div>
                        <div className="drv-modal-body">
                            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
                                <button className="drv-btn drv-btn-sm" onClick={loadDemo}>Muat data demo (REV-2025-0134)</button>
                                <button className={'drv-btn drv-btn-sm' + (!form.demo ? ' drv-btn-primary' : '')} onClick={() => set('demo', false)}>Dokumen saya</button>
                            </div>
                            <div className="drv-form-grid">
                                <div className="drv-span-2">
                                    <label className="drv-label">Unggah dokumen (.docx / .pdf)</label>
                                    <input type="file" accept=".pdf,.docx" className="drv-input" onChange={(e) => set('file', e.target.files[0] || null)} />
                                    <p style={{ fontSize: 10, color: '#7A8CA3', marginTop: 4 }}>File diproses di browser (pdf.js / mammoth). PDF menampilkan halaman asli; DOCX ditampilkan sebagai teks hasil ekstraksi.</p>
                                </div>
                                <div><label className="drv-label">Nama dokumen</label><input className="drv-input" value={form.documentName} onChange={(e) => { set('documentName', e.target.value); if (!form.file) set('demo', false); }} placeholder="Perjanjian Kerja Sama.docx" /></div>
                                <div><label className="drv-label">Nomor dokumen</label><input className="drv-input" value={form.documentNumber} onChange={(e) => set('documentNumber', e.target.value)} placeholder="REV-2025-0134" /></div>
                                <div><label className="drv-label">Judul review</label><input className="drv-input" value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="Review Kontrak Vendor" /></div>
                                <div><label className="drv-label">Jenis dokumen</label><input className="drv-input" value={form.documentType} onChange={(e) => set('documentType', e.target.value)} /></div>
                                <div><label className="drv-label">Departemen</label><input className="drv-input" value={form.department} onChange={(e) => set('department', e.target.value)} placeholder="Procurement" /></div>
                                <div><label className="drv-label">Pemohon</label><input className="drv-input" value={form.requester} onChange={(e) => set('requester', e.target.value)} placeholder="Nama pemohon" /></div>
                                <div className="drv-span-2"><label className="drv-label">Para pihak</label><input className="drv-input" value={form.parties} onChange={(e) => set('parties', e.target.value)} placeholder="PT ABC & PT Maju Teknologi" /></div>
                                <div><label className="drv-label">Nilai kontrak</label><input className="drv-input" value={form.contractValue} onChange={(e) => set('contractValue', e.target.value)} placeholder="Rp2.500.000.000" /></div>
                                <div><label className="drv-label">Periode</label><input className="drv-input" value={form.period} onChange={(e) => set('period', e.target.value)} placeholder="1 Jan 2025 – 31 Des 2026" /></div>
                            </div>
                            {form.demo && <div className="drv-banner" style={{ marginTop: 10 }}>Mode demo: dokumen contoh Perjanjian Kerja Sama REV-2025-0134 akan dimuat beserta temuan contoh yang ditandai sebagai data demo.</div>}
                            {error && <div className="drv-banner" data-tone="danger" style={{ marginTop: 10 }}>{error}</div>}
                        </div>
                        <div className="drv-modal-foot">
                            <button className="drv-btn drv-btn-sm" onClick={onClose}>Batal</button>
                            <button className="drv-btn drv-btn-sm drv-btn-primary" disabled={!!busy || (!form.demo && !form.file)} onClick={() => onCreate(form)}>{busy ? busy : 'Mulai Review'}</button>
                        </div>
                    </div>
                </div>
            );
        };

        const DrvReviewList = ({ reviews, loading, onOpen, onNew, stats, corpus }) => (
            <div>
                <div className="drv-head">
                    <div>
                        <div className="drv-crumb"><span>RARA AI Pro</span><span>/</span><b>Review Dokumen AI</b></div>
                        <div className="drv-title">Document Review Workspace</div>
                        <div className="drv-sub">Review kontrak berbasis AI dengan tiga panel: informasi dokumen, pembaca dokumen, dan temuan hukum per pasal.</div>
                    </div>
                    <div className="drv-actions">{corpus}<button className="drv-btn drv-btn-primary" onClick={onNew}>+ Review Baru</button></div>
                </div>
                <div className="drv-summary-strip">
                    <div className="drv-metric"><span>Total Review</span><strong>{stats.total}</strong></div>
                    <div className="drv-metric"><span>Risiko Tinggi/Kritis</span><strong style={{ color: '#A44A12' }}>{stats.high}</strong></div>
                    <div className="drv-metric"><span>Menunggu Approval</span><strong style={{ color: '#8A5B00' }}>{stats.pending}</strong></div>
                    <div className="drv-metric"><span>Disetujui</span><strong style={{ color: '#10714C' }}>{stats.approved}</strong></div>
                </div>
                <div className="drv-card">
                    <div className="drv-list-head" style={{ padding: '13px 16px 0' }}>
                        <div>
                            <h3 style={{ fontSize: 13, fontWeight: 700 }}>Daftar Review</h3>
                            <p style={{ fontSize: 11, color: 'var(--color-text-secondary)' }}>Tersimpan di Firestore pada koleksi documentReviews milik akun ini.</p>
                        </div>
                    </div>
                    {loading && <div className="drv-empty">Memuat daftar review…</div>}
                    {!loading && reviews.length === 0 && (
                        <div className="drv-empty">
                            <strong>Belum ada review dokumen</strong>
                            Mulai dengan mengunggah dokumen atau memuat data demo REV-2025-0134.
                            <div style={{ marginTop: 10 }}><button className="drv-btn drv-btn-primary" onClick={onNew}>Mulai Review</button></div>
                        </div>
                    )}
                    {!loading && reviews.map(item => {
                        const counts = drvRiskCounts(item.findings || []);
                        return (
                            <div key={item.id} className="drv-review-row" onClick={() => onOpen(item.id)}>
                                <div style={{ minWidth: 0 }}>
                                    <h4>{item.title || item.documentName || 'Review dokumen'}</h4>
                                    <p>{item.documentNumber || '—'} · {item.documentType || 'Dokumen'} · {item.fileType ? String(item.fileType).toUpperCase() : '—'} · {item.pageCount || 0} halaman</p>
                                </div>
                                <div><DrvStatusPill status={item.status} /></div>
                                <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                                    {counts.critical > 0 && <span className="drv-risk-pill" data-risk="critical">C {counts.critical}</span>}
                                    {counts.high > 0 && <span className="drv-risk-pill" data-risk="high">H {counts.high}</span>}
                                    {counts.medium > 0 && <span className="drv-risk-pill" data-risk="medium">M {counts.medium}</span>}
                                    {counts.low > 0 && <span className="drv-risk-pill" data-risk="low">L {counts.low}</span>}
                                    {!counts.critical && !counts.high && !counts.medium && !counts.low && <span style={{ fontSize: 11, color: '#7A8CA3' }}>Belum dianalisis</span>}
                                </div>
                                <div style={{ fontSize: 10.5, color: 'var(--color-text-secondary)' }}>{drvFmtDate(item.updatedAt || item.createdAt)}</div>
                            </div>
                        );
                    })}
                </div>
                <p style={{ fontSize: 10.5, color: '#7A8CA3', marginTop: 10 }}>Review dokumen bersifat rahasia. Data disimpan pada akun pengguna yang sedang aktif dan hanya dapat diakses oleh sesi terautentikasi ini.</p>
            </div>
        );

        function DocumentReviewCard({ db, userId, activeSessionId, setActiveSessionId, sessions, onDeleteSession }) {
            const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
            const colRef = useMemo(() => {
                if (!db || !userId) return null;
                return db.collection('artifacts').doc(appId).collection('users').doc(userId).collection('documentReviews');
            }, [db, userId, appId]);

            const [reviews, setReviews] = useState([]);
            const [loadingList, setLoadingList] = useState(true);
            const [review, setReview] = useState(null);
            const [doc, setDoc] = useState(null);
            const [mountedFile, setMountedFile] = useState(null);
            const [comments, setComments] = useState([]);
            const [commentsLoading, setCommentsLoading] = useState(false);
            const [busy, setBusy] = useState('');
            const [error, setError] = useState('');
            const [toast, setToast] = useState(null);
            const [tab, setTab] = useState('workspace');
            const [rightTab, setRightTab] = useState('ai');
            const [page, setPage] = useState(1);
            const [zoom, setZoom] = useState(100);
            const [selectedClause, setSelectedClause] = useState(null);
            const [focusClause, setFocusClause] = useState(null);
            const [activeFindingId, setActiveFindingId] = useState(null);
            const [searchTerm, setSearchTerm] = useState('');
            const [mobilePane, setMobilePane] = useState('doc');
            const [commentDraft, setCommentDraft] = useState({ text: '', clauseId: '', clauseLabel: '' });
            const [showNew, setShowNew] = useState(false);
            const [showReport, setShowReport] = useState(false);
            const [newError, setNewError] = useState('');
            const [reviewerName, setReviewerNameState] = useState(() => {
                try { return localStorage.getItem('rara_reviewer_name') || 'Legal Reviewer'; } catch (e) { return 'Legal Reviewer'; }
            });
            const setReviewerName = (value) => {
                setReviewerNameState(value);
                try { localStorage.setItem('rara_reviewer_name', value); } catch (e) { /* diabaikan */ }
            };
            // Ref dipakai agar keputusan berurutan tidak saling menimpa (stale closure).
            const reviewRef = useRef(null);
            useEffect(() => { reviewRef.current = review; }, [review]);

            const showToast = (message, tone) => setToast({ message, tone: tone || 'ok' });
            useEffect(() => {
                if (!toast) return;
                const t = setTimeout(() => setToast(null), 3600);
                return () => clearTimeout(t);
            }, [toast]);
            useEffect(() => { if (error) { const t = setTimeout(() => setError(''), 7000); return () => clearTimeout(t); } }, [error]);

            const refreshReviews = useCallback(async (silent) => {
                if (!colRef) return;
                if (!silent) setLoadingList(true);
                try {
                    const snap = await colRef.get();
                    const list = snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => drvMillis(b.updatedAt || b.createdAt) - drvMillis(a.updatedAt || a.createdAt));
                    setReviews(list);
                } catch (err) {
                    setError('Gagal memuat daftar review: ' + err.message);
                } finally { setLoadingList(false); }
            }, [colRef]);

            useEffect(() => { refreshReviews(); }, [refreshReviews]);

            const openReview = useCallback(async (id) => {
                if (!colRef || !id) return;
                setLoadingList(true);
                setError('');
                try {
                    const snap = await colRef.doc(id).get();
                    if (!snap.exists) { setError('Review tidak ditemukan atau tidak dapat diakses.'); setActiveSessionId(null); return; }
                    const data = { id, ...snap.data() };
                    const model = drvBuildDocumentModel({ pages: data.pages || [], fileType: data.fileType || 'docx', fileName: data.documentName || 'dokumen' });
                    reviewRef.current = data;
                    setReview(data);
                    setDoc({ ...model, findings: data.findings || [], revisions: data.revisions || [] });
                    setMountedFile(null);
                    setPage(1); setZoom(100); setActiveFindingId(null); setSelectedClause(null); setFocusClause(null); setSearchTerm('');
                    setTab('workspace'); setRightTab('ai'); setMobilePane('doc');
                    setBusy('');
                } catch (err) {
                    setError('Gagal membuka review: ' + err.message);
                } finally { setLoadingList(false); }
            }, [colRef, setActiveSessionId]);

            useEffect(() => {
                if (!activeSessionId) { setReview(null); setDoc(null); setMountedFile(null); return; }
                if (!review || review.id !== activeSessionId) openReview(activeSessionId);
            }, [activeSessionId, review, openReview]);

            useEffect(() => {
                if (!colRef || !review || !review.id) { setComments([]); return; }
                setCommentsLoading(true);
                const q = colRef.doc(review.id).collection('comments').orderBy('createdAt', 'asc');
                const unsub = q.onSnapshot(snapshot => {
                    setComments(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
                    setCommentsLoading(false);
                }, err => {
                    console.warn('Comments listener:', err);
                    setCommentsLoading(false);
                });
                return () => unsub();
            }, [colRef, review ? review.id : null]);

            const updateReview = async (patch, audit) => {
                const base = reviewRef.current || review;
                if (!base) return;
                const next = { ...base, ...patch };
                if (audit) {
                    const entry = { id: 'log-' + Date.now(), at: new Date().toISOString(), actor: reviewerName || 'Reviewer', action: audit.action, detail: audit.detail || '' };
                    next.auditLog = [entry, ...(base.auditLog || [])].slice(0, 200);
                }
                reviewRef.current = next;
                setReview(next);
                if (colRef && base.id) {
                    const payload = { ...patch, updatedAt: firebase.firestore.FieldValue.serverTimestamp() };
                    if (audit) payload.auditLog = next.auditLog;
                    try { await colRef.doc(base.id).update(payload); }
                    catch (err) { setError('Gagal menyimpan perubahan: ' + err.message); }
                }
            };

            const createReview = async (form) => {
                if (!colRef) return;
                setBusy('Menyiapkan dokumen…');
                setNewError('');
                setError('');
                try {
                    let model;
                    if (form.demo) {
                        model = drvBuildDocumentModel({ pages: drvSplitPages(DRV_DEMO_TEXT), fileType: 'demo', fileName: DRV_DEMO_META.documentName });
                    } else {
                        model = await drvReadFile(form.file, msg => setBusy(msg));
                    }
                    setBusy('Menyimpan review…');
                    const id = colRef.doc().id;
                    const totalChars = model.pages.reduce((n, p) => n + (p.text || '').length, 0);
                    const limitPerPage = Math.floor(620000 / Math.max(1, model.pages.length));
                    const pagesForStore = totalChars > 620000 ? model.pages.map(p => ({ number: p.number, text: (p.text || '').slice(0, limitPerPage) })) : model.pages;
                    const now = new Date();
                    const payload = {
                        title: form.title || (form.demo ? DRV_DEMO_META.title : (form.documentName || model.fileName)),
                        documentName: form.documentName || model.fileName,
                        documentNumber: form.documentNumber || '',
                        documentType: form.documentType || 'Dokumen',
                        department: form.department || '',
                        requester: form.requester || '',
                        parties: form.parties || '',
                        contractValue: form.contractValue || '',
                        period: form.period || '',
                        uploadDate: now.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
                        status: 'Draft',
                        fileType: model.fileType,
                        pageCount: model.pageCount,
                        pages: pagesForStore,
                        textTruncated: totalChars > 620000,
                        clauses: model.clauses,
                        findings: form.demo ? DRV_DEMO_FINDINGS.map(f => ({ ...f })) : [],
                        overallAssessment: form.demo ? 'Dokumen demo dimuat dengan 6 temuan contoh: 3 risiko tinggi, 2 sedang, dan 1 rendah. Temuan demo ini disediakan untuk memperagakan alur kerja dan tetap memerlukan validasi reviewer hukum.' : '',
                        missingClauses: form.demo ? [{ clause: 'Limitation of Liability yang seimbang', note: 'Dokumen hanya mengatur ganti rugi sepihak tanpa batas nilai.' }, { clause: 'Anti-Bribery & Corruption', note: 'Tidak ditemukan klausul kepatuhan anti-suap dan gratifikasi.' }, { clause: 'Data Protection', note: 'Belum ada pembagian peran pengendali/prosesor data pribadi.' }] : [],
                        revisions: [],
                        playbook: DRV_DEFAULT_PLAYBOOK,
                        reviewerNotes: '',
                        finalRecommendation: '',
                        auditLog: [{ id: 'log-' + Date.now(), at: now.toISOString(), actor: reviewerName || 'Reviewer', action: 'Review dibuat', detail: (form.demo ? 'Data demo REV-2025-0134 dimuat' : model.fileName) }],
                        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                        updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
                        createdBy: userId || null
                    };
                    await colRef.doc(id).set(payload);
                    const saved = { id, ...payload, createdAt: now.toISOString(), updatedAt: now.toISOString() };
                    reviewRef.current = saved;
                    setReview(saved);
                    setDoc({ ...model, findings: payload.findings, revisions: [] });
                    setMountedFile(model.source || null);
                    setPage(1); setZoom(100); setActiveFindingId(null); setSelectedClause(null); setSearchTerm('');
                    setTab('workspace'); setRightTab('ai'); setMobilePane('doc');
                    setShowNew(false);
                    refreshReviews(true);
                    setActiveSessionId(id);
                    showToast(form.demo ? 'Review demo REV-2025-0134 dibuat.' : 'Dokumen berhasil diunggah dan dipecah per halaman.');
                } catch (err) {
                    setNewError(err.message || String(err));
                } finally { setBusy(''); }
            };

            const runAnalysis = async () => {
                if (!review) return;
                setBusy('analysis');
                setError('');
                await updateReview({ status: 'Processing' }, { action: 'Analisis AI dijalankan', detail: 'Dokumen dikirim ke mesin analisis RARA AI.' });
                try {
                    const raw = await callAI(drvBuildPrompt(doc || { pages: [] }, review, review.playbook || DRV_DEFAULT_PLAYBOOK), DRV_SYSTEM_PROMPT);
                    if (raw && raw.indexOf('API Key Gemini belum diatur') !== -1) throw new Error(raw);
                    const parsed = drvExtractJson(raw);
                    if (!parsed || !Array.isArray(parsed.findings)) throw new Error('AI tidak mengembalikan JSON temuan yang valid. Jalankan ulang analisis atau periksa kuota API.');
                    const findings = drvNormalizeFindings(parsed, review.documentNumber || 'REV');
                    const missing = drvMissingClauses(parsed);
                    await updateReview({ findings, missingClauses: missing, overallAssessment: parsed.overall_assessment || '', status: 'AI Analysis Completed' }, { action: 'Analisis AI selesai', detail: findings.length + ' temuan, ' + missing.length + ' klausul hilang.' });
                    setRightTab('ai'); setTab('workspace');
                    showToast(findings.length + ' temuan dianalisis terhadap playbook internal.');
                } catch (err) {
                    setError(err.message || String(err));
                    await updateReview({ status: review.findings && review.findings.length ? 'AI Analysis Completed' : 'Draft' }, { action: 'Analisis AI gagal', detail: String(err.message || err).slice(0, 240) });
                } finally { setBusy(''); }
            };

            const viewFinding = (finding) => {
                setActiveFindingId(finding.id);
                if (finding.page) setPage(Number(finding.page));
                const clause = doc && doc.clauses ? doc.clauses.find(c => c.number === String(finding.article || '').replace(/[^\dA-Za-z]/g, '').replace('Pasal', '')) : null;
                setFocusClause(clause ? clause.id : null);
                setMobilePane('doc');
            };

            const decideFinding = async (id, decision) => {
                const base = reviewRef.current || review;
                if (!base) return;
                const findings = (base.findings || []).map(f => f.id === id ? { ...f, decision, decidedBy: reviewerName, decidedAt: new Date().toISOString() } : f);
                let revisions = base.revisions || [];
                if (decision === 'rejected') revisions = revisions.map(r => r.findingId === id ? { ...r, status: 'rejected' } : r);
                let nextStatus = base.status;
                const openHighLeft = findings.some(f => (f.riskLevel === 'critical' || f.riskLevel === 'high') && f.decision === 'open');
                if (decision === 'rejected' && (base.status === 'AI Analysis Completed' || base.status === 'Under Legal Review')) {
                    nextStatus = 'Revision Required';
                } else if (decision === 'accepted' && !openHighLeft && (base.status === 'AI Analysis Completed' || base.status === 'Revision Required' || base.status === 'Draft')) {
                    nextStatus = 'Under Legal Review';
                }
                await updateReview({ findings, revisions, status: nextStatus }, { action: decision === 'accepted' ? 'Rekomendasi diterima' : 'Temuan ditolak reviewer', detail: id });
                showToast(decision === 'accepted' ? 'Rekomendasi diterima.' : 'Temuan ditolak dan dicatat pada audit trail.');
            };

            const editRevision = async (id, text) => {
                const findings = (review.findings || []).map(f => f.id === id ? { ...f, editedRevision: text } : f);
                await updateReview({ findings }, { action: 'Rekomendasi diedit', detail: id });
                showToast('Usulan redaksi diperbarui.');
            };

            const applyFinding = async (finding) => {
                const revisedText = (finding.editedRevision || finding.suggestedRevision || '').trim();
                if (!revisedText) { showToast('Belum ada usulan redaksi untuk diterapkan.', 'error'); return; }
                const now = new Date();
                const existing = (review.revisions || []).find(r => r.findingId === finding.id);
                const revision = {
                    id: existing ? existing.id : 'rev-' + Date.now(),
                    findingId: finding.id, article: finding.article, clauseTitle: finding.clauseTitle,
                    page: finding.page, originalText: finding.originalText, revisedText,
                    reason: finding.recommendation || '', status: 'applied',
                    appliedBy: reviewerName || 'Reviewer', appliedAt: now.toISOString(), appliedAtMs: now.getTime()
                };
                const revisions = existing ? (review.revisions || []).map(r => r.id === existing.id ? revision : r) : [...(review.revisions || []), revision];
                const findings = (review.findings || []).map(f => f.id === finding.id ? { ...f, decision: 'applied' } : f);
                await updateReview({ revisions, findings, status: review.status === 'Draft' || review.status === 'AI Analysis Completed' ? 'Under Legal Review' : review.status }, { action: 'Revisi diterapkan', detail: (finding.article || '') + ' — ' + revisedText.slice(0, 120) });
                showToast('Revisi disimpan pada revision layer. Dokumen asli tidak diubah.');
            };

            const decideRevision = async (id, status) => {
                const revisions = (review.revisions || []).map(r => r.id === id ? { ...r, status } : r);
                await updateReview({ revisions }, { action: status === 'accepted' ? 'Revisi diterima' : 'Revisi ditolak', detail: id });
                showToast(status === 'accepted' ? 'Revisi ditandai diterima.' : 'Revisi ditolak.');
            };

            const verifySource = async (findingId, index) => {
                const findings = (review.findings || []).map(f => {
                    if (f.id !== findingId) return f;
                    const legalBasis = (f.legalBasis || []).map((b, i) => i === index ? { ...b, verificationStatus: 'verified', verifiedBy: reviewerName, verifiedAt: new Date().toISOString() } : b);
                    return { ...f, legalBasis };
                });
                await updateReview({ findings }, { action: 'Sumber hukum diverifikasi', detail: findingId + ' referensi #' + (index + 1) + ' oleh ' + reviewerName });
                showToast('Referensi ditandai terverifikasi oleh reviewer.');
            };

            const addComment = async (text, clauseId, clauseLabel, parentId) => {
                if (!colRef || !review || !review.id || !text) return;
                try {
                    await colRef.doc(review.id).collection('comments').add({
                        text, clauseId: clauseId || '', clauseLabel: clauseLabel || '', parentId: parentId || null,
                        author: reviewerName || 'Reviewer', authorId: userId || null, resolved: false,
                        createdAt: firebase.firestore.FieldValue.serverTimestamp()
                    });
                    showToast(parentId ? 'Balasan terkirim.' : 'Komentar ditambahkan.');
                } catch (err) {
                    setError('Gagal menyimpan komentar: ' + err.message);
                }
            };

            const resolveComment = async (id, resolved) => {
                if (!colRef || !review || !review.id) return;
                try { await colRef.doc(review.id).collection('comments').doc(id).update({ resolved, resolvedBy: resolved ? (reviewerName || 'Reviewer') : null, resolvedAt: resolved ? new Date().toISOString() : null }); }
                catch (err) { setError('Gagal memperbarui komentar: ' + err.message); }
            };

            const addFindingComment = (finding) => {
                setCommentDraft({ text: 'Temuan ' + finding.id + ' (' + (finding.article || '') + '): ' + (finding.issue || ''), clauseId: '', clauseLabel: (finding.article || '') + (finding.clauseTitle ? ' — ' + finding.clauseTitle : '') });
                setRightTab('comments'); setMobilePane('comments');
                showToast('Draft komentar diisi dari temuan AI.', 'ok');
            };

            const saveNotes = async (patch) => { await updateReview(patch, { action: 'Catatan reviewer disimpan' }); showToast('Catatan reviewer disimpan.'); };

            const approve = async (finalRecommendation) => {
                const openHigh = (review.findings || []).filter(f => (f.riskLevel === 'critical' || f.riskLevel === 'high') && f.decision === 'open');
                if (openHigh.length > 0) { showToast('Masih ada ' + openHigh.length + ' temuan kritis/tinggi yang belum diputuskan.', 'error'); return; }
                const approval = { by: reviewerName || 'Reviewer', at: new Date().toISOString(), note: finalRecommendation || review.finalRecommendation || '' };
                await updateReview({ status: 'Approved', approval, finalRecommendation: finalRecommendation || review.finalRecommendation || '' }, { action: 'Dokumen disetujui', detail: 'Oleh ' + approval.by });
                setTab('summary');
                showToast('Dokumen disetujui dan tercatat pada audit trail.');
            };

            const saveRule = async (rule) => {
                const current = review.playbook || DRV_DEFAULT_PLAYBOOK;
                const exists = current.some(r => r.id === rule.id);
                const playbook = exists ? current.map(r => r.id === rule.id ? rule : r) : [...current, rule];
                await updateReview({ playbook }, { action: exists ? 'Playbook diperbarui' : 'Aturan playbook ditambahkan', detail: rule.clause });
                showToast('Playbook tersimpan pada review ini.');
            };

            const deleteRule = async (id) => {
                const playbook = (review.playbook || DRV_DEFAULT_PLAYBOOK).filter(r => r.id !== id);
                await updateReview({ playbook }, { action: 'Aturan playbook dihapus', detail: id });
            };

            const resetPlaybook = async () => {
                await updateReview({ playbook: DRV_DEFAULT_PLAYBOOK }, { action: 'Playbook dipulihkan ke default' });
                showToast('Playbook default dipulihkan.');
            };

            const exportRevised = async () => {
                if (!review) return;
                setBusy('export');
                try { await drvExportRevisionsDocx(review); showToast('Revisi diekspor sebagai DOCX dengan Track Changes.'); }
                catch (err) { setError('Gagal mengekspor revisi: ' + err.message); }
                finally { setBusy(''); }
            };

            const searchHits = useMemo(() => {
                if (!doc || !searchTerm || searchTerm.trim().length < 2) return [];
                const needle = searchTerm.trim().toLowerCase();
                const hits = [];
                (doc.pages || []).forEach(p => {
                    const text = (p.text || '');
                    let idx = text.toLowerCase().indexOf(needle);
                    while (idx !== -1 && hits.length < 40) {
                        hits.push({ page: p.number, snippet: text.slice(Math.max(0, idx - 40), idx + needle.length + 60).replace(/\s+/g, ' ') });
                        idx = text.toLowerCase().indexOf(needle, idx + needle.length);
                    }
                });
                return hits;
            }, [doc, searchTerm]);

            const stats = useMemo(() => {
                const total = reviews.length;
                let high = 0, pending = 0, approved = 0;
                reviews.forEach(r => {
                    const c = drvRiskCounts(r.findings || []);
                    high += c.critical + c.high;
                    if (r.status === 'Pending Approval') pending += 1;
                    if (r.status === 'Approved' || r.status === 'Completed') approved += 1;
                });
                return { total, high, pending, approved };
            }, [reviews]);

            const activeFinding = (review && review.findings || []).find(f => f.id === activeFindingId) || null;
            const viewerDoc = doc ? { ...doc, findings: (review && review.findings) || [], revisions: (review && review.revisions) || [] } : null;
            const counts = drvRiskCounts(review && review.findings);
            const openFindings = (review && review.findings || []).filter(f => f.decision === 'open').length;

            // Detail dokumen untuk mode review
            if (!review) {
                return (
                    <React.Fragment>
                        <DrvReviewList reviews={reviews} loading={loadingList} onOpen={(id) => { setActiveSessionId(id); }} onNew={() => { setNewError(''); setShowNew(true); }} stats={stats} corpus={<CorpusBadge db={db} userId={userId} appId={appId} />} />
                        {showNew && <DrvNewReviewModal onClose={() => setShowNew(false)} onCreate={createReview} busy={busy} error={newError} />}
                        {error && <div className="drv-toast" data-tone="error">{error}</div>}
                        {toast && <div className="drv-toast" data-tone={toast.tone}>{toast.message}</div>}
                    </React.Fragment>
                );
            }

            return (
                <div className="drv">
                    <div className="drv-head">
                        <div style={{ minWidth: 0 }}>
                            <div className="drv-crumb">
                                <button className="drv-btn drv-btn-ghost drv-btn-sm" onClick={() => { setActiveSessionId(null); setReview(null); setDoc(null); setMountedFile(null); refreshReviews(true); }}>← Review Dokumen</button>
                                <span>/</span><b>{review.documentNumber || review.documentName}</b>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                                <span className="drv-title" style={{ fontSize: 20 }}>{review.documentNumber || 'Dokumen'}</span>
                                <DrvStatusPill status={review.status} />
                            </div>
                            <div className="drv-sub">{review.title || review.documentName} · {review.requester || review.department || 'Pemohon belum diisi'} · diunggah {review.uploadDate}</div>
                        </div>
                        <div className="drv-actions">
                            <button className="drv-btn drv-btn-sm" onClick={() => setShowReport(true)}>Laporan Review</button>
                            <button className="drv-btn drv-btn-sm" onClick={() => setTab('summary')}>Ringkasan</button>
                            <button className="drv-btn drv-btn-primary" onClick={async () => { await updateReview({ status: review.status === 'Approved' ? 'Completed' : 'Pending Approval' }, { action: review.status === 'Approved' ? 'Review diselesaikan' : 'Diajukan untuk approval' }); setTab('summary'); }}>{review.status === 'Approved' ? 'Selesaikan Review' : 'Ajukan Approval'}</button>
                        </div>
                    </div>

                    {error && <div className="drv-banner" data-tone="danger" style={{ marginBottom: 10 }}>{error}</div>}
                    {review.textTruncated && <div className="drv-banner" data-tone="warn" style={{ marginBottom: 10 }}>Dokumen sangat panjang: teks yang disimpan untuk review dipotong agar sesuai batas Firestore. Pratinjau dan analisis hanya mencakup bagian yang tersimpan.</div>}
                    {busy && <div className="drv-banner" style={{ marginBottom: 10 }}>{busy}</div>}

                    <div style={{ display: 'flex', gap: 3, borderBottom: '1px solid var(--color-border)', marginBottom: 12, overflowX: 'auto' }}>
                        {[
                            { id: 'workspace', label: 'Review Workspace' },
                            { id: 'summary', label: 'Ringkasan' },
                            { id: 'risk', label: 'Analisis Risiko' },
                            { id: 'versions', label: 'Riwayat Versi' },
                            { id: 'activity', label: 'Log Aktivitas' }
                        ].map(item => (
                            <button key={item.id} className={'drv-tab' + (tab === item.id ? ' is-active' : '')} onClick={() => { setTab(item.id); if (item.id === 'risk') setMobilePane('doc'); }}>
                                {item.label}{item.id === 'risk' && counts.high + counts.critical > 0 ? ' (' + (counts.high + counts.critical) + ')' : ''}{item.id === 'activity' ? ' (' + ((review.auditLog || []).length) + ')' : ''}
                            </button>
                        ))}
                    </div>

                    {tab === 'workspace' && (
                        <React.Fragment>
                            <div className="drv-mobile-panes">
                                {[{ id: 'info', label: 'Info' }, { id: 'doc', label: 'Dokumen' }, { id: 'ai', label: 'AI Review' }, { id: 'comments', label: 'Komentar (' + comments.length + ')' }, { id: 'playbook', label: 'Playbook' }].map(p => (
                                    <button key={p.id} className={'drv-btn drv-btn-sm' + (mobilePane === p.id ? ' drv-btn-primary' : '')} onClick={() => { setMobilePane(p.id); if (p.id === 'ai') setRightTab('ai'); if (p.id === 'comments') setRightTab('comments'); if (p.id === 'playbook') setRightTab('playbook'); }}>{p.label}</button>
                                ))}
                            </div>
                            <div className="drv-grid" data-pane={mobilePane}>
                                <DrvInfoPanel
                                    review={review} doc={viewerDoc} page={page} setPage={setPage}
                                    selectedClause={selectedClause}
                                    onSelectClause={(clause) => { setSelectedClause(clause.id); setPage(clause.page); setFocusClause(clause.id); setMobilePane('doc'); }}
                                    searchTerm={searchTerm} onSearchChange={setSearchTerm} findings={review.findings || []}
                                />
                                <div className="drv-col drv-col-center" style={{ display: 'grid', gap: 8 }}>
                                    <DrvDocumentViewer
                                        doc={viewerDoc} page={page} setPage={setPage} zoom={zoom} setZoom={setZoom}
                                        activeFinding={activeFinding} searchTerm={searchTerm} focusClause={focusClause} mountedFile={mountedFile}
                                    />
                                    {searchHits.length > 0 && (
                                        <div className="drv-panel">
                                            <div className="drv-panel-head"><h3>{searchHits.length} hasil pencarian</h3><span>“{searchTerm}”</span></div>
                                            <div className="drv-panel-body" style={{ maxHeight: 150, overflowY: 'auto' }}>
                                                {searchHits.map((hit, i) => (
                                                    <button key={i} className="drv-outline-item" onClick={() => { setPage(hit.page); setMobilePane('doc'); }}>
                                                        <span style={{ fontSize: 10.5 }}>{hit.snippet}</span><em>Hal. {hit.page}</em>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                    {viewerDoc && viewerDoc.fileType === 'docx' && <p style={{ fontSize: 10.5, color: '#7A8CA3' }}>Pratinjau DOCX menggunakan teks hasil ekstraksi dengan perkiraan halaman (±3.400 karakter). Tata letak asli tidak dirender ulang agar Dokumen asli tidak berubah.</p>}
                                </div>
                                <div className="drv-col drv-col-right">
                                    <div className="drv-panel">
                                        <div className="drv-tabs">
                                            <button className={'drv-tab' + (rightTab === 'ai' ? ' is-active' : '')} onClick={() => setRightTab('ai')}>AI Review <b>{review.findings && review.findings.length ? '(' + review.findings.length + ')' : ''}</b></button>
                                            <button className={'drv-tab' + (rightTab === 'comments' ? ' is-active' : '')} onClick={() => setRightTab('comments')}>Komentar <b>({comments.length})</b></button>
                                            <button className={'drv-tab' + (rightTab === 'playbook' ? ' is-active' : '')} onClick={() => setRightTab('playbook')}>Playbook</button>
                                        </div>
                                        {rightTab === 'ai' && (
                                            <DrvAIReviewPanel
                                                review={review} busy={busy} onRunAnalysis={runAnalysis} activeFindingId={activeFindingId}
                                                onViewInDocument={viewFinding} onDecide={decideFinding} onApply={applyFinding}
                                                onAddComment={addFindingComment} onVerifySource={verifySource} onEditRevision={editRevision}
                                            />
                                        )}
                                        {rightTab === 'comments' && (
                                            <DrvCommentsPanel
                                                comments={comments} clauses={viewerDoc ? viewerDoc.clauses : []} reviewerName={reviewerName} setReviewerName={setReviewerName}
                                                onSubmit={addComment} draft={commentDraft} setDraft={setCommentDraft} onResolve={resolveComment} busy={commentsLoading}
                                            />
                                        )}
                                        {rightTab === 'playbook' && (
                                            <DrvPlaybookPanel playbook={review.playbook || DRV_DEFAULT_PLAYBOOK} onSaveRule={saveRule} onDeleteRule={deleteRule} onReset={resetPlaybook} />
                                        )}
                                    </div>
                                    <div className="drv-panel" style={{ marginTop: 10 }}>
                                        <div className="drv-panel-body" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                                            <span style={{ fontSize: 10.5, color: '#7A8CA3' }}>{openFindings} temuan belum diputuskan</span>
                                            <button className="drv-btn drv-btn-sm" style={{ marginLeft: 'auto' }} onClick={() => setShowReport(true)}>Laporan</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </React.Fragment>
                    )}

                    {tab === 'summary' && <DrvSummaryView review={review} onSaveNotes={saveNotes} onApprove={approve} onOpenReport={() => setShowReport(true)} busy={busy} />}
                    {tab === 'risk' && <DrvRiskView review={review} onViewInDocument={(f) => { viewFinding(f); setTab('workspace'); }} />}
                    {tab === 'versions' && <DrvVersionsView review={review} onDecideRevision={decideRevision} onExportRevised={exportRevised} busy={busy} />}
                    {tab === 'activity' && <DrvActivityView review={review} />}

                    {showNew && <DrvNewReviewModal onClose={() => setShowNew(false)} onCreate={createReview} busy={busy} error={newError} />}
                    {showReport && <DrvReportModal review={review} comments={comments} onClose={() => setShowReport(false)} />}
                    {toast && <div className="drv-toast" data-tone={toast.tone}>{toast.message}</div>}
                </div>
            );
        }

        // DocumentTranslateCard Component - Bilingual Translation
        function DocumentTranslateCard({ db, userId, activeSessionId, setActiveSessionId, sessions, onDeleteSession }) {
            const [file, setFile] = useState(null);
            const [fileName, setFileName] = useState('');
            const [translationDirection, setTranslationDirection] = useState('id-to-en');
            const [translationResult, setTranslationResult] = useState('');
            const [loading, setLoading] = useState(false);
            const [error, setError] = useState('');
            const [loadingMessage, setLoadingMessage] = useState('');
            const [isMobileHistoryOpen, setIsMobileHistoryOpen] = useState(false);
            const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';

            const collectionRef = useMemo(() => {
                if (!db || !userId) return null;
                return db.collection('artifacts').doc(appId).collection('users').doc(userId).collection('documentTranslations');
            }, [db, userId, appId]);

            const handleNewTranslation = useCallback(() => {
                setFile(null); setFileName(''); setTranslationDirection('id-to-en');
                setTranslationResult(''); setError('');
            }, []);

            useEffect(() => {
                if (activeSessionId) {
                    if (!collectionRef) return;
                    collectionRef.doc(activeSessionId).get().then(doc => {
                        if (doc.exists) {
                            const data = doc.data();
                            setTranslationDirection(data.translationDirection || 'id-to-en');
                            setTranslationResult(data.translationResult || "");
                            setFileName(data.fileName || "");
                            setFile(null); setError('');
                        }
                    }).catch(console.error);
                } else {
                    handleNewTranslation();
                }
            }, [activeSessionId, collectionRef, handleNewTranslation]);

            const handleFileChange = (e) => {
                const selectedFile = e.target.files[0];
                if (selectedFile && ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(selectedFile.type)) {
                    setFile(selectedFile); setFileName(selectedFile.name); setError('');
                } else {
                    setError('Tipe file tidak valid. Harap unggah .docx atau .pdf.');
                    setFile(null); setFileName('');
                }
            };

            const extractText = async (fileToProcess) => {
                if (fileToProcess.type === 'application/pdf') return extractTextFromPdf(fileToProcess);
                return new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onload = async (event) => {
                        try {
                            const { value } = await window.mammoth.extractRawText({ arrayBuffer: event.target.result }); resolve(value);
                        } catch (err) { reject('Gagal ekstrak teks dari DOCX: ' + (err.message || err)); }
                    };
                    reader.onerror = () => reject('Gagal membaca file.'); reader.readAsArrayBuffer(fileToProcess);
                });
            };

            const handleTranslate = async () => {
                if (!file || !collectionRef) { setError('Harap unggah dokumen.'); return; }
                setLoading(true); setTranslationResult(''); setError('');
                try {
                    setLoadingMessage('Mengekstrak teks...');
                    const documentText = await extractText(file);
                    if (!documentText?.trim()) throw new Error('Dokumen kosong atau tidak dapat dibaca.');

                    setLoadingMessage('AI sedang menerjemahkan...');
                    
                    const translateSystemPrompt = `You are a professional legal document translator specializing in Indonesian and English legal terminology.

TASK: Translate the provided legal document while preserving its structure, legal terminology, and formal tone.

OUTPUT FORMAT - BILINGUAL TABLE (Side-by-Side):
Create a bilingual translation in table format with two columns:
- Left column (ENGLISH): English translation
- Right column (BAHASA INDONESIA): Indonesian original or translation

CRITICAL REQUIREMENTS:
1. **Preserve Legal Structure**: Maintain all article numbers (PASAL), sub-articles (ayat), paragraphs, and numbering
2. **Legal Terminology**: Use correct legal terminology in both languages
3. **Paragraph Alignment**: Ensure paragraphs are aligned side-by-side at the same level
4. **Formatting**: Use markdown table format for clean bilingual display
5. **No Explanations**: Output ONLY the bilingual table, no conversational text
6. **Section Headers**: Preserve all section headers, titles, and structural elements
7. **Completeness**: Translate the entire document without omissions

TABLE FORMAT EXAMPLE:

| ENGLISH | BAHASA INDONESIA |
|---------|------------------|
| **SERVICES AGREEMENT NO:** | **PERJANJIAN PENYEDIAAN JASA NO:** |
| This Services Agreement (hereinafter referred to as "the Agreement") is made and entered into on xx day, month xx, 20xx, by and between: | Perjanjian Penyediaan Jasa (selanjutnya disebut "Perjanjian") ini dibuat dan ditandatangani pada hari ini xx, tanggal xx bulan xx tahun 20xx, oleh dan antara: |
| **ARTICLE 1: DEFINITIONS** | **PASAL 1: DEFINISI** |
| (1) For purposes of this Agreement, the following terms shall have the meanings set forth below: | (1) Untuk keperluan Perjanjian ini, istilah-istilah berikut memiliki arti sebagaimana ditetapkan di bawah ini: |

Start output directly with the table. DO NOT add conversational framing.`;

                    let userPrompt = '';
                    if (translationDirection === 'id-to-en') {
                        userPrompt = `DIRECTION: Translate from INDONESIAN to ENGLISH

DOCUMENT TO TRANSLATE:
${documentText}

Create bilingual table with:
- Left column: English translation
- Right column: Indonesian original

Maintain legal structure and terminology.`;
                    } else {
                        userPrompt = `DIRECTION: Translate from ENGLISH to INDONESIAN

DOCUMENT TO TRANSLATE:
${documentText}

Create bilingual table with:
- Left column: English original
- Right column: Indonesian translation

Maintain legal structure and terminology.`;
                    }

                    const res = await callAI(userPrompt, translateSystemPrompt);
                    setTranslationResult(res);

                    const sessionData = {
                        translationDirection, fileName: file.name, translationResult: res,
                        title: `${file.name} (${translationDirection === 'id-to-en' ? 'ID→EN' : 'EN→ID'})`,
                        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                    };

                    if (activeSessionId) {
                        await collectionRef.doc(activeSessionId).update(sessionData);
                    } else {
                        const newDocRef = await collectionRef.add({ ...sessionData, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
                        setActiveSessionId(newDocRef.id);
                    }
                } catch (err) { setError(`Gagal memproses dokumen: ${err.message}`); } finally { setLoading(false); setLoadingMessage(''); }
            };

            return (
                <React.Fragment>
                    <MobileHistoryDropdown
                        isOpen={isMobileHistoryOpen}
                        onClose={() => setIsMobileHistoryOpen(false)}
                        sessions={sessions}
                        onSessionSelect={setActiveSessionId}
                        onDeleteSession={onDeleteSession}
                        onNewSession={() => setActiveSessionId(null)}
                        title="Riwayat Translate Dokumen"
                    />
                    <Card className="h-full">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div className="hidden md:block">
                                <GradientTitle>🌐 Translate Dokumen Legal (Powered by AI) - Format Bilingual</GradientTitle>
                                <CardDescription>Terjemahkan dokumen legal Anda dengan format bilingual (Indonesia-English) side-by-side yang rapih.</CardDescription>
                            </div>
                            <div className="flex items-center justify-between w-full md:hidden">
                                <button onClick={() => setIsMobileHistoryOpen(true)} className="p-1 text-[var(--color-text-secondary)]">
                                    <MenuIcon className="w-6 h-6" />
                                </button>
                                <CardTitle>Translate Dokumen</CardTitle>
                                <div className="w-8" />
                            </div>
                        </CardHeader>
                        <CardContent className="grid gap-6">
                            <div className="grid md:grid-cols-2 gap-6 items-start">
                                <div className="grid gap-2">
                                    <Label htmlFor="file-upload-translate">📄 Unggah Dokumen (.docx, .pdf)</Label>
                                    <Input id="file-upload-translate" type="file" onChange={handleFileChange} accept=".pdf,.docx" className="pt-2" />
                                    {fileName && <p className="text-xs text-slate-500 mt-1">Terpilih: {fileName}</p>}
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="translationDirection">🔄 Arah Terjemahan</Label>
                                    <Select id="translationDirection" value={translationDirection} onValueChange={setTranslationDirection}>
                                        <SelectItem value="id-to-en">Indonesia → English</SelectItem>
                                        <SelectItem value="en-to-id">English → Indonesia</SelectItem>
                                    </Select>
                                </div>
                            </div>
                            
                            <div className="p-4 rounded-lg border border-blue-500/30 bg-blue-500/10">
                                <h4 className="font-semibold text-blue-300 mb-2">📋 Output Format:</h4>
                                <ul className="text-sm text-slate-300 space-y-1">
                                    <li>• Format 2 kolom (side-by-side)</li>
                                    <li>• Kolom kiri: Bahasa Inggris</li>
                                    <li>• Kolom kanan: Bahasa Indonesia</li>
                                    <li>• Paragraf sejajar dan rapih</li>
                                    <li>• Preserve struktur legal (Pasal, Ayat, numbering)</li>
                                </ul>
                            </div>
                            
                            <Button onClick={handleTranslate} disabled={loading || !file} className="w-full md:w-auto md:self-start">
                                {loading ? <RefreshCwIcon className="w-4 h-4 mr-2 animate-spin" /> : <LanguagesIcon className="w-4 h-4 mr-2" />}
                                {loading ? loadingMessage : 'Mulai Translate'}
                            </Button>
                            
                            {error && <p className="text-sm text-red-600 p-3 bg-red-500/10 rounded-md">{error}</p>}
                            
                            {(loading || translationResult) && (
                                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-input-background)] p-4 mt-4 shadow-inner">
                                    {loading ? <div className="text-sm text-slate-500 animate-pulse">Menerjemahkan...</div> : (
                                        <div>
                                            <div className="flex items-center justify-between mb-2">
                                                <h3 className="text-md font-semibold text-[var(--color-text-primary)]">Hasil Terjemahan Bilingual</h3>
                                                <div className="flex items-center gap-2">
                                                    <Button variant="secondary" size="sm" onClick={() => downloadAsDocx(translationResult, `Translation_${fileName.replace(/\.[^/.]+$/, "")}`)} title="Unduh sebagai Word (.docx)" className="!px-2">
                                                        <DownloadIcon className="w-4 h-4 mr-1.5" />
                                                        Word
                                                    </Button>
                                                    <CopyButton textToCopy={translationResult} />
                                                </div>
                                            </div>
                                            <div className="chat-output font-sans text-sm p-4 bg-[var(--color-container-background)] rounded-md border border-[var(--color-border)] max-h-[600px] overflow-y-auto" dangerouslySetInnerHTML={{ __html: formatMessage(translationResult) }} />
                                        </div>
                                    )}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </React.Fragment>
            );
        }

        const PdfPreview = ({ fileUrl }) => {
            const canvasContainerRef = useRef(null);
            useEffect(() => {
                let isMounted = true;
                const renderPdf = async () => {
                    const container = canvasContainerRef.current;
                    if (!fileUrl || !container) return;
                    container.innerHTML = '';
                    try {
                        window.pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js`;
                        const pdf = await window.pdfjsLib.getDocument(fileUrl).promise;
                        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
                            if (!isMounted) return;
                            const page = await pdf.getPage(pageNum);
                            const viewport = page.getViewport({ scale: 1.5 });
                            const canvas = document.createElement('canvas');
                            canvas.className = 'mb-4 max-w-full h-auto';
                            const context = canvas.getContext('2d');
                            canvas.height = viewport.height;
                            canvas.width = viewport.width;
                            await page.render({ canvasContext: context, viewport: viewport }).promise;
                            if (isMounted && canvasContainerRef.current) {
                                canvasContainerRef.current.appendChild(canvas);
                            }
                        }
                    } catch (error) {
                        console.error('Error rendering PDF:', error);
                        if (isMounted && canvasContainerRef.current) {
                            canvasContainerRef.current.innerHTML = '<p class="text-red-500">Gagal memuat pratinjau PDF.</p>';
                        }
                    }
                };
                renderPdf();
                return () => { isMounted = false; };
            }, [fileUrl]);
            return <div ref={canvasContainerRef}></div>;
        };

        // Rekomendasi klausul per jenis dokumen untuk panel Asisten Drafting.
        const DRAFTING_CLAUSE_LIBRARY = {
            kerjasama: ['Perlindungan Data Pribadi', 'Kerahasiaan (Confidentiality)', 'Keamanan Sistem & Informasi', 'Pembatasan Tanggung Jawab', 'Penyelesaian Sengketa'],
            'jual-beli': ['Serah Terima & Pengalihan Risiko', 'Jaminan Kualitas (Warranty)', 'Pembayaran & Denda Keterlambatan', 'Force Majeure', 'Penyelesaian Sengketa'],
            sewa: ['Jangka Waktu & Perpanjangan', 'Kewajiban Pemeliharaan', 'Jaminan Sewa', 'Pengakhiran Dini', 'Force Majeure'],
            franchise: ['Wilayah & Eksklusivitas', 'Royalti & Biaya', 'Standar Operasional', 'Hak Kekayaan Intelektual', 'Pengakhiran'],
            nda: ['Definisi Informasi Rahasia', 'Pengecualian Kerahasiaan', 'Jangka Waktu Kerahasiaan', 'Pengembalian Informasi', 'Ganti Rugi'],
            addendum: ['Identifikasi Pasal yang Diubah', 'Rujukan Perjanjian Utama', 'Ketentuan Peralihan', 'Pernyataan Perjanjian Tetap Berlaku'],
            'surat-kuasa': ['Ruang Lingkup Kuasa', 'Batas Kewenangan', 'Berakhirnya Kuasa', 'Pernyataan Pemberi Kuasa'],
            default: ['Kerahasiaan', 'Pembatasan Tanggung Jawab', 'Force Majeure', 'Penyelesaian Sengketa']
        };

        function RaraDraftingCard({ db, userId, activeSessionId, setActiveSessionId, setActiveTab, setInitialChatData, sessions, onDeleteSession }) {
            const today = new Date().toISOString().split('T')[0];
            const [docCategory, setDocCategory] = useState('perjanjian');
            const [docType, setDocType] = useState('kerjasama');
            const [isiPernyataanList, setIsiPernyataanList] = useState([{ id: Date.now(), value: '' }]);

            const initialAddendumPoint = { id: Date.now(), jenis: 'perubahan', pasal: '', ayat: '', subAyat: '', baru: '', alasan: '' };
            const [addendumPoints, setAddendumPoints] = useState([initialAddendumPoint]);

            const [originalDocFile, setOriginalDocFile] = useState(null);
            const [originalDocText, setOriginalDocText] = useState("");
            const [originalDocPreviewUrl, setOriginalDocPreviewUrl] = useState("");
            const [loading, setLoading] = useState(false);
            const [result, setResult] = useState({ summary: '', draft: '' });
            const [formData, setFormData] = useState({
                // Metadata
                tanggal_dokumen: today,
                
                // Data Para Pihak (TETAP DETAIL)
                pihak1_nama_perusahaan: '',
                pihak1_perwakilan: '',
                pihak1_jabatan: '',
                pihak1_alamat: '',
                pihak1_bentuk_badan: 'PT',
                pihak1_dasar_kewenangan: '',
                pihak1_email: '',
                pihak1_telepon: '',
                
                pihak2_nama_perusahaan: '',
                pihak2_perwakilan: '',
                pihak2_jabatan: '',
                pihak2_alamat: '',
                pihak2_bentuk_badan: 'PT',
                pihak2_dasar_kewenangan: '',
                pihak2_email: '',
                pihak2_telepon: '',
                
                // LATAR BELAKANG - CORE INPUT (textarea utama - user explain everything here)
                latar_belakang: '',
                
                // KONFIGURASI SEDERHANA (NEW - INTELLIGENCE HEAVY MODE)
                model_kerjasama: 'joint-venture', // Options: joint-venture, distribusi, konsultasi, teknologi, operasional, lainnya
                nilai_investasi: '', // Optional number
                bagi_hasil: 'tidak', // Options: ya / tidak
                drafting_mode: 'standard', // Options: standard, high-protection, investor-friendly, operational
                
                // Durasi
                durasi_mulai: today,
                durasi_berakhir: '',
                
                // Addendum-specific fields (tetap ada untuk backward compatibility)
                judul_addendum: '',
                nomor_addendum: '',
            });
            const [error, setError] = useState('');
            const [activeDocTab, setActiveDocTab] = useState('draft');
            const [zoom, setZoom] = useState(100);
            const [showBriefModal, setShowBriefModal] = useState(false);
            const [isAssistantOpen, setIsAssistantOpen] = useState(false);
            const [selectedClauses, setSelectedClauses] = useState([]);
            const [revisionInput, setRevisionInput] = useState('');
            const [isMobileHistoryOpen, setIsMobileHistoryOpen] = useState(false);
            const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';

            const collectionRef = useMemo(() => {
                if (!db || !userId) return null;
                return db.collection('artifacts').doc(appId).collection('users').doc(userId).collection('documentDrafts');
            }, [db, userId, appId]);

            const docOptions = {
                perjanjian: [{ value: 'kerjasama', label: 'Kerjasama Bisnis' }, { value: 'jual-beli', label: 'Jual Beli' }, { value: 'sewa', label: 'Sewa Menyewa' }, { value: 'franchise', label: 'Franchise' }, { value: 'nda', label: 'NDA' }, { value: 'addendum', label: 'Addendum Perjanjian' }],
                pernyataan: [{ value: 'pakta-integritas', label: 'Pakta Integritas' }, { value: 'surat-kuasa', label: 'Surat Kuasa' }, { value: 'surat-pernyataan', label: 'Surat Pernyataan' }]
            };

            const docLabel = (docOptions[docCategory].find(o => o.value === docType) || {}).label || docType;
            const modeLabel = ({ 'standard': 'Standard Commercial', 'high-protection': 'High Protection', 'investor-friendly': 'Investor Friendly', 'operational': 'Operational Partnership' })[formData.drafting_mode] || 'Standard Commercial';
            const draftWords = useMemo(() => (result.draft || '').trim() ? (result.draft.trim().split(/\s+/).length) : 0, [result.draft]);
            const draftPages = Math.max(1, Math.ceil(draftWords / 450));
            const draftStructure = useMemo(() => (result.draft || '').split('\n').map(l => l.trim().replace(/^[*#>_\s]+/, '').replace(/[*_\s]+$/, '').trim()).filter(l => /^(PASAL|BAB)\s+[0-9IVXLC]+/i.test(l)).slice(0, 60), [result.draft]);
            const clauses = DRAFTING_CLAUSE_LIBRARY[docType] || DRAFTING_CLAUSE_LIBRARY.default;
            const relatedTemplates = [
                { type: 'kerjasama', cat: 'perjanjian', label: 'Perjanjian Kerja Sama' },
                { type: 'nda', cat: 'perjanjian', label: 'Perjanjian Kerahasiaan (NDA)' },
                { type: 'jual-beli', cat: 'perjanjian', label: 'Perjanjian Jual Beli' },
                { type: 'sewa', cat: 'perjanjian', label: 'Perjanjian Sewa Menyewa' },
                { type: 'addendum', cat: 'perjanjian', label: 'Addendum Perjanjian' },
                { type: 'franchise', cat: 'perjanjian', label: 'Perjanjian Franchise' },
                { type: 'surat-kuasa', cat: 'pernyataan', label: 'Surat Kuasa' }
            ].filter(t => t.type !== docType).slice(0, 4);
            const toggleClause = (c) => setSelectedClauses(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]);
            const suggestions = [];
            if (!formData.latar_belakang) suggestions.push('Tambahkan latar belakang dan konteks kerja sama agar klausul lebih presisi.');
            if (!formData.pihak1_alamat || !formData.pihak2_alamat) suggestions.push('Lengkapi alamat para pihak untuk bagian domisili hukum.');
            if (!formData.durasi_berakhir) suggestions.push('Tetapkan tanggal berakhir atau mekanisme perpanjangan perjanjian.');
            if (!selectedClauses.includes('Perlindungan Data Pribadi')) suggestions.push('Pertimbangkan klausul perlindungan data pribadi sesuai UU No. 27 Tahun 2022.');
            if (!suggestions.length) suggestions.push('Brief sudah lengkap. Anda bisa langsung menyusun draf.');

            useEffect(() => {
                setSelectedClauses((DRAFTING_CLAUSE_LIBRARY[docType] || DRAFTING_CLAUSE_LIBRARY.default).slice(0, 3));
            }, [docType]);

            const resetForm = useCallback(() => {
                setFormData({
                    // Metadata
                    tanggal_dokumen: today,
                    
                    // Data Para Pihak
                    pihak1_nama_perusahaan: '',
                    pihak1_perwakilan: '',
                    pihak1_jabatan: '',
                    pihak1_alamat: '',
                    pihak1_bentuk_badan: 'PT',
                    pihak1_dasar_kewenangan: '',
                    pihak1_email: '',
                    pihak1_telepon: '',
                    
                    pihak2_nama_perusahaan: '',
                    pihak2_perwakilan: '',
                    pihak2_jabatan: '',
                    pihak2_alamat: '',
                    pihak2_bentuk_badan: 'PT',
                    pihak2_dasar_kewenangan: '',
                    pihak2_email: '',
                    pihak2_telepon: '',
                    
                    // Latar Belakang
                    latar_belakang: '',
                    
                    // Konfigurasi Sederhana
                    model_kerjasama: 'joint-venture',
                    nilai_investasi: '',
                    bagi_hasil: 'tidak',
                    drafting_mode: 'standard',
                    
                    // Durasi
                    durasi_mulai: today,
                    durasi_berakhir: '',
                    
                    // Addendum
                    judul_addendum: '',
                    nomor_addendum: '',
                });
                setIsiPernyataanList([{ id: Date.now(), value: '' }]);
                setAddendumPoints([initialAddendumPoint]);
                setOriginalDocFile(null); setOriginalDocText("");
                if (originalDocPreviewUrl) URL.revokeObjectURL(originalDocPreviewUrl);
                setOriginalDocPreviewUrl(""); setResult({ summary: '', draft: '' }); setError('');
            }, [today, originalDocPreviewUrl]);

            useEffect(() => {
                if (activeSessionId) {
                    if (!collectionRef) return;
                    collectionRef.doc(activeSessionId).get().then(doc => {
                        if (doc.exists) {
                            const data = doc.data();
                            setDocCategory(data.docCategory || 'perjanjian');
                            setDocType(data.docType || 'mou');
                            setFormData(data.formData || { tanggal_dokumen: today });
                            setIsiPernyataanList(data.isiPernyataanList || [{ id: Date.now(), value: '' }]);
                            setAddendumPoints(data.addendumPoints || [initialAddendumPoint]);
                            setResult(data.result || { summary: '', draft: '' });
                            setOriginalDocText(data.originalDocText || "");
                            setOriginalDocFile(null); setOriginalDocPreviewUrl("");
                        }
                    }).catch(console.error);
                } else {
                    resetForm();
                }
            }, [activeSessionId, collectionRef, resetForm, today]);

            useEffect(() => { if (!activeSessionId) resetForm(); }, [docType, docCategory, activeSessionId, resetForm]);

            const handleCategoryChange = (newCategory) => { setDocCategory(newCategory); setDocType(docOptions[newCategory][0].value); };
            const handleFormChange = (e) => setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
            const handleListChange = useCallback((setter) => (id, value) => setter(prev => prev.map(item => item.id === id ? { ...item, value } : item)), []);
            const addListItem = useCallback((setter) => () => setter(prev => [...prev, { id: Date.now(), value: '' }]), []);
            const removeListItem = useCallback((setter) => (id) => setter(prev => prev.filter(item => item.id !== id)), []);
            const handleAddendumPointChange = useCallback((id, field, value) => { setAddendumPoints(prev => prev.map(item => item.id === id ? { ...item, [field]: value } : item)); }, []);
            const addAddendumPoint = useCallback(() => setAddendumPoints(prev => [...prev, { ...initialAddendumPoint, id: Date.now() }]), []);
            const removeAddendumPoint = useCallback((id) => setAddendumPoints(prev => prev.filter(item => item.id !== id)), []);

            const handleOriginalDocChange = async (e) => {
                if (originalDocPreviewUrl) URL.revokeObjectURL(originalDocPreviewUrl);
                setOriginalDocPreviewUrl(""); const file = e.target.files[0];
                if (file && file.type === 'application/pdf') {
                    setOriginalDocFile(file); setError('');
                    const previewUrl = URL.createObjectURL(file); setOriginalDocPreviewUrl(previewUrl); setLoading(true);
                    try { const text = await extractTextFromPdf(file); setOriginalDocText(text); }
                    catch (err) { setError('Gagal mengekstrak teks dari PDF.'); URL.revokeObjectURL(originalDocPreviewUrl); setOriginalDocPreviewUrl(""); }
                    finally { setLoading(false); }
                } else { setOriginalDocFile(null); setOriginalDocText(""); setError('Harap unggah file PDF.'); }
            };

            // REVISED: Now using the Global downloadAsDocx helper
            const handleLocalDownload = () => {
                const filename = formData.judul_addendum || `${docType.toUpperCase()}_${formData.pihak1_nama_perusahaan || 'Draft'}.docx`;
                downloadAsDocx(result.draft, filename);
            };

            const onGenerate = async () => {
                if (!collectionRef) return; setShowBriefModal(false); setActiveDocTab('draft'); setLoading(true); setResult({ summary: '', draft: '' });
                let userPrompt = '';
                const korespondensi = {
                    pihak1: {
                        nama: formData.pihak1_perwakilan || '(tidak diisi)',
                        alamat: formData.pihak1_alamat || '(tidak diisi)',
                        telp: formData.pihak1_telepon || '(tidak diisi)',
                        email: formData.pihak1_email || '(tidak diisi)'
                    },
                    pihak2: {
                        nama: formData.pihak2_perwakilan || '(tidak diisi)',
                        alamat: formData.pihak2_alamat || '(tidak diisi)',
                        telp: formData.pihak2_telepon || '(tidak diisi)',
                        email: formData.pihak2_email || '(tidak diisi)'
                    }
                };

                // FIX: Changed 'undefined' to 'null' for non-pernyataan doc types to prevent Firestore error.
                let finalFormData = { ...formData, isi_pernyataan: docType.includes('pernyataan') ? isiPernyataanList.map(item => item.value).filter(Boolean) : null };


                if (docType === 'addendum') {
                    if (!originalDocText) { setError('Harap unggah dan tunggu proses ekstrak dokumen utama selesai.'); setLoading(false); return; }
                    const filledAddendumPoints = addendumPoints.map(p => ({ ...p, pasal: `Pasal ${p.pasal}` + (p.ayat ? ` Ayat (${p.ayat})` : '') + (p.subAyat ? `.${p.subAyat}` : '') }));
                    userPrompt = `Generate a complete, professional ADDENDUM to an existing legal document.

CRITICAL REQUIREMENTS:
- Start DIRECTLY with the addendum title (DO NOT write "Berikut adalah draft..." or any conversational phrases)
- Use formal Indonesian legal drafting language (corporate law firm quality)
- For each amendment point, you MUST find the referenced article/clause in the ORIGINAL DOCUMENT below
- Apply changes based on the amendment type and new clause content
- Ensure the addendum properly references back to the original agreement
- Every PASAL in the addendum must contain MINIMUM 3 substantive paragraphs

ADDENDUM INFORMATION:
- Title: ${formData.judul_addendum || '(not specified)'}
- Number: ${formData.nomor_addendum || '(not specified)'}
- Date: ${formData.tanggal_dokumen}

CORRESPONDENCE INSTRUCTION:
If the correspondence data below is filled, you MUST create a new article titled "PASAL X - KORESPONDENSI" (replace X with appropriate number) BEFORE the closing section, containing contact details for both parties and provisions for official communication.

Correspondence Data:
${JSON.stringify(korespondensi, null, 2)}

ORIGINAL DOCUMENT TEXT:
${originalDocText}

AMENDMENT POINTS:
${JSON.stringify(filledAddendumPoints, null, 2)}

ADDITIONAL INSTRUCTIONS:
- Do not expect user to provide the old clause text - YOU must extract it from the original document
- Ensure proper formatting and numbering of articles
- Maintain consistency with the original agreement's structure and language

After the complete addendum document, add separator "---RINGKASAN---" followed by a brief narrative summary of the changes made.`;
                } else {
                    const korespondensiFilled = formData.pihak1_koresponden_nama || formData.pihak2_koresponden_nama;
                    const korespondensiInstruction = korespondensiFilled ? `2. PENTING: WAJIB buat pasal baru berjudul "PASAL X - KORESPONDENSI" (ganti X dengan nomor urut yang benar) dan letakkan SEBELUM bagian penutup. Pasal ini harus berisi detail kontak (nama, alamat, telp, email) untuk kedua belah pihak serta ketentuan pengiriman pemberitahuan resmi.` : ``;

                    // REVISED: Termination Clause Instructions based on 6 points
                    let terminasiInstruction = '';
                    if (docType === 'kerjasama') {
                        const hasTerminationClause = finalFormData.terminasi_kesepakatan || finalFormData.terminasi_wanprestasi || finalFormData.terminasi_force_majeure || finalFormData.terminasi_kepailitan || finalFormData.terminasi_ketentuan_umum || finalFormData.terminasi_pengesampingan_1266 || finalFormData.durasi_terminasi_lainnya;

                        if (hasTerminationClause) {
                            terminasiInstruction += "\n--- INSTRUKSI WAJIB KLAUSUL TERMINASI ---\n";
                            terminasiInstruction += "Buat satu Pasal berjudul 'PENGAKHIRAN PERJANJIAN'. Masukkan sub-pasal berikut HANYA JIKA dicentang (true) dalam data. Gunakan teks yang diberikan secara verbatim (kata demi kata), termasuk penomoran (a, b, c, ...). Masukkan [●] jika ada dalam teks.\n";

                            if (finalFormData.terminasi_kesepakatan) {
                                terminasiInstruction += `
                                **Teks untuk 'terminasi_kesepakatan' (urutan 1):**
                                "a. Pengakhiran Berdasarkan Kesepakatan Bersama
                                Para Pihak dapat mengakhiri Perjanjian ini lebih awal melalui persetujuan tertulis. Sebelum pengakhiran berlaku efektif, Para Pihak wajib menyelesaikan seluruh hak dan kewajiban yang telah timbul, termasuk penyelesaian pembayaran, penyerahan hasil pekerjaan atau layanan, serta administrasi lainnya. Hasil kerja atau layanan yang telah diberikan akan terdokumentasi dalam berita acara atau catatan serah terima lainnya yang disepakati Para Pihak."
                                \n`;
                            }
                            if (finalFormData.terminasi_wanprestasi) {
                                terminasiInstruction += `
                                **Teks untuk 'terminasi_wanprestasi' (urutan 2):**
                                "b. Pengakhiran Karena Pelanggaran (Wanprestasi)
                                Apabila salah satu Pihak melakukan pelanggaran terhadap kewajiban penting dalam Perjanjian ini, Pihak lainnya berhak memberikan pemberitahuan tertulis untuk memperbaiki pelanggaran tersebut dalam jangka waktu [●] hari kalender sejak diterimanya pemberitahuan (grace period). Jika pelanggaran tidak diperbaiki dalam jangka waktu tersebut, Pihak yang dirugikan berhak mengakhiri Perjanjian secara sepihak dengan pemberitahuan tertulis.
                                Kewajiban para pihak akan diselesaikan secara proporsional berdasarkan pelaksanaan yang telah diterima dan disetujui.
                                Para Pihak tidak dianggap melakukan wanprestasi jika keterlambatan atau kegagalan melaksanakan kewajiban disebabkan oleh alasan yang sah dan dapat dibuktikan secara hukum."
                                \n`;
                            }
                            if (finalFormData.terminasi_force_majeure) {
                                terminasiInstruction += `
                                **Teks untuk 'terminasi_force_majeure' (urutan 3):**
                                "c. Pengakhiran Karena Keadaan Kahar (Force Majeure)
                                Jika terjadi force majeure yang menghalangi pelaksanaan kewajiban secara berkelanjutan dan tidak dapat diatasi dalam jangka waktu [●] hari kalender, Para Pihak dapat mengakhiri Perjanjian ini melalui pemberitahuan tertulis. Dalam hal ini, masing-masing Pihak dibebaskan dari kewajiban ganti rugi sepanjang dapat membuktikan bahwa kejadian tersebut berada di luar kendalinya. Penyelesaian administratif dan keuangan dilakukan secara proporsional atas hak dan kewajiban yang telah timbul sebelum terjadinya force majeure."
                                \n`;
                            }
                            if (finalFormData.terminasi_kepailitan) {
                                terminasiInstruction += `
                                **Teks untuk 'terminasi_kepailitan' (urutan 4):**
                                "d. Pengakhiran Karena Kondisi Hukum atau Kepailitan
                                Perjanjian ini dapat diakhiri oleh salah satu Pihak apabila Pihak lainnya dinyatakan pailit, berada dalam proses penundaan kewajiban pembayaran utang (PKPU), atau kehilangan legalitas untuk menjalankan kegiatan usahanya. Pengakhiran berlaku setelah pemberitahuan tertulis dikirimkan dalam jangka waktu [●] hari kalender, tanpa dikenakan penalti, kecuali ditentukan lain dalam Perjanjian.
                                Hak dan kewajiban yang telah ada sebelum terjadinya kondisi tersebut tetap wajib diselesaikan sesuai kesepakatan Para Pihak."
                                \n`;
                            }
                            // Check for point 5
                            if (finalFormData.terminasi_ketentuan_umum) {
                                terminasiInstruction += `
                                **Teks untuk 'terminasi_ketentuan_umum' (urutan 5):**
                                "e. Ketentuan Umum Pengakhiran
                                Pengakhiran Perjanjian tidak menghapuskan hak dan kewajiban Para Pihak yang telah timbul sebelum tanggal pengakhiran.
                                Semua dokumen, informasi, dan/atau hasil pekerjaan yang telah diberikan tetap menjadi milik Pihak yang berhak sesuai dengan ketentuan Perjanjian."
                                \n`;
                            }
                            // Check for point 6
                            if (finalFormData.terminasi_pengesampingan_1266) {
                                terminasiInstruction += `
                                **Teks untuk 'terminasi_pengesampingan_1266' (urutan 6):**
                                "f. Para Pihak sepakat untuk mengesampingkan berlakunya ketentuan Pasal 1266 dan Pasal 1267 Kitab Undang-Undang Hukum Perdata, sehingga pengakhiran Perjanjian tidak memerlukan penetapan pengadilan."
                                \n`;
                            }

                            if (finalFormData.durasi_terminasi_lainnya) {
                                terminasiInstruction += `
                                 **Teks untuk 'durasi_terminasi_lainnya' (urutan terakhir):**
                                 "g. [MASUKKAN KONDISI SESUAI INPUT PENGGUNA: ${finalFormData.durasi_terminasi_lainnya}]"
                                 \n`;
                            }

                            terminasiInstruction += "PASTIKAN urutan penomoran (a, b, c, dst.) sudah benar di draf akhir sesuai dengan klausul yang dimasukkan.\n";
                        }
                    }

                    // BUILD DRAFTING MODE INSTRUCTION
                    let draftingModeInstruction = '';
                    const mode = finalFormData.drafting_mode || 'standard';
                    
                    if (mode === 'high-protection') {
                        draftingModeInstruction = `\n--- DRAFTING MODE: HIGH PROTECTION ---
Apply HIGH PROTECTION drafting style:
- Strengthen limitation of liability clauses (add caps, exclusions, indemnification)
- Expand default and remedy provisions (detailed breach definitions, cure periods, termination rights)
- Add comprehensive representations and warranties
- Include audit rights and inspection provisions
- Add detailed reporting obligations
- Strengthen dispute resolution (mandatory arbitration clauses, cost allocation)
- Use 4-5 ayat per article instead of minimum 3
- Add protective language throughout ("to the maximum extent permitted by law", "without limitation", etc.)\n`;
                    } else if (mode === 'investor-friendly') {
                        draftingModeInstruction = `\n--- DRAFTING MODE: INVESTOR FRIENDLY ---
Apply INVESTOR FRIENDLY drafting style:
- Prioritize capital protection (security interests, guarantees, collateral)
- Insert quarterly financial reporting obligations
- Insert comprehensive audit rights (books, records, facilities inspection)
- Insert clear exit mechanism and liquidity provisions (buyback rights, drag-along, tag-along)
- Strengthen breach consequences (acceleration clauses, default interest, penalties)
- Add veto rights on major decisions (new debt, asset sales, related party transactions)
- Include information rights (monthly updates, annual budgets, material events notification)
- Use 4-5 ayat per article instead of minimum 3\n`;
                    } else if (mode === 'operational') {
                        draftingModeInstruction = `\n--- DRAFTING MODE: OPERATIONAL PARTNERSHIP ---
Apply OPERATIONAL PARTNERSHIP drafting style:
- Emphasize clear division of roles and responsibilities (use detailed role matrices)
- Insert detailed performance obligations and KPIs (measurable targets, timelines, deliverables)
- Build operational coordination mechanism (joint steering committee, escalation procedures, meeting frequency)
- Add project management and governance structure (decision-making authority, approval thresholds)
- Insert change management procedures (change requests, impact assessment, approval process)
- Add service level requirements if applicable (response times, quality standards, penalties for non-performance)
- Focus on day-to-day execution clarity (workflows, communication protocols, tools)
- Use 4 ayat per article to accommodate operational details\n`;
                    } else {
                        // standard mode - no special instruction, system prompt handles it
                        draftingModeInstruction = '';
                    }

                    // Build user prompt based on document type
                    const documentType = formData.document_type || 'perjanjian'; // Default to perjanjian
                    
                    if (documentType === 'mou') {
                        // MOU-specific user prompt
                        console.log('✅ Using MOU User Prompt');
                        userPrompt = `Generate a complete MEMORANDUM OF UNDERSTANDING (MOU) document.

CRITICAL REQUIREMENTS FOR MOU:
- Start DIRECTLY with title: "MEMORANDUM OF UNDERSTANDING TENTANG PENJAJAKAN RENCANA KERJA SAMA"
- Opening with parties information and date
- EXACTLY 10 PASAL structure (DO NOT add more):
  1. PASAL 1: Latar Belakang dan Definisi
  2. PASAL 2: Maksud dan Tujuan
  3. PASAL 3: Ruang Lingkup Penjajakan
  4. PASAL 4: Biaya dan Tanggung Jawab
  5. PASAL 5: Sifat Tidak Mengikat
  6. PASAL 6: Tindak Lanjut dan Perjanjian Definitif
  7. PASAL 7: Kerahasiaan (MENGIKAT / BINDING)
  8. PASAL 8: Masa Berlaku
  9. PASAL 9: Penyelesaian Perselisihan (MENGIKAT / BINDING)
  10. PASAL 10: Hukum yang Berlaku dan Penutup
- STOP at PASAL 10 - DO NOT add PASAL 11, 12, or more
- Each PASAL minimum 3 ayat
- Use exploratory language (penjajakan, diskusi, evaluasi awal)
- Clearly mark PASAL 7 and 9 as BINDING
- All other provisions are NON-BINDING
- MOU duration: ${formData.mou_duration || 6} months

After the complete MOU document, add separator "---RINGKASAN---" followed by a brief narrative summary.

USER DATA (JSON):
${JSON.stringify(finalFormData, null, 2)}`;
                    } else {
                        // Perjanjian-specific user prompt (original)
                        console.log('✅ Using PERJANJIAN User Prompt');
                        userPrompt = `Generate a complete, professional Indonesian legal document for: ${docType.toUpperCase()}

CRITICAL REQUIREMENTS:
- Start DIRECTLY with the document title (DO NOT write "Berikut adalah draft..." or any conversational phrases)
- Follow the MANDATORY STRUCTURE from the system prompt (Title → Opening → 12 Articles → Closing → Signature Block)
- Every single PASAL must contain MINIMUM 3 substantive paragraphs
- Use formal Indonesian legal drafting language (corporate law firm quality)
- Expand clauses logically even if user data is minimal
- DO NOT create short or generic clauses

${korespondensiInstruction}

${terminasiInstruction}

${draftingModeInstruction}

After the complete document, add separator "---RINGKASAN---" followed by a brief narrative summary of key points.

USER DATA (JSON):
${JSON.stringify(finalFormData, null, 2)}`;
                    }
                }

                // DEBUG: Log document type for debugging
                const documentType = formData.document_type || 'perjanjian'; // Consistent default
                console.log('🔍 DEBUG - Document Type:', documentType);
                console.log('🔍 DEBUG - formData.document_type:', formData.document_type);
                console.log('🔍 DEBUG - Is MOU?', documentType === 'mou');
                
                // Select system prompt based on document type
                const selectedSystemPrompt = (documentType === 'mou') 
                    ? raraMOUSystemPrompt 
                    : raraDraftingSystemPrompt;
                
                console.log('🔍 DEBUG - Selected Prompt:', documentType === 'mou' ? 'MOU PROMPT ✅' : 'PERJANJIAN PROMPT');

                if (selectedClauses.length) {
                    userPrompt += `\n\nKLAUSUL TAMBAHAN YANG WAJIB DIMUAT (susun sebagai pasal/ayat yang relevan):\n${selectedClauses.map(c => '- ' + c).join('\n')}`;
                }

                const responseText = await callAI(userPrompt, selectedSystemPrompt);
                const parts = responseText.split('---RINGKASAN---');
                const newResult = { draft: parts[0]?.trim() || 'Gagal membuat draf.', summary: parts[1]?.trim() || 'Gagal membuat ringkasan.' };
                setResult(newResult); setLoading(false);
                const title = formData.judul_addendum || `${docType.toUpperCase()} - ${formData.pihak1_nama_perusahaan || 'Baru'}`;
                const sessionData = { docCategory, docType, formData: finalFormData, isiPernyataanList, addendumPoints, result: newResult, originalDocText, title, updatedAt: firebase.firestore.FieldValue.serverTimestamp() };
                try {
                    if (activeSessionId) {
                        await collectionRef.doc(activeSessionId).update(sessionData);
                    } else {
                        const newDocRef = await collectionRef.add({ ...sessionData, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
                        setActiveSessionId(newDocRef.id);
                    }
                } catch (error) { console.error("Error saving draft: ", error); }
            };

            const handleRevise = async (e) => {
                if (e) e.preventDefault();
                const instruction = revisionInput.trim();
                if (!instruction || !result.draft || loading || !collectionRef) return;
                setLoading(true); setError('');
                const documentType = formData.document_type || 'perjanjian';
                const prompt = `REVISI DOKUMEN HUKUM\n\nInstruksi revisi dari pengguna:\n${instruction}\n\nDokumen saat ini:\n${result.draft}\n\nATURAN:\n- Terapkan instruksi pada dokumen di atas.\n- Kembalikan HANYA dokumen lengkap hasil revisi, tanpa sapaan atau penjelasan pembuka.\n- Pertahankan struktur, penomoran pasal, dan gaya bahasa hukum formal.`;
                try {
                    const res = await callAI(prompt, documentType === 'mou' ? raraMOUSystemPrompt : raraDraftingSystemPrompt);
                    const parts = res.split('---RINGKASAN---');
                    const newResult = { draft: parts[0]?.trim() || result.draft, summary: parts[1]?.trim() || result.summary };
                    setResult(newResult); setRevisionInput(''); setActiveDocTab('draft');
                    if (activeSessionId) {
                        await collectionRef.doc(activeSessionId).update({ result: newResult, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
                    }
                } catch (err) {
                    console.error('Error revising draft:', err);
                    setError('Gagal menerapkan revisi. Coba lagi.');
                } finally { setLoading(false); }
            };

            const renderParaPihak = (pihak1 = 'Pihak Pertama', pihak2 = 'Pihak Kedua') => (<div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 rounded-lg border bg-[var(--color-surface)]"><div className="grid gap-2"><Label className="font-semibold">{pihak1}</Label><Input id="pihak1_nama_perusahaan" value={formData.pihak1_nama_perusahaan || ''} onChange={handleFormChange} placeholder="Nama Perusahaan" /><Input id="pihak1_perwakilan" value={formData.pihak1_perwakilan || ''} onChange={handleFormChange} placeholder="Perwakilan Perusahaan" /><Input id="pihak1_jabatan" value={formData.pihak1_jabatan || ''} onChange={handleFormChange} placeholder="Jabatan" /><Textarea id="pihak1_alamat" value={formData.pihak1_alamat || ''} onChange={handleFormChange} placeholder="Alamat" /></div><div className="grid gap-2"><Label className="font-semibold">{pihak2}</Label><Input id="pihak2_nama_perusahaan" value={formData.pihak2_nama_perusahaan || ''} onChange={handleFormChange} placeholder="Nama Perusahaan" /><Input id="pihak2_perwakilan" value={formData.pihak2_perwakilan || ''} onChange={handleFormChange} placeholder="Perwakilan Perusahaan" /><Input id="pihak2_jabatan" value={formData.pihak2_jabatan || ''} onChange={handleFormChange} placeholder="Jabatan" /><Textarea id="pihak2_alamat" value={formData.pihak2_alamat || ''} onChange={handleFormChange} placeholder="Alamat" /></div></div>);

            const renderKorespondensi = () => (<div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 mt-6 rounded-lg border bg-[var(--color-surface)]"><div className="grid gap-2"><Label className="font-semibold">Korespondensi Pihak Pertama (Perusahaan)</Label><Input id="pihak1_koresponden_nama" value={formData.pihak1_koresponden_nama || ''} onChange={handleFormChange} placeholder="Nama PIC Perusahaan" /><Input id="pihak1_koresponden_telp" value={formData.pihak1_koresponden_telp || ''} onChange={handleFormChange} placeholder="No. HP PIC Perusahaan" /><Input id="pihak1_koresponden_email" type="email" value={formData.pihak1_koresponden_email || ''} onChange={handleFormChange} placeholder="Email PIC Perusahaan" /><Textarea id="pihak1_koresponden_alamat" value={formData.pihak1_koresponden_alamat || ''} onChange={handleFormChange} placeholder="Alamat Surat Menyurat (Opsional)" /></div><div className="grid gap-2"><Label className="font-semibold">Korespondensi Pihak Kedua (Pekerja)</Label><Input id="pihak2_koresponden_nama" value={formData.pihak2_koresponden_nama || ''} onChange={handleFormChange} placeholder="Nama PIC Pekerja" /><Input id="pihak2_koresponden_telp" value={formData.pihak2_koresponden_telp || ''} onChange={handleFormChange} placeholder="No. HP PIC Pekerja" /><Input id="pihak2_koresponden_email" type="email" value={formData.pihak2_koresponden_email || ''} onChange={handleFormChange} placeholder="Email PIC Pekerja" /><Textarea id="pihak2_koresponden_alamat" value={formData.pihak2_koresponden_alamat || ''} onChange={handleFormChange} placeholder="Alamat Surat Menyurat (Opsional)" /></div></div>);

            // --- START: Form Kerjasama Bisnis Baru ---
            // --- RARA DRAFTING 2.0: SIMPLIFIED FORM (INTELLIGENCE HEAVY MODE) ---
            function renderKerjasamaBisnisForm() {
                return (
                    <div className="grid gap-6 mt-6">

                        {/* DOCUMENT TYPE SELECTOR - MOU or PERJANJIAN */}
                        <div className="p-6 rounded-lg border border-[var(--color-primary-violet)] bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm">
                            <Label className="font-extrabold text-xl gradient-text mb-4 block">📄 Jenis Dokumen</Label>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        console.log('🟣 PERJANJIAN Button Clicked - Setting document_type to: perjanjian');
                                        setFormData(p => ({ ...p, document_type: 'perjanjian' }));
                                    }}
                                    className={`p-4 rounded-lg border-2 transition-all ${
                                        (formData.document_type || 'perjanjian') === 'perjanjian'
                                            ? 'border-purple-500 bg-purple-500/20 shadow-lg shadow-purple-500/50'
                                            : 'border-gray-600 bg-gray-800/20 hover:border-purple-400'
                                    }`}
                                >
                                    <div className="text-left">
                                        <div className="font-bold text-lg mb-2">📜 Perjanjian Kerjasama</div>
                                        <div className="text-sm text-gray-300">Dokumen lengkap dengan 32 PASAL (PASAL 1-16 + Corporate Backbone 17-32). Binding penuh, komprehensif, siap eksekusi.</div>
                                    </div>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        console.log('🔵 MOU Button Clicked - Setting document_type to: mou');
                                        setFormData(p => ({ ...p, document_type: 'mou' }));
                                    }}
                                    className={`p-4 rounded-lg border-2 transition-all ${
                                        formData.document_type === 'mou'
                                            ? 'border-blue-500 bg-blue-500/20 shadow-lg shadow-blue-500/50'
                                            : 'border-gray-600 bg-gray-800/20 hover:border-blue-400'
                                    }`}
                                >
                                    <div className="text-left">
                                        <div className="font-bold text-lg mb-2">🤝 MOU (Memorandum of Understanding)</div>
                                        <div className="text-sm text-gray-300">Dokumen penjajakan dengan 10 PASAL. Pre-agreement sebelum perjanjian formal. Binding pada pasal kerahasiaan & dispute.</div>
                                    </div>
                                </button>
                            </div>
                        </div>

                        {/* BAGIAN 1: Informasi Para Pihak (TETAP DETAIL) */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]">
                            {/* Pihak 1 */}
                            <div className="grid gap-3">
                                <Label className="font-extrabold text-lg gradient-text">BAGIAN 1: Pihak Pertama</Label>
                                <div className="grid gap-2">
                                    <Label htmlFor="pihak1_nama_perusahaan">Nama Perusahaan / Individu</Label>
                                    <Input id="pihak1_nama_perusahaan" value={formData.pihak1_nama_perusahaan || ''} onChange={handleFormChange} placeholder="Nama Badan Hukum / Perorangan" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="pihak1_bentuk_badan">Bentuk Badan</Label>
                                    <Select id="pihak1_bentuk_badan" value={formData.pihak1_bentuk_badan} onValueChange={(val) => setFormData(p => ({ ...p, pihak1_bentuk_badan: val }))}>
                                        <SelectItem value="PT">PT</SelectItem>
                                        <SelectItem value="CV">CV</SelectItem>
                                        <SelectItem value="Firma">Firma</SelectItem>
                                        <SelectItem value="Perorangan">Perorangan</SelectItem>
                                    </Select>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="pihak1_perwakilan">Nama Perwakilan Sah</Label>
                                    <Input id="pihak1_perwakilan" value={formData.pihak1_perwakilan || ''} onChange={handleFormChange} placeholder="Direktur, Komisaris, Pendiri, dsb" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="pihak1_jabatan">Jabatan</Label>
                                    <Input id="pihak1_jabatan" value={formData.pihak1_jabatan || ''} onChange={handleFormChange} placeholder="Jabatan formal" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="pihak1_dasar_kewenangan">Dasar Kewenangan</Label>
                                    <Input id="pihak1_dasar_kewenangan" value={formData.pihak1_dasar_kewenangan || ''} onChange={handleFormChange} placeholder="Akta, SK, Surat Kuasa" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="pihak1_alamat">Alamat Lengkap</Label>
                                    <Textarea id="pihak1_alamat" value={formData.pihak1_alamat || ''} onChange={handleFormChange} placeholder="Jl. Alamat No. X, Kota, Kode Pos" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="pihak1_email">Email</Label>
                                    <Input id="pihak1_email" type="email" value={formData.pihak1_email || ''} onChange={handleFormChange} placeholder="email@perusahaan.com" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="pihak1_telepon">No. Telepon</Label>
                                    <Input id="pihak1_telepon" value={formData.pihak1_telepon || ''} onChange={handleFormChange} placeholder="Nomor telepon resmi" />
                                </div>
                            </div>
                            {/* Pihak 2 */}
                            <div className="grid gap-3">
                                <Label className="font-extrabold text-lg gradient-text">BAGIAN 1: Pihak Kedua</Label>
                                <div className="grid gap-2">
                                    <Label htmlFor="pihak2_nama_perusahaan">Nama Perusahaan / Individu</Label>
                                    <Input id="pihak2_nama_perusahaan" value={formData.pihak2_nama_perusahaan || ''} onChange={handleFormChange} placeholder="Nama Badan Hukum / Perorangan" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="pihak2_bentuk_badan">Bentuk Badan</Label>
                                    <Select id="pihak2_bentuk_badan" value={formData.pihak2_bentuk_badan} onValueChange={(val) => setFormData(p => ({ ...p, pihak2_bentuk_badan: val }))}>
                                        <SelectItem value="PT">PT</SelectItem>
                                        <SelectItem value="CV">CV</SelectItem>
                                        <SelectItem value="Firma">Firma</SelectItem>
                                        <SelectItem value="Perorangan">Perorangan</SelectItem>
                                    </Select>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="pihak2_perwakilan">Nama Perwakilan Sah</Label>
                                    <Input id="pihak2_perwakilan" value={formData.pihak2_perwakilan || ''} onChange={handleFormChange} placeholder="Direktur, Komisaris, Pendiri, dsb" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="pihak2_jabatan">Jabatan</Label>
                                    <Input id="pihak2_jabatan" value={formData.pihak2_jabatan || ''} onChange={handleFormChange} placeholder="Jabatan formal" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="pihak2_dasar_kewenangan">Dasar Kewenangan</Label>
                                    <Input id="pihak2_dasar_kewenangan" value={formData.pihak2_dasar_kewenangan || ''} onChange={handleFormChange} placeholder="Akta, SK, Surat Kuasa" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="pihak2_alamat">Alamat Lengkap</Label>
                                    <Textarea id="pihak2_alamat" value={formData.pihak2_alamat || ''} onChange={handleFormChange} placeholder="Jl. Alamat No. X, Kota, Kode Pos" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="pihak2_email">Email</Label>
                                    <Input id="pihak2_email" type="email" value={formData.pihak2_email || ''} onChange={handleFormChange} placeholder="email@perusahaan.com" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="pihak2_telepon">No. Telepon</Label>
                                    <Input id="pihak2_telepon" value={formData.pihak2_telepon || ''} onChange={handleFormChange} placeholder="Nomor telepon resmi" />
                                </div>
                            </div>
                        </div>

                        {/* BAGIAN 2: Latar Belakang (CORE INPUT - AI BUILDS EVERYTHING FROM THIS) */}
                        <div className="p-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] grid gap-4">
                            <Label className="font-extrabold text-lg gradient-text">
                                BAGIAN 2: {formData.document_type === 'mou' ? 'Latar Belakang dan Rencana Project' : 'Latar Belakang'}
                            </Label>
                            <p className="text-xs text-[var(--color-text-secondary)] -mt-3">
                                {formData.document_type === 'mou' 
                                    ? '🤝 MOU Mode: Jelaskan latar belakang kerjasama dan RENCANA PROJECT yang akan dijajaki. Sertakan tujuan, timeline estimasi, scope, dan resources yang direncanakan.' 
                                    : '✨ Intelligence Heavy Mode: Jelaskan context, tujuan, objek, scope, hak kewajiban, dan arrangement komersial secara naratif di sini. AI akan membangun struktur hukum lengkap secara otomatis berdasarkan penjelasan Anda.'}
                            </p>
                            <div className="grid gap-2">
                                <Label htmlFor="latar_belakang">
                                    {formData.document_type === 'mou' ? 'Latar Belakang dan Rencana Project' : 'Latar Belakang dan Konteks Kerjasama'}
                                </Label>
                                <Textarea 
                                    id="latar_belakang" 
                                    value={formData.latar_belakang || ''} 
                                    onChange={handleFormChange} 
                                    placeholder={formData.document_type === 'mou' 
                                        ? 'Contoh MOU: Pihak Pertama dan Pihak Kedua bermaksud menjajaki kerja sama pengembangan platform e-commerce untuk UMKM. Rencana project mencakup: (1) Studi kelayakan (3 bulan), (2) Prototype development (4 bulan), (3) Pilot testing (2 bulan). Total estimasi investasi Rp 2 miliar. Pihak Pertama menyediakan teknologi dan tim developer. Pihak Kedua menyediakan market access dan funding. Setelah fase penjajakan, akan disusun perjanjian formal jika layak dilanjutkan.'
                                        : 'Contoh: Pihak Pertama adalah distributor produk elektronik dengan jaringan 50+ toko. Pihak Kedua adalah produsen smartphone. Kerjasama ini bertujuan untuk distribusi eksklusif smartphone merek XYZ di wilayah Jakarta dan Tangerang. Pihak Pertama akan menangani distribusi, marketing, dan after-sales. Pihak Kedua menyediakan produk dengan harga distributor dan dukungan marketing material. Skema pembayaran: DP 30% saat PO, pelunasan 70% saat barang diterima. Target penjualan minimal 500 unit per bulan.'}
                                    rows={formData.document_type === 'mou' ? 10 : 8}
                                />
                            </div>
                            
                            {/* MOU-Specific Field: Jangka Waktu Penjajakan */}
                            {formData.document_type === 'mou' && (
                                <div className="grid gap-2 mt-2 p-3 bg-blue-900/20 rounded border border-blue-500/30">
                                    <Label htmlFor="mou_duration" className="text-blue-300">🕐 Jangka Waktu Penjajakan MOU</Label>
                                    <Select id="mou_duration" value={formData.mou_duration || '6'} onValueChange={(val) => setFormData(p => ({ ...p, mou_duration: val }))}>
                                        <SelectItem value="3">3 Bulan</SelectItem>
                                        <SelectItem value="6">6 Bulan (Standard)</SelectItem>
                                        <SelectItem value="9">9 Bulan</SelectItem>
                                        <SelectItem value="12">12 Bulan</SelectItem>
                                        <SelectItem value="custom">Custom (akan diisi manual)</SelectItem>
                                    </Select>
                                    <p className="text-xs text-gray-400">Masa berlaku MOU untuk penjajakan sebelum perjanjian formal.</p>
                                </div>
                            )}
                        </div>

                        {/* BAGIAN 3: Konfigurasi Kerjasama Sederhana */}
                        <div className="p-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] grid gap-4">
                            <Label className="font-extrabold text-lg gradient-text">BAGIAN 3: Konfigurasi Kerjasama</Label>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="model_kerjasama">Model Kerjasama</Label>
                                    <Select id="model_kerjasama" value={formData.model_kerjasama} onValueChange={(val) => setFormData(p => ({ ...p, model_kerjasama: val }))}>
                                        <SelectItem value="joint-venture">Joint Venture</SelectItem>
                                        <SelectItem value="distribusi">Distribusi</SelectItem>
                                        <SelectItem value="konsultasi">Konsultasi / Jasa</SelectItem>
                                        <SelectItem value="teknologi">Teknologi / Lisensi</SelectItem>
                                        <SelectItem value="operasional">Operasional / Outsourcing</SelectItem>
                                        <SelectItem value="lainnya">Lainnya</SelectItem>
                                    </Select>
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="nilai_investasi">Nilai Proyek / Investasi (Opsional)</Label>
                                    <Input 
                                        id="nilai_investasi" 
                                        type="number" 
                                        value={formData.nilai_investasi || ''} 
                                        onChange={handleFormChange} 
                                        placeholder="Contoh: 1000000000" 
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="bagi_hasil">Apakah Ada Bagi Hasil?</Label>
                                    <Select id="bagi_hasil" value={formData.bagi_hasil} onValueChange={(val) => setFormData(p => ({ ...p, bagi_hasil: val }))}>
                                        <SelectItem value="tidak">Tidak</SelectItem>
                                        <SelectItem value="ya">Ya (Revenue/Profit Sharing)</SelectItem>
                                    </Select>
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="drafting_mode">Drafting Mode</Label>
                                    <Select id="drafting_mode" value={formData.drafting_mode} onValueChange={(val) => setFormData(p => ({ ...p, drafting_mode: val }))}>
                                        <SelectItem value="standard">Standard Commercial</SelectItem>
                                        <SelectItem value="high-protection">High Protection</SelectItem>
                                        <SelectItem value="investor-friendly">Investor Friendly</SelectItem>
                                        <SelectItem value="operational">Operational Partnership</SelectItem>
                                    </Select>
                                    <p className="text-xs text-[var(--color-text-secondary)] mt-1">
                                        {formData.drafting_mode === 'standard' && '⚖️ Balanced risk, standard market terms'}
                                        {formData.drafting_mode === 'high-protection' && '🛡️ Stronger protections, detailed remedies, audit rights'}
                                        {formData.drafting_mode === 'investor-friendly' && '💰 Capital protection, exit mechanism, reporting obligations'}
                                        {formData.drafting_mode === 'operational' && '⚙️ Clear roles, KPIs, coordination mechanism'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* BAGIAN 4: Durasi */}
                        <div className="p-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] grid gap-4">
                            <Label className="font-extrabold text-lg gradient-text">BAGIAN 4: Durasi Perjanjian</Label>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="durasi_mulai">Tanggal Mulai</Label>
                                    <Input id="durasi_mulai" type="date" value={formData.durasi_mulai || today} onChange={handleFormChange} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="durasi_berakhir">Tanggal Berakhir / Perpanjangan</Label>
                                    <Input id="durasi_berakhir" value={formData.durasi_berakhir || ''} onChange={handleFormChange} placeholder="Contoh: 31 Desember 2025 / Dapat diperpanjang" />
                                </div>
                            </div>
                        </div>

                    </div>
                );
            }
            // --- END: RARA DRAFTING 2.0 Simplified Form ---

            function renderForm() {
                if (docType === 'addendum') return (<div className="grid gap-6 mt-6"><div className="grid gap-2"><Label htmlFor="originalDoc" className="font-semibold">1. Unggah Dokumen Utama (PDF)</Label><p className="text-xs text-[var(--color-text-secondary)] -mt-1 mb-2">Unggah perjanjian awal yang akan diubah untuk dianalisis oleh AI.</p><Input id="originalDoc" type="file" accept=".pdf" onChange={handleOriginalDocChange} className="pt-2" /></div><div className="grid grid-cols-1 gap-6 items-start mt-4">{/* <-- MODIFIED: md:grid-cols-2 removed */}
                    <div className="grid gap-4"><Label className="font-semibold">2. Isi Detail Addendum</Label ><div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]"><div className="grid gap-2 sm:col-span-2"><Label htmlFor="judul_addendum">Judul Addendum</Label><Input id="judul_addendum" value={formData.judul_addendum || ''} onChange={handleFormChange} placeholder="Addendum I Perjanjian..." /></div><div className="grid gap-2"><Label htmlFor="nomor_addendum">Nomor Addendum</Label><Input id="nomor_addendum" value={formData.nomor_addendum || ''} onChange={handleFormChange} placeholder="Addendum-01/PKS/2024" /></div><div className="grid gap-2"><Label htmlFor="tanggal_dokumen">Tanggal Pembuatan</Label><Input id="tanggal_dokumen" type="date" value={formData.tanggal_dokumen || today} onChange={handleFormChange} /></div></div><Label className="font-semibold mt-2">3. Isi Poin-poin Perubahan</Label>{addendumPoints.map((point) => (<div key={point.id} className="grid gap-3 p-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] relative">{addendumPoints.length > 1 && (<button onClick={() => removeAddendumPoint(point.id)} className="absolute top-2 right-2 text-slate-400 hover:text-red-600 p-1"><Trash2Icon className="w-4 h-4" /></button>)}<div className="grid gap-2"><Label>Jenis Perubahan</Label><Select value={point.jenis} onValueChange={(val) => handleAddendumPointChange(point.id, 'jenis', val)}><SelectItem value="perubahan">Perubahan Klausul</SelectItem><SelectItem value="penambahan">Penambahan Klausul</SelectItem><SelectItem value="penghapusan">Penghapusan Klausul</SelectItem></Select></div><div className="grid grid-cols-3 gap-2"><div className="grid gap-2"><Label>Pasal</Label><Input placeholder="3" value={point.pasal} onChange={(e) => handleAddendumPointChange(point.id, 'pasal', e.target.value)} /></div><div className="grid gap-2"><Label>Ayat</Label><Input placeholder="(2)" value={point.ayat} onChange={(e) => handleAddendumPointChange(point.id, 'ayat', e.target.value)} /></div><div className="grid gap-2"><Label>Huruf</Label><Input placeholder="a" value={point.huruf} onChange={(e) => handleAddendumPointChange(point.id, 'huruf', e.target.value)} /></div></div><div className="grid gap-2"><Label>Isi Perubahan</Label><Textarea placeholder="Deskripsikan perubahan yang akan dilakukan..." value={point.isi} onChange={(e) => handleAddendumPointChange(point.id, 'isi', e.target.value)} /></div></div>))}<button onClick={addAddendumPoint} className="w-full flex items-center justify-center gap-2 p-3 mt-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-black/40 transition-colors"><PlusIcon className="w-4 h-4" /><span className="text-sm">Tambah Poin Perubahan</span></button></div></div></div>);
                switch (docType) {
                    case 'jual-beli': case 'sewa': case 'franchise': case 'nda': return (<div className="grid gap-6 mt-6">{renderParaPihak()}<div className="grid gap-2"><Label htmlFor="objek_perjanjian">Latar Belakang dan Objek Perjanjian</Label><Textarea id="objek_perjanjian" value={formData.objek_perjanjian || ''} onChange={handleFormChange} placeholder={`Deskripsikan Latar Belakang dan Objek Perjanjian...`} /></div>{renderKorespondensi()}</div>);
                    case 'kerjasama': return renderKerjasamaBisnisForm();
                    case 'surat-pernyataan': case 'pakta-integritas': return (<div className="grid gap-6 mt-6"><div className="grid gap-2 p-4 rounded-lg border bg-[var(--color-surface)]"><Label className="font-semibold">Pihak yang Menyatakan</Label><Input id="nama_pernyataan" value={formData.nama_pernyataan || ''} onChange={handleFormChange} placeholder="Nama Lengkap" /></div><DynamicInputList label="Isi Pernyataan" placeholder="Poin pernyataan" list={isiPernyataanList} onListChange={handleListChange(setIsiPernyataanList)} onAdd={addListItem(setIsiPernyataanList)} onRemove={removeListItem(setIsiPernyataanList)} /></div>);
                    case 'surat-kuasa': return (<div className="grid gap-6 mt-6">{renderParaPihak('Pemberi Kuasa', 'Penerima Kuasa')}<Textarea id="objek_kuasa" value={formData.objek_kuasa || ''} onChange={handleFormChange} placeholder="Memberi kuasa untuk..." className="min-h-[100px]" />{renderKorespondensi()}</div>);
                    default: return null;
                }
            }

            return (
                <React.Fragment>
                    <MobileHistoryDropdown
                        isOpen={isMobileHistoryOpen}
                        onClose={() => setIsMobileHistoryOpen(false)}
                        sessions={sessions}
                        onSessionSelect={setActiveSessionId}
                        onDeleteSession={onDeleteSession}
                        onNewSession={() => setActiveSessionId(null)}
                        title="Riwayat Rara Drafting"
                    />

                    <div className="drafting-workspace">
                        <div className={`drafting-aside-backdrop ${isAssistantOpen ? 'is-open' : ''}`} onClick={() => setIsAssistantOpen(false)} />
                        {/* KIRI: CHAT & BRIEF */}
                        <aside className="drafting-chat">
                            <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[var(--color-border)] flex-shrink-0">
                                <button onClick={() => setIsMobileHistoryOpen(true)} className="p-1.5 -ml-1 rounded-lg text-[var(--color-text-secondary)] lg:hidden">
                                    <MenuIcon className="w-5 h-5" />
                                </button>
                                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 bg-[var(--color-primary-violet-light)] text-[var(--color-primary-violet)]">
                                    <PenSquareIcon className="w-4 h-4" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h2 className="text-[14px] font-bold text-[var(--color-text-primary)] leading-tight">Rara Drafting</h2>
                                    <p className="text-[11px] text-[var(--color-text-secondary)] truncate">Penyusunan dokumen hukum</p>
                                </div>
                                <Button variant="secondary" size="sm" onClick={() => setShowBriefModal(true)} className="!h-8 !px-3 !text-[12px]">Isi Brief</Button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-container-background)] p-3.5">
                                    <div className="flex items-start gap-2.5">
                                        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-[var(--color-primary-violet-light)] text-[var(--color-primary-violet)]">
                                            <SparklesIcon className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-[13px] font-semibold text-[var(--color-text-primary)]">Rara Drafting <span className="ml-1 text-[9px] font-bold uppercase tracking-[0.12em] text-[var(--color-accent-gold)]">Beta</span></p>
                                            <p className="mt-1 text-[11.5px] leading-relaxed text-[var(--color-text-secondary)]">Penyusunan dokumen hukum dengan dukungan analisis dan best practice.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-2.5">
                                    <div className="w-7 h-7 rounded-full bg-[var(--color-surface-hover)] flex items-center justify-center flex-shrink-0 text-[11px] font-bold text-[var(--color-text-secondary)]">
                                        {(formData.pihak1_nama_perusahaan || 'A').trim().charAt(0).toUpperCase()}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-[11px] font-semibold text-[var(--color-text-primary)] mb-1.5">Anda</p>
                                        <div className="rounded-xl rounded-tl-sm bg-[var(--color-surface)] border border-[var(--color-border)] px-3.5 py-3 text-[12.5px] leading-relaxed text-[var(--color-text-secondary)]">
                                            <p className="text-[var(--color-text-primary)] font-semibold">{docLabel}</p>
                                            <p className="mt-1">{formData.pihak1_nama_perusahaan || 'Pihak Pertama'} <span className="opacity-50">↔</span> {formData.pihak2_nama_perusahaan || 'Pihak Kedua'}</p>
                                            <p className="mt-2 line-clamp-4">{formData.latar_belakang || 'Brief belum diisi. Klik "Isi Brief" untuk melengkapi detail dokumen.'}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-2.5">
                                    <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 bg-[var(--color-primary-violet-light)] border border-[#C9E0FB] text-[var(--color-primary-violet)]">
                                        <GavelIcon className="w-3.5 h-3.5" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-[11px] font-semibold text-[var(--color-text-primary)] mb-1.5">Rara</p>
                                        <div className="rounded-xl rounded-tl-sm bg-[var(--color-container-background)] border border-[var(--color-border)] px-3.5 py-3 text-[12.5px] leading-relaxed text-[var(--color-text-secondary)]">
                                            Saya akan menyusun <span className="font-semibold text-[var(--color-text-primary)]">{docLabel}</span> dengan mode <span className="font-semibold text-[var(--color-text-primary)]">{modeLabel}</span>, termasuk {selectedClauses.length} klausul pilihan Anda.
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-container-background)] p-3.5">
                                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--color-text-secondary)] mb-3">Proses Drafting</p>
                                    <div className="space-y-2.5">
                                        {[
                                            { label: 'Brief dokumen', done: !!(formData.latar_belakang && (formData.pihak1_nama_perusahaan || formData.pihak2_nama_perusahaan)) },
                                            { label: 'Jenis dokumen dipilih', done: !!docType },
                                            { label: 'Draf dihasilkan', done: !!result.draft },
                                            { label: 'Siap diunduh', done: !!result.draft }
                                        ].map((step, i) => (
                                            <div key={i} className="flex items-center gap-2.5">
                                                <span className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${step.done ? 'bg-emerald-500/15 text-emerald-400' : 'border border-[var(--color-border)] text-transparent'}`}>
                                                    <CheckIcon className="w-2.5 h-2.5" />
                                                </span>
                                                <span className={`text-[12px] ${step.done ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-secondary)]'}`}>{step.label}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {error && <p className="text-[12px] text-red-400 p-3 bg-red-500/10 rounded-lg border border-red-500/20">{error}</p>}

                                {loading && !result.draft && (
                                    <div className="flex items-center gap-2 text-[12px] text-[var(--color-text-secondary)]">
                                        <RefreshCwIcon className="w-3.5 h-3.5 animate-spin" /> Menyusun draf dokumen...
                                    </div>
                                )}

                                <Button onClick={onGenerate} disabled={loading} className="w-full">
                                    {loading ? <RefreshCwIcon className="w-4 h-4 mr-2 animate-spin" /> : <PenSquareIcon className="w-4 h-4 mr-2" />}
                                    {loading ? 'Menyusun draf...' : result.draft ? 'Susun Ulang Draf' : 'Buat Draf Dokumen'}
                                </Button>
                            </div>

                            <div className="p-3 border-t border-[var(--color-border)] flex-shrink-0">
                                <form onSubmit={handleRevise} className="flex items-end gap-1.5 p-1.5 rounded-xl bg-[var(--color-container-background)] border border-[var(--color-border)] focus-within:border-[var(--color-primary-violet)] transition-colors">
                                    <textarea
                                        value={revisionInput}
                                        onChange={(e) => setRevisionInput(e.target.value)}
                                        rows="1"
                                        disabled={!result.draft || loading}
                                        placeholder={result.draft ? 'Berikan instruksi revisi...' : 'Buat draf terlebih dahulu...'}
                                        className="flex-1 bg-transparent px-2 py-2 text-[12.5px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none resize-none disabled:opacity-60"
                                    />
                                    <button type="submit" disabled={!result.draft || loading || !revisionInput.trim()} className="w-8 h-8 rounded-lg button-primary-gradient text-white flex items-center justify-center disabled:opacity-40 flex-shrink-0" title="Kirim instruksi revisi">
                                        <SendIcon className="w-3.5 h-3.5" />
                                    </button>
                                </form>
                                <p className="mt-1.5 text-center text-[9.5px] text-[var(--color-text-secondary)]">Rara AI dapat membuat kesalahan. Periksa kembali draf.</p>
                            </div>
                        </aside>

                        {/* TENGAH: EDITOR DOKUMEN */}
                        <section className="drafting-doc">
                            <div className="drafting-doc-header">
                                <div className="flex items-center gap-1 overflow-x-auto">
                                    {[{ id: 'draft', label: 'Draft Dokumen' }, { id: 'struktur', label: 'Struktur' }, { id: 'ringkasan', label: 'Ringkasan' }].map(tab => (
                                        <button key={tab.id} onClick={() => setActiveDocTab(tab.id)} className={`px-3 py-1.5 text-[12px] font-semibold rounded-lg whitespace-nowrap transition-colors ${activeDocTab === tab.id ? 'text-[var(--color-primary-violet)] bg-[var(--color-primary-violet-light)]' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)]'}`}>{tab.label}</button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5 flex-shrink-0">
                                    <button onClick={() => setIsAssistantOpen(true)} className="drafting-assistant-toggle" title="Buka Asisten Drafting">
                                        <SparklesIcon className="w-3.5 h-3.5 text-[var(--color-accent-gold)]" />
                                        Asisten
                                    </button>
                                    {result.draft && <CopyButton textToCopy={result.draft} />}
                                    <Button variant="secondary" size="sm" onClick={handleLocalDownload} disabled={!result.draft} className="!h-8 !px-2.5">
                                        <DownloadIcon className="w-3.5 h-3.5 mr-1.5" />Word
                                    </Button>
                                </div>
                            </div>

                            <div className="drafting-doc-canvas">
                                {activeDocTab === 'draft' && (
                                    result.draft ? (
                                        <article className="draft-paper" style={{ '--draft-zoom': zoom / 100 }}>
                                            <div className="chat-output" dangerouslySetInnerHTML={{ __html: formatMessage(result.draft) }} />
                                        </article>
                                    ) : (
                                        <div className="max-w-sm mx-auto text-center py-16">
                                            <div className="w-12 h-12 mx-auto rounded-xl bg-[var(--color-surface-hover)] flex items-center justify-center text-[var(--color-text-secondary)] mb-4">
                                                <FileSearchIcon className="w-5 h-5" />
                                            </div>
                                            <p className="text-[14px] font-semibold text-[var(--color-text-primary)]">Belum ada draf</p>
                                            <p className="mt-1.5 text-[12.5px] text-[var(--color-text-secondary)] leading-relaxed">Lengkapi brief di kolom kiri, lalu buat draf untuk melihat dokumen di sini.</p>
                                            <Button onClick={() => setShowBriefModal(true)} variant="secondary" size="sm" className="mt-4">
                                                <PenSquareIcon className="w-3.5 h-3.5 mr-1.5" />Isi Brief
                                            </Button>
                                        </div>
                                    )
                                )}

                                {activeDocTab === 'struktur' && (
                                    <div className="mx-auto w-full max-w-2xl">
                                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--color-text-secondary)] mb-3">Struktur dokumen</p>
                                        {draftStructure.length ? (
                                            <ol className="space-y-1.5">
                                                {draftStructure.map((h, i) => (
                                                    <li key={i} className="flex items-baseline gap-3 px-3 py-2 rounded-lg bg-[var(--color-container-background)] border border-[var(--color-border)]">
                                                        <span className="font-display text-[13px] text-[var(--color-text-secondary)] w-6 flex-shrink-0">{String(i + 1).padStart(2, '0')}</span>
                                                        <span className="text-[12.5px] text-[var(--color-text-primary)]">{h}</span>
                                                    </li>
                                                ))}
                                            </ol>
                                        ) : (
                                            <p className="text-[12.5px] text-[var(--color-text-secondary)]">Struktur pasal akan muncul setelah draf dibuat.</p>
                                        )}
                                    </div>
                                )}

                                {activeDocTab === 'ringkasan' && (
                                    <div className="mx-auto w-full max-w-2xl">
                                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--color-text-secondary)] mb-3">Ringkasan naratif</p>
                                        {result.summary ? (
                                            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-container-background)] p-5">
                                                <div className="chat-output text-[13px]" dangerouslySetInnerHTML={{ __html: formatMessage(result.summary) }} />
                                            </div>
                                        ) : (
                                            <p className="text-[12.5px] text-[var(--color-text-secondary)]">Ringkasan akan muncul setelah draf dibuat.</p>
                                        )}
                                    </div>
                                )}
                            </div>

                            <div className="drafting-doc-footer">
                                <span>Halaman 1 dari {draftPages} · {draftWords.toLocaleString('id-ID')} kata</span>
                                <div className="flex items-center gap-1">
                                    <button onClick={() => setZoom(z => Math.max(70, z - 10))} className="w-6 h-6 rounded-md border border-[var(--color-border)] flex items-center justify-center hover:bg-[var(--color-surface-hover)] text-[var(--color-text-primary)]">−</button>
                                    <span className="w-11 text-center tabular-nums text-[11px]">{zoom}%</span>
                                    <button onClick={() => setZoom(z => Math.min(140, z + 10))} className="w-6 h-6 rounded-md border border-[var(--color-border)] flex items-center justify-center hover:bg-[var(--color-surface-hover)] text-[var(--color-text-primary)]">+</button>
                                </div>
                            </div>
                        </section>

                        {/* KANAN: ASISTEN DRAFTING */}
                        <aside className={`drafting-aside ${isAssistantOpen ? 'is-open' : ''}`}>
                            <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--color-border)] flex-shrink-0">
                                <SparklesIcon className="w-4 h-4 text-[var(--color-accent-gold)]" />
                                <h2 className="text-[13px] font-bold text-[var(--color-text-primary)]">Asisten Drafting</h2>
                                <button onClick={() => setIsAssistantOpen(false)} className="drafting-aside-close" title="Tutup panel">
                                    <XIcon className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5">
                                <div className="drafting-panel">
                                    <p className="drafting-panel-title">Rekomendasi Klausul ({clauses.length})</p>
                                    <div className="mt-2 space-y-0.5">
                                        {clauses.map(c => {
                                            const on = selectedClauses.includes(c);
                                            return (
                                                <button key={c} onClick={() => toggleClause(c)} className="flex items-start gap-2.5 w-full text-left px-2 py-2 rounded-lg hover:bg-[var(--color-surface-hover)] transition-colors">
                                                    <span className={`mt-0.5 w-4 h-4 rounded-[4px] border flex items-center justify-center flex-shrink-0 ${on ? 'bg-[var(--color-primary-violet)] border-[var(--color-primary-violet)] text-white' : 'border-[var(--color-border)]'}`}>
                                                        {on && <CheckIcon className="w-3 h-3" />}
                                                    </span>
                                                    <span className={`text-[12px] leading-snug ${on ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-secondary)]'}`}>{c}</span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                    <p className="mt-2 text-[10.5px] text-[var(--color-text-secondary)] leading-relaxed">{selectedClauses.length} klausul akan disertakan saat draf dibuat.</p>
                                </div>

                                <div className="drafting-panel">
                                    <p className="drafting-panel-title">Saran Penyempurnaan</p>
                                    <ul className="mt-2 space-y-2">
                                        {suggestions.slice(0, 3).map((s, i) => (
                                            <li key={i} className="flex gap-2 text-[11.5px] leading-relaxed text-[var(--color-text-secondary)]">
                                                <span className="text-[var(--color-accent-gold)] leading-none mt-0.5">•</span>
                                                <span>{s}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="drafting-panel">
                                    <p className="drafting-panel-title">Template Terkait</p>
                                    <div className="mt-2 space-y-0.5">
                                        {relatedTemplates.map(t => (
                                            <button key={t.type} onClick={() => { setDocCategory(t.cat); setDocType(t.type); }} className="flex items-center gap-2 w-full text-left px-2 py-2 rounded-lg text-[12px] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)] transition-colors">
                                                <FileSignatureIcon className="w-3.5 h-3.5 flex-shrink-0 opacity-70" />
                                                <span className="truncate">{t.label}</span>
                                                <ArrowRightIcon className="w-3 h-3 ml-auto opacity-40" />
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {result.draft && (
                                    <Button
                                        onClick={() => { setInitialChatData({ text: `Halo Rara, saya baru saja membuat draf dokumen berikut. Mohon bantu saya untuk mereviewnya atau jika ada pertanyaan lebih lanjut.\n\n--- DRAF DOKUMEN ---\n\n${result.draft}` }); setActiveTab('consult'); }}
                                        variant="secondary"
                                        className="w-full !text-[12px]"
                                    >
                                        <MessagesSquareIcon className="w-3.5 h-3.5 mr-2" />Konsultasikan Draf
                                    </Button>
                                )}
                            </div>
                        </aside>
                    </div>

                    {/* MODAL BRIEF */}
                    {showBriefModal && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6">
                            <div className="absolute inset-0 bg-black/70" onClick={() => setShowBriefModal(false)}></div>
                            <div className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-container-background)] shadow-2xl">
                                <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--color-border)] flex-shrink-0">
                                    <div>
                                        <h2 className="font-display text-[22px] leading-none text-[var(--color-text-primary)]">Brief Dokumen</h2>
                                        <p className="mt-1.5 text-[11.5px] text-[var(--color-text-secondary)]">Isi detail untuk menyusun {docLabel}.</p>
                                    </div>
                                    <button onClick={() => setShowBriefModal(false)} className="p-2 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)]">
                                        <XIcon className="w-5 h-5" />
                                    </button>
                                </div>
                                <div className="p-5 overflow-y-auto">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="grid gap-2">
                                            <Label>Kategori Dokumen</Label>
                                            <Select value={docCategory} onValueChange={handleCategoryChange}>
                                                <SelectItem value="perjanjian">Perjanjian / Kontrak</SelectItem>
                                                <SelectItem value="pernyataan">Dokumen Pernyataan</SelectItem>
                                            </Select>
                                        </div>
                                        <div className="grid gap-2">
                                            <Label>Jenis Dokumen</Label>
                                            <Select value={docType} onValueChange={setDocType}>
                                                {docOptions[docCategory].map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                                            </Select>
                                        </div>
                                    </div>
                                    {renderForm()}
                                    {error && <p className="text-sm text-red-400 mt-4 p-3 bg-red-500/10 rounded-lg border border-red-500/20">{error}</p>}
                                </div>
                                <div className="flex items-center justify-between gap-3 px-5 py-4 border-t border-[var(--color-border)] flex-shrink-0">
                                    <p className="text-[11px] text-[var(--color-text-secondary)] hidden sm:block">Data tersimpan otomatis pada riwayat draf.</p>
                                    <div className="flex gap-2">
                                        <Button variant="secondary" onClick={() => setShowBriefModal(false)}>Tutup</Button>
                                        <Button onClick={onGenerate} disabled={loading}>
                                            {loading ? <RefreshCwIcon className="w-4 h-4 mr-2 animate-spin" /> : <PenSquareIcon className="w-4 h-4 mr-2" />}
                                            {loading ? 'Memproses...' : 'Buat Draf'}
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </React.Fragment>
            );
        }

        function LegalOpinionCard({ db, userId, activeSessionId, setActiveSessionId, sessions, onDeleteSession }) {
            const [formData, setFormData] = useState({ subject: '', parties: '', facts: '', questions: '' });
            const [result, setResult] = useState('');
            const [loading, setLoading] = useState(false);
            const [error, setError] = useState('');
            const [isMobileHistoryOpen, setIsMobileHistoryOpen] = useState(false);
            const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';

            const collectionRef = useMemo(() => {
                if (!db || !userId) return null;
                return db.collection('artifacts').doc(appId).collection('users').doc(userId).collection('legalOpinions');
            }, [db, userId, appId]);

            const handleNewOpinion = useCallback(() => {
                setFormData({ subject: '', parties: '', facts: '', questions: '' });
                setResult(''); setError('');
            }, []);

            useEffect(() => {
                if (activeSessionId) {
                    if (!collectionRef) return;
                    collectionRef.doc(activeSessionId).get().then(doc => {
                        if (doc.exists) {
                            const data = doc.data();
                            setFormData(data.formData || { subject: '', parties: '', facts: '', questions: '' });
                            setResult(data.result || '');
                        }
                    }).catch(console.error);
                } else {
                    handleNewOpinion();
                }
            }, [activeSessionId, collectionRef, handleNewOpinion]);

            const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));

            const onGenerate = async () => {
                if (!formData.subject || !formData.facts || !formData.questions || !collectionRef) {
                    setError('Harap isi subjek, ringkasan fakta, dan pertanyaan hukum.'); return;
                }
                setLoading(true); setResult(''); setError('');
                const userPrompt = `TUGAS: Buat PENDAPAT HUKUM (LEGAL OPINION) yang terstruktur. Format harus mencakup: 1. Pokok Permasalahan, 2. Fakta-Fakta Hukum, 3. Dasar Hukum, 4. Analisis Hukum, 5. Kesimpulan dan Rekomendasi. Gunakan bahasa hukum Indonesia baku. --- DATA KASUS --- Subjek/Judul: ${formData.subject} Para Pihak (jika ada): ${formData.parties || 'Tidak disebutkan'} Ringkasan Fakta: ${formData.facts} Pertanyaan Hukum: ${formData.questions}`;
                try {
                    const res = await callAI(userPrompt, baseSystemPrompt);
                    setResult(res);
                    const sessionData = { formData, result: res, title: formData.subject, updatedAt: firebase.firestore.FieldValue.serverTimestamp() };

                    if (activeSessionId) {
                        await collectionRef.doc(activeSessionId).update(sessionData);
                    } else {
                        const newDocRef = await collectionRef.add({ ...sessionData, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
                        setActiveSessionId(newDocRef.id);
                    }
                } catch (err) { console.error("Error generating legal opinion:", err); setError("Gagal menghasilkan pendapat hukum. Silakan coba lagi."); }
                finally { setLoading(false); }
            };

            return (
                <React.Fragment>
                    <MobileHistoryDropdown
                        isOpen={isMobileHistoryOpen}
                        onClose={() => setIsMobileHistoryOpen(false)}
                        sessions={sessions}
                        onSessionSelect={setActiveSessionId}
                        onDeleteSession={onDeleteSession}
                        onNewSession={() => setActiveSessionId(null)}
                        title="Riwayat Legal Opinion"
                    />
                    <Card className="h-full">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div className="hidden md:block">
                                <GradientTitle>Legal Opinion (Powered by AI) : Analisis Objektif dan Terstruktur</GradientTitle>
                                <CardDescription>Dapatkan analisis dan pendapat hukum terstruktur berdasarkan fakta yang Anda berikan.</CardDescription>
                            </div>
                            {/* Mobile Header */}
                            <div className="flex items-center justify-between w-full md:hidden">
                                <button onClick={() => setIsMobileHistoryOpen(true)} className="p-1 text-[var(--color-text-secondary)]">
                                    <MenuIcon className="w-6 h-6" />
                                </button>
                                <CardTitle>Kompas Hukum Digital</CardTitle>
                                <div className="w-8" /> {/* Spacer to center the title */}
                            </div>
                        </CardHeader>
                        <CardContent className="grid gap-6">
                            <div className="grid gap-2"><Label htmlFor="subject">Subjek / Judul Opini</Label><Input id="subject" value={formData.subject} onChange={handleChange} placeholder="Contoh: Analisis Wanprestasi Perjanjian Sewa" /></div>
                            <div className="grid gap-2"><Label htmlFor="parties">Para Pihak (Opsional)</Label><Input id="parties" value={formData.parties} onChange={handleChange} placeholder="Contoh: PT ABC (Penyewa) dan Bpk. Budi (Pemilik)" /></div>
                            <div className="grid gap-2"><Label htmlFor="facts">Ringkasan Fakta</Label><Textarea id="facts" value={formData.facts} onChange={handleChange} placeholder="Jelaskan kronologi kejadian atau fakta-fakta relevan secara singkat." className="min-h-[120px]" /></div>
                            <div className="grid gap-2"><Label htmlFor="questions">Pertanyaan Hukum</Label><Textarea id="questions" value={formData.questions} onChange={handleChange} placeholder="Contoh: 1. Apakah tindakan PT ABC dapat dikategorikan sebagai wanprestasi? 2. Apa langkah hukum yang dapat ditempuh Bpk. Budi?" className="min-h-[100px]" /></div>
                            <Button onClick={onGenerate} disabled={loading} className="w-full md:w-auto md:self-start">{loading ? <RefreshCwIcon className="w-4 h-4 mr-2 animate-spin" /> : <GavelIcon className="w-4 h-4 mr-2" />}Buat Legal Opinion</Button>
                            {error && <p className="text-sm text-red-600 mt-2 p-3 bg-red-500/10 rounded-md">{error}</p>}
                            {(loading || result) && (
                                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-input-background)] p-4 mt-4 shadow-inner">
                                    {loading ? <div className="text-sm text-slate-500 animate-pulse">Menyusun pendapat hukum...</div> : (
                                        <div>
                                            <div className="flex items-center justify-between mb-2">
                                                <h3 className="text-md font-semibold text-[var(--color-text-primary)]">Hasil Legal Opinion</h3>
                                                {/* MODIFIED: Added Download Button */}
                                                <div className="flex items-center gap-2">
                                                    <Button variant="secondary" size="sm" onClick={() => downloadAsDocx(result, `LegalOpinion_${formData.subject}`)} title="Unduh sebagai Word (.docx)" className="!px-2">
                                                        <DownloadIcon className="w-4 h-4 mr-1.5" />
                                                        Word
                                                    </Button>
                                                    <CopyButton textToCopy={result} />
                                                </div>
                                            </div>
                                            <div className="chat-output font-sans text-sm p-4 bg-[var(--color-container-background)] rounded-md border max-h-[500px] overflow-y-auto" dangerouslySetInnerHTML={{ __html: formatMessage(result) }} />
                                        </div>
                                    )}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </React.Fragment>
            );
        }

        const initialLawyerState = { nama: "", no_induk: "", kantor: "", alamat: "", jenis: "Lawyer", departemen: "" };

        function LitigationDocumentCard({ db, userId, activeSessionId, setActiveSessionId, sessions, onDeleteSession }) {
            const today = new Date().toISOString().split('T')[0];
            const [usingLawyer, setUsingLawyer] = useState('yes');
            const [lawyers, setLawyers] = useState([{ ...initialLawyerState, id: Date.now() }]);
            const [suratKuasaNomor, setSuratKuasaNomor] = useState("");
            const [kronologi, setKronologi] = useState([{ id: Date.now(), value: '' }]);
            const [tujuanSomasi, setTujuanSomasi] = useState([{ id: Date.now() + 3, value: '' }]);
            const [dasarHukum, setDasarHukum] = useState([{ id: Date.now() + 1, value: '' }]);
            const [petitum, setPetitum] = useState({ mengabulkan: true, gantiRugiMateriil: false, gantiRugiImmateriil: false, sitaJaminan: false, bebanBiaya: true, tambahan: [{ id: Date.now() + 2, value: '' }] });
            const [attachmentFiles, setAttachmentFiles] = useState([]);
            const [formData, setFormData] = useState({ jenis_dokumen: "Gugatan", tanggal_dokumen: today });
            const [loading, setLoading] = useState(false);
            const [generatedDocument, setGeneratedDocument] = useState("");
            const [error, setError] = useState('');
            const [isMobileHistoryOpen, setIsMobileHistoryOpen] = useState(false);
            const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';

            const collectionRef = useMemo(() => {
                if (!db || !userId) return null;
                return db.collection('artifacts').doc(appId).collection('users').doc(userId).collection('litigationDocuments');
            }, [db, userId, appId]);

            const handleNewDocument = useCallback(() => {
                setUsingLawyer('yes'); setLawyers([{ ...initialLawyerState, id: Date.now() }]);
                setKronologi([{ id: Date.now(), value: '' }]); setTujuanSomasi([{ id: Date.now() + 3, value: '' }]);
                setDasarHukum([{ id: Date.now() + 1, value: '' }]); setPetitum({ mengabulkan: true, gantiRugiMateriil: false, gantiRugiImmateriil: false, sitaJaminan: false, bebanBiaya: true, tambahan: [{ id: Date.now() + 2, value: '' }] });
                setAttachmentFiles([]); setFormData({ jenis_dokumen: "Gugatan", tanggal_dokumen: today });
                setGeneratedDocument(""); setError('');
            }, [today]);

            useEffect(() => {
                if (activeSessionId) {
                    if (!collectionRef) return;
                    collectionRef.doc(activeSessionId).get().then(doc => {
                        if (doc.exists) {
                            const data = doc.data();
                            setUsingLawyer(data.usingLawyer || 'yes');
                            setLawyers(data.lawyers || [{ ...initialLawyerState, id: Date.now() }]);
                            setSuratKuasaNomor(data.suratKuasaNomor || "");
                            setKronologi(data.kronologi || [{ id: Date.now(), value: '' }]);
                            setTujuanSomasi(data.tujuanSomasi || [{ id: Date.now(), value: '' }]);
                            setDasarHukum(data.dasarHukum || [{ id: Date.now(), value: '' }]);
                            setPetitum(data.petitum || { mengabulkan: true, bebanBiaya: true, tambahan: [] });
                            setFormData(data.formData || { jenis_dokumen: "Gugatan", tanggal_dokumen: today });
                            setGeneratedDocument(data.generatedDocument || "");
                        }
                    }).catch(console.error);
                } else {
                    handleNewDocument();
                }
            }, [activeSessionId, collectionRef, handleNewDocument, today]);

            const handlePetitumChange = (e) => setPetitum(prev => ({ ...prev, [e.target.name]: e.target.checked }));
            const handleAdditionalPetitumChange = useCallback((id, value) => setPetitum(prev => ({ ...prev, tambahan: prev.tambahan.map(item => item.id === id ? { ...item, value } : item) })), []);
            const addAdditionalPetitum = useCallback(() => setPetitum(prev => ({ ...prev, tambahan: [...prev.tambahan, { id: Date.now(), value: '' }] })), []);
            const removeAdditionalPetitum = useCallback((id) => setPetitum(prev => prev.tambahan.filter(item => item.id !== id)), []);
            const handleListChange = useCallback((setter) => (id, value) => setter(prev => prev.map(item => item.id === id ? { ...item, value } : item)), []);
            const addListItem = useCallback((setter) => () => setter(prev => [...prev, { id: Date.now(), value: '' }]), []);
            const removeListItem = useCallback((setter) => (id) => setter(prev => prev.filter(item => item.id !== id)), []);
            const handleLawyerChange = useCallback((id, field, value) => setLawyers(prev => prev.map(l => l.id === id ? { ...l, [field]: value } : l)), []);
            const addLawyer = useCallback(() => setLawyers(prev => [...prev, { ...initialLawyerState, id: Date.now() }]), []);
            const removeLawyer = useCallback((id) => setLawyers(prev => prev.filter(l => l.id !== id)), []);
            const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
            const handleAttachmentChange = (e) => setAttachmentFiles(e.target.files);

            const onGenerate = async () => {
                if (!collectionRef) return;
                setLoading(true); setGeneratedDocument(""); setError("");
                const petitumList = [];
                if (petitum.mengabulkan) petitumList.push("Mengabulkan gugatan Penggugat untuk seluruhnya");
                if (petitum.gantiRugiMateriil) petitumList.push("Menghukum Tergugat membayar ganti rugi materiil");
                if (petitum.gantiRugiImmateriil) petitumList.push("Menghukum Tergugat membayar ganti rugi immateriil");
                if (petitum.sitaJaminan) petitumList.push("Menyatakan sah dan berharga sita jaminan (conservatoir beslag)");
                if (petitum.bebanBiaya) petitumList.push("Membebankan biaya perkara kepada Tergugat");
                petitum.tambahan.forEach(p => { if (p.value) petitumList.push(p.value); });
                const inputData = { ...formData, kronologi: kronologi.map(item => item.value).filter(Boolean), tujuan_somasi: tujuanSomasi.map(item => item.value).filter(Boolean), dasar_hukum: dasarHukum.map(item => item.value).filter(Boolean), petitum: petitumList, kuasa_hukum: usingLawyer === 'yes' ? lawyers.map(({ id, ...rest }) => rest) : "Tidak Menggunakan Kuasa Hukum", nomor_surat_kuasa: suratKuasaNomor || "(tidak tersedia)" };
                const userPrompt = `TUGAS: Buat draf dokumen litigasi formal "${formData.jenis_dokumen.toUpperCase()}" berdasarkan data ini. Susun ulang poin-poin menjadi kalimat hukum formal. Jika dasar hukum kosong, analisis kronologi untuk menentukannya. Gunakan bahasa hukum Indonesia baku. DATA: ${JSON.stringify(inputData, null, 2)}`;
                const res = await callAI(userPrompt, baseSystemPrompt);
                setGeneratedDocument(res); setLoading(false);
                const title = `${formData.jenis_dokumen} - ${formData.penggugat_nama || "Baru"}`;
                const sessionData = { usingLawyer, lawyers, suratKuasaNomor, kronologi, tujuanSomasi, dasarHukum, petitum, formData, generatedDocument: res, title, updatedAt: firebase.firestore.FieldValue.serverTimestamp() };
                try {
                    if (activeSessionId) {
                        await collectionRef.doc(activeSessionId).update(sessionData);
                    } else {
                        const newDocRef = await collectionRef.add({ ...sessionData, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
                        setActiveSessionId(newDocRef.id);
                    }
                } catch (error) { console.error("Error saving litigation document: ", error); }
            };

            const renderStandardForm = () => {
                return (
                    <div className="mt-6 grid gap-6">
                        {/* 1. Para Pihak */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 rounded-lg border bg-[var(--color-surface)]">
                            <div className="grid gap-2">
                                <Label className="font-semibold">Penggugat / Pemohon</Label>
                                <Input id="penggugat_nama" value={formData.penggugat_nama || ''} onChange={handleChange} placeholder="Nama Lengkap / Perusahaan" />
                                <Textarea id="penggugat_alamat" value={formData.penggugat_alamat || ''} onChange={handleChange} placeholder="Alamat Lengkap" />
                            </div>
                            <div className="grid gap-2">
                                <Label className="font-semibold">Tergugat / Termohon</Label>
                                <Input id="tergugat_nama" value={formData.tergugat_nama || ''} onChange={handleChange} placeholder="Nama Lengkap / Perusahaan" />
                                <Textarea id="tergugat_alamat" value={formData.tergugat_alamat || ''} onChange={handleChange} placeholder="Alamat Lengkap" />
                            </div>
                        </div>

                        {/* 2. Kuasa Hukum */}
                        <div className="p-4 rounded-lg border bg-[var(--color-surface)] grid gap-4">
                            <Label className="font-semibold">Kuasa Hukum</Label>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center space-x-2"><input type="radio" id="lawyerYes" name="usingLawyer" value="yes" checked={usingLawyer === 'yes'} onChange={(e) => setUsingLawyer(e.target.value)} /><Label htmlFor="lawyerYes">Menggunakan Kuasa Hukum</Label></div>
                                <div className="flex items-center space-x-2"><input type="radio" id="lawyerNo" name="usingLawyer" value="no" checked={usingLawyer === 'no'} onChange={(e) => setUsingLawyer(e.target.value)} /><Label htmlFor="lawyerNo">Tidak Menggunakan</Label></div>
                            </div>
                            {usingLawyer === 'yes' && (
                                <div className="grid gap-4">
                                    <Input id="suratKuasaNomor" value={suratKuasaNomor} onChange={(e) => setSuratKuasaNomor(e.target.value)} placeholder="Nomor Surat Kuasa Khusus" />
                                    {lawyers.map((lawyer, index) => (
                                        <div key={lawyer.id} className="grid grid-cols-2 gap-3 p-3 border rounded-md relative">
                                            {lawyers.length > 1 && <button onClick={() => removeLawyer(lawyer.id)} className="absolute top-2 right-2 p-1 text-red-500"><XIcon className="w-4 h-4" /></button>}
                                            <Input placeholder="Nama Kuasa Hukum" value={lawyer.nama} onChange={(e) => handleLawyerChange(lawyer.id, 'nama', e.target.value)} className="col-span-2" />
                                            <Input placeholder="Kantor Hukum" value={lawyer.kantor} onChange={(e) => handleLawyerChange(lawyer.id, 'kantor', e.target.value)} className="col-span-2" />
                                            <Textarea placeholder="Alamat Kantor" value={lawyer.alamat} onChange={(e) => handleLawyerChange(lawyer.id, 'alamat', e.target.value)} className="col-span-2" />
                                        </div>
                                    ))}
                                    <Button variant="secondary" size="sm" onClick={addLawyer} className="self-start"><PlusCircleIcon className="w-4 h-4 mr-2" /> Tambah Kuasa Hukum</Button>
                                </div>
                            )}
                        </div>

                        {/* 3. Kronologi / Posita */}
                        <DynamicInputList label="Kronologi Kejadian / Posita" placeholder="Poin kronologi..." list={kronologi} onListChange={handleListChange(setKronologi)} onAdd={addListItem(setKronologi)} onRemove={removeListItem(setKronologi)} />

                        {/* 4. Dasar Hukum */}
                        <DynamicInputList label="Dasar Hukum (Opsional)" placeholder="Contoh: Pasal 1338 KUHPerdata" list={dasarHukum} onListChange={handleListChange(setDasarHukum)} onAdd={addListItem(setDasarHukum)} onRemove={removeListItem(setDasarHukum)} />

                        {/* 5. Tujuan Somasi or Petitum Gugatan */}
                        {formData.jenis_dokumen === 'Somasi' ? (
                            <DynamicInputList label="Tuntutan / Tujuan Somasi" placeholder="Poin tuntutan..." list={tujuanSomasi} onListChange={handleListChange(setTujuanSomasi)} onAdd={addListItem(setTujuanSomasi)} onRemove={removeListItem(setTujuanSomasi)} />
                        ) : (
                            <div className="p-4 rounded-lg border bg-[var(--color-surface)] grid gap-4">
                                <Label className="font-semibold">Tuntutan / Petitum</Label>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="flex items-center gap-2"><input type="checkbox" id="mengabulkan" name="mengabulkan" checked={petitum.mengabulkan} onChange={handlePetitumChange} /><Label htmlFor="mengabulkan">Mengabulkan Gugatan</Label></div>
                                    <div className="flex items-center gap-2"><input type="checkbox" id="gantiRugiMateriil" name="gantiRugiMateriil" checked={petitum.gantiRugiMateriil} onChange={handlePetitumChange} /><Label htmlFor="gantiRugiMateriil">Ganti Rugi Materiil</Label></div>
                                    <div className="flex items-center gap-2"><input type="checkbox" id="gantiRugiImmateriil" name="gantiRugiImmateriil" checked={petitum.gantiRugiImmateriil} onChange={handlePetitumChange} /><Label htmlFor="gantiRugiImmateriil">Ganti Rugi Immateriil</Label></div>
                                    <div className="flex items-center gap-2"><input type="checkbox" id="sitaJaminan" name="sitaJaminan" checked={petitum.sitaJaminan} onChange={handlePetitumChange} /><Label htmlFor="sitaJaminan">Sita Jaminan</Label></div>
                                    <div className="flex items-center gap-2"><input type="checkbox" id="bebanBiaya" name="bebanBiaya" checked={petitum.bebanBiaya} onChange={handlePetitumChange} /><Label htmlFor="bebanBiaya">Beban Biaya Perkara</Label></div>
                                </div>
                                <DynamicInputList label="Petitum Tambahan (Subsider)" placeholder="Poin petitum tambahan..." list={petitum.tambahan} onListChange={handleAdditionalPetitumChange} onAdd={addAdditionalPetitum} onRemove={removeAdditionalPetitum} />
                            </div>
                        )}
                    </div>
                );
            };

            return (
                <React.Fragment>
                    <MobileHistoryDropdown
                        isOpen={isMobileHistoryOpen}
                        onClose={() => setIsMobileHistoryOpen(false)}
                        sessions={sessions}
                        onSessionSelect={setActiveSessionId}
                        onDeleteSession={onDeleteSession}
                        onNewSession={() => setActiveSessionId(null)}
                        title="Riwayat Dokumen Litigasi"
                    />
                    <Card className="h-full">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div className="hidden md:block">
                                <GradientTitle>Litigasi Cepat: Draf Hukum Tepat Sasaran</GradientTitle>
                                <CardDescription>Buat berbagai jenis dokumen litigasi formal secara otomatis.</CardDescription>
                            </div>
                            {/* Mobile Header */}
                            <div className="flex items-center justify-between w-full md:hidden">
                                <button onClick={() => setIsMobileHistoryOpen(true)} className="p-1 text-[var(--color-text-secondary)]">
                                    <MenuIcon className="w-6 h-6" />
                                </button>
                                <CardTitle>Litigasi Cepat</CardTitle>
                                <div className="w-8" /> {/* Spacer to center the title */}
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="grid gap-2"><Label>Jenis Dokumen</Label><Select value={formData.jenis_dokumen} onValueChange={(val) => setFormData(p => ({ ...p, jenis_dokumen: val }))}><SelectItem value="Gugatan">Gugatan</SelectItem><SelectItem value="Somasi">Somasi</SelectItem></Select></div>
                                <div className="grid gap-2"><Label htmlFor="tanggal_dokumen">Tanggal Dokumen</Label><Input id="tanggal_dokumen" type="date" value={formData.tanggal_dokumen} onChange={handleChange} /></div>
                            </div>
                            {renderStandardForm()}
                            <Button onClick={onGenerate} disabled={loading} className="mt-6 w-full md:w-auto">{loading ? <RefreshCwIcon className="w-4 h-4 mr-2 animate-spin" /> : <ScaleIcon className="w-4 h-4 mr-2" />}Buat Dokumen</Button>
                            {error && <p className="text-sm text-red-600 mt-4 p-3 bg-red-500/10 rounded-md">{error}</p>}
                            {(loading || generatedDocument) && (
                                <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-input-background)] p-4 mt-6 shadow-inner">
                                    {loading ? <div className="text-sm text-slate-500 animate-pulse">Membuat dokumen...</div> : (
                                        <div>
                                            <div className="flex items-center justify-between mb-2">
                                                <h3 className="text-md font-semibold text-[var(--color-text-primary)]">Draf Dokumen</h3>
                                                {/* MODIFIED: Added Download Button */}
                                                <div className="flex items-center gap-2">
                                                    <Button variant="secondary" size="sm" onClick={() => downloadAsDocx(generatedDocument, `${formData.jenis_dokumen}_${formData.penggugat_nama || 'Draft'}`)} title="Unduh sebagai Word (.docx)" className="!px-2">
                                                        <DownloadIcon className="w-4 h-4 mr-1.5" />
                                                        Word
                                                    </Button>
                                                    <CopyButton textToCopy={generatedDocument} />
                                                </div>
                                            </div>
                                            <div className="chat-output font-sans text-sm p-4 bg-[var(--color-container-background)] rounded-md border max-h-96 overflow-y-auto" dangerouslySetInnerHTML={{ __html: formatMessage(generatedDocument) }} />
                                        </div>
                                    )}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </React.Fragment>
            );
        }

        function AboutCard() {
            const features = [{ icon: <MessagesSquareIcon className="w-5 h-5 text-[var(--color-primary-violet)]" />, title: 'Tanya Rara', desc: 'Konsultasi hukum interaktif dengan AI.' }, { icon: <BuildingIcon className="w-5 h-5 text-[var(--color-primary-violet)]" />, title: 'Analisa KBLI', desc: 'Temukan kode KBLI paling sesuai untuk bisnis Anda.' }, { icon: <PenSquareIcon className="w-5 h-5 text-[var(--color-primary-violet)]" />, title: 'Rara Drafting', desc: 'Otomatisasi penyusunan perjanjian dan dokumen hukum.' }, { icon: <FileSearchIcon className="w-5 h-5 text-[var(--color-primary-violet)]" />, title: 'Review Dokumen', desc: 'Analisis risiko dan kepatuhan hukum secara cepat.' }, { icon: <GavelIcon className="w-5 h-5 text-[var(--color-primary-violet)]" />, title: 'Legal Opinion', desc: 'Dapatkan opini hukum berbasis data dan regulasi.' }, { icon: <ScaleIcon className="w-5 h-5 text-[var(--color-primary-violet)]" />, title: 'Dokumen Litigasi', desc: 'Siapkan somasi, gugatan, atau replik hanya dalam hitungan menit.' }];
            return (
                <Card className="h-full">
                    <CardHeader><GradientTitle>Digitalisasi Layanan Hukum</GradientTitle><CardDescription>Asisten Hukum Digital Cerdas untuk Kebutuhan Anda.</CardDescription></CardHeader>
                    <CardContent className="prose prose-slate prose-invert max-w-none text-[var(--color-text-secondary)]">
                        <p>Rara AI adalah platform kecerdasan buatan yang dirancang khusus untuk membantu proses hukum di Indonesia. Kami menjembatani kompleksitas bahasa hukum dengan kebutuhan praktis para profesional, pelaku bisnis, dan masyarakat umum, menjadikan urusan legal lebih efisien, akurat, dan mudah diakses.</p>
                        <h2 className="font-display text-[26px] text-[var(--color-text-primary)]">Misi Kami</h2>
                        <p>Misi kami adalah mendemokratisasi akses terhadap bantuan hukum awal melalui teknologi. Kami percaya bahwa setiap orang berhak mendapatkan pemahaman hukum yang jelas dan alat yang andal untuk mengelola dokumen legal mereka tanpa harus menghadapi hambatan biaya dan waktu yang besar.</p>
                        <h2 className="font-display text-[26px] text-[var(--color-text-primary)]">Fitur Unggulan</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 not-prose">
                            {features.map(feature => (
                                <div key={feature.title} className="flex items-start gap-3.5 p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
                                    <div className="flex-shrink-0">{feature.icon}</div>
                                    <div>
                                        <h4 className="font-semibold text-sm text-[var(--color-text-primary)]">{feature.title}</h4>
                                        <p className="text-xs text-[var(--color-text-secondary)]">{feature.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-6 p-4 rounded-lg border border-dashed border-[var(--color-border)] text-center bg-[var(--color-input-background)] shadow-inner">
                            <p className="font-display text-[24px] text-[var(--color-text-primary)]">Inovasi hukum di ujung jari Anda</p>
                            <p className="text-sm">Rara AI – Cepat, Tepat, Andal.</p>
                        </div>
                    </CardContent>
                </Card>
            );
        }

        // --- START: Main Layout Components ---
        const Sidebar = ({ activeItem, setActiveItem, menuItems, isCollapsed, toggleSidebar, sessions, activeSessionId, onSessionSelect, onNewSession, onDeleteSession, isHistoryVisible }) => {
            const [openGroups, setOpenGroups] = useState({ features: true, templates: true, business: true });

            return (
                <aside className={`app-sidebar relative hidden md:flex flex-shrink-0 flex-col bg-[var(--color-sidebar-background)] border-r border-[var(--color-border)] text-[var(--color-text-primary)] transition-all duration-300 ease-in-out ${isCollapsed ? 'w-[84px] items-center' : 'w-[264px]'}`}>
                    <div className={`flex items-center gap-3 w-full ${isCollapsed ? 'justify-center px-3 py-5' : 'px-5 py-5'}`}>
                        <div className="sidebar-logo w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 border border-[#C9E0FB] bg-[var(--color-primary-violet-light)] text-[var(--color-primary-violet)]">
                            <GavelIcon className="w-5 h-5" />
                        </div>
                        {!isCollapsed && (
                            <div className="min-w-0">
                                <h1 className="font-display text-[25px] leading-none tracking-tight text-[var(--color-text-primary)]">Rara AI</h1>
                                <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-text-secondary)]">Legal Prasetia</p>
                            </div>
                        )}
                    </div>
                    <div className="mx-5 h-px bg-[var(--color-border)]"></div>
                    <button onClick={toggleSidebar} className="sidebar-collapse absolute -right-3 top-[80px] -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-[var(--color-container-background)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] flex items-center justify-center transition-colors" aria-label="Ciutkan sidebar">
                        <ChevronsLeftIcon className={`w-3.5 h-3.5 transition-transform duration-300 ${isCollapsed ? 'rotate-180' : ''}`} />
                    </button>

                    <div className="sidebar-scroll flex-grow flex flex-col overflow-y-auto w-full pt-4 pb-2">
                        <nav className="flex flex-col gap-0.5 w-full px-3 flex-shrink-0">
                            {menuItems.map((item, index) => {
                                const showGroup = item.group && (index === 0 || menuItems[index - 1].group !== item.group);
                                if (item.children) {
                                    const isOpen = openGroups[item.id] !== false;
                                    const setIsOpen = () => setOpenGroups(prev => ({ ...prev, [item.id]: !isOpen }));
                                    const isChildActive = item.children.some(child => child.id === activeItem);
                                    return (
                                        <div key={item.id}>
                                            {showGroup && !isCollapsed && <p className="px-3 pt-4 pb-1.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-[var(--color-text-secondary)] opacity-70">{item.group}</p>}
                                            <button onClick={() => { if (!isCollapsed) setIsOpen(); }}
                                                title={isCollapsed ? item.label : ''}
                                                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-semibold transition-colors ${isCollapsed ? 'justify-center' : 'justify-between'} ${isChildActive ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)]'}`}>
                                                <span className="flex items-center gap-3">
                                                    {React.cloneElement(item.icon, { className: `w-[18px] h-[18px] flex-shrink-0 ${isChildActive ? 'text-[var(--color-primary-violet)]' : 'opacity-70'}` })}
                                                    {!isCollapsed && <span>{item.label}</span>}
                                                </span>
                                                {!isCollapsed && <ChevronDownIcon className={`w-3.5 h-3.5 opacity-60 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />}
                                            </button>
                                            {!isCollapsed && isOpen && (
                                                <div className="mt-1 mb-2 ml-2 pl-3 border-l border-[var(--color-border)] space-y-0.5">
                                                    {item.children.map(child => {
                                                        if (child.href) {
                                                            return (
                                                                <a key={child.id} href={child.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)] transition-colors">
                                                                    {React.cloneElement(child.icon, { className: "w-4 h-4 flex-shrink-0 opacity-60" })}
                                                                    <span className="truncate">{child.label}</span>
                                                                    <ExternalLinkIcon className="w-3.5 h-3.5 ml-auto opacity-40" />
                                                                </a>
                                                            );
                                                        }
                                                        const isActive = activeItem === child.id;
                                                        return (
                                                            <a key={child.id} href="#" onClick={(e) => { e.preventDefault(); setActiveItem(child.id); }}
                                                                className={`relative flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] transition-colors ${isActive ? 'bg-[var(--color-primary-violet-light)] text-[var(--color-text-primary)] font-semibold' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)]'}`}>
                                                                {isActive && <span className="absolute -left-3 top-1/2 -translate-y-1/2 h-4 w-[2px] rounded-full bg-[var(--color-primary-violet)]"></span>}
                                                                {React.cloneElement(child.icon, { className: `w-4 h-4 flex-shrink-0 ${isActive ? 'text-[var(--color-primary-violet)]' : 'opacity-60'}` })}
                                                                <span className="truncate">{child.label}</span>
                                                            </a>
                                                        );
                                                    })}
                                                </div>
                                            )}
                                        </div>
                                    );
                                }
                                const isActive = activeItem === item.id;
                                return (
                                    <div key={item.id}>
                                    {showGroup && !isCollapsed && <p className="px-3 pt-4 pb-1.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-[var(--color-text-secondary)] opacity-70">{item.group}</p>}
                                    <a href="#" onClick={(e) => { e.preventDefault(); setActiveItem(item.id); }}
                                        title={isCollapsed ? item.label : ''}
                                        className={`relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-semibold transition-colors ${isCollapsed ? 'justify-center' : ''} ${isActive ? 'bg-[var(--color-primary-violet-light)] text-[var(--color-text-primary)]' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)]'}`}>
                                        {React.cloneElement(item.icon, { className: `w-[18px] h-[18px] flex-shrink-0 ${isActive ? 'text-[var(--color-primary-violet)]' : 'opacity-70'}` })}
                                        {!isCollapsed && <span>{item.label}</span>}
                                    </a>
                                    </div>
                                );
                            })}
                        </nav>

                        {!isCollapsed && isHistoryVisible && (
                            <div className="flex flex-col flex-grow overflow-y-hidden px-3 pb-4 mt-6">
                                <div className="flex items-center justify-between px-3 mb-2">
                                    <h2 className="text-[10px] font-bold tracking-[0.16em] uppercase text-[var(--color-text-secondary)]">Riwayat</h2>
                                    <button onClick={onNewSession} className="p-1.5 rounded-md text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)] transition-colors" title="Obrolan baru"><PlusCircleIcon className="w-4 h-4" /></button>
                                </div>
                                <div className="flex-grow overflow-y-auto space-y-0.5 pr-1">
                                    {sessions.map(session => (
                                        <div key={session.id} className="relative group">
                                            <button onClick={() => onSessionSelect(session.id)} className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors ${activeSessionId === session.id ? 'bg-[var(--color-surface-hover)]' : 'hover:bg-[var(--color-surface-hover)]'}`}>
                                                <p className={`truncate text-[13px] ${activeSessionId === session.id ? 'text-[var(--color-text-primary)] font-semibold' : 'text-[var(--color-text-secondary)]'}`}>{session.title}</p>
                                                <p className="text-[11px] text-[var(--color-text-secondary)] opacity-70 mt-0.5">{formatDate(session.createdAt)}</p>
                                            </button>
                                            <button onClick={(e) => { e.stopPropagation(); onDeleteSession(session); }} className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-[var(--color-text-secondary)] hover:bg-red-500/10 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all" title="Hapus"><Trash2Icon className="w-3.5 h-3.5" /></button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {!isCollapsed && (
                        <div className="sidebar-howto mx-4 mb-4 mt-3 rounded-xl p-3.5 flex-shrink-0">
                            <div className="flex items-center gap-2">
                                <SparklesIcon className="w-3.5 h-3.5 text-[#8FC2FF]" />
                                <p className="text-[12px] font-bold text-[var(--color-text-primary)]">Butuh pendampingan?</p>
                            </div>
                            <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--color-text-secondary)]">Tim Legal Solution Support siap membantu kebutuhan hukum bisnis Anda.</p>
                            <a href="https://prasetia.larksuite.com/share/base/form/shrusbwFva4l9TGLQhgvlfpRFAp" target="_blank" rel="noopener noreferrer" className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-white hover:text-[#8FC2FF] transition-colors">
                                Hubungi Tim
                                <ArrowRightIcon className="w-3 h-3" />
                            </a>
                        </div>
                    )}
                </aside>
            );
        };

        const MobileBottomNav = ({ activeItem, setActiveItem, menuItems }) => (
            <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[var(--color-container-background)] border-t border-[var(--color-border)] flex justify-around px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] z-10">
                {menuItems.map(item => {
                    const isActive = activeItem === item.id;
                    return (
                        <a key={item.id} href="#" onClick={(e) => { e.preventDefault(); setActiveItem(item.id); }} className={`flex flex-col items-center justify-center gap-1 py-2 rounded-lg w-full transition-colors ${isActive ? 'text-[var(--color-primary-violet)]' : 'text-[var(--color-text-secondary)]'}`}>
                            {React.cloneElement(item.icon, { className: 'w-[21px] h-[21px]' })}
                            <span className={`text-[10px] ${isActive ? 'font-bold' : 'font-medium'}`}>{item.label}</span>
                        </a>
                    );
                })}
            </nav>
        );

        const HEADER_MODULE_META = {
            dashboard: { title: 'Dashboard', subtitle: 'Ringkasan aktivitas dan akses cepat ke seluruh layanan.' },
            'kbli-analysis': { title: 'Pindai Risiko, Petakan Peluang', subtitle: 'Temukan kode KBLI yang tepat untuk usaha Anda.' },
            'doc-review': { title: 'Review Dokumen AI', subtitle: 'Analisis risiko, klausul, dan kepatuhan dokumen.' },
            'doc-translate': { title: 'Translate Legal', subtitle: 'Terjemahan dokumen hukum format bilingual.' },
            'legal-opinion': { title: 'Kompas Hukum Digital', subtitle: 'Opini hukum terstruktur dari Rara AI.' },
            'litigation-document': { title: 'Litigasi Cepat', subtitle: 'Draf somasi, gugatan, dan replik dari kronologi Anda.' },
            about: { title: 'Bantuan & Tentang', subtitle: 'Panduan penggunaan dan informasi layanan.' }
        };

        function GlobalHeader({ activeTab, setActiveTab, setInitialChatData, recentDocs = [] }) {
            const [query, setQuery] = useState('');
            const [openMenu, setOpenMenu] = useState(null);
            const meta = HEADER_MODULE_META[activeTab] || { title: 'Rara AI Pro', subtitle: '' };
            const isDashboard = activeTab === 'dashboard';

            const submit = (e) => {
                e.preventDefault();
                if (!query.trim()) return;
                setInitialChatData({ text: query });
                setActiveTab('consult');
                setQuery('');
            };

            return (
                <header className="app-header flex-shrink-0">
                    <div className="h-[66px] px-4 md:px-7 flex items-center gap-3 md:gap-4">
                        <div className="min-w-0 flex-1">
                            {isDashboard ? (
                                <>
                                    <h1 className="text-[16px] md:text-[19px] font-bold text-[var(--color-text-primary)] leading-tight truncate">Selamat datang 👋</h1>
                                    <p className="hidden sm:block text-[11.5px] text-[var(--color-text-secondary)] mt-0.5 truncate">Rara AI siap membantu seluruh kebutuhan hukum Anda.</p>
                                </>
                            ) : (
                                <>
                                    <h1 className="text-[15px] md:text-[18px] font-bold text-[var(--color-text-primary)] leading-tight truncate">{meta.title}</h1>
                                    <p className="hidden sm:block text-[11.5px] text-[var(--color-text-secondary)] mt-0.5 truncate">{meta.subtitle}</p>
                                </>
                            )}
                        </div>

                        <form onSubmit={submit} className="app-header-search hidden lg:flex items-center gap-2 h-10 px-3 w-[290px] xl:w-[360px] flex-shrink-0">
                            <SearchIcon className="w-4 h-4 text-[var(--color-text-secondary)] flex-shrink-0" />
                            <input
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Cari dokumen, peraturan, atau fitur..."
                                className="w-full bg-transparent text-[12.5px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none"
                            />
                        </form>

                        <div className="flex items-center gap-0.5 flex-shrink-0">
                            <button onClick={() => setActiveTab('about')} className="header-icon-btn" title="Bantuan" aria-label="Bantuan">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
                            </button>
                            <div className="relative">
                                <button onClick={() => setOpenMenu(openMenu === 'notif' ? null : 'notif')} className="header-icon-btn relative" title="Notifikasi" aria-label="Notifikasi">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>
                                    {recentDocs.length > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#0969DA] ring-2 ring-white"></span>}
                                </button>
                                {openMenu === 'notif' && (
                                    <div className="absolute right-0 mt-2 w-[290px] bg-white border border-[var(--color-border)] rounded-xl shadow-[0_16px_40px_rgba(15,42,74,0.12)] z-50 overflow-hidden">
                                        <div className="px-3.5 py-2.5 border-b border-[var(--color-border)] flex items-center justify-between">
                                            <p className="text-[12px] font-bold text-[var(--color-text-primary)]">Aktivitas Terbaru</p>
                                            <button onClick={() => setOpenMenu(null)} className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"><XIcon className="w-3.5 h-3.5" /></button>
                                        </div>
                                        {recentDocs.length === 0 ? (
                                            <p className="px-3.5 py-6 text-center text-[11.5px] text-[var(--color-text-secondary)]">Belum ada aktivitas pada workspace ini.</p>
                                        ) : (
                                            <div className="max-h-[280px] overflow-y-auto">
                                                {recentDocs.slice(0, 5).map(doc => (
                                                    <button key={`notif-${doc.tab}-${doc.id}`} onClick={() => { setOpenMenu(null); setActiveTab(doc.tab); }} className="w-full text-left px-3.5 py-2.5 hover:bg-[#F4F8FE] border-b border-[var(--color-border)] last:border-0">
                                                        <p className="text-[11.5px] font-semibold text-[var(--color-text-primary)] truncate">{dashDocTitle(doc)}</p>
                                                        <p className="text-[10.5px] text-[var(--color-text-secondary)] mt-0.5">{dashModuleMeta(doc.tab).label} · {dashTimeAgo(doc.createdAt)}</p>
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                            <div className="relative ml-1">
                                <button onClick={() => setOpenMenu(openMenu === 'profile' ? null : 'profile')} className="flex items-center gap-1.5 pl-1 pr-1.5 py-1 rounded-xl hover:bg-[#EFF4FA] transition-colors" title="Akun">
                                    <span className="header-avatar w-9 h-9 rounded-full flex items-center justify-center text-[12px] font-bold">RA</span>
                                    <ChevronDownIcon className="w-3.5 h-3.5 text-[var(--color-text-secondary)] hidden xl:block" />
                                </button>
                                {openMenu === 'profile' && (
                                    <div className="absolute right-0 mt-2 w-[240px] bg-white border border-[var(--color-border)] rounded-xl shadow-[0_16px_40px_rgba(15,42,74,0.12)] z-50 overflow-hidden">
                                        <div className="px-3.5 py-3 border-b border-[var(--color-border)]">
                                            <p className="text-[12px] font-bold text-[var(--color-text-primary)]">Workspace Pribadi</p>
                                            <p className="text-[10.5px] text-[var(--color-text-secondary)] mt-0.5">Rara AI Pro · Legal Intelligence</p>
                                        </div>
                                        <button onClick={() => { setOpenMenu(null); setActiveTab('about'); }} className="w-full text-left px-3.5 py-2.5 text-[11.5px] text-[var(--color-text-primary)] hover:bg-[#F4F8FE]">Pengaturan akun</button>
                                        <button onClick={() => { setOpenMenu(null); setActiveTab('about'); }} className="w-full text-left px-3.5 py-2.5 text-[11.5px] text-[var(--color-text-primary)] hover:bg-[#F4F8FE] border-t border-[var(--color-border)]">Pusat bantuan</button>
                                        <a href="https://prasetia.larksuite.com/share/base/form/shrusbwFva4l9TGLQhgvlfpRFAp" target="_blank" rel="noopener noreferrer" className="block px-3.5 py-2.5 text-[11.5px] text-[var(--color-text-primary)] hover:bg-[#F4F8FE] border-t border-[var(--color-border)]">Legal Solution Support</a>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <form onSubmit={submit} className="app-header-search lg:hidden flex items-center gap-2 h-9 mx-4 mb-3 px-3">
                        <SearchIcon className="w-4 h-4 text-[var(--color-text-secondary)] flex-shrink-0" />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Cari dokumen, peraturan, atau fitur..."
                            className="w-full bg-transparent text-[12px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none"
                        />
                    </form>
                </header>
            );
        }

        function App() {
            const [db, setDb] = useState(null);
            const [userId, setUserId] = useState(null);
            const [isAuthReady, setIsAuthReady] = useState(false);
            const [activeTab, setActiveTab] = useState("dashboard");
            const [configError, setConfigError] = useState(null);
            const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
            const [initialChatData, setInitialChatData] = useState(null);
            const [activeSessionId, setActiveSessionId] = useState(null);
            const [sessions, setSessions] = useState([]);
            const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
            const [sessionToDelete, setSessionToDelete] = useState(null);
            const [recentDocs, setRecentDocs] = useState([]);
            const [docStats, setDocStats] = useState(null);
            const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';

            const collectionMap = useMemo(() => ({ 'consult': 'consultations', 'kbli-analysis': 'kbliAnalyses', 'doc-review': 'documentReviews', 'doc-translate': 'documentTranslations', 'rara-drafting': 'documentDrafts', 'legal-opinion': 'legalOpinions', 'litigation-document': 'litigationDocuments' }), []);
            const currentCollectionName = collectionMap[activeTab];

            const toggleSidebar = () => setIsSidebarCollapsed(prev => !prev);

            useEffect(() => {
                try {
                    const firebaseConfigString = typeof __firebase_config !== 'undefined' ? __firebase_config : null;
                    if (!firebaseConfigString) {
                        const defaultConfig = { apiKey: "AIzaSyAOPdEHfus5bpdLE4UWAqgzveE82bZZm8A", authDomain: "rara-ai-prod.firebaseapp.com", projectId: "rara-ai-prod", storageBucket: "rara-ai-prod.firebasestorage.app", messagingSenderId: "1070678545227", appId: "1:1070678545227:web:f5dc70bedd56aaca5d4ece", measurementId: "G-Q6BWT2DDP7" };
                        if (!firebase.apps.length) { firebase.initializeApp(defaultConfig); }
                    } else {
                        const firebaseConfig = JSON.parse(firebaseConfigString);
                        if (!firebase.apps.length) { firebase.initializeApp(firebaseConfig); }
                    }
                    const authInstance = firebase.auth();
                    const dbInstance = firebase.firestore();
                    setDb(dbInstance);
                    const initialAuthToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;
                    authInstance.onAuthStateChanged(async (user) => {
                        if (user) { setUserId(user.uid); }
                        else if (initialAuthToken) { try { await authInstance.signInWithCustomToken(initialAuthToken); } catch (error) { console.error("Custom token sign-in error:", error); try { await authInstance.signInAnonymously(); } catch (anonError) { console.error("Anonymous sign-in error:", anonError); } } }
                        else { try { await authInstance.signInAnonymously(); } catch (error) { console.error("Anonymous sign-in error:", error); } }
                        setIsAuthReady(true);
                    });
                } catch (error) { console.error(error); setConfigError(`Error Inisialisasi Firebase: ${error.message}`); setIsAuthReady(true); }
            }, []);

            useEffect(() => { setActiveSessionId(null); }, [activeTab]);

            useEffect(() => {
                if (!db || !userId || !currentCollectionName) { setSessions([]); return; }
                const collectionRef = db.collection('artifacts').doc(appId).collection('users').doc(userId).collection(currentCollectionName);
                const q = collectionRef.orderBy("createdAt", "desc");
                const unsubscribe = q.onSnapshot(snapshot => { setSessions(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))); }, console.error);
                return () => unsubscribe();
            }, [db, userId, currentCollectionName, appId]);

            // Ringkasan workspace: dokumen lintas modul untuk dashboard dan header.
            useEffect(() => {
                if (!db || !userId) return;
                let cancelled = false;
                const workspaceModules = {
                    consult: 'consultations',
                    'rara-drafting': 'documentDrafts',
                    'doc-review': 'documentReviews',
                    'doc-translate': 'documentTranslations',
                    'kbli-analysis': 'kbliAnalyses',
                    'legal-opinion': 'legalOpinions',
                    'litigation-document': 'litigationDocuments'
                };
                (async () => {
                    const results = await Promise.all(Object.entries(workspaceModules).map(async ([tab, col]) => {
                        try {
                            const snap = await db.collection('artifacts').doc(appId).collection('users').doc(userId).collection(col).get();
                            return snap.docs.map(d => ({ id: d.id, tab, ...d.data() }));
                        } catch (error) {
                            return [];
                        }
                    }));
                    if (cancelled) return;
                    const flat = results.flat();
                    const toMillis = (d) => (d.createdAt && typeof d.createdAt.toMillis === 'function') ? d.createdAt.toMillis() : 0;
                    const sorted = flat.filter(d => toMillis(d) > 0).sort((a, b) => toMillis(b) - toMillis(a));
                    setRecentDocs(sorted.slice(0, 12));
                    setDocStats({
                        total: flat.length,
                        modules: results.filter(r => r.length > 0).length,
                        modulesTotal: Object.keys(workspaceModules).length,
                        consultations: results[0] ? results[0].length : 0
                    });
                })();
                return () => { cancelled = true; };
            }, [db, userId, appId]);

            const handleDeleteSession = async () => {
                if (!db || !userId || !currentCollectionName || !sessionToDelete) return;
                try {
                    if (currentCollectionName === 'consultations') {
                        const messagesRef = db.collection('artifacts').doc(appId).collection('users').doc(userId).collection('consultations').doc(sessionToDelete.id).collection('messages');
                        const messagesSnapshot = await messagesRef.get();
                        const batch = db.batch();
                        messagesSnapshot.docs.forEach(doc => batch.delete(doc.ref));
                        await batch.commit();
                    }
                    await db.collection('artifacts').doc(appId).collection('users').doc(userId).collection(currentCollectionName).doc(sessionToDelete.id).delete();
                    if (activeSessionId === sessionToDelete.id) { setActiveSessionId(null); }
                } catch (error) { console.error("Error deleting session:", error); }
                finally { setSessionToDelete(null); setShowDeleteConfirm(false); }
            };

            const openDeleteConfirm = (session) => { setSessionToDelete(session); setShowDeleteConfirm(true); };

            const allFeatureChildren = [
                { id: 'consult', label: 'Tanya Rara', icon: <MessagesSquareIcon />, description: 'Konsultasi hukum via chat interaktif dengan AI.', tag: '' },
                { id: 'kbli-analysis', label: 'Pindai Risiko, Petakan Peluang', icon: <BuildingIcon />, description: 'Temukan kode KBLI yang tepat untuk bisnis Anda.', tag: 'AI Cerdas' },
                { id: 'rara-drafting', label: 'Rara Drafting: Sketsa Legal', icon: <PenSquareIcon />, description: 'Buat draf dokumen hukum secara otomatis.', tag: 'Otomatisasi' },
                { id: 'doc-review', label: 'Review Dokumen AI', icon: <FileSearchIcon />, description: 'Analisis risiko dan kepatuhan dokumen Anda.', tag: 'Analisis' },
                { id: 'doc-translate', label: 'Translate Dokumen Legal', icon: <LanguagesIcon />, description: 'Terjemahkan dokumen legal dengan format bilingual (Indonesia-English).', tag: 'Bilingual' },
                { id: 'legal-opinion', label: 'Kompas Hukum Digital', icon: <GavelIcon />, description: 'Dapatkan opini hukum terstruktur dari Rara AI.', tag: 'Opini' },
                { id: 'litigation-document', label: 'Litigasi Cepat', icon: <ScaleIcon />, description: 'Siapkan somasi, gugatan, atau replik hanya dalam hitungan menit.', tag: 'Formulir' },
                { id: 'digisign', label: 'E-sign', icon: <FileSignatureIcon />, description: 'Layanan tanda tangan digital yang aman dan terverifikasi.', tag: 'Eksternal', href: 'https://rara-digisign-2473f.web.app/' },
                { id: 'dokumen-review', label: 'Dokumen Review', icon: <FileSignatureIcon />, description: 'Layanan review dokumen via Lark.', tag: 'Eksternal', href: 'https://prasetia.sg.larksuite.com/share/base/form/shrlg5zn2VGl14qS7jKtK7vBtug' },
                { id: 'lark-mou-general', label: 'Generate MOU (Umum)', icon: <FileSignatureIcon />, description: 'Generate MOU general via formulir Lark.', tag: 'Eksternal', href: 'https://prasetia.sg.larksuite.com/share/base/form/shrlg77R40FlG1YCj4eHJQZvDRb' },
                { id: 'lark-pks-konsultan', label: 'Generate PKS Konsultan', icon: <BuildingIcon />, description: 'Generate PKS dengan Konsultan Bisnis (Khusus PT Prasetia Dwidharma Teknologi).', tag: 'Eksternal', href: 'https://prasetia.sg.larksuite.com/share/base/form/shrlgrHu6AI8vwO9Z8aXwQgtUzc' },
                { id: 'lark-berita-acara', label: 'Generate Berita Acara', icon: <GavelIcon />, description: 'Generate Berita Acara Kesepakatan (Khusus PT Prasetia Dwidharma Teknologi).', tag: 'Eksternal', href: 'https://prasetia.sg.larksuite.com/share/base/form/shrlge60qLe2BN14td0iauX4pNc' },
                { id: 'lark-nda', label: 'Generate Perjanjian Kerahasiaan (NDA)', icon: <ScaleIcon />, description: 'Generate Perjanjian Kerahasiaan (NDA) via formulir Lark.', tag: 'Eksternal', href: 'https://prasetia.sg.larksuite.com/share/base/form/shrlg8PSkKniwvGWoTtXaysOzxe' },
                { id: 'lark-surat-kuasa', label: 'Generate Surat Kuasa', icon: <PenSquareIcon />, description: 'Generate Surat Kuasa (Khusus Project PT Prasetia Dwidharma).', tag: 'Eksternal', href: 'https://prasetia.sg.larksuite.com/share/base/form/shrlgF7LT9IQaoGQQ7b3GdsBVrb' },
                { id: 'lark-legal-support', label: 'Legal Solution Support', icon: <InfoIcon />, description: 'Formulir untuk Legal Solution Support via Lark.', tag: 'Eksternal', href: 'https://prasetia.larksuite.com/share/base/form/shrusbwFva4l9TGLQhgvlfpRFAp' }
            ];

            const larkFeatureIds = [
                // 'digisign', <-- DIKEMBALIKAN ke grup fitur internal
                'lark-mou-general', 'lark-pks-konsultan', 'lark-berita-acara',
                'lark-nda', 'lark-surat-kuasa'
            ];
            const internalFeatureChildren = allFeatureChildren.filter(item => !larkFeatureIds.includes(item.id));
            const larkFeatureChildren = allFeatureChildren.filter(item => larkFeatureIds.includes(item.id));

            const legalAppIds = ['rara-drafting', 'doc-review', 'doc-translate', 'kbli-analysis', 'legal-opinion', 'litigation-document', 'digisign'];
            const legalAppChildren = internalFeatureChildren.filter(item => legalAppIds.includes(item.id));
            const businessChildren = internalFeatureChildren.filter(item => ['lark-legal-support', 'dokumen-review'].includes(item.id));

            const menuItems = [
                { id: 'dashboard', label: 'Dashboard', icon: <HomeIcon />, group: 'Beranda' },
                { id: 'consult', label: 'Tanya Rara', icon: <MessagesSquareIcon />, group: 'Beranda' },
                { id: 'features', label: 'Aplikasi Hukum', icon: <SparklesIcon />, children: legalAppChildren },
                { id: 'templates', label: 'Template & Formulir', icon: <GridIcon />, children: larkFeatureChildren },
                { id: 'business', label: 'Solusi Bisnis', icon: <BuildingIcon />, children: businessChildren },
                { id: 'about', label: 'Bantuan', icon: <InfoIcon />, group: 'Pengaturan' }
            ];

            const dashboardFeatureItems = allFeatureChildren; // Dashboard gets ALL features
            const allNavigableItems = menuItems.flatMap(item => item.children ? item.children : item);
            const mobileNavItems = menuItems.filter(item => ['dashboard', 'consult', 'about'].includes(item.id));

            const renderActiveComponent = () => {
                const commonProps = { db, userId, activeSessionId, setActiveSessionId, sessions, onDeleteSession: openDeleteConfirm };
                switch (activeTab) {
                    case 'dashboard': return <Dashboard setActiveTab={setActiveTab} setInitialChatData={setInitialChatData} menuItems={dashboardFeatureItems} recentDocs={recentDocs} docStats={docStats} />;
                    case 'consult': return <ConsultationCard {...commonProps} setActiveTab={setActiveTab} initialChatData={initialChatData} setInitialChatData={setInitialChatData} />;
                    case 'kbli-analysis': return <KbliAnalysisCard {...commonProps} />;
                    case 'doc-review': return <DocumentReviewCard {...commonProps} />;
                    case 'doc-translate': return <DocumentTranslateCard {...commonProps} />;
                    case 'rara-drafting': return <RaraDraftingCard {...commonProps} setActiveTab={setActiveTab} setInitialChatData={setInitialChatData} />;
                    case 'legal-opinion': return <LegalOpinionCard {...commonProps} />;
                    case 'litigation-document': return <LitigationDocumentCard {...commonProps} />;
                    case 'about': return <AboutCard />;
                    default: return <Dashboard setActiveTab={setActiveTab} setInitialChatData={setInitialChatData} menuItems={dashboardFeatureItems} recentDocs={recentDocs} docStats={docStats} />;
                }
            };

            if (configError) { return (<div className="loader-container p-4"><h2 className="text-xl font-bold text-red-600 mb-4">Kesalahan Konfigurasi</h2><p className="max-w-lg">{configError}</p></div>); }
            if (!isAuthReady) { return (<div className="loader-container"><div className="loader-spinner"></div><p>Menyiapkan koneksi aman...</p></div>); }

            return (
                <div className="flex h-screen overflow-hidden bg-[var(--color-background)]">
                    <ConfirmationModal isOpen={showDeleteConfirm} onClose={() => setShowDeleteConfirm(false)} onConfirm={handleDeleteSession} title={`Hapus Riwayat`}>
                        {/* TIDAK ADA PERUBAHAN DI SINI, TAPI FIX DI ATAS AKAN MENYELESAIKANNYA */}
                        <p>Apakah Anda yakin ingin menghapus riwayat ini secara permanen? Tindakan ini tidak dapat diurungkan.</p>
                    </ConfirmationModal>
                    <Sidebar activeItem={activeTab} setActiveItem={setActiveTab} menuItems={menuItems} isCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar} sessions={sessions} activeSessionId={activeSessionId} onSessionSelect={setActiveSessionId} onNewSession={() => setActiveSessionId(null)} onDeleteSession={openDeleteConfirm} isHistoryVisible={!!currentCollectionName} />
                    <div className="flex-1 flex flex-col h-screen overflow-hidden min-w-0">
                        {(activeTab !== 'consult' && activeTab !== 'rara-drafting') && (
                            <GlobalHeader activeTab={activeTab} setActiveTab={setActiveTab} setInitialChatData={setInitialChatData} recentDocs={recentDocs} />
                        )}
                        <main className="flex-1 overflow-y-auto pb-16 md:pb-0">
                            {activeTab === 'consult' ? (
                                <div className="h-full">
                                    {renderActiveComponent()}
                                </div>
                            ) : (
                                <div className="max-w-[1400px] mx-auto px-4 py-5 md:px-7 md:py-6">
                                    {renderActiveComponent()}
                                </div>
                            )}
                        </main>
                        <MobileBottomNav activeItem={activeTab} setActiveItem={setActiveTab} menuItems={mobileNavItems} />
                    </div>
                </div>
            );
        }
        // --- END: Main App Component ---

        // --- Render the App to the DOM ---
        const container = document.getElementById('root');
        const root = ReactDOM.createRoot(container);
        root.render(<App />);

    