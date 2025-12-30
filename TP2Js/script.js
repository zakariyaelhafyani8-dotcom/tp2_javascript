let images = ["images/imag1.jpg","images/imag3.jpg","images/imag4.jpg"];
let index = 0;

function show(){
  document.getElementById("carousel").src = images[index];
}
function next(){
  index = (index + 1) % images.length;
  show();
}
function prev(){
  index = (index - 1 + images.length) % images.length;
  show();
}

// ------------ 2 Menu -------------
function toggleMenu(){
  document.getElementById("menu").classList.toggle("open");
}

// ------------ 3 To-Do -------------
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", () => {
  // empêcher ajout vide
  if (input.value.trim() === "") return;

  // créer élément li
  const li = document.createElement("li");
  li.textContent = input.value;

  // bouton fait
  const doneBtn = document.createElement("button");
  doneBtn.textContent = "✔Fait";
  doneBtn.style.marginLeft = "10px";
  doneBtn.classList = "btns";

  doneBtn.addEventListener("click", () => {
    li.classList.toggle("done");
  });

  // bouton supprimer
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑Delet";
  deleteBtn.style.marginLeft = "5px";
  deleteBtn.classList = "btns";

  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  // ajouter dans li
  li.appendChild(doneBtn);
  li.appendChild(deleteBtn);

  // ajouter dans la liste
  taskList.appendChild(li);

  // vider champ
  input.value = "";
});


// ------------ 4 Modal -------------
function openModal(){
  document.getElementById("modal").style.display="block";
}
function closeModal(){
  document.getElementById("modal").style.display="none";
}

// ------------ 5 Filtre -------------
function filterList(){
  let text = document.getElementById("search").value.toLowerCase();
  let items = document.querySelectorAll("#products li");

  items.forEach(li=>{
    li.style.display = li.innerText.toLowerCase().includes(text)
      ? "list-item" : "none";
  });
}

// ------------ 6 Responsive -------------
function check(){
  let w = window.innerWidth;
  document.getElementById("msg").innerText =
    w < 600 ? "Petit écran" : "Grand écran";
}
window.addEventListener("resize",check);
check();

// ------------ 7 Progress bar -------------
let width = 0;
function startProgress(){
  width = 0;
  let bar = document.getElementById("fill");
  let timer = setInterval(()=>{
    if(width>=100) clearInterval(timer);
    else{
      width++;
      bar.style.width = width + "%";
    }
  },25);
}

// ------------ 8 Drag Drop -------------
const items = document.querySelectorAll(".item");
const dropZones = document.querySelectorAll(".dropZone");

let draggedItem = null;

// récupérer l'élément déplacé
items.forEach(item => {
  item.addEventListener("dragstart", () => {
    draggedItem = item;
  });
});

// chaque zone accepte le drop
dropZones.forEach(zone => {

  zone.addEventListener("dragover", e => {
    e.preventDefault();
    zone.classList.add("over");
  });

  zone.addEventListener("dragleave", () => {
    zone.classList.remove("over");
  });

  zone.addEventListener("drop", () => {
    zone.appendChild(draggedItem);
    zone.classList.remove("over");
  });

});


// ------------ 9 Dark Mode -------------
if(localStorage.getItem("theme")==="dark")
  document.body.classList.add("dark");

function toggleTheme(){
  document.body.classList.toggle("dark");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
}