/* =========================================
   PERSONAL PORTFOLIO JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /*
        Close the mobile Bootstrap navigation menu
        after clicking a navigation link.
    */

    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

    const navbarCollapse = document.getElementById("navbarNav");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (navbarCollapse.classList.contains("show")) {

                const bootstrapCollapse =
                    bootstrap.Collapse.getInstance(navbarCollapse);

                if (bootstrapCollapse) {
                    bootstrapCollapse.hide();
                }

            }

        });

    });


    /*
        Add a small scroll effect to the navigation bar.
    */

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 50) {

            navbar.style.background =
                "rgba(6, 11, 20, 0.98)";

        } else {

            navbar.style.background =
                "rgba(11, 17, 32, 0.95)";

        }

    });


    /*
        Highlight the current navigation section
        while scrolling through the page.
    */

    const sections = document.querySelectorAll("section");

    window.addEventListener("scroll", function () {

        let currentSection = "";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 100;

            if (window.scrollY >= sectionTop) {

                currentSection = section.getAttribute("id");

            }

        });


        navLinks.forEach(function (link) {

            link.classList.remove("active");

            if (
                link.getAttribute("href") ===
                "#" + currentSection
            ) {

                link.classList.add("active");

            }

        });

    });

});