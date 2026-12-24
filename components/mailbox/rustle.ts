/** The sound of paper, made on the spot from filtered noise. Silent until the visitor turns it on. */
export function createRustle() {
  let audio: AudioContext | undefined;
  let on = false;
  return {
    /** Turns the sound on or off and says which it is now (still off where there is no Web Audio). */
    async toggle() {
      try {
        audio ??= new AudioContext();
        on = !on;
        await (on ? audio.resume() : audio.suspend());
      } catch {
        on = false;
      }
      return on;
    },
    rustle(seconds: number, frequency: number, level: number) {
      if (!on || !audio) return;
      const now = audio.currentTime;
      const buffer = audio.createBuffer(
        1,
        Math.floor(audio.sampleRate * seconds),
        audio.sampleRate,
      );
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        const u = i / data.length;
        data[i] =
          (Math.random() * 2 - 1) * (0.65 + 0.26 * Math.sin(33 * u) + 0.09 * Math.cos(151 * u));
      }
      const source = audio.createBufferSource();
      source.buffer = buffer;
      const filter = audio.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.value = 0.83;
      filter.frequency.setValueAtTime(frequency, now);
      filter.frequency.exponentialRampToValueAtTime(frequency * 0.36, now + seconds);
      const gain = audio.createGain();
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(level, now + seconds * 0.26);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + seconds);
      source.connect(filter).connect(gain).connect(audio.destination);
      source.start();
    },
    close() {
      void audio?.close();
    },
  };
}
