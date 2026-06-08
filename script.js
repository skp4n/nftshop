const defaultNFTs = [
  {
    id: 1,
    creator: "KKSpecial",
    owner: "market",
    title: "Nightmare (pt.15) 10X10",
    collection: "Collection of nightmares",
    category: "Games",
    price: "$49.99",
    likes: 43,
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=700",
    description: "Dark fantasy NFT from the Collection of nightmares. A mysterious digital item with unique visual style.",
    comments: [{ user: "MorganNFT", text: "Looks really atmospheric." }],
    forSale: true
  },
  {
    id: 2,
    creator: "MorganNFT",
    owner: "market",
    title: "King Bored Ape #2414",
    collection: "Apes",
    category: "Collectibles",
    price: "$49.99",
    likes: 88,
    image: "https://images.unsplash.com/photo-1634986666676-ec8fd927c23d?w=700",
    description: "Collectible ape NFT with bright colors and unique attributes. Created for digital art collectors.",
    comments: [{ user: "KKSpecial", text: "This is a beautiful NFT." }],
    forSale: true
  },
  {
    id: 3,
    creator: "User-71068",
    owner: "market",
    title: "HorseNFT #1332",
    collection: "GALLERY_13",
    category: "Games",
    price: "$49.99",
    likes: 24,
    image: "https://images.unsplash.com/photo-1566251037378-5e04e3bec343?w=700",
    description: "Digital horse NFT from GALLERY_13. This item combines gaming aesthetics and collectible value.",
    comments: [],
    forSale: true
  },
  {
    id: 4,
    creator: "Angelina2022",
    owner: "market",
    title: "USSR 2.Edition 07",
    collection: "USSR",
    category: "Collectibles",
    price: "$49.99",
    likes: 93,
    image: "https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=700",
    description: "Abstract collectible NFT inspired by geometric shapes, interior design and digital minimalism.",
    comments: [],
    forSale: true
  }
];

const content = document.getElementById("content");
const authBtn = document.getElementById("authBtn");
const profileIconText = document.getElementById("profileIconText");

const navHome = document.getElementById("navHome");
const navMyNfts = document.getElementById("navMyNfts");
const navCreate = document.getElementById("navCreate");

let nfts = loadData("nfts", defaultNFTs);
let users = loadData("users", []);
let currentUser = loadData("currentUser", null);
let myCollection = loadData("myCollection", []);

normalizeData();
saveData();

function loadData(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function normalizeData() {
  if (!Array.isArray(nfts) || nfts.length === 0) {
    nfts = defaultNFTs;
  }

  nfts = nfts.map((nft) => ({
    ...nft,
    owner: nft.owner || "market",
    comments: nft.comments || [],
    forSale: nft.forSale !== false
  }));

  myCollection = myCollection.map((nft) => ({
    ...nft,
    owner: nft.owner || currentUser?.login || "unknown",
    comments: nft.comments || [],
    forSale: nft.forSale || false
  }));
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

function updateAuthIcon() {
  if (currentUser && currentUser.avatar) {
    profileIconText.innerHTML = `<img src="${currentUser.avatar}" alt="profile">`;
    authBtn.title = `Profile (${currentUser.login})`;
  } else {
    profileIconText.textContent = "👤";
    authBtn.title = currentUser ? `Profile (${currentUser.login})` : "Login/Register";
  }
}

function setActiveNav(activeButton) {
  [navHome, navMyNfts, navCreate].forEach((btn) => {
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
  updateAuthIcon();

  const marketNFTs = nfts.filter((nft) => nft.forSale === true);

  renderLayout(
    "NFT’S",
    `
    <div class="search-box">
      <input id="searchInput" type="text" placeholder="Search" />
    </div>
    <section id="nftList" class="nft-grid"></section>
    `
  );

  drawMarketCards(marketNFTs, "nftList");

  document.getElementById("searchInput").addEventListener("input", function () {
    const value = this.value.toLowerCase();

    const filtered = marketNFTs.filter((nft) => {
      return (
        nft.title.toLowerCase().includes(value) ||
        nft.creator.toLowerCase().includes(value) ||
        nft.category.toLowerCase().includes(value)
      );
    });

    drawMarketCards(filtered, "nftList");
  });
}

function drawMarketCards(list, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = `<p class="notice">No NFT's for sale.</p>`;
    return;
  }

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

  if (users.some((user) => user.login === loginValue)) {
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
  updateAuthIcon();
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

  const user = users.find((user) => user.login === loginValue && user.password === password);

  if (!user) {
    showToast("Wrong password", "error");
    return;
  }

  currentUser = user;

  saveData();
  updateAuthIcon();
  showToast("Login successful");
  renderNFTList();
}

function logout() {
  currentUser = null;
  saveData();
  updateAuthIcon();
  showToast("Logged out");
  renderNFTList();
}

function renderNFTDetails(id) {
  const nft = nfts.find((item) => item.id === id) || myCollection.find((item) => item.id === id);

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

        <div class="info-row"><span>Collection</span><b>${nft.collection}</b></div>
        <div class="info-row"><span>Category</span><b>${nft.category}</b></div>
        <div class="info-row"><span>Creator</span><b>${nft.creator}</b></div>
        <div class="info-row"><span>Owner</span><b>${nft.owner}</b></div>
        <div class="info-row"><span>Price</span><b>${nft.price}</b></div>

        <div class="details-buttons">
          ${nft.forSale ? `<button class="main-btn" onclick="buyNFT(${nft.id})">Buy</button>` : ""}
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
    `
  );

  renderComments(nft);
}

function renderComments(nft) {
  const commentsBox = document.getElementById("commentsBox");

  if (!nft.comments || nft.comments.length === 0) {
    commentsBox.innerHTML = `<p class="notice">No comments yet.</p>`;
    return;
  }

  commentsBox.innerHTML = nft.comments
    .map((comment) => `
      <div class="comment">
        <b>${comment.user}</b>
        <p>${comment.text}</p>
      </div>
    `)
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

  const nft = nfts.find((item) => item.id === id) || myCollection.find((item) => item.id === id);

  nft.comments.push({
    user: currentUser.login,
    text
  });

  syncNFT(nft);
  saveData();
  showToast("Comment added");
  renderNFTDetails(id);
}

function likeNFT(id) {
  const nft = nfts.find((item) => item.id === id) || myCollection.find((item) => item.id === id);

  nft.likes += 1;

  syncNFT(nft);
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

  if (!nft || !nft.forSale) {
    showToast("NFT is not available for sale", "error");
    return;
  }

  if (nft.owner === currentUser.login) {
    showToast("You already own this NFT", "error");
    return;
  }

  nft.forSale = false;
  nft.owner = currentUser.login;

  const ownedNFT = {
    ...nft,
    owner: currentUser.login,
    forSale: false,
    purchaseId: Date.now()
  };

  myCollection = myCollection.filter((item) => item.id !== id);
  myCollection.unshift(ownedNFT);

  saveData();
  showToast(`${nft.title} purchased successfully`);
  renderNFTList();
}

function renderProfile() {
  setActiveNav(null);
  updateAuthIcon();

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
        ${currentUser.avatar ? `<img src="${currentUser.avatar}" alt="${currentUser.login}">` : "👤"}
      </div>

      <div class="profile-info">
        <h2>${currentUser.login}</h2>
        <p>${currentUser.bio || "No bio yet."}</p>

        <div class="profile-actions">
          <button class="main-btn" onclick="renderCreateProfile()">Edit profile</button>
          <button class="secondary-btn" onclick="logout()">Logout</button>
        </div>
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
          Upload PNG/JPG from computer<br>
          or paste image URL below.
        </p>
      </div>

      <label class="profile-label">Avatar URL</label>
      <input id="profileAvatarUrl" class="profile-input" type="text" placeholder="https://example.com/avatar.jpg">

      <label class="profile-label">Username</label>
      <input id="profileUsername" class="profile-input" type="text" placeholder="Username" value="${currentUser.login}">

      <label class="profile-label">Bio</label>
      <textarea id="profileBio" class="profile-textarea" maxlength="350" placeholder="Write something about yourself">${currentUser.bio || ""}</textarea>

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
        return { ...nft, owner: username };
      }
      return nft;
    });

    nfts = nfts.map((nft) => {
      if (nft.owner === oldLogin) {
        return { ...nft, owner: username };
      }
      return nft;
    });

    saveData();
    updateAuthIcon();
    showToast("Profile saved successfully");
    renderProfile();
  }

  if (avatarFile) {
    const reader = new FileReader();
    reader.onload = () => updateUser(reader.result);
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
  updateAuthIcon();

  if (!currentUser) {
    showToast("Login first", "error");
    renderLogin();
    return;
  }

  const owned = myCollection.filter((item) => item.owner === currentUser.login);

  renderLayout("My NFT’S", `<section id="myNfts" class="nft-grid"></section>`);

  const container = document.getElementById("myNfts");

  if (owned.length === 0) {
    container.innerHTML = `<p class="notice">You have not bought or created any NFT yet.</p>`;
    return;
  }

  container.innerHTML = "";

  owned.forEach((nft) => {
    const card = document.createElement("div");
    card.className = "nft-card";

    card.innerHTML = `
      <img src="${nft.image}" alt="${nft.title}">
      <div class="card-body">
        <div class="creator">Owner: ${nft.owner}</div>
        <div class="collection">${nft.collection}</div>
        <h3 class="nft-title">${nft.title}</h3>
        <div class="meta">
          <span>Category</span>
          <span>${nft.category}</span>
        </div>
        <p class="price">${nft.price}</p>
        ${
          nft.forSale
            ? `<button class="buy-btn" disabled>Already on sale</button>`
            : `<button class="buy-btn list-sale-btn">List for sale</button>`
        }
      </div>
    `;

    card.querySelector("img").addEventListener("click", () => renderNFTDetails(nft.id));
    card.querySelector(".nft-title").addEventListener("click", () => renderNFTDetails(nft.id));

    const saleBtn = card.querySelector(".list-sale-btn");
    if (saleBtn) {
      saleBtn.addEventListener("click", () => listNFTForSale(nft.id));
    }

    container.appendChild(card);
  });
}

function listNFTForSale(id) {
  const ownedNFT = myCollection.find((item) => item.id === id && item.owner === currentUser.login);

  if (!ownedNFT) {
    showToast("NFT not found in your collection", "error");
    return;
  }

  ownedNFT.forSale = true;

  const marketNFT = {
    ...ownedNFT,
    forSale: true
  };

  nfts = nfts.filter((item) => item.id !== id);
  nfts.unshift(marketNFT);

  saveData();
  showToast(`${ownedNFT.title} listed for sale`);
  renderMyNFTs();
}

function renderCreateNFT() {
  setActiveNav(navCreate);
  updateAuthIcon();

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
        <input id="newPrice" class="form-input" type="number" min="1" step="0.01" placeholder="49.99">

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
  const priceValue = document.getElementById("newPrice").value.trim();
  const description = document.getElementById("newDescription").value.trim();
  const imageUrl = document.getElementById("newImageUrl").value.trim();
  const imageFile = document.getElementById("newImageFile").files[0];

  if (!title || !category || !collection || !priceValue || !description) {
    showToast("Fill all required fields", "error");
    return;
  }

  if (Number(priceValue) <= 0) {
    showToast("Price must be greater than 0", "error");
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
      owner: currentUser.login,
      title,
      collection,
      category,
      price: `$${Number(priceValue).toFixed(2)}`,
      likes: 0,
      image: imageData,
      description,
      comments: [],
      forSale: false
    };

    myCollection.unshift(newNFT);
    saveData();
    showToast("NFT created and added to your collection");
    renderMyNFTs();
  }

  if (imageFile) {
    const reader = new FileReader();
    reader.onload = () => addNFT(reader.result);
    reader.readAsDataURL(imageFile);
    return;
  }

  addNFT(imageUrl);
}

function syncNFT(updatedNFT) {
  nfts = nfts.map((nft) => {
    if (nft.id === updatedNFT.id) {
      return { ...nft, ...updatedNFT };
    }
    return nft;
  });

  myCollection = myCollection.map((nft) => {
    if (nft.id === updatedNFT.id) {
      return { ...nft, ...updatedNFT };
    }
    return nft;
  });
}

authBtn.addEventListener("click", () => {
  if (currentUser) {
    renderProfile();
  } else {
    renderLogin();
  }
});

navHome.addEventListener("click", renderNFTList);
navMyNfts.addEventListener("click", renderMyNFTs);
navCreate.addEventListener("click", renderCreateNFT);

updateAuthIcon();
renderNFTList();