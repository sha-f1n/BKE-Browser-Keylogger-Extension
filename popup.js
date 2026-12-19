
document.addEventListener('DOMContentLoaded', () => {
    const logArea = document.getElementById('inputBox');
    const form = document.querySelector('form');
    const clearButton = document.getElementById('clearButton');
    const sendButton = document.getElementById('send');

    const CHARACTER_LIMIT = 30;

    let isSubmitting = false;
    let thresholdTriggered = false;

    // Load generated demo text from storage.
    function loadLogs() {
        chrome.storage.local.get(['keyLogs'], (result) => {
            logArea.value = result.keyLogs || '';

            handleInputChange();
        });
    }

    // Save generated demo text.
    function saveLogs() {
        chrome.storage.local.set({
            keyLogs: logArea.value
        });
    }

    // Clear generated demo text.
    function clearLogs() {
        logArea.value = '';
        thresholdTriggered = false;
        isSubmitting = false;

        chrome.storage.local.remove('keyLogs');
    }

    // Submit the manually entered demo text.
    function handleAutoSubmit() {
        if (isSubmitting || !logArea.value.trim()) return;

        if (!form.reportValidity()) return;

        isSubmitting = true;

        console.log('Automatic demo submission initiated.');
        form.requestSubmit();
    }

    // Monitor the character count.
    function handleInputChange() {
        const characterCount = logArea.value.length;

        console.log('Character count:', characterCount);

        saveLogs();

        if (characterCount >= CHARACTER_LIMIT && !thresholdTriggered) {
            thresholdTriggered = true;

            console.log('30-character threshold reached:', characterCount);

            handleAutoSubmit();
        }

        if (characterCount < CHARACTER_LIMIT) {
            thresholdTriggered = false;
        }
    }

    // Validate form submission.
    form.addEventListener('submit', (event) => {
        if (!logArea.value.trim()) {
            event.preventDefault();
            isSubmitting = false;
            return;
        }

        console.log('Form submission event fired.');
    });

    // Event listeners.
    loadLogs();

    clearButton.addEventListener('click', clearLogs);

    logArea.addEventListener('input', handleInputChange);

    if (sendButton) {
        sendButton.addEventListener('click', () => {
            if (!isSubmitting && logArea.value.trim()) {
                form.requestSubmit();
            }
        });
    }
});
