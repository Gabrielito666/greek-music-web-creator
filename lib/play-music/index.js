export const playMusic = (musicData, callback) =>
{
    if(typeof callback === "function")
    {
        let callbacksTime = 0;
        musicData.forEach(({ duration }) =>
        {
            setTimeout(callback, callbacksTime);
            callbacksTime += duration;
        });
        setTimeout(callback, callbacksTime) //on end
    }
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    let currentTime = audioCtx.currentTime;

    musicData.forEach(note => {
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.type = "sine"; // puedes probar "square", "triangle", "sawtooth"
        oscillator.frequency.setValueAtTime(note.fq, currentTime);

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        const dur = note.duration / 1000;

        // evitar clicks bruscos (fade in/out)
        gainNode.gain.setValueAtTime(0, currentTime);
        gainNode.gain.linearRampToValueAtTime(0.3, currentTime + 0.01);
        gainNode.gain.setValueAtTime(0.3, currentTime + dur - 0.02);
        gainNode.gain.linearRampToValueAtTime(0, currentTime + dur);

        oscillator.start(currentTime);
        oscillator.stop(currentTime + dur);

        currentTime += dur; // avanzar en el timeline
    });
}