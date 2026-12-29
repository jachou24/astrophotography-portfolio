/* =========================================================
   CENTRAL CONTENT SETTINGS
   ========================================================= */
const SITE_CONTENT = {
  profile: {
    name: "Jeng-Aun Chou",
    subheading: "Computer Science B.S.",
    subheading2: "Astronomy B.S.",
    description: "assets/profileDescription.txt",
    image: "assets/images/profile.png",
    linkedin: "https://www.linkedin.com/in/jengaunchou/",
    github: "https://github.com/jachou24",
    portfolio: "https://jachou24.github.io/"
  },

  // Add, remove, or reorder gallery objects to change the gallery.
  gallery: [
    {
      image: "assets/images/orion.png",
      alt: "Orion",
      heading: "Messier 42, Orion Nebula",
      description: "6-inch Celestron C6 SCT telescope. Pixel scale: 0.5 arcseconds/pixel. Exposure time: 30 seconds. Frames: 30. Total stack: 15 minutes."
    },
    {
      image: "assets/images/pleiades.png",
      alt: "Pleiades",
      heading: "Messier 45, Pleiades star cluster",
      description: "Sky-Watcher Evostar 80ED telescope. Pixel scale: 1.5 arcseconds/pixel. Exposure time: 150 seconds. Frames: 18. Total stack: 45 minutes."
    },
    {
      image: "assets/images/startrails.png",
      alt: "Star trails",
      heading: "Star trails",
      description: "Canon EOS Rebel SL3 camera. Exposure time: 30 seconds. Frames: 16. Total stack: 8 minutes. Tracking off. Used python to process images and build coaddition."
    }
  ]
};

/* =========================================================
   RESPONSIVE BEHAVIOR
   CSS media queries control layout; JS only handles the
   mobile profile drawer and content rendering.
   ========================================================= */
const profilePanel = document.getElementById("profilePanel");
const profileToggle = document.getElementById("profileToggle");
const gallery = document.getElementById("gallery");

function populateProfile(profile) {
  document.getElementById("profilePicture").src = profile.image;
  document.getElementById("profilePicture").alt = `Portrait of ${profile.name}`;

  document.getElementById("profileName").textContent = profile.name;
  document.getElementById("profileSubheading").textContent = profile.subheading;
  document.getElementById("profileSubheading2").textContent = profile.subheading2;

  const descriptionElement =
  document.getElementById("profileDescription");

  console.log("Loading:", profile.description);

  fetch(new URL(profile.description, window.location.href))
    .then(response => {
      console.log("Response status:", response.status);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      return response.text();
    })
    .then(text => {
      console.log("Description loaded:", text);
      descriptionElement.textContent = text;
    })
    .catch(error => {
      console.error("Description loading error:", error);
      descriptionElement.textContent = "Profile description unavailable.";
    });

  // LinkedIn
  const linkedinLink = document.getElementById("linkedinLink");
  linkedinLink.href = profile.linkedin;
  linkedinLink.hidden = !profile.linkedin || profile.linkedin.includes("your-profile");

  // Programming portfolio
  const portfolioLink = document.getElementById("portfolioLink");
  portfolioLink.href = profile.portfolio;
  portfolioLink.hidden = !profile.portfolio;

  // Github
  const githubLink = document.getElementById("githubLink");
  githubLink.href = profile.github;
  githubLink.hidden = !profile.github;
  }

function createGalleryItem(item, index) {
  const section = document.createElement("section");
  section.className = "gallery-item";
  section.setAttribute("aria-label", `Gallery item ${index + 1}`);

  const image = document.createElement("img");
  image.className = "gallery-image";
  image.src = item.image;
  image.alt = item.alt || "";
  image.loading = index === 0 ? "eager" : "lazy";

  const caption = document.createElement("div");
  caption.className = "image-caption";

  const bar = document.createElement("span");
  bar.className = "caption-bar";
  bar.setAttribute("aria-hidden", "true");

  const copy = document.createElement("div");
  copy.className = "caption-copy";

  const heading = document.createElement("h2");
  heading.textContent = item.heading || "";

  const description = document.createElement("p");
  description.textContent = item.description || "";

  copy.append(heading, description);
  caption.append(bar, copy);
  section.append(image, caption);
  return section;
}

function renderGallery(items) {
  gallery.replaceChildren(...items.map(createGalleryItem));
}

function setProfileOpen(isOpen) {
  profilePanel.classList.toggle("is-open", isOpen);
  profileToggle.setAttribute("aria-expanded", String(isOpen));
}

profileToggle.addEventListener("click", () => {
  const isOpen = profilePanel.classList.toggle("is-open");

  profileToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close the mobile drawer after selecting/tapping the gallery.
gallery.addEventListener("click", () => {
  if (window.matchMedia("(max-width: 760px)").matches) {
    setProfileOpen(false);
  }
});

populateProfile(SITE_CONTENT.profile);
renderGallery(SITE_CONTENT.gallery);
