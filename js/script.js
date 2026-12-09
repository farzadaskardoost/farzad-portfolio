
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-navigation");

// تشخیص زبان صفحه
const isEnglish = document.documentElement.lang === "en";

// بررسی وجود عناصر منو
if (menuToggle && navigation) {

    const navigationLinks = navigation.querySelectorAll("a");

    // بستن منو
    function closeMenu() {
        navigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute(
            "aria-label",
            isEnglish ? "Open menu" : "باز کردن منو"
        );
    }

    // باز کردن منو
    function openMenu() {
        navigation.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute(
            "aria-label",
            isEnglish ? "Close menu" : "بستن منو"
        );
    }

    // هماهنگ‌سازی وضعیت اولیه منو
    closeMenu();

    // باز و بسته کردن منو
    menuToggle.addEventListener("click", function () {

        const isOpen = navigation.classList.contains("active");

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }

    });

    // بستن منو با انتخاب لینک
    navigationLinks.forEach(function (link) {

        link.addEventListener("click", closeMenu);

    });

    // بستن منو با کلید Escape
    document.addEventListener("keydown", function (event) {

        const isOpen = navigation.classList.contains("active");

        if (event.key === "Escape" && isOpen) {
            closeMenu();
            menuToggle.focus();
        }

    });

    // مدیریت تغییر اندازه صفحه
    let previousWidth = window.innerWidth;

    window.addEventListener("resize", function () {

        const currentWidth = window.innerWidth;

        if (previousWidth <= 768 && currentWidth > 768) {
            closeMenu();
        }

        previousWidth = currentWidth;

    });

    // تشخیص بخش فعال صفحه
    const pageSections = document.querySelectorAll("main section[id]");

    function setActiveLink(sectionId) {

        navigationLinks.forEach(function (link) {

            const isActive =
                link.getAttribute("href") === "#" + sectionId;

            link.classList.toggle("active-link", isActive);

        });

    }

    // بررسی پشتیبانی مرورگر
    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {
                        setActiveLink(entry.target.id);
                    }

                });

            },
            {
                rootMargin: "-30% 0px -60% 0px"
            }
        );

        pageSections.forEach(function (section) {
            sectionObserver.observe(section);
        });

    }

}


// بزرگ‌نمایی تصاویر گواهینامه‌ها
const certificateImages = document.querySelectorAll(
    ".certificate-images img"
);

if (certificateImages.length > 0) {

    // ساخت پنجره نمایش تصویر
    const imageModal = document.createElement("div");

    imageModal.className = "image-modal";
    imageModal.setAttribute("role", "dialog");
    imageModal.setAttribute("aria-modal", "true");
    imageModal.setAttribute(
        "aria-label",
        isEnglish ? "Certificate image preview" : "نمایش تصویر گواهینامه"
    );

    imageModal.innerHTML = `
        <button class="image-modal-close" aria-label="${isEnglish ? "Close image" : "بستن تصویر"}">
            &times;
        </button>
        <img src="" alt="">
    `;

    document.body.appendChild(imageModal);
    // غیرفعال کردن عناصر پس‌زمینه هنگام باز بودن پنجره
    const backgroundElements = Array.from(document.body.children)
        .filter(element => element !== imageModal);

    const previousInertStates = backgroundElements.map(
        element => element.inert
    );

    const modalImage = imageModal.querySelector("img");
    const closeButton = imageModal.querySelector(".image-modal-close");
    let previouslyFocusedImage = null;

    // باز کردن تصویر
    certificateImages.forEach(function (image) {

        image.style.cursor = "zoom-in";
        image.setAttribute("tabindex", "0");
        image.setAttribute("role", "button");
        image.setAttribute(
            "aria-label",
            isEnglish ? "View certificate image" : "نمایش بزرگ تصویر گواهینامه"
        );

        function openImage() {
            previouslyFocusedImage = image;
            modalImage.src = image.src;
            modalImage.alt = image.alt;

            imageModal.classList.add("active");
            backgroundElements.forEach(function (element) {
                element.inert = true;
            });
            closeButton.focus();
        }

        image.addEventListener("click", openImage);

        image.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openImage();
            }
        });

    });

    // بستن پنجره
    function closeImage() {
        imageModal.classList.remove("active");
        modalImage.src = "";

        // بازگرداندن وضعیت قبلی عناصر پس‌زمینه
        backgroundElements.forEach(function (element, index) {
            element.inert = previousInertStates[index];
        });

        if (previouslyFocusedImage) {
            previouslyFocusedImage.focus();
        }
    }

    closeButton.addEventListener("click", closeImage);
    // نگه داشتن فوکوس داخل پنجره تصویر
    imageModal.addEventListener("keydown", function (event) {

        if (event.key === "Tab") {
            event.preventDefault();
            closeButton.focus();
        }

    });

    // بستن با کلیک روی پس‌زمینه
    imageModal.addEventListener("click", function (event) {
        if (event.target === imageModal) {
            closeImage();
        }
    });

    // بستن با Escape
    document.addEventListener("keydown", function (event) {
        if (
            event.key === "Escape" &&
            imageModal.classList.contains("active")
        ) {
            closeImage();
        }
    });

}
