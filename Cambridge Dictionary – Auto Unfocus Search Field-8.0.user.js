
// ==UserScript==
// @name         Cambridge Dictionary – Auto Unfocus Search Field
// @namespace    cambridge-vimium
// @version      8.0
// @description  Automatically unfocuses the search input on Cambridge Dictionary after page load.
// @match        https://dictionary.cambridge.org/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(() => {
    "use strict";

    if (!location.pathname.startsWith("/dictionary/")) {
        return;
    }

    function releaseFocus() {
        const input = document.getElementById("searchword");

        if (!input) return;

        if (document.activeElement === input) {
            // Simulate right mouse click on empty page area
            const target = document.body;

            target.dispatchEvent(new MouseEvent("mousedown", {
                bubbles: true,
                cancelable: true,
                button: 2,
                buttons: 2,
                view: window
            }));

            target.dispatchEvent(new MouseEvent("mouseup", {
                bubbles: true,
                cancelable: true,
                button: 2,
                buttons: 0,
                view: window
            }));

            input.blur();
        }
    }

    setTimeout(releaseFocus, 300);
    setTimeout(releaseFocus, 800);
    setTimeout(releaseFocus, 1500);

})();
