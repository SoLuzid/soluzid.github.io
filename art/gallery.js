const ICONS = {
  folder: "/icons/Standard_Folders/imageres_3.ico",
  folderWithSub: "/icons/Important_Icons/Special_Folders/imageres_162.ico",
  back: "/icons/Important_Icons/Special_Folders/imageres_185.ico"
};

const gallery = document.getElementById("gallery");
let currentFolder = "";
let skipWarning = false;

function parseDate(str) {
  return new Date(str.replace(" ", "T"));
}

function clearGallery() {
  gallery.innerHTML = "";
}

function getArtArray() {
  return Object.entries(ART_DATA).map(([id, data]) => ({ id, ...data }));
}

function getFolders(list) {
  const folders = new Map();

  list.forEach(item => {
    if (!item.folder) return;

    const name = item.folder.split("/")[0];

    if (!folders.has(name)) {
      folders.set(name, { warning: false, warningtext: "", customicon: null });
    }

    if (FOLDER_DATA[name]) {
      folders.set(name, {
        ...folders.get(name),
        ...FOLDER_DATA[name]
      });
    }
  });

  return folders;
}

function showWarning(text, callback) {
  const modal = document.createElement("div");
  modal.className = "gallery-warning";
  modal.innerHTML = `
    <div class="gallery-warning-box">
      <p>${text}</p>
      <button id="goBack" style="margin:10px;padding:5px 10px;">Go Back</button>
      <button id="continue" style="margin:10px;padding:5px 10px;">Continue</button>
    </div>
  `;

  document.body.appendChild(modal);

  modal.querySelector("#goBack").onclick = () =>
    document.body.removeChild(modal);

  modal.querySelector("#continue").onclick = () => {
    skipWarning = true;
    document.body.removeChild(modal);
    callback();
  };
}
// is this even used
const DEFAULT_WARNING_TEXT =
  "Hey uh, these arts i made contain slightly suggestive content, so if you dont wanna see that then uh leave";

function createArtCard(item) {
  const li = document.createElement("li");
  li.className = "gallery-card";

  const link = document.createElement("a");
  link.className = "gallery-card-link";
  link.href = "art?id=" + item.id;
  link.setAttribute("aria-label", `Open artwork: ${item.title || item.caption}`);

  const img = document.createElement("img");
  img.src = item.image;
  img.alt = item.caption;
  img.loading = "lazy";
  link.appendChild(img);

  const date = document.createElement("div");
  date.className = "gallery-meta";
  date.textContent = item.date;

  const desc = document.createElement("div");
  desc.className = "gallery-description";
  desc.textContent = item.caption;

  li.append(link, date, desc);

  return li;
}

function render(folder = "") {
  clearGallery();
  currentFolder = folder;

  const artList = getArtArray();

  // back button
  if (folder !== "") {
    const li = document.createElement("li");
    li.className = "folder";

    const img = document.createElement("img");
    img.src = ICONS.back;

    const span = document.createElement("span");
    span.textContent = "..";

    li.append(img, span);
    li.onclick = () => render("");

    gallery.appendChild(li);
  }

  const folders = getFolders(artList);

  if (folder === "") {
    folders.forEach((props, name) => {
      const hasSub = artList.some(i =>
        i.folder && i.folder.startsWith(name + "/")
      );

      const li = document.createElement("li");
      li.className = "folder";

      const img = document.createElement("img");
      img.src =
        props.customicon || (hasSub ? ICONS.folderWithSub : ICONS.folder);

      const span = document.createElement("span");
      span.textContent = name;

      li.append(img, span);

      li.onclick = () => {
        if (props.warning && !skipWarning) {
          showWarning(props.warningtext || DEFAULT_WARNING_TEXT, () =>
            render(name)
          );
        } else {
          render(name);
        }
      };

      gallery.appendChild(li);
    });
  }

  artList
    .filter(item =>
      folder === "" ? !item.folder : item.folder === folder
    )
    .sort((a, b) => parseDate(b.date) - parseDate(a.date))
    .forEach(item => gallery.appendChild(createArtCard(item)));
}

render("");