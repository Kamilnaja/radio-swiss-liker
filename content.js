function createButton(title) {
  const myBtn = document.createElement("button");
  myBtn.type = "button";
  myBtn.className = "custom-radio-btn";
  myBtn.title = title;
  myBtn.innerHTML = "<span>+</span>";
  return myBtn;
}

function createSongTitle(playButton) {
  const songContainer =
    playButton.parentElement.parentElement.parentElement.parentElement;
  const textBlock = songContainer.querySelector(".text-block");
  const composer = textBlock.querySelector(".sm-font").textContent.trim();
  const song = textBlock.querySelector(".md-font").textContent.trim();
  console.log("s", composer, song);
  const songTitle = songContainer ? `${composer} - ${song}` : "Unknown Title";
  return songTitle;
}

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

    const myBtn = createButton("Like this track");
    const songTitle = createSongTitle(playButton);

    myBtn.onclick = (e) => {
      e.preventDefault();
      console.log("Selected track: " + songTitle);
      alert("Wybrano: " + `${songTitle}§`);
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
