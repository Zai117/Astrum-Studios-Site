//filter
const filterButtons = document.querySelectorAll(".filter-btn");
const interviews = document.querySelectorAll(".interview");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });
        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        const filter = button.dataset.filter;

        interviews.forEach(interview => {

            const categories = interview.dataset.category.split(" ");
            if (filter === "all" || categories.includes(filter)) {
                interview.hidden = false;
            } else {
                interview.hidden = true;
            }

        });

    });

});

