// GENUARY 2025 CHATBOT - Terminal Controller

const bot = new RiveScript();
const chatLog = document.getElementById('chat-log');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const statusText = document.getElementById('status-text');
const statusSketch = document.getElementById('status-sketch');

// Sketch viewer elements
const sketchViewer = document.getElementById('sketch-viewer');
const sketchIframe = document.getElementById('sketch-iframe');
const sketchTitle = document.getElementById('sketch-viewer-title');
const sketchOpenBtn = document.getElementById('sketch-open-btn');
const sketchCloseBtn = document.getElementById('sketch-close-btn');

let currentSketchNum = null;
let isTyping = false;
let skipTyping = false;

// Brain files to load
const brainFiles = [
    'brain/begin.rive',
    'brain/greetings.rive',
    'brain/navigation.rive',
    'brain/sketches.rive',
    'brain/techniques.rive',
    'brain/history.rive'
];

// --- Utilities ---

function delay(ms) {
    return new Promise(r => setTimeout(r, ms));
}

function updateStatus(text, sketch) {
    statusText.textContent = text;
    if (sketch !== undefined) {
        statusSketch.textContent = sketch;
    }
}

// --- Typing Animation ---

function parseHtmlSegments(html) {
    const segments = [];
    let i = 0;
    while (i < html.length) {
        if (html[i] === '<') {
            // Treat <code>...</code> as a single block
            if (html.substring(i, i + 6) === '<code>') {
                const closeIdx = html.indexOf('</code>', i);
                if (closeIdx !== -1) {
                    segments.push(html.substring(i, closeIdx + 7));
                    i = closeIdx + 7;
                    continue;
                }
            }
            // Other HTML tags
            const end = html.indexOf('>', i);
            if (end !== -1) {
                segments.push(html.substring(i, end + 1));
                i = end + 1;
                continue;
            }
        }
        segments.push(html[i]);
        i++;
    }
    return segments;
}

async function typeText(element, html, speed) {
    isTyping = true;
    skipTyping = false;

    const segments = parseHtmlSegments(html);
    let buffer = '';

    for (const segment of segments) {
        if (skipTyping) break;

        buffer += segment;

        // Pause only on plain text characters (not HTML tags/blocks)
        if (!segment.startsWith('<') && segment.length === 1) {
            element.innerHTML = buffer + '<span class="typing-cursor">█</span>';
            chatLog.scrollTop = chatLog.scrollHeight;
            await new Promise(r => setTimeout(r, speed));
        } else {
            // HTML tags and code blocks appear instantly
            element.innerHTML = buffer + '<span class="typing-cursor">█</span>';
            chatLog.scrollTop = chatLog.scrollHeight;
        }
    }

    // Remove cursor, show final content
    element.innerHTML = html;
    isTyping = false;
}

// --- Sketch Viewer ---

function showSketch(num) {
    currentSketchNum = num;
    sketchTitle.textContent = 'SKETCH ' + num;
    sketchIframe.src = '../sketch-' + num + '/index.html';
    sketchViewer.classList.remove('hidden');

    // CRT turn-on animation
    sketchViewer.classList.remove('viewer-animate');
    void sketchViewer.offsetWidth;
    sketchViewer.classList.add('viewer-animate');

    updateStatus('READY', 'SKETCH ' + num + ' LOADED');
    chatLog.scrollTop = chatLog.scrollHeight;
}

function closeSketch() {
    sketchViewer.classList.add('hidden');
    sketchViewer.classList.remove('viewer-animate');
    sketchIframe.src = '';
    currentSketchNum = null;
    updateStatus('READY', 'NO SKETCH LOADED');
}

function openSketchInTab() {
    if (currentSketchNum !== null) {
        window.open('../sketch-' + currentSketchNum + '/index.html', '_blank');
    }
}

// --- Messages ---

function addSystemMessage(text) {
    const msg = document.createElement('div');
    msg.className = 'message system';
    msg.textContent = text;
    chatLog.appendChild(msg);
    chatLog.scrollTop = chatLog.scrollHeight;
}

async function addMessage(text, sender) {
    const msg = document.createElement('div');
    msg.className = `message ${sender}`;

    // Extract [SKETCH:N] marker
    let sketchNum = null;
    const markerMatch = text.match(/\[SKETCH:(\d+)\]/);
    if (markerMatch) {
        sketchNum = markerMatch[1];
        text = text.replace(/\[SKETCH:\d+\]/g, '');
    }

    // Format code blocks
    const formatted = text.replace(/`([^`]+)`/g, '<code>$1</code>');

    chatLog.appendChild(msg);

    if (sender === 'bot') {
        // Adaptive speed: longer messages type faster
        const speed = Math.max(4, Math.min(18, 600 / text.length));
        await typeText(msg, formatted, speed);
    } else {
        msg.innerHTML = formatted;
    }

    // Sketch interaction
    if (sender === 'bot' && sketchNum !== null) {
        if (text.match(/LOADING SKETCH \d+/i)) {
            // "show" command -> auto-open viewer, no button needed
            showSketch(sketchNum);
        } else {
            // Description -> add show button
            const btn = document.createElement('button');
            btn.className = 'sketch-show-btn';
            btn.textContent = '[ SHOW SKETCH ' + sketchNum + ' ]';
            btn.addEventListener('click', () => showSketch(sketchNum));
            msg.appendChild(btn);
        }
    }

    chatLog.scrollTop = chatLog.scrollHeight;
}

// --- Send ---

async function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    // If typing, skip instead of sending
    if (isTyping) {
        skipTyping = true;
        return;
    }

    addMessage(text, 'user');
    userInput.value = '';
    userInput.focus();

    updateStatus('PROCESSING...');

    try {
        let reply = await bot.reply('local-user', text);

        // Fallback: inject marker if reply starts with SKETCH N:
        if (!reply.match(/\[SKETCH:\d+\]/)) {
            const sketchMention = reply.match(/^SKETCH (\d+):/);
            if (sketchMention) {
                reply += '[SKETCH:' + sketchMention[1] + ']';
            }
        }

        await addMessage(reply, 'bot');
        updateStatus('READY');
    } catch (error) {
        console.error('Error getting reply:', error);
        await addMessage('ERROR: BOT MALFUNCTION.', 'bot');
        updateStatus('ERROR');
    }
}

// --- Boot Sequence ---

async function initBot() {
    addSystemMessage('INITIALIZING GENUARY TERMINAL...');
    await delay(200);
    addSystemMessage('LOADING RIVESCRIPT ENGINE...');

    try {
        await bot.loadFile(brainFiles);
        bot.sortReplies();

        addSystemMessage('6 BRAIN MODULES LOADED');
        await delay(150);
        addSystemMessage('32 SKETCHES INDEXED');
        await delay(150);
        addSystemMessage('SYSTEM READY');
        await delay(400);
        updateStatus('READY');
        await addMessage('GENUARY 2025 TERMINAL ONLINE.\nTYPE "HELP" FOR COMMANDS.\nOR "LIST" TO BROWSE ALL 32 SKETCHES.', 'bot');
    } catch (error) {
        console.error('Error loading brain:', error);
        addSystemMessage('ERROR: BRAIN LOAD FAILED');
        updateStatus('ERROR');
    }

    userInput.focus();
}

// --- Event Listeners ---

sendBtn.addEventListener('click', sendMessage);
sketchOpenBtn.addEventListener('click', openSketchInTab);
sketchCloseBtn.addEventListener('click', closeSketch);

userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendMessage();
});

// Click chat log to skip typing
chatLog.addEventListener('click', (e) => {
    if (isTyping && !e.target.classList.contains('sketch-show-btn')) {
        skipTyping = true;
    }
});

// Start
initBot();
