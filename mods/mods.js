const categoryList = document.getElementById("modCategories");
const modList = document.getElementById("modList");

if (categoryList) {
  MOD_CATEGORIES.forEach(category => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.className = "mod-category";
    link.href = category.page;
    link.textContent = category.title;
    item.appendChild(link);
    categoryList.appendChild(item);
  });
}

if (modList) {
  const category = modList.dataset.category;

  MODS
    .filter(mod => mod.category === category)
    .forEach(mod => {
      const item = document.createElement("li");
      item.className = "gallery-card";

      if (mod.image) {
        const image = document.createElement("img");
        image.src = mod.image;
        image.alt = "";
        image.loading = "lazy";
        item.appendChild(image);
      }

      const link = document.createElement("a");
      link.className = "gallery-card-link";
      link.href = mod.page;
      link.textContent = mod.title;
      item.appendChild(link);

      if (mod.description) {
        const description = document.createElement("p");
        description.className = "gallery-description";
        description.textContent = mod.description;
        item.appendChild(description);
      }

      modList.appendChild(item);
    });
}
