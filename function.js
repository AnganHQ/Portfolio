
  const words = ["Developer", "Graphics Designer"];
  const textEl = document.getElementById("blank");

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const typingSpeed = 120;
  const deletingSpeed = 80;
  const pauseAfterTyping = 1200;

  function typeEffect() {
    const currentWord = words[wordIndex];

    if (!isDeleting) {
      // Typing
      textEl.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentWord.length) {
        setTimeout(() => (isDeleting = true), pauseAfterTyping);
      }
    } else {
      // Deleting
      textEl.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }

    setTimeout(
      typeEffect,
      isDeleting ? deletingSpeed : typingSpeed
    );
  }

  typeEffect();

