
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-navigation");

// بررسی وجود عناصر منو
if (menuToggle && navigation) {

    const navigationLinks = navigation.querySelectorAll("a");

    // بستن منو
    function closeMenu() {
        navigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "باز کردن منو");
    }

    // باز کردن منو
    function openMenu() {
        navigation.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "بستن منو");
    }

    // باز و بسته کردن منو
    menuToggle.addEventListener("click", function () {

        const isOpen =
            navigation.classList.contains("active");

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

        const isOpen =
            navigation.classList.contains("active");

        if (event.key === "Escape" && isOpen) {
            closeMenu();
            menuToggle.focus();
        }

    });

    // مدیریت تغییر اندازه صفحه
    window.addEventListener("resize", function () {

        if (window.innerWidth > 768) {
            closeMenu();
        }

    });

    // تشخیص بخش فعال صفحه
    const pageSections =
        document.querySelectorAll("main section[id]");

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
