import { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";

// Makes a short water splash sound with code (no audio file needed)
const playSplash = (ctx) => {
    const duration = 0.6;

    // 1) Random noise: the raw material of the splash
    const buffer = ctx.createBuffer(1, ctx.sampleRate * duration, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    // 2) Filter: goes from sharp to deep, like diving under water
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(3000, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + duration);

    // 3) Volume: rises fast, then fades out
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    noise.connect(filter).connect(gain).connect(ctx.destination);
    noise.start();
};

const ScrollSound = () => {
    const [soundOn, setSoundOn] = useState(false);
    const audioRef = useRef(null);

    const toggleSound = () => {
        if (!audioRef.current) audioRef.current = new AudioContext();
        audioRef.current.resume();
        if (!soundOn) playSplash(audioRef.current); // a test splash
        setSoundOn(!soundOn);
    };

    useEffect(() => {
        if (!soundOn) return;

        let lastScroll = 0;

        const onScroll = () => {
            const now = Date.now();
            // Play only when a new scroll starts (after a short pause)
            if (now - lastScroll > 250) playSplash(audioRef.current);
            lastScroll = now;
        };

        // "wheel" and "touchmove" work even if the page is still short
        window.addEventListener("wheel", onScroll, { passive: true });
        window.addEventListener("touchmove", onScroll, { passive: true });

        return () => {
            window.removeEventListener("wheel", onScroll);
            window.removeEventListener("touchmove", onScroll);
        };
    }, [soundOn]);

    return (
        <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? "Turn sound off" : "Turn sound on"}
            className="fixed bottom-6 right-6 z-50 rounded-full bg-black p-4 text-white transition hover:scale-110 hover:shadow-[0_0_32px_#22d3ee]"
        >
            {soundOn ? <Volume2 size={24} /> : <VolumeX size={24} />}
        </button>
    );
};

export default ScrollSound;