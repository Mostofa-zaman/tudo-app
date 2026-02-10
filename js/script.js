// selectors
const nameInput = document.querySelector(".name");
const captionInput = document.querySelector(".caption");
const postBtn = document.querySelector(".postbtn");
const updateBtn = document.querySelector(".updatebtn");
const allPost = document.querySelector(".allpost");

const nameError = document.querySelector(".name-error");
const captionError = document.querySelector(".caption-error");

// state
let posts = [];
let editIndex = null;

// hide update button initially
updateBtn.style.display = "none";

// post handler
postBtn.addEventListener("click", addPost);
updateBtn.addEventListener("click", updatePost);

function addPost() {
  clearErrors();

  if (!validateInputs()) return;

  posts.push({
    name: nameInput.value.trim(),
    caption: captionInput.value.trim(),
  });

  resetForm();
  renderPosts();
}

function updatePost() {
  if (editIndex === null) return;

  posts[editIndex].name = nameInput.value.trim();
  posts[editIndex].caption = captionInput.value.trim();

  resetForm();
  toggleButtons(false);
  renderPosts();
}

function renderPosts() {
  allPost.innerHTML = "";

  posts.forEach((post, index) => {
    allPost.innerHTML += `
      <div class="card post-card shadow-sm">
        <div class="card-body">
          <h5 class="card-title">${post.name}</h5>
          <p class="card-text">${post.caption}</p>
          <div class="d-flex gap-2">
            <button class="btn btn-sm btn-outline-primary edit-btn" data-index="${index}">Edit</button>
            <button class="btn btn-sm btn-outline-danger delete-btn" data-index="${index}">Delete</button>
          </div>
        </div>
      </div>
    `;
  });

  attachPostEvents();
}

function attachPostEvents() {
  document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      posts.splice(e.target.dataset.index, 1);
      renderPosts();
    });
  });

  document.querySelectorAll(".edit-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      editIndex = e.target.dataset.index;
      nameInput.value = posts[editIndex].name;
      captionInput.value = posts[editIndex].caption;
      toggleButtons(true);
    });
  });
}

function validateInputs() {
  let valid = true;

  if (!nameInput.value.trim()) {
    nameError.textContent = "Name is required";
    valid = false;
  }

  if (!captionInput.value.trim()) {
    captionError.textContent = "Caption is required";
    valid = false;
  }

  return valid;
}

function clearErrors() {
  nameError.textContent = "";
  captionError.textContent = "";
}

function resetForm() {
  nameInput.value = "";
  captionInput.value = "";
  editIndex = null;
}

function toggleButtons(isEdit) {
  updateBtn.style.display = isEdit ? "inline-block" : "none";
  postBtn.style.display = isEdit ? "none" : "inline-block";
}
