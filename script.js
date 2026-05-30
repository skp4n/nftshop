const defaultNFTs = [
  {
    id: 1,
    creator: "KKSpecial",
    title: "Nightmare (pt.15) 10X10",
    collection: "Collection of nightmares",
    category: "Games",
    price: "$49.99",
    likes: 43,
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=700",
    description: "Dark fantasy NFT from the Collection of nightmares. A mysterious digital item with unique visual style.",
    comments: [{ user: "MorganNFT", text: "Looks really atmospheric." }]
  },
  {
    id: 2,
    creator: "MorganNFT",
    title: "King Bored Ape #2414",
    collection: "Apes",
    category: "Collectibles",
    price: "$49.99",
    likes: 88,
    image: "https://images.unsplash.com/photo-1634986666676-ec8fd927c23d?w=700",
    description: "Collectible ape NFT with bright colors and unique attributes. Created for digital art collectors.",
    comments: [{ user: "KKSpecial", text: "This is a beautiful NFT." }]
  },
  {
    id: 3,
    creator: "User-71068",
    title: "HorseNFT #1332",
    collection: "GALLERY_13",
    category: "Games",
    price: "$49.99",
    likes: 24,
    image: "https://images.unsplash.com/photo-1566251037378-5e04e3bec343?w=700",
    description: "Digital horse NFT from GALLERY_13. This item combines gaming aesthetics and collectible value.",
    comments: []
  },
  {
    id: 4,
    creator: "Angelina2022",
    title: "USSR 2.Edition 07",
    collection: "USSR",
    category: "Collectibles",
    price: "$49.99",
    likes: 93,
    image: "https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=700",
    description: "Abstract collectible NFT inspired by geometric shapes, interior design and digital minimalism.",
    comments: []
  }
];

const content = document.getElementById("content");
const authLink = document.getElementById("authLink");

const navHome = document.getElementById("navHome");
const navProfile = document.getElementById("navProfile");
const navMyNfts = document.getElementById("navMyNfts");
const navCreate = document.getElementById("navCreate");

let nfts = loadData("nfts", defaultNFTs);
let users = loadData("users", []);
let currentUser = loadData("currentUser", null);
let myCollection = loadData("myCollection", []);

if (!Array.isArray(nfts) || nfts.length === 0) {
  nfts = defaultNFTs;
}

function loadData(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function saveData() {
  localStorage.setItem("nfts", JSON.stringify(nfts));
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(currentUser));
  localStorage.setItem("myCollection", JSON.stringify(myCollection));
}

function showToast(message, type = "success") {
  const toastBox = document.getElementById("toastBox");
  const toast = document.createElement("div");

  toast.className = `toast ${type}`;
  toast.textContent = message;

  toastBox.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

function updateAuthText() {
  authLink.textContent = currentUser ? `Logout (${currentUser.login})` : "Login/Register";
}

function setActiveNav(activeButton) {
  [navHome, navProfile, navMyNfts, navCreate].forEach((btn) => {
    btn.classList.remove("active");
  });

  if (activeButton) {
    activeButton.classList.add("active");
  }
}

function renderLayout(title, body) {
  content.innerHTML = `
    ${title ? `<h1 class="page-title">${title}</h1>` : ""}
    ${body}
  `;
}

function renderNFTList() {
  setActiveNav(navHome);
  updateAuthText();

  renderLayout(
    "NFT’S",
    `
    <div class="search-box">
      <input id="searchInput" type="text" placeholder="Search" />
    </div>

    <section id="nftList" class="nft-grid"></section>
    `
  );

  drawCards(nfts, "nftList");

  document.getElementById("searchInput").addEventListener("input", function () {
    const value = this.value.toLowerCase();

    const filtered = nfts.filter((nft) => {
      return (
        nft.title.toLowerCase().includes(value) ||
        nft.creator.toLowerCase().includes(value) ||
        nft.category.toLowerCase().includes(value)
      );
    });

    drawCards(filtered, "nftList");
  });
}

function drawCards(list, containerId) {
  const container = document.getElementById(containerId);

  if (!container) {
    return;
  }

  container.innerHTML = "";

  list.forEach((nft) => {
    const card = document.createElement("div");
    card.className = "nft-card";

    card.innerHTML = `
      <img src="${nft.image}" alt="${nft.title}">
      <div class="card-body">
        <div class="creator">${nft.creator} ♥ ${nft.likes}</div>
        <div class="collection">${nft.collection}</div>
        <h3 class="nft-title">${nft.title}</h3>

        <div class="meta">
          <span>Category</span>
          <span>${nft.category}</span>
        </div>

        <p class="price">${nft.price}</p>
        <button class="buy-btn">Buy</button>
      </div>
    `;

    card.querySelector("img").addEventListener("click", () => renderNFTDetails(nft.id));
    card.querySelector(".nft-title").addEventListener("click", () => renderNFTDetails(nft.id));
    card.querySelector(".buy-btn").addEventListener("click", () => buyNFT(nft.id));

    container.appendChild(card);
  });
}

function renderLogin() {
  setActiveNav(null);

  renderLayout(
    "",
    `
    <div class="auth-page">
      <div class="auth-card">
        <button class="close-btn" onclick="renderNFTList()">×</button>
        <h2>Login</h2>

        <input id="loginName" type="text" placeholder="Login">
        <input id="loginPassword" type="password" placeholder="Password">

        <p class="small-link" onclick="renderRegister()">Register</p>
        <button class="main-btn" onclick="login()">Login</button>
      </div>
    </div>
    `
  );
}

function renderRegister() {
  setActiveNav(null);

  renderLayout(
    "",
    `
    <div class="auth-page">
      <div class="auth-card">
        <button class="close-btn" onclick="renderNFTList()">×</button>
        <h2>Register</h2>

        <input id="registerName" type="text" placeholder="Login">
        <input id="registerPassword" type="password" placeholder="Password">

        <p class="small-link" onclick="renderLogin()">Login</p>
        <button class="main-btn" onclick="register()">Register</button>
      </div>
    </div>
    `
  );
}

function register() {
  const loginValue = document.getElementById("registerName").value.trim();
  const password = document.getElementById("registerPassword").value.trim();

  if (!loginValue || !password) {
    showToast("Fill all fields", "error");
    return;
  }

  const exists = users.some((user) => user.login === loginValue);

  if (exists) {
    showToast("User already exists", "error");
    return;
  }

  const newUser = {
    login: loginValue,
    password,
    bio: "",
    avatar: ""
  };

  users.push(newUser);
  currentUser = newUser;

  saveData();
  updateAuthText();
  showToast("Account created successfully");
  renderNFTList();
}

function login() {
  const loginValue = document.getElementById("loginName").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!loginValue || !password) {
    showToast("Fill login and password", "error");
    return;
  }

  const userExists = users.some((user) => user.login === loginValue);

  if (!userExists) {
    showToast("Account not found. Please register first.", "error");
    return;
  }

  const user = users.find((user) => {
    return user.login === loginValue && user.password === password;
  });

  if (!user) {
    showToast("Wrong password", "error");
    return;
  }

  currentUser = user;

  saveData();
  updateAuthText();
  showToast("Login successful");
  renderNFTList();
}

function logout() {
  currentUser = null;
  saveData();
  updateAuthText();
  showToast("Logged out");
  renderNFTList();
}

function renderNFTDetails(id) {
  const nft = nfts.find((item) => item.id === id);

  if (!nft) {
    renderNFTList();
    return;
  }

  setActiveNav(null);

  renderLayout(
    "",
    `
    <button class="back-btn" onclick="renderNFTList()">← Back to Collection</button>

    <section class="details-page">
      <div>
        <img class="details-image" src="${nft.image}" alt="${nft.title}">

        <h2>NFT description</h2>
        <p class="description">${nft.description}</p>
      </div>

      <div>
        <h1 class="details-title">${nft.title}</h1>

        <div class="info-row">
          <span>Collection</span>
          <b>${nft.collection}</b>
        </div>

        <div class="info-row">
          <span>Category</span>
          <b>${nft.category}</b>
        </div>

        <div class="info-row">
          <span>Creator</span>
          <b>${nft.creator}</b>
        </div>

        <div class="info-row">
          <span>Price</span>
          <b>${nft.price}</b>
        </div>

        <div class="details-buttons">
          <button class="main-btn" onclick="buyNFT(${nft.id})">Buy</button>
          <button class="secondary-btn" onclick="likeNFT(${nft.id})">♥ Vote (${nft.likes})</button>
        </div>

        <h2>Comments</h2>
        <div id="commentsBox"></div>

        ${
          currentUser
            ? `
            <div class="comment-form">
              <input id="commentInput" type="text" placeholder="Write a comment">
              <button class="main-btn" onclick="addComment(${nft.id})">Add</button>
            </div>
            `
            : `<p class="notice">Login to leave comments.</p>`
        }
      </div>
    </section>

    <h1 class="more-title">More NFT's</h1>
    <section id="moreNfts" class="nft-grid"></section>
    `
  );

  renderComments(nft);
  drawCards(nfts.filter((item) => item.id !== id).slice(0, 4), "moreNfts");
}

function renderComments(nft) {
  const commentsBox = document.getElementById("commentsBox");

  if (!nft.comments || nft.comments.length === 0) {
    commentsBox.innerHTML = `<p class="notice">No comments yet.</p>`;
    return;
  }

  commentsBox.innerHTML = nft.comments
    .map((comment) => {
      return `
        <div class="comment">
          <b>${comment.user}</b>
          <p>${comment.text}</p>
        </div>
      `;
    })
    .join("");
}

function addComment(id) {
  if (!currentUser) {
    showToast("Login first", "error");
    return;
  }

  const input = document.getElementById("commentInput");
  const text = input.value.trim();

  if (!text) {
    showToast("Write comment text", "error");
    return;
  }

  const nft = nfts.find((item) => item.id === id);

  nft.comments.push({
    user: currentUser.login,
    text
  });

  saveData();
  showToast("Comment added");
  renderNFTDetails(id);
}

function likeNFT(id) {
  const nft = nfts.find((item) => item.id === id);

  nft.likes += 1;

  saveData();
  showToast("Vote added");
  renderNFTDetails(id);
}

function buyNFT(id) {
  if (!currentUser) {
    showToast("Login first to buy NFT", "error");
    renderLogin();
    return;
  }

  const nft = nfts.find((item) => item.id === id);

  const alreadyBought = myCollection.some((item) => {
    return item.id === nft.id && item.owner === currentUser.login;
  });

  if (alreadyBought) {
    showToast("This NFT is already in your collection", "error");
    return;
  }

  myCollection.push({
    ...nft,
    owner: currentUser.login,
    purchaseId: Date.now()
  });

  saveData();
  showToast(`${nft.title} purchased successfully`);
}

function renderProfile() {
  setActiveNav(navProfile);
  updateAuthText();

  if (!currentUser) {
    showToast("Login first", "error");
    renderLogin();
    return;
  }

  renderLayout(
    "Profile",
    `
    <section class="profile-page">
      <div class="avatar-circle">
        ${
          currentUser.avatar
            ? `<img src="${currentUser.avatar}" alt="${currentUser.login}">`
            : "👤"
        }
      </div>

      <div class="profile-info">
        <h2>${currentUser.login}</h2>
        <p>${currentUser.bio || "No bio yet."}</p>
        <button class="main-btn" onclick="renderCreateProfile()">Edit profile</button>
      </div>
    </section>
    `
  );
}

function renderCreateProfile() {
  if (!currentUser) {
    renderLogin();
    return;
  }

  renderLayout(
    "",
    `
    <section class="profile-create-card">
      <button class="profile-close" onclick="renderProfile()">×</button>

      <h1 class="profile-create-title">Create Profile</h1>

      <div class="profile-upload-row">
        <label class="profile-upload-circle" for="profileAvatarFile">
          <span class="upload-icon">▱</span>
          <span>Choose image</span>
        </label>

        <input id="profileAvatarFile" type="file" accept="image/*" hidden>

        <p class="upload-hint">
          You can upload PNG/JPG from computer<br>
          or paste image URL below.
        </p>
      </div>

      <label class="profile-label">Avatar URL</label>
      <input 
        id="profileAvatarUrl" 
        class="profile-input" 
        type="text" 
        placeholder="https://example.com/avatar.jpg"
      >

      <label class="profile-label">Username</label>
      <input 
        id="profileUsername" 
        class="profile-input" 
        type="text" 
        placeholder="Dave Mustaine" 
        value="${currentUser.login}"
      >

      <label class="profile-label">Bio</label>
      <textarea 
        id="profileBio" 
        class="profile-textarea" 
        maxlength="350" 
        placeholder="Write something about yourself"
      >${currentUser.bio || ""}</textarea>

      <p class="symbols-count">350/350 Symbols left</p>

      <button class="main-btn profile-create-btn" onclick="saveProfile()">Save profile</button>
    </section>
    `
  );
}

function saveProfile() {
  const username = document.getElementById("profileUsername").value.trim();
  const bio = document.getElementById("profileBio").value.trim();
  const avatarUrl = document.getElementById("profileAvatarUrl").value.trim();
  const avatarFile = document.getElementById("profileAvatarFile").files[0];

  if (!username) {
    showToast("Username required", "error");
    return;
  }

  function updateUser(avatarData) {
    const oldLogin = currentUser.login;

    currentUser.login = username;
    currentUser.bio = bio;

    if (avatarData) {
      currentUser.avatar = avatarData;
    }

    users = users.map((user) => {
      if (user.login === oldLogin && user.password === currentUser.password) {
        return currentUser;
      }

      return user;
    });

    myCollection = myCollection.map((nft) => {
      if (nft.owner === oldLogin) {
        return {
          ...nft,
          owner: username
        };
      }

      return nft;
    });

    saveData();
    updateAuthText();
    showToast("Profile saved successfully");
    renderProfile();
  }

  if (avatarFile) {
    const reader = new FileReader();

    reader.onload = function () {
      updateUser(reader.result);
    };

    reader.readAsDataURL(avatarFile);
    return;
  }

  if (avatarUrl) {
    updateUser(avatarUrl);
    return;
  }

  updateUser(currentUser.avatar);
}

function renderMyNFTs() {
  setActiveNav(navMyNfts);
  updateAuthText();

  if (!currentUser) {
    showToast("Login first", "error");
    renderLogin();
    return;
  }

  const owned = myCollection.filter((item) => item.owner === currentUser.login);

  renderLayout(
    "My NFT’S",
    `<section id="myNfts" class="nft-grid"></section>`
  );

  const container = document.getElementById("myNfts");

  if (owned.length === 0) {
    container.innerHTML = `<p class="notice">You have not bought any NFT yet.</p>`;
    return;
  }

  drawCards(owned, "myNfts");
}

function renderCreateNFT() {
  setActiveNav(navCreate);
  updateAuthText();

  if (!currentUser) {
    showToast("Login first", "error");
    renderLogin();
    return;
  }

  renderLayout(
    "Create Item",
    `
    <section class="create-page">
      <div>
        <label>Upload File</label>
        <input id="newImageFile" class="file-input" type="file" accept="image/*">

        <label>Image URL</label>
        <input id="newImageUrl" class="form-input" type="text" placeholder="https://example.com/nft.jpg">

        <label>Description</label>
        <textarea id="newDescription" class="form-textarea" placeholder="Description"></textarea>
      </div>

      <div>
        <label>Item Name</label>
        <input id="newTitle" class="form-input" type="text" placeholder="Type here">

        <label>Category</label>
        <input id="newCategory" class="form-input" type="text" placeholder="Games / Collectibles">

        <label>Item Type</label>
        <input id="newCollection" class="form-input" type="text" placeholder="Collection name">

        <label>Price</label>
        <input id="newPrice" class="form-input" type="text" placeholder="$49.99">

        <button class="main-btn" onclick="createNFT()">Create!</button>
      </div>
    </section>
    `
  );
}

function createNFT() {
  const title = document.getElementById("newTitle").value.trim();
  const category = document.getElementById("newCategory").value.trim();
  const collection = document.getElementById("newCollection").value.trim();
  const price = document.getElementById("newPrice").value.trim();
  const description = document.getElementById("newDescription").value.trim();
  const imageUrl = document.getElementById("newImageUrl").value.trim();
  const imageFile = document.getElementById("newImageFile").files[0];

  if (!title || !category || !collection || !price || !description) {
    showToast("Fill all required fields", "error");
    return;
  }

  if (!imageUrl && !imageFile) {
    showToast("Upload image or paste image URL", "error");
    return;
  }

  function addNFT(imageData) {
    const newNFT = {
      id: Date.now(),
      creator: currentUser.login,
      title,
      collection,
      category,
      price,
      likes: 0,
      image: imageData,
      description,
      comments: []
    };

    nfts.unshift(newNFT);
    saveData();
    showToast("NFT created successfully");
    renderNFTList();
  }

  if (imageFile) {
    const reader = new FileReader();

    reader.onload = function () {
      addNFT(reader.result);
    };

    reader.readAsDataURL(imageFile);
    return;
  }

  addNFT(imageUrl);
}

authLink.addEventListener("click", () => {
  if (currentUser) {
    logout();
  } else {
    renderLogin();
  }
});

navHome.addEventListener("click", renderNFTList);
navProfile.addEventListener("click", renderProfile);
navMyNfts.addEventListener("click", renderMyNFTs);
navCreate.addEventListener("click", renderCreateNFT);

updateAuthText();
renderNFTList();