const accessKey = "GFL_F9Kb6gw9E3e2uAJcwSFfrXrNtZkHgiP8-UXSaz0"; // Replace with your actual key

const searchForm = document.getElementById("search-form");
const searchBox = document.getElementById("search-box");
const searchResult = document.getElementById("search-result");
const showMoreBtn = document.getElementById("show-more-btn");

let page = 1;
let keyword = "";

async function searchImages() {
  keyword = searchBox.value.trim();
  if (!keyword) return;

  const perPage = 12;
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(keyword)}&page=${page}&per_page=${perPage}&client_id=${accessKey}`;

  // Clear previous results if this is a fresh search
  if (page === 1) {
    searchResult.innerHTML = "";
    showMoreBtn.style.display = "none";
  }

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    const data = await response.json();

    const results = Array.isArray(data.results) ? data.results : [];

    if (results.length === 0) {
      if (page === 1) {
        searchResult.innerHTML = `<p>No images found for "<strong>${keyword}</strong>".</p>`;
      }
      return;
    }

    results.forEach((result) => {
      const card = document.createElement("div");
      card.className = "image-card";

      const img = document.createElement("img");
      img.src = result.urls.small;
      img.alt = result.alt_description || "Unsplash image";

      const actions = document.createElement("div");
      actions.className = "card-actions";

      const viewLink = document.createElement("a");
      viewLink.href = result.links.html;
      viewLink.target = "_blank";
      viewLink.innerText = "View";

      const downloadLink = document.createElement("a");
      downloadLink.href = result.urls.full;
      downloadLink.download = "unsplash-image.jpg";
      downloadLink.innerText = "Download";

      actions.append(viewLink, downloadLink);
      card.append(img, actions);
      searchResult.append(card);
    });

    // Show "Show More" only if there are more pages
    if (data.total_pages && page < data.total_pages) {
      showMoreBtn.style.display = "block";
    } else {
      showMoreBtn.style.display = "none";
    }

  } catch (error) {
    console.error("Error during image fetch:", error);
    if (page === 1) {
      searchResult.innerHTML = `<p>Error loading images: ${error.message}</p>`;
    }
  }
}

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  page = 1;
  searchImages();
});

showMoreBtn.addEventListener("click", () => {
  page++;
  searchImages();
});
