// ==UserScript==
// @name         Eruda
// @description  Simple userscript that loads eruda console.
// @match        *://*/*?*loaderuda=1*
// @version      2026-06-18
// @namespace    https://github.com/54145a
// @require      https://cdn.bootcdn.net/ajax/libs/eruda/3.4.3/eruda.min.js
// @grant        none
// ==/UserScript==
(function () {
    "use strict";
    if(!window.eruda) return;
    try {
        //let initCmdId;
        function initEruda() {
            //GM_unregisterMenuCommand(initCmdId);
            window.eruda.init();
            window.eruda.show();
            //window.eruda.get("console").config.set("displayIfErr", true);
        }
        //initCmdId = GM_registerMenuCommand("init()", initEruda)
        initEruda();
    } catch (e) {
        prompt("", e);
    }
}());
