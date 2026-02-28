function addButtonsToAllSongs() {
  const allPlayButtons = document.querySelectorAll(
    'button[aria-label="Play/Stop Sample"].toggle-wrapper',
  );

  allPlayButtons.forEach((playButton) => {
    if (
      playButton.nextElementSibling &&
      playButton.nextElementSibling.classList.contains("custom-radio-btn")
    ) {
      return;
    }

    const myBtn = document.createElement("button");
    myBtn.type = "button";
    myBtn.className = "custom-radio-btn";
    myBtn.title = "Add to favorites";
    myBtn.innerHTML = "<span>+</span>";
    const songContainer =
      playButton.parentElement.parentElement.parentElement.parentElement;
    const textBlock = songContainer.querySelector(".text-block");
    const composer = textBlock.querySelector(".sm-font").textContent.trim();
    const song = textBlock.querySelector(".md-font").textContent.trim();
    console.log("s", composer, song);
    const songTitle = songContainer
      ? songContainer.innerText.trim().replace(/\n/g, " ")
      : "Nieznany utwór";

    myBtn.onclick = (e) => {
      e.preventDefault();
      console.log("Kliknięto przycisk przy utworze: " + songTitle);
      alert("Wybrano: " + songTitle);
    };

    playButton.after(myBtn);
  });
}

const observer = new MutationObserver(() => {
  addButtonsToAllSongs();
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
});

addButtonsToAllSongs();
