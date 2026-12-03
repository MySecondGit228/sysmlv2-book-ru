// Language switcher for EN/RU bilingual edition
// Maps chapter slugs between English and Russian builds.
(function() {
    'use strict';

    var CHAPTER_PATTERN = /^ch(\d{2})-/;
    var APPENDIX_PATTERN = /^appendix-([a-j])-/;
    var LANGREF_PATTERN = /^language-reference\//;

    // Map English chapter numbers to Russian file names.
    // Russian files use translated slugs.
    var CHAPTER_MAP = {
        'ch01-why-textual-sysml': 'ch01-pochemu-textovyy-sysml-v2',
        'ch02-first-model': 'ch02-pervaya-model',
        'ch03-definitions-and-usages': 'ch03-definitions-i-usages',
        'ch04-packages-and-imports': 'ch04-pakety-i-importy',
        'ch05-structure': 'ch05-struktura',
        'ch06-connections-and-interfaces': 'ch06-soedineniya-i-interfeysy',
        'ch07-actions': 'ch07-deystviya',
        'ch08-states': 'ch08-sostoyaniya',
        'ch09-expressions-and-constraints': 'ch09-vyrazheniya-i-ogranicheniya',
        'ch10-requirements-and-verification': 'ch10-trebovaniya-i-verifikatsiya',
        'ch11-complete-system': 'ch11-polnaya-model-sistemy',
        'ch12-specialization-and-redefinition': 'ch12-specializatsiya-i-pereopredelenie',
        'ch13-metadata-and-views': 'ch13-metadannye-i-predstavleniya',
        'ch14-libraries': 'ch14-biblioteki',
        'ch15-projects-and-workspaces': 'ch15-proekty-i-rabochie-prostranstva',
        'ch16-running-your-model': 'ch16-zapusk-vashiy-modeli'
    };

    var APPENDIX_MAP = {
        'appendix-a-syntax-reference': 'appendix-a-sintaksis',
        'appendix-b-migration': 'appendix-b-migratsiya',
        'appendix-c-api': 'appendix-c-api',
        'appendix-d-tooling-notes': 'appendix-d-zametki-po-instrumentam',
        'appendix-e-physics-reference': 'appendix-e-fizika',
        'appendix-f-diagnostic-codes': 'appendix-f-diagnosticheskie-kody',
        'appendix-g-relationship-kinds': 'appendix-g-vidy-otnosheniy',
        'appendix-h-lexical-reference': 'appendix-h-leksika',
        'appendix-i-review-checklists': 'appendix-i-check-listy',
        'appendix-j-occurrences-and-time': 'appendix-j-ekzempljary-i-vremya'
    };

    var LANGREF_MAP = {
        'language-reference/index': 'language-reference/index',
        'language-reference/behavior': 'language-reference/povedenie',
        'language-reference/cases': 'language-reference/sluchai',
        'language-reference/connection': 'language-reference/soedinenie',
        'language-reference/expression': 'language-reference/vyrazhenie',
        'language-reference/implementation': 'language-reference/realizatsiya',
        'language-reference/library': 'language-reference/biblioteka',
        'language-reference/metadata': 'language-reference/metadannye',
        'language-reference/requirements': 'language-reference/trebovaniya',
        'language-reference/state-machine': 'language-reference/konechnyy-avtomat',
        'language-reference/structure': 'language-reference/struktura',
        'language-reference/validation': 'language-reference/proverka',
        'language-reference/views': 'language-reference/predstavleniya'
    };

    function getCurrentSlug() {
        var path = window.location.pathname;
        // Remove trailing .html
        path = path.replace(/\.html$/, '');
        var basename = path.split('/').pop();
        return basename || '';
    }

    function getLanguage() {
        var path = window.location.pathname;
        if (path.indexOf('/en/') !== -1 || path.indexOf('/en.html') !== -1) return 'en';
        if (path.indexOf('/ru/') !== -1 || path.indexOf('/ru.html') !== -1) return 'ru';
        // Check if we're in a build output directory
        if (path.indexOf('/en/') !== -1) return 'en';
        if (path.indexOf('/ru/') !== -1) return 'ru';
        return 'en'; // default
    }

    function translateSlug(slug, map) {
        return map[slug] || null;
    }

    function getBasePath() {
        var path = window.location.pathname;
        // Find the base: everything before the current page slug
        var parts = path.split('/');
        // Remove filename
        parts.pop();

        // Detect current language base
        var currentLang = getLanguage();
        if (currentLang === 'en') return '/en/';
        if (currentLang === 'ru') return '/ru/';
        return '/';
    }

    function switchLanguage() {
        var currentLang = getLanguage();
        var targetLang = currentLang === 'en' ? 'ru' : 'en';
        var currentSlug = getCurrentSlug();

        // Try to find matching page in the other language
        var targetSlug = null;

        if (CHAPTER_MAP[currentSlug]) {
            targetSlug = targetLang === 'ru' ? CHAPTER_MAP[currentSlug] :
                reverseMap(currentSlug, CHAPTER_MAP);
        } else if (APPENDIX_MAP[currentSlug]) {
            targetSlug = targetLang === 'ru' ? APPENDIX_MAP[currentSlug] :
                reverseMap(currentSlug, APPENDIX_MAP);
        } else if (LANGREF_MAP[currentSlug]) {
            targetSlug = targetLang === 'ru' ? LANGREF_MAP[currentSlug] :
                reverseMap(currentSlug, LANGREF_MAP);
        } else if (currentSlug === '' || currentSlug === 'index') {
            targetSlug = targetLang === 'ru' ? 'index' : 'index';
        }

        // Fallback: try to find by chapter number
        if (!targetSlug) {
            var match = currentSlug.match(CHAPTER_PATTERN);
            if (match) {
                var num = match[1];
                var keys = Object.keys(CHAPTER_MAP);
                for (var i = 0; i < keys.length; i++) {
                    var keyNum = keys[i].match(CHAPTER_PATTERN);
                    if (keyNum && keyNum[1] === num) {
                        targetSlug = targetLang === 'ru' ? CHAPTER_MAP[keys[i]] : keys[i];
                        break;
                    }
                }
            }
        }

        if (!targetSlug) {
            var am = currentSlug.match(APPENDIX_PATTERN);
            if (am) {
                var letter = am[1];
                var akeys = Object.keys(APPENDIX_MAP);
                for (var j = 0; j < akeys.length; j++) {
                    var akeyNum = akeys[j].match(APPENDIX_PATTERN);
                    if (akeyNum && akeyNum[1] === letter) {
                        targetSlug = targetLang === 'ru' ? APPENDIX_MAP[akeys[j]] : akeys[j];
                        break;
                    }
                }
            }
        }

        if (!targetSlug) {
            var lr = currentSlug.match(LANGREF_PATTERN);
            if (lr) {
                var rest = currentSlug.substring('language-reference/'.length);
                if (LANGREF_MAP[rest]) {
                    targetSlug = targetLang === 'ru' ?
                        'language-reference/' + LANGREF_MAP[rest] :
                        'language-reference/' + rest;
                }
            }
        }

        var basePath = targetLang === 'ru' ? '/ru/' : '/en/';
        if (targetSlug) {
            window.location.href = basePath + targetSlug + '.html';
        } else {
            window.location.href = basePath;
        }
    }

    function reverseMap(value, map) {
        for (var key in map) {
            if (map[key] === value) return key;
        }
        return null;
    }

    // Inject language switcher button
    function injectSwitcher() {
        // Look for the top navigation area
        var nav = document.querySelector('.topbar');
        if (!nav) {
            nav = document.querySelector('header');
        }
        if (!nav) {
            // Try sidebar
            nav = document.querySelector('.sidebar');
        }

        var switcher = document.createElement('div');
        switcher.className = 'lang-switcher';
        switcher.innerHTML = '<button id="lang-switch-btn" title="Switch language" aria-label="Switch language">EN / RU</button>';

        var style = document.createElement('style');
        style.textContent = '.lang-switcher { margin: 0 8px; } #lang-switch-btn { background: none; border: 1px solid var(--table-border-color, #ccc); border-radius: 4px; padding: 4px 10px; cursor: pointer; font-size: 0.85em; color: var(--fg, #333); } #lang-switch-btn:hover { background: var(--table-header-bg, #f0f0f0); }';
        document.head.appendChild(style);

        if (nav) {
            nav.appendChild(switcher);
        } else {
            // Fallback: add to body
            document.body.insertBefore(switcher, document.body.firstChild);
        }

        document.getElementById('lang-switch-btn').addEventListener('click', switchLanguage);
    }

    // Wait for DOM
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectSwitcher);
    } else {
        injectSwitcher();
    }
})();
