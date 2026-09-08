document.addEventListener("DOMContentLoaded", () => {

    /* ================= MOBILE NAVIGATION ================= */

    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {

            navMenu.classList.toggle("active");

            const icon = menuToggle.querySelector("i");

            if (navMenu.classList.contains("active")) {

                icon.className = "fa-solid fa-xmark";

            } else {

                icon.className = "fa-solid fa-bars";

            }

        });

    }


    /* ================= CLOSE MOBILE MENU ================= */

    document.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", () => {

            if (navMenu) {
                navMenu.classList.remove("active");
            }

            if (menuToggle) {

                const icon = menuToggle.querySelector("i");

                icon.className = "fa-solid fa-bars";

            }

        });

    });


    /* ================= ACTIVE NAVIGATION ================= */

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    const activeScrollOptions = {

        threshold: 0.25,

        rootMargin: "0px 0px -20% 0px"

    };


    const activeScrollObserver =
        new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const currentId =
                        entry.target.getAttribute("id");


                    navLinks.forEach(link => {

                        link.classList.remove("active");


                        if (
                            link.getAttribute("href")
                            === `#${currentId}`
                        ) {

                            link.classList.add("active");

                        }

                    });

                }

            });

        }, activeScrollOptions);


    sections.forEach(section => {

        activeScrollObserver.observe(section);

    });


    /* ================= SCROLL ANIMATIONS ================= */

    const animationOptions = {

        threshold: 0.12,

        rootMargin: "0px 0px -50px 0px"

    };


    const scrollAnimationObserver =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            animationOptions
        );


    document
        .querySelectorAll(".animate-scroll")
        .forEach(element => {

            scrollAnimationObserver.observe(element);

        });


    /* ================= THEME TOGGLE ================= */

    const themeToggle =
        document.querySelector(".theme-toggle");

    const themeIcon =
        themeToggle
            ? themeToggle.querySelector("i")
            : null;


    const currentTheme =
        localStorage.getItem("theme") || "light";


    if (currentTheme === "dark") {

        document.documentElement
            .setAttribute("data-theme", "dark");


        if (themeIcon) {

            themeIcon.className =
                "fa-solid fa-sun";

        }

    } else {

        document.documentElement
            .removeAttribute("data-theme");


        if (themeIcon) {

            themeIcon.className =
                "fa-regular fa-moon";

        }

    }


    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            const isDark =
                document.documentElement
                    .getAttribute("data-theme")
                === "dark";


            if (!isDark) {

                document.documentElement
                    .setAttribute("data-theme", "dark");


                if (themeIcon) {

                    themeIcon.className =
                        "fa-solid fa-sun";

                }


                localStorage.setItem(
                    "theme",
                    "dark"
                );

            } else {

                document.documentElement
                    .removeAttribute("data-theme");


                if (themeIcon) {

                    themeIcon.className =
                        "fa-regular fa-moon";

                }


                localStorage.setItem(
                    "theme",
                    "light"
                );

            }

        });

    }


    /* ================= CURRENT YEAR ================= */

    const footerCopy =
        document.querySelector(".footer-copy");


    if (footerCopy) {

        const year =
            new Date().getFullYear();


        footerCopy.innerHTML =
            `© ${year} Vishnu Tiwari. Built with Java & passion.`;

    }

});
