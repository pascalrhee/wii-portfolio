const tones = { focus: [690], open: [480, 685, 835], home: [690, 480] };
const preference = "portfolio-preview-sound";
let enabled = false;
let audio;
let output;

try { enabled = sessionStorage.getItem(preference) === "on"; } catch { /* Private storage is optional. */ }

export function getSoundEnabled() {
    return enabled;
}

export function setSoundEnabled(next) {
    enabled = next;
    try { sessionStorage.setItem(preference, next ? "on" : "off"); } catch { /* Keep the in-memory preference. */ }
    if (output) output.gain.value = next ? 0.08 : 0;
    if (next) playCue("open");
}

export function playCue(cue, activate = true) {
    if (!enabled || (!activate && audio?.state !== "running")) return;
    const Audio = window.AudioContext ?? window.webkitAudioContext;
    if (!Audio) return;
    if (!audio) {
        try {
            audio = new Audio();
            output = audio.createGain();
            output.gain.value = 0.08;
            output.connect(audio.destination);
        } catch {
            return;
        }
    }
    const schedule = () => {
        if (!enabled || audio.state !== "running") return;
        tones[cue].forEach((frequency, index) => {
            const start = audio.currentTime + index * 0.048;
            const note = audio.createOscillator();
            const envelope = audio.createGain();
            note.type = "sine";
            note.frequency.value = frequency;
            envelope.gain.setValueAtTime(0, start);
            envelope.gain.linearRampToValueAtTime(0.5, start + 0.008);
            envelope.gain.exponentialRampToValueAtTime(0.001, start + 0.09);
            note.connect(envelope);
            envelope.connect(output);
            note.start(start);
            note.stop(start + 0.1);
        });
    };
    if (audio.state === "running") schedule();
    else if (activate) void audio.resume().then(schedule).catch(() => {});
}
