// ==UserScript==
// @name         YouTube Timestamp Saver UI (Auto-Hide)
// @namespace    https://tampermonkey.net/
// @version      1.2
// @description  Save & restore timestamps with S/R and UI that only shows when a timestamp exists
// @match        https://www.youtube.com/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const STORAGE_KEY = 'yt_saved_timestamp';
    let savedTime = localStorage.getItem(STORAGE_KEY)
        ? parseFloat(localStorage.getItem(STORAGE_KEY))
        : null;

    // --- Create UI box ---
    const box = document.createElement('div');
    box.style.position = 'fixed';
    box.style.top = '10px';
    box.style.right = '10px';
    box.style.zIndex = '999999';
    box.style.background = 'rgba(0,0,0,0.7)';
    box.style.color = 'white';
    box.style.padding = '10px 14px';
    box.style.borderRadius = '6px';
    box.style.fontSize = '14px';
    box.style.fontFamily = 'Arial, sans-serif';
    box.style.userSelect = 'none';
    box.style.minWidth = '140px';
    box.style.boxShadow = '0 0 8px rgba(0,0,0,0.5)';
    box.style.display = savedTime !== null ? 'block' : 'none';

    const timeLabel = document.createElement('div');
    timeLabel.textContent = savedTime !== null
        ? `Saved: ${savedTime.toFixed(2)}s`
        : ``;

    const delBtn = document.createElement('button');
    delBtn.textContent = "Delete";
    delBtn.style.marginTop = '8px';
    delBtn.style.width = '100%';
    delBtn.style.cursor = 'pointer';
    delBtn.style.border = 'none';
    delBtn.style.padding = '6px';
    delBtn.style.borderRadius = '4px';
    delBtn.style.background = '#d9534f';
    delBtn.style.color = 'white';
    delBtn.style.fontWeight = 'bold';

    delBtn.onclick = () => {
        savedTime = null;
        localStorage.removeItem(STORAGE_KEY);
        box.style.display = 'none';
        console.log("🗑️ Timestamp deleted");
    };

    box.appendChild(timeLabel);
    box.appendChild(delBtn);
    document.body.appendChild(box);

    // --- Keyboard handlers ---
    document.addEventListener('keydown', (e) => {
        const video = document.querySelector('video');
        if (!video) return;

        // (S) Save timestamp
        if (e.key.toLowerCase() === 's' && !e.ctrlKey && !e.altKey && !e.metaKey) {
            savedTime = video.currentTime;
            localStorage.setItem(STORAGE_KEY, savedTime);

            timeLabel.textContent = `Saved: ${savedTime.toFixed(2)}s`;
            box.style.display = 'block';

            console.log(`💾 Saved timestamp: ${savedTime.toFixed(2)}s`);
        }

        // (R) Restore timestamp
        if (e.key.toLowerCase() === 'r' && !e.ctrlKey && !e.altKey && !e.metaKey) {
            if (savedTime !== null) {
                video.currentTime = savedTime;
                console.log(`⏩ Jumped to: ${savedTime.toFixed(2)}s`);
            } else {
                console.log("⚠️ No saved timestamp (press S)");
            }
        }
    });
})();
