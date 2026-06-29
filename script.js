/* 
   =========================================
   Vibe Coding - Personal Portfolio JS
   =========================================
*/

document.addEventListener('DOMContentLoaded', () => {
    initAmbientGlow();
    initCustomCursor();
    initTerminalTypewriter();
    initMusicPlayer();
    initWishlistControls();
});

/* -----------------------------------------
   1. AMBIENT GLOW COORDINATES
   ----------------------------------------- */
function initAmbientGlow() {
    const ambient = document.getElementById('ambient-glow');
    if (!ambient) return;
    
    window.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;
        ambient.style.setProperty('--mouse-x', `${x}px`);
        ambient.style.setProperty('--mouse-y', `${y}px`);
    });
}

/* -----------------------------------------
   2. CUSTOM CURSOR
   ----------------------------------------- */
function initCustomCursor() {
    const cursor = document.getElementById('custom-cursor');
    if (!cursor) return;

    let posX = 0, posY = 0;
    let mouseX = 0, mouseY = 0;

    setInterval(() => {
        posX += (mouseX - posX) * 0.15;
        posY += (mouseY - posY) * 0.15;
        cursor.style.left = `${posX}px`;
        cursor.style.top = `${posY}px`;
    }, 10);

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    const hoverElements = document.querySelectorAll('a, button, .song-card, .wishlist-card, .checkbox-wrapper, .social-btn');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('hover-link');
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('hover-link');
        });
    });
}

/* -----------------------------------------
   3. TERMINAL TYPEWRITER EFFECT
   ----------------------------------------- */
function initTerminalTypewriter() {
    const terminalLines = [
        { text: '// Initializing developer profile...', type: 'comment' },
        { text: 'const developer = {', type: 'code' },
        { text: '    name: "Vibe Coder",', type: 'code' },
        { text: '    status: "Vibe Coding at midnight ☕",', type: 'code' },
        { text: '    stack: ["HTML", "Vanilla CSS", "JS & Audio API"],', type: 'code' },
        { text: '    dreams: ["Classic E36", "Cruising", "Minimalist Living"],', type: 'code' },
        { text: '    soundtrack: "Skyfall - Adele (Deep Cinematic Vibe)",', type: 'code' },
        { text: '    readyToCreate: () => true', type: 'code' },
        { text: '};', type: 'code' },
        { text: '// System active. Ready to build the future.', type: 'comment' }
    ];

    const container = document.getElementById('terminal-lines-container');
    if (!container) return;

    let lineIdx = 0;
    let charIdx = 0;
    let currentLineEl = null;
    let currentLineContentEl = null;

    function createNewLine(index) {
        const line = document.createElement('div');
        line.className = 'code-line';
        
        const num = document.createElement('span');
        num.className = 'line-number';
        num.textContent = (index + 1).toString().padStart(2, '0');
        
        const content = document.createElement('span');
        content.className = 'line-content';
        
        line.appendChild(num);
        line.appendChild(content);
        container.appendChild(line);
        
        const terminalBody = container.parentElement;
        terminalBody.scrollTop = terminalBody.scrollHeight;

        return { lineEl: line, contentEl: content };
    }

    function typeCharacter() {
        if (lineIdx >= terminalLines.length) {
            if (currentLineContentEl) {
                const cursor = document.createElement('span');
                cursor.className = 'cursor-blink';
                currentLineContentEl.appendChild(cursor);
            }
            return;
        }

        const currentLineData = terminalLines[lineIdx];
        
        if (charIdx === 0) {
            const elements = createNewLine(lineIdx);
            currentLineEl = elements.lineEl;
            currentLineContentEl = elements.contentEl;
            
            if (currentLineData.type === 'comment') {
                currentLineContentEl.classList.add('syntax-comment');
            }
        }

        const text = currentLineData.text;
        
        if (charIdx < text.length) {
            if (currentLineData.type === 'code') {
                currentLineContentEl.innerHTML = formatCodeSyntax(text.substring(0, charIdx + 1));
            } else {
                currentLineContentEl.textContent += text.charAt(charIdx);
            }
            
            charIdx++;
            setTimeout(typeCharacter, Math.random() * 20 + 10);
        } else {
            lineIdx++;
            charIdx = 0;
            setTimeout(typeCharacter, 250);
        }
    }

    function formatCodeSyntax(codeStr) {
        return codeStr
            .replace(/\b(const|let|var|return)\b/g, '<span class="syntax-keyword">$1</span>')
            .replace(/\b(developer|name|status|stack|dreams|soundtrack|readyToCreate)\b/g, '<span class="syntax-name">$1</span>')
            .replace(/(["'])(.*?)(["'])/g, '<span class="syntax-string">$1$2$3</span>')
            .replace(/\b(true|false|null)\b/g, '<span class="syntax-value">$1</span>')
            .replace(/(\/\/.*)/g, '<span class="syntax-comment">$1</span>');
    }

    setTimeout(typeCharacter, 800);
}

/* -----------------------------------------
   4. ADVANCED MUSIC PLAYER (MP3 & SYNTH)
   ----------------------------------------- */
function initMusicPlayer() {
    const playlist = [
        { 
            title: "Skyfall", 
            artist: "Adele", 
            duration: "4:46", 
            seconds: 286, 
            file: "skyfall.mp3",
            bpm: 78,
            // Cm - Ab - F - G
            progression: [
                { chord: [130.81, 155.56, 196.00], bass: 65.41, melody: 196.00 }, // Cm (C3, Eb3, G3, Bass C2)
                { chord: [130.81, 155.56, 196.00], bass: 65.41, melody: 220.00 },
                { chord: [103.83, 130.81, 155.56], bass: 51.91, melody: 207.65 }, // Ab (Ab2, C3, Eb3, Bass Ab1)
                { chord: [103.83, 130.81, 155.56], bass: 51.91, melody: 196.00 },
                { chord: [87.31, 103.83, 130.81], bass: 43.65, melody: 174.61 },  // Fm (F2, Ab2, C3, Bass F1)
                { chord: [87.31, 103.83, 130.81], bass: 43.65, melody: 196.00 },
                { chord: [98.00, 116.54, 146.83], bass: 49.00, melody: 196.00 },  // G (G2, Bb2, D3, Bass G1)
                { chord: [98.00, 116.54, 146.83], bass: 49.00, melody: 246.94 }
            ]
        },
        { 
            title: "Run Boy Run", 
            artist: "Woodkid", 
            duration: "3:37", 
            seconds: 217, 
            file: "run_boy_run.mp3",
            bpm: 134,
            // Fast rhythmic driving progression (D minor)
            progression: [
                { chord: [146.83, 174.61, 220.00], bass: 73.42, melody: 293.66 }, // Dm (D3, F3, A3, Bass D2)
                { chord: [146.83, 174.61, 220.00], bass: 73.42, melody: 261.63 },
                { chord: [174.61, 220.00, 261.63], bass: 87.31, melody: 349.23 }, // F (F3, A3, C4, Bass F2)
                { chord: [196.00, 233.08, 293.66], bass: 98.00, melody: 392.00 }, // Gm (G3, Bb3, D4, Bass G2)
                { chord: [146.83, 174.61, 220.00], bass: 73.42, melody: 293.66 }, // Dm
                { chord: [146.83, 174.61, 220.00], bass: 73.42, melody: 329.63 },
                { chord: [130.81, 164.81, 196.00], bass: 65.41, melody: 261.63 }, // C (C3, E3, G3, Bass C2)
                { chord: [116.54, 146.83, 174.61], bass: 58.27, melody: 233.08 }  // Bb (Bb2, D3, F3, Bass Bb1)
            ]
        },
        { 
            title: "No Time To Die", 
            artist: "Billie Eilish", 
            duration: "4:02", 
            seconds: 242, 
            file: "no_time_to_die.mp3",
            bpm: 74,
            // Melancholic orchestral progression (E minor / A minor)
            progression: [
                { chord: [164.81, 196.00, 246.94], bass: 82.41, melody: 329.63 }, // Em (E3, G3, B3, Bass E2)
                { chord: [130.81, 164.81, 196.00], bass: 65.41, melody: 261.63 }, // C (C3, E3, G3, Bass C2)
                { chord: [110.00, 130.81, 164.81], bass: 55.00, melody: 220.00 }, // Am (A2, C3, E3, Bass A1)
                { chord: [123.47, 146.83, 196.00], bass: 61.74, melody: 246.94 }, // G (B2, D3, G3, Bass B1)
                { chord: [164.81, 196.00, 246.94], bass: 82.41, melody: 329.63 }, 
                { chord: [174.61, 220.00, 261.63], bass: 87.31, melody: 349.23 }, // F
                { chord: [164.81, 207.65, 246.94], bass: 82.41, melody: 415.30 }, // E major dark
                { chord: [164.81, 196.00, 246.94], bass: 82.41, melody: 329.63 }
            ]
        },
        { 
            title: "Human", 
            artist: "Rag'n'Bone Man", 
            duration: "3:19", 
            seconds: 199, 
            file: "human.mp3",
            bpm: 75,
            // Steady deep blues bassline (G# minor)
            progression: [
                { chord: [103.83, 123.47, 155.56], bass: 51.91, melody: 207.65 }, // G#m (G#2, B2, D#3, Bass G#1)
                { chord: [103.83, 123.47, 155.56], bass: 51.91, melody: 246.94 },
                { chord: [116.54, 138.59, 164.81], bass: 58.27, melody: 277.18 }, // C#m (A#2, C#3, E3, Bass A#1)
                { chord: [116.54, 138.59, 164.81], bass: 58.27, melody: 207.65 },
                { chord: [130.81, 155.56, 196.00], bass: 65.41, melody: 196.00 }, // D#m (C3, D#3, F#3, Bass C2)
                { chord: [130.81, 155.56, 196.00], bass: 65.41, melody: 155.56 },
                { chord: [103.83, 123.47, 155.56], bass: 51.91, melody: 207.65 },
                { chord: [103.83, 123.47, 155.56], bass: 51.91, melody: 311.13 }
            ]
        },
        { 
            title: "Call Out My Name", 
            artist: "The Weeknd", 
            duration: "3:48", 
            seconds: 228, 
            file: "call_out_my_name.mp3",
            bpm: 84,
            // Triplet electronic R&B chord sweeps (D# minor)
            progression: [
                { chord: [155.56, 185.00, 233.08], bass: 77.78, melody: 311.13 }, // D#m
                { chord: [116.54, 146.83, 174.61], bass: 58.27, melody: 233.08 }, // Bb
                { chord: [123.47, 155.56, 196.00], bass: 61.74, melody: 246.94 }, // B
                { chord: [103.83, 130.81, 155.56], bass: 51.91, melody: 207.65 }, // G#
                { chord: [155.56, 185.00, 233.08], bass: 77.78, melody: 311.13 },
                { chord: [116.54, 146.83, 174.61], bass: 58.27, melody: 233.08 },
                { chord: [123.47, 155.56, 196.00], bass: 61.74, melody: 293.66 },
                { chord: [116.54, 138.59, 174.61], bass: 58.27, melody: 220.00 }
            ]
        }
    ];

    let currentSongIdx = 0;
    let isPlaying = false;
    let currentTime = 0;
    
    // Core HTML5 Audio Object
    const audio = new Audio();
    
    // Web Audio API context & nodes
    let audioCtx = null;
    let analyser = null;
    let sourceNode = null;
    
    // Sequencer nodes (for synth fallback)
    let synthInterval = null;
    let sequencerStep = 0;
    let synthMuted = false; // By default synth audio is unmuted so user can hear procedural music if MP3 is missing
    let synthActive = false; // Is synthesizer active (playing fallback)
    
    // Synthesizer voices
    let activeOscillators = [];
    let activeFilter = null;
    let activeGain = null;

    // Elements
    const songCards = document.querySelectorAll('.song-card');
    const playBtn = document.getElementById('play-btn');
    const playBtnIcon = playBtn ? playBtn.querySelector('i') : null;
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    const playerTitle = document.getElementById('player-title');
    const playerArtist = document.getElementById('player-artist');
    const disc = document.getElementById('player-disc');
    const tonearm = document.getElementById('player-tonearm');
    
    const progressFill = document.getElementById('player-progress-fill');
    const progressContainer = document.getElementById('player-progress-container');
    const timeCurrent = document.getElementById('time-current');
    const timeDuration = document.getElementById('time-duration');
    const canvas = document.getElementById('visualizer');
    const muteBtn = document.getElementById('mute-btn');

    if (!playBtn || !canvas) return;

    const ctx = canvas.getContext('2d');
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    function resizeCanvas() {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
    }

    // Initialize Web Audio API nodes
    function initAudioContext() {
        if (audioCtx) return;
        
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            audioCtx = new AudioContext();
            
            // Analyser node for moving wave forms
            analyser = audioCtx.createAnalyser();
            analyser.fftSize = 256;
            
            // Create media element source node for physical MP3 files
            sourceNode = audioCtx.createMediaElementSource(audio);
            sourceNode.connect(analyser);
            analyser.connect(audioCtx.destination);
        } catch(e) {
            console.warn("Web Audio Context initialization failed:", e);
        }
    }

    // Start synthesizer engine node
    function initSynthEngine() {
        if (!audioCtx) initAudioContext();
        if (!audioCtx) return;
        
        if (activeFilter) return;

        // Warm filters to make synth music feel dark and ambient
        activeFilter = audioCtx.createBiquadFilter();
        activeFilter.type = 'lowpass';
        activeFilter.frequency.setValueAtTime(350, audioCtx.currentTime);
        activeFilter.Q.setValueAtTime(1, audioCtx.currentTime);
        
        activeGain = audioCtx.createGain();
        activeGain.gain.setValueAtTime(0, audioCtx.currentTime);

        activeFilter.connect(activeGain);
        activeGain.connect(analyser); // Route synth audio through the visualizer!
    }

    // Play a synthesizer note or chord procedurally
    function playProceduralChord(notes, bassFreq, melodyFreq) {
        if (!audioCtx || synthMuted || !isPlaying) return;
        
        const now = audioCtx.currentTime;
        
        // Stop current oscillators
        activeOscillators.forEach(osc => {
            try {
                osc.stop(now);
            } catch(e) {}
        });
        activeOscillators = [];

        // 1. Deep Bass (Sine Wave)
        const bassOsc = audioCtx.createOscillator();
        bassOsc.type = 'sine';
        bassOsc.frequency.setValueAtTime(bassFreq, now);
        
        // 2. Warm Pad chords (Triangle/Sawtooth combo)
        const padOscs = notes.map((freq, index) => {
            const osc = audioCtx.createOscillator();
            osc.type = index === 0 ? 'triangle' : 'sawtooth';
            osc.frequency.setValueAtTime(freq, now);
            return osc;
        });

        // 3. Delicate Lead Melody (Sine wave with echo vibe)
        const leadOsc = audioCtx.createOscillator();
        leadOsc.type = 'sine';
        leadOsc.frequency.setValueAtTime(melodyFreq, now);

        // Connect everything to the lowpass filter
        bassOsc.connect(activeFilter);
        leadOsc.connect(activeFilter);
        padOscs.forEach(osc => osc.connect(activeFilter));

        // Start voices
        bassOsc.start(now);
        leadOsc.start(now);
        padOscs.forEach(osc => osc.start(now));

        // Store active voices so we can clear/dampen them
        activeOscillators.push(bassOsc, leadOsc, ...padOscs);

        // Smooth volume envelope for chords
        activeGain.gain.cancelScheduledValues(now);
        activeGain.gain.setValueAtTime(0, now);
        activeGain.gain.linearRampToValueAtTime(0.08, now + 0.1); // Attack
        activeGain.gain.exponentialRampToValueAtTime(0.04, now + 0.35); // Decay/Sustain
    }

    function startSynthSequencer() {
        if (synthInterval) clearInterval(synthInterval);
        
        initSynthEngine();
        synthActive = true;
        sequencerStep = 0;
        
        const song = playlist[currentSongIdx];
        const stepTimeMs = (60 / song.bpm) * 1000 * 2; // Chord duration (half-note duration based on BPM)

        // Trigger first step
        playStep();

        synthInterval = setInterval(() => {
            sequencerStep = (sequencerStep + 1) % song.progression.length;
            playStep();
        }, stepTimeMs);
    }

    function playStep() {
        const song = playlist[currentSongIdx];
        const stepData = song.progression[sequencerStep];
        
        if (stepData) {
            playProceduralChord(stepData.chord, stepData.bass, stepData.melody);
        }
    }

    function stopSynthSequencer() {
        synthActive = false;
        if (synthInterval) {
            clearInterval(synthInterval);
            synthInterval = null;
        }
        
        // Fade out synth audio gain
        if (activeGain) {
            const now = audioCtx ? audioCtx.currentTime : 0;
            if (audioCtx) {
                activeGain.gain.cancelScheduledValues(now);
                activeGain.gain.setTargetAtTime(0, now, 0.15);
            }
        }
    }

    // Manage actual MP3 playback vs Synth fallback
    function loadAndPlayTrack() {
        initAudioContext();
        
        const song = playlist[currentSongIdx];
        
        // Stop current audio playback
        audio.pause();
        audio.removeAttribute('src');
        audio.load();
        
        // Stop sequencer while loading
        stopSynthSequencer();

        // Point source to local file
        audio.src = song.file;
        
        if (isPlaying) {
            // Attempt to play the MP3 file
            const playPromise = audio.play();
            
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    // Success: MP3 exists and browser played it!
                    console.log(`Playing audio track: ${song.file}`);
                }).catch(error => {
                    // Failure: MP3 file missing or not loaded (local environment offline fallback)
                    console.warn(`Audio track ${song.file} failed to play, launching ambient synthesizer fallback:`, error);
                    startSynthSequencer();
                });
            }
        }
        
        updatePlayerUI();
    }

    function togglePlay() {
        // Resume browser audio context on user action
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume();
        } else if (!audioCtx) {
            initAudioContext();
        }

        if (isPlaying) {
            // Switch to paused state
            isPlaying = false;
            if (playBtnIcon) playBtnIcon.className = 'fas fa-play';
            
            // Pause MP3 and stop synth sequencers
            audio.pause();
            stopSynthSequencer();
        } else {
            // Switch to playing state
            isPlaying = true;
            if (playBtnIcon) playBtnIcon.className = 'fas fa-pause';
            
            // Attempt playing MP3
            audio.play().then(() => {
                // MP3 file works
                console.log("Playing MP3...");
            }).catch(e => {
                // MP3 file fails, switch to procedural synthesizer!
                console.log("MP3 failed to play, switching to synth...");
                startSynthSequencer();
            });
        }
        updatePlayerUI();
    }

    function selectSong(index) {
        if (index === currentSongIdx && isPlaying) return;
        
        currentSongIdx = index;
        currentTime = 0;
        
        // Reset HTML audio currentTime
        try {
            audio.currentTime = 0;
        } catch(e) {}
        
        // Ensure play icon updates
        isPlaying = true;
        if (playBtnIcon) playBtnIcon.className = 'fas fa-pause';

        loadAndPlayTrack();
    }

    function nextTrack() {
        currentTime = 0;
        currentSongIdx = (currentSongIdx + 1) % playlist.length;
        loadAndPlayTrack();
    }

    function prevTrack() {
        currentTime = 0;
        currentSongIdx = (currentSongIdx - 1 + playlist.length) % playlist.length;
        loadAndPlayTrack();
    }

    // Monitor track duration & current playtime updates from Audio element
    audio.addEventListener('timeupdate', () => {
        // Sync our timer variable with actual physical mp3 progress
        if (!synthActive) {
            currentTime = Math.floor(audio.currentTime);
            updateProgressBar();
        }
    });

    audio.addEventListener('ended', () => {
        if (!synthActive) {
            nextTrack();
        }
    });

    // Run manual ticker for synthesizer progress calculation
    let synthProgressInterval = setInterval(() => {
        if (isPlaying && synthActive) {
            const song = playlist[currentSongIdx];
            currentTime++;
            if (currentTime >= song.seconds) {
                nextTrack();
            } else {
                updateProgressBar();
            }
        }
    }, 1000);

    function updateProgressBar() {
        const song = playlist[currentSongIdx];
        const displaySecs = synthActive ? currentTime : Math.floor(audio.currentTime || currentTime);
        const durationSecs = synthActive ? song.seconds : Math.floor(audio.duration || song.seconds);

        timeCurrent.textContent = formatTime(displaySecs);
        
        if (!isNaN(durationSecs) && durationSecs > 0) {
            timeDuration.textContent = formatTime(durationSecs);
            const percent = (displaySecs / durationSecs) * 100;
            progressFill.style.width = `${percent}%`;
        }
    }

    function updatePlayerUI() {
        const song = playlist[currentSongIdx];
        
        playerTitle.textContent = song.title;
        playerArtist.textContent = song.artist;
        
        updateProgressBar();
        
        songCards.forEach((card, index) => {
            if (index === currentSongIdx) {
                card.classList.add('active');
                if (isPlaying) {
                    card.classList.add('playing');
                } else {
                    card.classList.remove('playing');
                }
            } else {
                card.classList.remove('active', 'playing');
            }
        });

        if (isPlaying) {
            disc.classList.add('playing');
            tonearm.classList.add('playing');
        } else {
            disc.classList.remove('playing');
            tonearm.classList.remove('playing');
        }
    }

    // Event listeners for triggers
    playBtn.addEventListener('click', togglePlay);
    prevBtn.addEventListener('click', prevTrack);
    nextBtn.addEventListener('click', nextTrack);

    songCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            selectSong(index);
        });
    });

    // Scrubbing seek support
    if (progressContainer) {
        progressContainer.addEventListener('click', (e) => {
            const song = playlist[currentSongIdx];
            const rect = progressContainer.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const width = rect.width;
            const pct = clickX / width;
            
            const targetTime = pct * (synthActive ? song.seconds : (audio.duration || song.seconds));
            
            if (synthActive) {
                currentTime = Math.floor(targetTime);
            } else {
                try {
                    audio.currentTime = targetTime;
                } catch(err) {}
            }
            updateProgressBar();
        });
    }

    // Synth/Audio Mute and Volume toggler
    if (muteBtn) {
        muteBtn.addEventListener('click', () => {
            const icon = muteBtn.querySelector('i');
            
            if (synthActive) {
                synthMuted = !synthMuted;
                if (synthMuted) {
                    icon.className = 'fas fa-volume-mute';
                    muteBtn.style.opacity = 0.4;
                    // Stop active synth voices
                    stopSynthSequencer();
                } else {
                    icon.className = 'fas fa-volume-up';
                    muteBtn.style.opacity = 1;
                    startSynthSequencer();
                }
            } else {
                // Mute normal MP3 audio
                audio.muted = !audio.muted;
                if (audio.muted) {
                    icon.className = 'fas fa-volume-mute';
                    muteBtn.style.opacity = 0.4;
                } else {
                    icon.className = 'fas fa-volume-up';
                    muteBtn.style.opacity = 1;
                }
            }
        });
    }

    // Set source for first track initialization
    audio.src = playlist[currentSongIdx].file;

    /* -----------------------------------------
       CINEMATIC SOUNDWAVE VISUALIZER LOOP
       ----------------------------------------- */
    let waveOffset = 0;

    function drawVisualizer() {
        requestAnimationFrame(drawVisualizer);

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const currentSong = playlist[currentSongIdx];
        const barWidth = 3;
        const barGap = 4;
        const totalBars = Math.floor(canvas.width / (barWidth + barGap));
        const midY = canvas.height / 2;

        let dataArray = [];
        let bufferLength = 0;

        if (audioCtx && analyser) {
            bufferLength = analyser.frequencyBinCount;
            dataArray = new Uint8Array(bufferLength);
            analyser.getByteFrequencyData(dataArray);
        }

        const targetHeightFactor = isPlaying ? 25 : 3;
        const speed = isPlaying ? 0.08 : 0.01;
        waveOffset += speed;

        for (let i = 0; i < totalBars; i++) {
            const distFromCenter = Math.abs(i - totalBars / 2) / (totalBars / 2);
            let barHeight = 0;

            if (audioCtx && analyser && isPlaying && dataArray.length > 0) {
                // 1. PHYSICAL AUDIO RENDER (Play real frequencies from analyser node!)
                // Map bar index to frequency array index
                const dataIndex = Math.floor((i / totalBars) * bufferLength * 0.7); // Focus on lower-mid frequencies
                const amplitude = dataArray[dataIndex] || 0;
                barHeight = Math.max(2, (amplitude / 255) * canvas.height * 0.95);
            } else {
                // 2. MATHEMATICAL SYNTH ENVELOPE FALLBACK (Procedural sine calculations)
                const amplitude = (1 - distFromCenter) * targetHeightFactor;
                const sin1 = Math.sin(i * 0.15 + waveOffset * (currentSong.bpm / 80));
                const sin2 = Math.cos(i * 0.07 - waveOffset * 0.7);
                const val = (sin1 + sin2) / 2;
                barHeight = Math.max(2, Math.abs(val * amplitude));
            }

            const x = i * (barWidth + barGap);
            const y = midY - barHeight / 2;

            // Draw rounded bar
            ctx.beginPath();
            ctx.roundRect(x, y, barWidth, barHeight, 1.5);

            if (i > totalBars * 0.45 && i < totalBars * 0.55) {
                ctx.fillStyle = 'rgba(255, 223, 122, 0.9)'; // Golden core
            } else {
                ctx.fillStyle = `rgba(212, 175, 55, ${0.4 + (1 - distFromCenter) * 0.4})`;
            }
            ctx.fill();
        }
    }

    drawVisualizer();
}

/* -----------------------------------------
   5. WISHLIST CHECKLIST & PROGRESS LOADER
   ----------------------------------------- */
function initWishlistControls() {
    const listItems = [
        { id: 'wishlist-bmw', name: 'BMW E36', basePercent: 40, activeStatus: 'In Progress (Stance Restoration)', completedStatus: 'Dream Stance Built!' },
        { id: 'wishlist-harley', name: 'Harley-Davidson', basePercent: 15, activeStatus: 'In Progress (Cruiser Fund)', completedStatus: 'Cruiser Acquired!' },
        { id: 'wishlist-house', name: 'Rumah Impian', basePercent: 5, activeStatus: 'In Progress (Design & Planning)', completedStatus: 'Dream Villa Constructed!' },
        { id: 'wishlist-setup', name: 'Setup Kerja', basePercent: 65, activeStatus: 'In Progress (Asset Sourcing)', completedStatus: 'Ecosystem Fully Powered!' },
        { id: 'wishlist-freedom', name: 'Kebebasan Finansial', basePercent: 25, activeStatus: 'In Progress (Wealth Compounding)', completedStatus: 'Financial Freedom Unlocked!' }
    ];

    listItems.forEach(item => {
        const card = document.getElementById(item.id);
        if (!card) return;

        const checkbox = card.querySelector('.checkbox-wrapper');
        const progressBar = card.querySelector('.wish-progress-bar');
        const statusLabel = card.querySelector('.status-label');

        if (progressBar) {
            progressBar.style.width = `${item.basePercent}%`;
        }
        
        if (checkbox) {
            checkbox.addEventListener('click', () => {
                const isChecked = checkbox.classList.toggle('checked');
                
                if (isChecked) {
                    if (progressBar) {
                        progressBar.style.width = '100%';
                    }
                    if (statusLabel) {
                        statusLabel.innerHTML = `<i class="fas fa-check-double" style="color:#D4AF37; margin-right:4px;"></i> ${item.completedStatus}`;
                    }
                    playTickSound(true);
                } else {
                    if (progressBar) {
                        progressBar.style.width = `${item.basePercent}%`;
                    }
                    if (statusLabel) {
                        statusLabel.innerHTML = `<span class="status-spinner"></span> ${item.activeStatus}`;
                    }
                    playTickSound(false);
                }
            });
        }
    });

    function playTickSound(success) {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            const ctx = new AudioContext();
            
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            
            const now = ctx.currentTime;
            
            if (success) {
                osc.type = 'sine';
                osc.frequency.setValueAtTime(523.25, now); // C5
                gain.gain.setValueAtTime(0.06, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
                osc.start(now);
                osc.stop(now + 0.35);

                const osc2 = ctx.createOscillator();
                const gain2 = ctx.createGain();
                osc2.connect(gain2);
                gain2.connect(ctx.destination);
                osc2.frequency.setValueAtTime(659.25, now + 0.08); // E5
                gain2.gain.setValueAtTime(0.06, now + 0.08);
                gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
                osc2.start(now + 0.08);
                osc2.stop(now + 0.4);
            } else {
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(329.63, now); // E4
                osc.frequency.exponentialRampToValueAtTime(220, now + 0.15); // Down to A3
                gain.gain.setValueAtTime(0.04, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
                osc.start(now);
                osc.stop(now + 0.15);
            }
        } catch(e) {}
    }
}
