
"use strict";

/* ========================================
   1. DOM Elements
======================================== */

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-navigation");

const navigationLinks = navigation
    ? navigation.querySelectorAll('a[href^="#"]')
    : [];

const sections = document.querySelectorAll("main section[id]");

const certificateButtons = document.querySelectorAll(
    ".certificate-image-button"
);


/* ========================================
   2. Language Settings
======================================== */

const isEnglish = document.documentElement.lang === "en";

const menuLabels = {
    open: isEnglish ? "Open menu" : "باز کردن منو",
    close: isEnglish ? "Close menu" : "بستن منو"
};


/* ========================================
   3. Mobile Navigation
======================================== */

if (menuToggle && navigation) {

    function openMenu() {
        navigation.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", menuLabels.close);
    }


    function closeMenu() {
        navigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", menuLabels.open);
    }


    function toggleMenu() {
        const isOpen = navigation.classList.contains("active");

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    }


    // Toggle menu with button

    menuToggle.addEventListener("click", toggleMenu);


    // Close menu after clicking a navigation link

    navigationLinks.forEach(link => {

        link.addEventListener("click", closeMenu);

    });


    // Close menu with Escape

    document.addEventListener("keydown", event => {

        if (event.key === "Escape" &&
            navigation.classList.contains("active")) {

            closeMenu();

            menuToggle.focus();

        }

    });


    // Close menu when clicking outside

    document.addEventListener("click", event => {

        const clickedInsideNavigation =
            navigation.contains(event.target);

        const clickedMenuButton =
            menuToggle.contains(event.target);

        if (
            navigation.classList.contains("active") &&
            !clickedInsideNavigation &&
            !clickedMenuButton
        ) {

            closeMenu();

        }

    });


    // Close menu when returning to desktop layout

    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {
            closeMenu();
        }

    });

}



/* ========================================
   4. Active Navigation Link
======================================== */

function setActiveLink(sectionId) {

    navigationLinks.forEach(link => {

        const targetId = link.getAttribute("href");

        if (targetId === `#${sectionId}`) {

            link.classList.add("active-link");
            link.setAttribute("aria-current", "location");

        } else {

            link.classList.remove("active-link");
            link.removeAttribute("aria-current");

        }

    });

}


// Set initial active section based on URL hash

if (sections.length > 0) {

    const initialSection =
        Array.from(sections).find(
            section => section.id === window.location.hash.slice(1)
        ) || sections[0];

    setActiveLink(initialSection.id);


    if ("IntersectionObserver" in window) {

        const sectionVisibility = new Map();

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    sectionVisibility.set(entry.target.id, {
                        isIntersecting: entry.isIntersecting,
                        intersectionRatio: entry.intersectionRatio
                    });

                });

                const visibleSections = Array.from(
                    sectionVisibility.entries()
                )
                    .filter(([, state]) => state.isIntersecting)
                    .sort((a, b) =>
                        b[1].intersectionRatio - a[1].intersectionRatio
                    );

                if (visibleSections.length > 0) {

                    setActiveLink(visibleSections[0][0]);

                }

            },
            {
                root: null,
                rootMargin: "-25% 0px -55% 0px",
                threshold: [0, 0.1, 0.25, 0.5, 0.75]
            }
        );


        sections.forEach(section => {
            sectionObserver.observe(section);
        });

    }

}

/* ========================================
   5. Certificate Image Modal
======================================== */

let imageModal = null;
let modalImage = null;
let modalCloseButton = null;

let lastFocusedElement = null;
let previousBodyOverflow = "";
let previouslyInertElements = [];


/* Create Modal */

function createImageModal() {

    if (imageModal) {
        return;
    }

    // Main modal

    imageModal = document.createElement("div");

    imageModal.className = "image-modal";

    imageModal.setAttribute("role", "dialog");
    imageModal.setAttribute("aria-modal", "true");

    imageModal.setAttribute(
        "aria-label",
        isEnglish
            ? "Certificate image preview"
            : "نمایش تصویر گواهینامه"
    );


    // Close button

    modalCloseButton = document.createElement("button");

    modalCloseButton.className = "image-modal-close";

    modalCloseButton.type = "button";

    modalCloseButton.textContent = "×";

    modalCloseButton.setAttribute(
        "aria-label",
        isEnglish ? "Close image" : "بستن تصویر"
    );


    // Preview image

    modalImage = document.createElement("img");

    modalImage.alt = "";


    // Add elements to modal

    imageModal.append(
        modalCloseButton,
        modalImage
    );


    // Add modal to document

    document.body.appendChild(imageModal);


    // Close button event

    modalCloseButton.addEventListener(
        "click",
        closeImageModal
    );


    // Close when clicking the backdrop

    imageModal.addEventListener("click", event => {

        if (event.target === imageModal) {

            closeImageModal();

        }

    });

}


/* Open Modal */

function openImageModal(button) {

    if (!button) {
        return;
    }

    const image = button.querySelector("img");

    if (!image) {
        return;
    }

    createImageModal();

    // Remember the previously focused element
    lastFocusedElement = button;

    // Save current body overflow
    previousBodyOverflow = document.body.style.overflow;

    // Set image source and alternative text
    modalImage.src = image.currentSrc || image.src;
    modalImage.alt = image.alt;

    // Prevent background scrolling
    document.body.style.overflow = "hidden";

    // Disable interaction with background content
    previouslyInertElements = [];

    Array.from(document.body.children).forEach(element => {

        if (element !== imageModal) {

            previouslyInertElements.push({
                element: element,
                wasInert: element.inert
            });

            element.inert = true;

        }

    });

    // Show modal
    imageModal.classList.add("active");

    // Move keyboard focus to close button
    modalCloseButton.focus();

}


/* Close Modal */

function closeImageModal() {

    if (
        !imageModal ||
        !imageModal.classList.contains("active")
    ) {
        return;
    }

    // Hide modal
    imageModal.classList.remove("active");

    // Restore background scrolling
    document.body.style.overflow = previousBodyOverflow;

    // Restore previous inert states
    previouslyInertElements.forEach(item => {

        item.element.inert = item.wasInert;

    });

    previouslyInertElements = [];

    // Clear image source after closing
    modalImage.removeAttribute("src");
    modalImage.alt = "";

    // Restore focus to the original button
    if (
        lastFocusedElement &&
        document.contains(lastFocusedElement)
    ) {

        lastFocusedElement.focus();

    }

    lastFocusedElement = null;

}


/* ========================================
   6. Certificate Modal Events
======================================== */

// Open certificate images

certificateButtons.forEach(button => {

    button.addEventListener("click", () => {

        openImageModal(button);

    });

});


// Close modal with Escape

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        imageModal &&
        imageModal.classList.contains("active")
    ) {

        closeImageModal();

    }

});


// Keep keyboard focus inside the modal

document.addEventListener("keydown", event => {

    if (
        event.key !== "Tab" ||
        !imageModal ||
        !imageModal.classList.contains("active")
    ) {

        return;
    }

    // The close button is currently the only focusable
    // interactive element inside the modal.

    event.preventDefault();

    modalCloseButton.focus();

});


/* ========================================
   7. Initial Accessibility Attributes
======================================== */

if (menuToggle && navigation) {

    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );

    menuToggle.setAttribute(
        "aria-label",
        menuLabels.open
    );

}
