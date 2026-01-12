import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import introVideoSrc from "@assets/intro.mp4";

type Phase = "gate" | "playing" | "done";

type HitCue = {
  time: number;
  vibratePattern: number[];
};

function isIOSDevice() {
  const ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isIPadOS =
    !isIOS && navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  return isIOS || isIPadOS;
}

function isAndroidDevice() {
  return /Android/i.test(navigator.userAgent);
}

function supportsVibration() {
  return typeof navigator !== "undefined" && typeof navigator.vibrate === "function";
}

function buildCues(durationSeconds: number | null): HitCue[] {
  const base = [0.55, 1.1, 1.7, 2.35, 3.1, 4.05, 5.15, 6.2];
  const baseDuration = 8;
  const scale =
    durationSeconds && Number.isFinite(durationSeconds) && durationSeconds > 0
      ? durationSeconds / baseDuration
      : 1;

  const patterns: number[][] = [
    [90, 50, 160],
    [120, 80, 200],
    [70, 40, 120],
    [140, 60, 220],
    [100, 50, 160],
    [120, 80, 200],
    [80, 40, 140],
    [160, 60, 240],
  ];

  return base.map((t, i) => ({
    time: t * scale,
    vibratePattern: patterns[i] ?? [120, 80, 200],
  }));
}

export function IntroExperience(props: { onComplete: () => void }) {
  const [phase, setPhase] = useState<Phase>("gate");
  const [exiting, setExiting] = useState(false);
  const [pulseId, setPulseId] = useState(0);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const lastCueIndexRef = useRef(-1);
  const fallbackTimerRef = useRef<number | null>(null);

  const isIOS = useMemo(() => (typeof navigator === "undefined" ? false : isIOSDevice()), []);
  const isAndroid = useMemo(
    () => (typeof navigator === "undefined" ? false : isAndroidDevice()),
    [],
  );

  const stopFallbackTimer = useCallback(() => {
    if (fallbackTimerRef.current) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  const revealSite = useCallback(() => {
    stopFallbackTimer();
    setExiting(true);
    window.setTimeout(() => {
      setPhase("done");
      props.onComplete();
    }, 260);
  }, [props, stopFallbackTimer]);

  const scheduleFallbackReveal = useCallback(
    (ms: number) => {
      stopFallbackTimer();
      fallbackTimerRef.current = window.setTimeout(() => {
        revealSite();
      }, ms);
    },
    [revealSite, stopFallbackTimer],
  );

  const triggerIOSImpact = useCallback(() => {
    setPulseId((v) => v + 1);

    const audioContext = audioContextRef.current;
    const gain = gainRef.current;
    if (!audioContext || !gain) return;

    try {
      const now = audioContext.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(gain.gain.value, now);
      gain.gain.setTargetAtTime(0.82, now, 0.01);
      gain.gain.setTargetAtTime(1, now + 0.06, 0.02);
    } catch {
      return;
    }
  }, []);

  const triggerAndroidImpact = useCallback(
    (pattern: number[]) => {
      if (!supportsVibration()) return;
      try {
        navigator.vibrate(pattern);
      } catch {
        return;
      }
    },
    [],
  );

  const handleHit = useCallback(
    (pattern: number[]) => {
      if (isAndroid) {
        triggerAndroidImpact(pattern);
        return;
      }
      if (isIOS) {
        triggerIOSImpact();
      }
    },
    [isAndroid, isIOS, triggerAndroidImpact, triggerIOSImpact],
  );

  const setupAudioGraph = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (audioContextRef.current) return;

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const audioContext: AudioContext = new AudioCtx();

      const source = audioContext.createMediaElementSource(video);
      const bass = audioContext.createBiquadFilter();
      bass.type = "lowshelf";
      bass.frequency.value = 120;
      bass.gain.value = 7;

      const compressor = audioContext.createDynamicsCompressor();
      compressor.threshold.value = -24;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.003;
      compressor.release.value = 0.22;

      const gain = audioContext.createGain();
      gain.gain.value = 1;

      source.connect(bass);
      bass.connect(compressor);
      compressor.connect(gain);
      gain.connect(audioContext.destination);

      audioContextRef.current = audioContext;
      gainRef.current = gain;
    } catch {
      audioContextRef.current = null;
      gainRef.current = null;
    }
  }, []);

  const startExperience = useCallback(async () => {
    const video = videoRef.current;
    if (!video) {
      revealSite();
      return;
    }

    setPhase("playing");
    lastCueIndexRef.current = -1;

    try {
      video.setAttribute("playsinline", "true");
      video.setAttribute("webkit-playsinline", "true");
    } catch {
      // ignore
    }

    setupAudioGraph();

    const audioContext = audioContextRef.current;
    if (audioContext && audioContext.state === "suspended") {
      try {
        await audioContext.resume();
      } catch {
        // ignore
      }
    }

    scheduleFallbackReveal(15000);

    try {
      video.currentTime = 0;
      video.muted = false;
      await video.play();
    } catch {
      window.setTimeout(() => {
        revealSite();
      }, 1200);
    }
  }, [revealSite, scheduleFallbackReveal, setupAudioGraph]);

  useEffect(() => {
    if (phase === "done") return;

    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    const previousBodyOverscroll = (document.body.style as any).overscrollBehavior;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    (document.body.style as any).overscrollBehavior = "none";

    return () => {
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
      (document.body.style as any).overscrollBehavior = previousBodyOverscroll;
    };
  }, [phase]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const rescheduleFallbackFromDuration = () => {
      if (phase !== "playing") return;
      const duration = Number.isFinite(video.duration) ? video.duration : null;
      if (!duration) return;

      const ms = Math.min(Math.max(Math.round((duration + 1.25) * 1000), 7000), 45000);
      scheduleFallbackReveal(ms);
    };

    const onEnded = () => {
      revealSite();
    };

    const onError = () => {
      revealSite();
    };

    const onTimeUpdate = () => {
      if (phase !== "playing") return;
      const duration = Number.isFinite(video.duration) ? video.duration : null;
      const cues = buildCues(duration);
      const nextIndex = lastCueIndexRef.current + 1;
      const next = cues[nextIndex];
      if (!next) return;

      if (video.currentTime >= next.time) {
        lastCueIndexRef.current = nextIndex;
        handleHit(next.vibratePattern);
      }
    };

    video.addEventListener("loadedmetadata", rescheduleFallbackFromDuration);

    video.addEventListener("ended", onEnded);
    video.addEventListener("error", onError);
    video.addEventListener("timeupdate", onTimeUpdate);

    return () => {
      video.removeEventListener("loadedmetadata", rescheduleFallbackFromDuration);
      video.removeEventListener("ended", onEnded);
      video.removeEventListener("error", onError);
      video.removeEventListener("timeupdate", onTimeUpdate);
    };
  }, [handleHit, phase, revealSite, scheduleFallbackReveal]);

  useEffect(() => {
    return () => {
      stopFallbackTimer();
      const audioContext = audioContextRef.current;
      if (!audioContext) return;
      try {
        audioContext.close();
      } catch {
        return;
      }
    };
  }, [stopFallbackTimer]);

  if (phase === "done") return null;

  return (
    <div className={`intro-overlay ${exiting ? "intro-overlay--exiting" : ""}`}>
      <video
        ref={videoRef}
        className={`intro-video ${phase === "playing" ? "intro-video--visible" : ""}`}
        src={introVideoSrc}
        preload="auto"
        playsInline
        aria-hidden={phase !== "playing"}
      />

      {phase === "playing" ? (
        <div className="intro-stage">
          {isIOS ? <div key={pulseId} className="intro-pulse-layer" /> : null}
        </div>
      ) : (
        <div className="intro-gate">
          <button
            type="button"
            className="intro-gate__button"
            onClick={() => {
              void startExperience();
            }}
          >
            Tap to Enter
          </button>
        </div>
      )}
    </div>
  );
}
