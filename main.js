async function playSound(fileUrl, volume, pitchVariation = 0, initPitch = 1) {
    const audio = new Audio(fileUrl);
    audio.volume = volume;
    if (pitchVariation != 0) {
      audio.preservesPitch = false;
      audio.playbackRate =  ((Math.random() * pitchVariation) + initPitch)-pitchVariation/2;
    }
    audio.play();
}