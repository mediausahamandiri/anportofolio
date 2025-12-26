const NAV_BAR_MENU = document.querySelector("#nav-barMenu");
const NAV_BTN_HAMBURGER = document.querySelector("#nav-btnHamburger");
const NAV_BTN_CLOSE = document.querySelector("#nav-btnClose");
const BODY = document.querySelector("body");
const OVERLAY = document.querySelector(".overlay");
const FADE_ELEMENTS = document.querySelectorAll(".has-fade");

function fadeInAction() {
  BODY.classList.add("noscroll");
  FADE_ELEMENTS.forEach(function (element) {
    element.classList.remove("fade-out");
    element.classList.add("fade-in");
  });
}

function fadeOutAction() {
  BODY.classList.remove("noscroll");
  FADE_ELEMENTS.forEach(function (element) {
    element.classList.remove("fade-in");
    element.classList.add("fade-out");
  });
}

function openAction() {
  // show menu bar for mobile view
  NAV_BAR_MENU.classList.add("show-menu");
  fadeInAction();
}

/* SHOW MENU BAR ========================================================================*/
NAV_BTN_HAMBURGER.addEventListener("click", openAction);

function closeAction() {
  // Remove menu bar for mobile view
  NAV_BAR_MENU.classList.remove("show-menu");
  fadeOutAction();
}

/* CLOSE MENU BAR =======================================================================*/
NAV_BTN_CLOSE.addEventListener("click", closeAction);

/* CLOSE MENU BAR =======================================================================*/
document.addEventListener("click", (event) => {
  // Check if the clicked element is NOT the menu button AND NOT inside the mobile menu
  if (
    !NAV_BAR_MENU.contains(event.target) &&
    !NAV_BTN_HAMBURGER.contains(event.target)
  ) {
    closeAction(); // Close the menu
  }
});

/* ADD AND REMOVE ACTIVE MENU LINK AND REMOVE MENU BAR ==================================*/
const NAV_LINK_ELEMENTS = document.querySelectorAll(".nav__link");
let isNavLinkClick = false;

function setActiveLink() {
  // Remove active link
  NAV_LINK_ELEMENTS.forEach((element) =>
    element.classList.remove("active-link")
  );
  // Add active link
  this.classList.add("active-link");
  // Navigation link clicked flag
  isNavLinkClick = true;
  // Remove menu bar for mobile view
  closeAction();
}
NAV_LINK_ELEMENTS.forEach((element) =>
  element.addEventListener("click", setActiveLink)
);

/* MAKE ACTIVE MENU HOME LINK AND SCROLL TO THE TOP WHEN REFRESH BUTTON CLICKED =========*/
function checkEvent(event) {
  // Check if it's a refresh
  let eventType = window.performance.getEntriesByType("navigation")[0].type;
  if (eventType == "reload") {
    event.preventDefault();
    window.location.hash = "home";
  }
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }
}
window.addEventListener("load", checkEvent);

/* SCROLL TO THE TOP AND HIDE BUTTON AFTER A TIMEOUT AND 
   SHOW ON SCROLL UP/DOWN USING JAVASCRIPT               ================================*/
const SCROLL_TOP_BTN = document.querySelector("#scrollTopBtn");
let lastScrollVertical = 0;
let scrollVerticalTimeout;
let isUpBtnClick = false;

window.addEventListener("scroll", () => {
  const SCROLL_VERTICAL =
    window.pageYOffset || document.documentElement.scrollTop;
  // Show/hide based on scroll direction
  if (SCROLL_VERTICAL > lastScrollVertical && SCROLL_VERTICAL > 100) {
    // Scrolling down and past a certain point
    SCROLL_TOP_BTN.classList.add("show");
  } else if (SCROLL_VERTICAL < lastScrollVertical && SCROLL_VERTICAL > 100) {
    // Scrolling up and past a certain point
    SCROLL_TOP_BTN.classList.add("show");
  } else if (SCROLL_VERTICAL <= 100) {
    // At or near the top
    SCROLL_TOP_BTN.classList.remove("show");
  }
  lastScrollVertical = SCROLL_VERTICAL;

  // Timeout to hide the button if no scroll activity
  clearTimeout(scrollVerticalTimeout);
  if (SCROLL_TOP_BTN.classList.contains("show")) {
    scrollVerticalTimeout = setTimeout(() => {
      SCROLL_TOP_BTN.classList.remove("show");
    }, 3000); // Hide after 3 seconds of inactivity
  }
});

// Scroll to top functionality and make home menu link active
SCROLL_TOP_BTN.addEventListener("click", (event) => {
  event.preventDefault();
  // Up button clicked flag
  isUpBtnClick = true;
  NAV_LINK_ELEMENTS.forEach((element) =>
    element.classList.remove("active-link")
  );
  NAV_LINK_ELEMENTS.forEach((element) => {
    if (element.textContent.trim() === "Home") {
      element.classList.add("active-link");
    }
  });
  window.location.hash = "home";
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
});

/* SCROLL TO THE TOP WHEN URL # IS CLICKED AND MAKE HOME MENU LINK ACTIVE ===============*/
const SCROLL_HREF_ELEMENTS = document.querySelectorAll("[href='#']");
let isHrefClick = false;
SCROLL_HREF_ELEMENTS.forEach((element) => {
  element.addEventListener("click", (event) => {
    event.preventDefault();
    // HREF element clicked flag
    isHrefClick = true;
    NAV_LINK_ELEMENTS.forEach((element) =>
      element.classList.remove("active-link")
    );
    NAV_LINK_ELEMENTS.forEach((element) => {
      if (element.textContent.trim() === "Home") {
        element.classList.add("active-link");
      }
    });
    window.location.hash = "home";
    window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
  });
});

/* REMOVE ACTIVE MENU LINK INDICATOR WHEN SCROLL ========================================*/
let scrollCounter = 0;
let lastPageVerticalScroll = 0;
window.addEventListener("scroll", () => {
  if (isNavLinkClick || isUpBtnClick || isHrefClick) {
    isNavLinkClick = false;
    isUpBtnClick = false;
    isHrefClick = false;
    // Reset scroll counter
    scrollCounter = -1;
  }
  const PAGE_VERTICAL_SCROLL =
    window.pageYOffset || document.documentElement.scrollTop;
  if (PAGE_VERTICAL_SCROLL !== lastPageVerticalScroll) {
    scrollCounter++;
  }
  lastPageVerticalScroll = PAGE_VERTICAL_SCROLL;
  if (scrollCounter >= 80) {
    scrollCounter = 0;
    NAV_LINK_ELEMENTS.forEach((element) =>
      element.classList.remove("active-link")
    );
  }
});

/* DOWNLOAD CV BUTTON CLICK EVENT HANDLING ==============================================*/
const HERO_ACT_BTN_DOWNLOAD_CV_LINK = document.getElementById(
  "hero-act-btnDownloadCvLink"
);
const HERO_ACT_BTN_DOWNLOAD_CV_MIN_700_LINK = document.getElementById(
  "hero-act-btnDownloadCvMin700Link"
);
const HERO_ACT_PANEL_DOWNLOAD = document.getElementById(
  "hero-act-panelDownload"
);
const HERO_ACT_PANEL_DOWNLOAD_LINK = document.getElementById(
  "hero-act-panelDownloadLink"
);
const HERO_ACT_OVERLAY_PANEL_DOWNLOAD = document.getElementById(
  "hero-act-overlayPanelDownload"
);

const NAV_BAR_ACT_BTN_DOWNLOAD = document.getElementById(
  "nav-bar-act-btnDownload"
);
const NAV_BAR_ACT_PANEL_DOWNLOAD = document.getElementById(
  "nav-bar-act-panelDownload"
);
const NAV_BAR_ACT_PANEL_DOWNLOAD_LINK = document.getElementById(
  "nav-bar-act-panelDownloadLink"
);
const NAV_BAR_ACT_OVERLAY_PANEL_DOWNLOAD = document.getElementById(
  "nav-bar-act-overlayPanelDownload"
);

HERO_ACT_BTN_DOWNLOAD_CV_LINK.addEventListener("click", function () {
  HERO_ACT_PANEL_DOWNLOAD.setAttribute(
    "aria-hidden",
    HERO_ACT_PANEL_DOWNLOAD.getAttribute("aria-hidden") === "true"
      ? "false"
      : "true"
  );
  HERO_ACT_OVERLAY_PANEL_DOWNLOAD.setAttribute(
    "data-active",
    HERO_ACT_OVERLAY_PANEL_DOWNLOAD.getAttribute("data-active") === "true"
      ? "false"
      : "true"
  );
});

HERO_ACT_BTN_DOWNLOAD_CV_MIN_700_LINK.addEventListener("click", function () {
  HERO_ACT_PANEL_DOWNLOAD.setAttribute(
    "aria-hidden",
    HERO_ACT_PANEL_DOWNLOAD.getAttribute("aria-hidden") === "true"
      ? "false"
      : "true"
  );
  HERO_ACT_OVERLAY_PANEL_DOWNLOAD.setAttribute(
    "data-active",
    HERO_ACT_OVERLAY_PANEL_DOWNLOAD.getAttribute("data-active") === "true"
      ? "false"
      : "true"
  );
});

HERO_ACT_OVERLAY_PANEL_DOWNLOAD.addEventListener("click", function () {
  HERO_ACT_PANEL_DOWNLOAD.setAttribute("aria-hidden", "true");
  HERO_ACT_OVERLAY_PANEL_DOWNLOAD.setAttribute("data-active", "false");
});

HERO_ACT_PANEL_DOWNLOAD_LINK.addEventListener("click", function () {
  HERO_ACT_PANEL_DOWNLOAD.setAttribute("aria-hidden", "true");
  HERO_ACT_OVERLAY_PANEL_DOWNLOAD.setAttribute("data-active", "false");
});


NAV_BAR_ACT_BTN_DOWNLOAD.addEventListener("click", function () {
  NAV_BAR_ACT_PANEL_DOWNLOAD.setAttribute(
    "aria-hidden",
    NAV_BAR_ACT_PANEL_DOWNLOAD.getAttribute("aria-hidden") === "true"
      ? "false"
      : "true"
  );
  NAV_BAR_ACT_OVERLAY_PANEL_DOWNLOAD.setAttribute(
    "data-active",
    NAV_BAR_ACT_OVERLAY_PANEL_DOWNLOAD.getAttribute("data-active") === "true"
      ? "false"
      : "true"
  );
});

NAV_BAR_ACT_OVERLAY_PANEL_DOWNLOAD.addEventListener("click", function () {
  NAV_BAR_ACT_PANEL_DOWNLOAD.setAttribute("aria-hidden", "true");
  NAV_BAR_ACT_OVERLAY_PANEL_DOWNLOAD.setAttribute("data-active", "false");
});

NAV_BAR_ACT_PANEL_DOWNLOAD_LINK.addEventListener("click", function () {
  NAV_BAR_ACT_PANEL_DOWNLOAD.setAttribute("aria-hidden", "true");
  NAV_BAR_ACT_OVERLAY_PANEL_DOWNLOAD.setAttribute("data-active", "false");
});

/* IMAGES LAZY LOADING =================================================================*/
// Function to load the image sources
function loadPicture(pictureElement) {
  const IMAGE = pictureElement.querySelector("img");
  const SOURCES = pictureElement.querySelectorAll("source");

  // Load sources
  SOURCES.forEach((source) => {
    if (source.dataset.srcset) {
      source.srcset = source.dataset.srcset;
      source.removeAttribute("data-srcset");
    }
  });

  // Load image
  if (IMAGE.dataset.srcset) {
    IMAGE.src = IMAGE.dataset.srcset;
    IMAGE.onload = () => {
      // Optional: Add a class for styling (e.g., lazy__fade-in)
      IMAGE.classList.add("lazy__fade-in");
      IMAGE.parentElement.classList.remove("lazy");
    };
    IMAGE.removeAttribute("data-srcset");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  let lazyImages = [].slice.call(document.querySelectorAll(".lazy"));
  document.addEventListener("click", (event) => {
    if (
      event.target.tagName === "SPAN" &&
      (event.target.classList.contains("nav__link") ||
        event.target.classList.contains("nav__name"))
    ) {
      event.preventDefault(); // Stop default navigation
      // Proceed with navigation to the new URL
      const DESTINATION = event.target.parentElement.href;
      const TARGET_ID = event.target.parentElement.getAttribute("href");
      const TARGET_ELEMENT = document.querySelector(TARGET_ID);
      if (TARGET_ELEMENT) {
        // Initial scroll attempt
        TARGET_ELEMENT.scrollIntoView({ behavior: "smooth" });

        // Use ResizeObserver to watch for layout shifts as images load
        const OBSERVER = new ResizeObserver(() => {
          // Re-scroll to the target element
          TARGET_ELEMENT.scrollIntoView({ behavior: "smooth" });
        });

        // Observe elements that might change size
        // You can observe specific image containers or even the document body
        const IMAGE_CONTAINERS = document.querySelectorAll(".lazy > img");
        IMAGE_CONTAINERS.forEach((container) => OBSERVER.observe(container));

        // Optional: Stop observing after a certain time or when all images are loaded
        // This is a basic example; a more robust solution would track image load events
        setTimeout(() => {
          IMAGE_CONTAINERS.forEach((container) =>
            OBSERVER.unobserve(container)
          );
        }, 3000); // Stop observing after 3 seconds (adjust as needed)
      }
      // In a real SPA, this would trigger your router.
      // For a standard page reload, you would use:
      window.location.href = DESTINATION;
    }
  });

  // Intersection Observer callback
  const OBSERVER_CALLBACK = (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        let lazyImage = entry.target;
        loadPicture(lazyImage);
        // Stop observing the current element once loaded
        observer.unobserve(lazyImage);
      }
    });
  };

  if (
    "IntersectionObserver" in window &&
    "IntersectionObserverEntry" in window
  ) {
    // Create the Intersection Observer instance
    const LAZY_IMAGE_OBSERVER = new IntersectionObserver(OBSERVER_CALLBACK);

    // Observe all lazy picture elements
    lazyImages.forEach((lazyImage) => {
      LAZY_IMAGE_OBSERVER.observe(lazyImage);
    });
  } else {
    // Not supported, load all images immediately
    let active = false;
    const lazyLoad = function () {
      if (active === false) {
        active = true;
        setTimeout(function () {
          lazyImages.forEach(function (lazyImage) {
            if (
              lazyImage.getBoundingClientRect().top <= window.innerHeight &&
              lazyImage.getBoundingClientRect().bottom >= 0 &&
              getComputedStyle(lazyImage).display !== "none"
            ) {
              loadPicture(lazyImage);
              lazyImages = lazyImages.filter(function (image) {
                return image !== lazyImage;
              });

              if (lazyImages.length === 0) {
                document.removeEventListener("scroll", lazyLoad);
                window.removeEventListener("load", lazyLoad);
                window.removeEventListener("resize", lazyLoad);
                window.removeEventListener("orientationchange", lazyLoad);
              }
            }
          });
          active = false;
        }, 200);
      }
    };
    document.addEventListener("scroll", lazyLoad);
    window.addEventListener("load", lazyLoad);
    window.addEventListener("resize", lazyLoad);
    window.addEventListener("orientationchange", lazyLoad);
  }
});