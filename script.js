let titleInp = document.querySelector("#title");
let detailsInp = document.querySelector("#details");
let btn = document.querySelector("#btn");
let newBtn = document.querySelector("#new-note");

btn.addEventListener("click", function () {
  let titleVal = titleInp.value.trim();
  let detailVal = detailsInp.value.trim();

  if (!titleVal || !detailVal) {
    alert("Please fill in both fields!");
    return;
  }

  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.push({ title: titleVal, detail: detailVal });
  localStorage.setItem("notes", JSON.stringify(notes));

  titleInp.value = "";
  detailsInp.value = "";

  document.querySelector("#first-page").style.display = "none";
  document.querySelector("#second-page").style.display = "block";

  showNotes();
});

function showNotes() {
  let notesContainer = document.querySelector("#saved-container");
  notesContainer.innerHTML = "";

  let notes = JSON.parse(localStorage.getItem("notes")) || [];

  notes.forEach((note, index) => {
    let div = document.createElement("div");
    div.classList.add("note-box");
    div.innerHTML = `
      <h3 class="note-title">${note.title}</h3>
      <p class="note-text">${note.detail}</p>
      <button class="delete-btn" data-index="${index}">
        <i class="fa-solid fa-trash"></i>
      </button>
    `;
    notesContainer.appendChild(div);
  });

  let deleteBtns = document.querySelectorAll(".delete-btn");
  deleteBtns.forEach(btn => {
    btn.addEventListener("click", function () {
      let index = this.getAttribute("data-index");
      deleteNote(index);
    });
  });
}

function deleteNote(index) {
  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  showNotes();
}

showNotes();

newBtn.addEventListener("click", function(){
  document.querySelector("#first-page").style.display = "block";
  document.querySelector("#second-page").style.display = "none";
});
