(function () {

    var KEY = "sapwithsai-theme";
    var root = document.documentElement;

    /* 1. Apply the saved theme immediately (prevents a white flash) */
    var theme = "light";

    try {
        var saved = localStorage.getItem(KEY);
        if (saved === "dark" || saved === "light") {
            theme = saved;
        }
    } catch (e) {}

    root.setAttribute("data-theme", theme);


    /* 2. Add the toggle button to the navbar */
    document.addEventListener("DOMContentLoaded", function () {

        var navbar = document.querySelector(".navbar");

        if (!navbar) {
            return;
        }

        var button = document.createElement("button");
        button.type = "button";
        button.className = "theme-toggle";

        function refresh() {
            var dark = root.getAttribute("data-theme") === "dark";
            button.textContent = dark ? "☀" : "☾";
            button.setAttribute(
                "aria-label",
                dark ? "Switch to light mode" : "Switch to dark mode"
            );
        }

        button.addEventListener("click", function () {

            var next =
                root.getAttribute("data-theme") === "dark"
                    ? "light"
                    : "dark";

            root.setAttribute("data-theme", next);

            try {
                localStorage.setItem(KEY, next);
            } catch (e) {}

            refresh();
        });

        refresh();
        navbar.appendChild(button);

    });

})();
