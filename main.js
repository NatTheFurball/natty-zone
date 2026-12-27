async function playSound(fileUrl, volume, pitchVariation = 0, initPitch = 1) {
    const audio = new Audio(fileUrl);
    audio.volume = volume;
    if (pitchVariation != 0) {
      audio.preservesPitch = false;
      audio.playbackRate =  ((Math.random() * pitchVariation) + initPitch)-pitchVariation/2;
    }
    audio.play();
}

async function rotateMe(element, deg, variation = false, scale = 0.98) {
  if (!element) {return}
  if (variation) {
    const rand =  Math.random() < 0.5;
    console.info(rand);
    switch (rand) {
      case true:
        console.log()
        element.style.transform = `scale(${scale}) rotate(${0 - deg}deg)`;
        break;
    
      default:
        element.style.transform = `scale(${scale}) rotate(${deg}deg)`;

        break;
    }
    return;
  }
  element.style.transform = `scale(${scale}) rotate(${deg}deg)`;
}