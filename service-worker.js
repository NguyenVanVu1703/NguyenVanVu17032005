
const CACHE_NAME = 'gold-hunter-v23-pwa-v2';

const APP_FILES = [
    './',
    './index.html',
    './manifest.webmanifest',

    // CSS
    './style.css',
    './flashcards.css',
    './heroes.css',
    './skyline.css',
    './skyline14.css',
    './skyline19.css',
    './skyline20.css',
    './progress23.css',

    // JavaScript
    './data.js',
    './audio.js',
    './game.js',
    './flashcard-pos.js',
    './flashcard-examples.js',
    './sentence-challenge.js',
    './flashcards.js',
    './builder.js',
    './adventure.js',
    './heroes.js',
    './skyline.js',
    './skyline14.js',
    './boot.js',
    './skyline19.js',
    './firebase-config.js',
    './progress23.js',

    // PWA icons
    './pwa-icons/icon-192.png',
    './pwa-icons/icon-512.png',

    // Main assets
    './assets/concept.webp',
    './assets/hsk1.tsv',
    './assets/hsk2.tsv',
    './assets/hsk3.tsv',
    './assets/hsk4.tsv',
    './assets/menu.webp',
    './assets/mine.webp',
    './assets/miner_0.webp',
    './assets/miner_1.webp',
    './assets/miner_2.webp',
    './assets/miner_3.webp',
    './assets/miner_4.webp',
    './assets/miner_5.webp',
    './assets/mine_clean.webp',

    // V6 - V7 graphics
    './assets/v6_lantern.webp',
    './assets/v6_map1.webp',
    './assets/v6_texture.webp',
    './assets/v6_world1.webp',
    './assets/v6_world2.webp',
    './assets/v6_world3.webp',
    './assets/v6_world4.webp',
    './assets/v7_levels.webp',
    './assets/v7_levels_other.webp',
    './assets/v7_level_open.webp',
    './assets/v7_menu.webp',
    './assets/v7_start.webp',
    './assets/v7_world1.webp',
    './assets/v7_world2.webp',
    './assets/v7_world3.webp',
    './assets/v7_world4.webp',
    './assets/world1.webp',
    './assets/world2.webp',
    './assets/world3.webp',
    './assets/world4.webp',

    // Camp
    './assets/camp/bag.svg',
    './assets/camp/book.svg',
    './assets/camp/coins.svg',
    './assets/camp/egg.svg',
    './assets/camp/forge.svg',
    './assets/camp/quest.svg',
    './assets/camp/stable.svg',
    './assets/camp/store.svg',
    './assets/camp/treasure.svg',

    // Chests
    './assets/chests/bronze.svg',
    './assets/chests/crystal.svg',
    './assets/chests/gold.svg',

    // Heroes
    './assets/heroes/female_0.webp',
    './assets/heroes/female_1.webp',
    './assets/heroes/female_2.webp',
    './assets/heroes/female_3.webp',
    './assets/heroes/female_4.webp',
    './assets/heroes/female_5.webp',
    './assets/heroes/female_6.webp',
    './assets/heroes/female_7.webp',
    './assets/heroes/female_preview.webp',
    './assets/heroes/male_0.webp',
    './assets/heroes/male_1.webp',
    './assets/heroes/male_2.webp',
    './assets/heroes/male_3.webp',
    './assets/heroes/male_4.webp',
    './assets/heroes/male_5.webp',
    './assets/heroes/male_6.webp',
    './assets/heroes/male_7.webp',
    './assets/heroes/male_preview.webp',
    './assets/heroes/winch.webp',
    './assets/heroes/winch_drum.webp',
    './assets/heroes/winch_frame.webp',

    // Pets
    './assets/pets/dragon.svg',
    './assets/pets/fox.svg',
    './assets/pets/owl.svg',
    './assets/pets/phoenix.svg',
    './assets/pets/qilin.svg',
    './assets/pets/wolf.svg',

    // Shop
    './assets/shop/basic.svg',
    './assets/shop/bronze.svg',
    './assets/shop/charm.svg',
    './assets/shop/crystal.svg',
    './assets/shop/dragon.svg',
    './assets/shop/gold.svg',
    './assets/shop/lantern.svg',
    './assets/shop/lava.svg',
    './assets/shop/magnet.svg',
    './assets/shop/pick.svg',
    './assets/shop/rewind.svg',
    './assets/shop/rope.svg',
    './assets/shop/scroll.svg',
    './assets/shop/slow.svg',
    './assets/shop/time.svg',

    // Skyline
    './assets/skyline/city.svg',
    './assets/skyline/district1.svg',
    './assets/skyline/district2.svg',
    './assets/skyline/district3.svg',
    './assets/skyline/district4.svg',
    './assets/skyline/mine.svg',
    './assets/skyline/ship.svg',
    './assets/skyline/sky.svg',
    './assets/skyline/world14_1.webp',
    './assets/skyline/world14_2.webp',
    './assets/skyline/world14_3.webp',
    './assets/skyline/world14_4.webp',

    // V17
    './assets/v17/blimp_small.webp',
    './assets/v17/blimp_small_alt.webp',
    './assets/v17/ship_left.webp',
    './assets/v17/ship_right.webp',

    // V18
    './assets/v18/blimp_cutout.png',
    './assets/v18/ship_left_cutout.png',
    './assets/v18/ship_right_cutout.png',

    // V19
    './assets/v19/blimp.png',
    './assets/v19/ship_left.png',
    './assets/v19/ship_right.png',

    // V20
    './assets/v20/blimp.png',
    './assets/v20/ship_left.png',
    './assets/v20/ship_right.png'
];

// INSTALL: Tai va luu toan bo tai nguyen
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(APP_FILES))
            .then(() => self.skipWaiting())
    );
});

// ACTIVATE: Don cache cu va kich hoat phien ban moi
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(
                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            ))
            .then(() => self.clients.claim())
    );
});

// FETCH: Ho tro chay game khi offline
self.addEventListener('fetch', event => {
    const request = event.request;

    if (request.method !== 'GET') return;

    const url = new URL(request.url);

    if (url.origin !== self.location.origin) return;

    // Trang game: uu tien Internet, mat mang thi dung cache
    if (request.mode === 'navigate') {
        event.respondWith(
            (async () => {
                try {
                    const response = await fetch(request);

                    if (response.ok) {
                        const cache = await caches.open(CACHE_NAME);
                        await cache.put('./index.html', response.clone());
                    }

                    return response;
                } catch (error) {
                    const cache = await caches.open(CACHE_NAME);

                    return await cache.match('./index.html')
                        || await cache.match('./');
                }
            })()
        );

        return;
    }

    // Tai tai nguyen tu cache truoc
    event.respondWith(
        (async () => {
            const cache = await caches.open(CACHE_NAME);

            const cached = await cache.match(request, {
                ignoreSearch: true
            });

            if (cached) return cached;

            try {
                const response = await fetch(request);

                if (response.ok) {
                    await cache.put(request, response.clone());
                }

                return response;
            } catch (error) {
                return new Response(
                    'Tai nguyen chua duoc luu. Hay mo game khi co Internet.',
                    {
                        status: 503,
                        headers: {
                            'Content-Type': 'text/plain; charset=utf-8'
                        }
                    }
                );
            }
        })()
    );
});
