// Solution Data
const solutionData = {
    "intellectual-property": {
        title: "Intellectual Property",
        description: "Your work belongs to you. Understand your rights and take meaningful action when your creative work is used without permission.",
        actions: [
            {
                title: "Identify and document unauthorized use",
                description: "If you suspect that someone is using your work without permission, start by searching for copies of your work online. Save screenshots, website URLs, publication dates, and account details. Keep these records organized alongside your original files so you have clear evidence when contacting the platform or seeking further assistance.",
                resources: [
                    {
                        name: "Google Lens",
                        url: "https://lens.google/",
                        description: "Find matching or visually similar images and discover where your work appears online."
                    },
                    {
                        name: "TinEye Reverse Image Search",
                        url: "https://tineye.com/",
                        description: "Locate copies and modified versions of your images across the web."
                    }
                ]
            },
            {
                title: "Establish your authorship",
                description: "Keep original project files, sketches, drafts, and dated records of your creative process. Save different versions of your work rather than keeping only the finished piece. These materials can help establish when and how you created your work and support your authorship claims if a dispute arises.",
                resources: [
                    {
                        name: "Canadian Intellectual Property Office",
                        url: "https://ised-isde.canada.ca/site/canadian-intellectual-property-office/en",
                        description: "Learn about Canadian copyright protection, registration, and intellectual property rights."
                    }
                ]
            },
            {
                title: "Report unauthorized content",
                description: "If you find your work being used without permission, check the platform's copyright reporting procedures. Gather your original files and evidence of the suspected infringement before submitting a complaint. If the situation is complicated or involves commercial use, consider seeking legal guidance to better understand your rights and options.",
                resources: [
                    {
                        name: "World Intellectual Property Organization",
                        url: "https://www.wipo.int/",
                        description: "Explore international copyright information and learn about intellectual property rights."
                    }
                ]
            }
        ]
    },

    "creative-protection": {
        title: "Creative Protection",
        description: "Your creative identity is worth protecting. Explore practical ways to safeguard your originality and reduce unwanted use of your work.",
        actions: [
            {
                title: "Protect your work before sharing",
                description: "Before publishing your work online, consider adding a visible watermark, sharing lower-resolution previews, and keeping high-resolution originals private. Include your name and any relevant usage conditions when posting. These simple precautions can discourage unauthorized reuse and make attribution easier, although they cannot completely prevent copying or AI training.",
                resources: []
            },
            {
                title: "Control how your work is used for AI training",
                description: "Before sharing your artwork online, check whether the platform allows your content to be used for AI training. If you do not want your work to be used for this purpose, look for an opt-out option in the platform's privacy or account settings. Review these settings regularly, as platform policies may change. Keep in mind that opting out may not prevent or reverse previous uses of your work.",
                resources: []
            },
            {
                title: "Protect your artwork from AI misuse",
                description: "Before publishing your artwork online, consider using tools such as Glaze and Nightshade to help protect your creative work. These tools make subtle changes to digital images to make it more difficult for AI models to learn from your artwork or imitate your artistic style. Always keep a copy of your original work, and remember that these tools offer additional protection rather than a complete solution.",
                resources: [
                    {
                        name: "Glaze",
                        url: "https://glaze.cs.uchicago.edu/",
                        description: "Designed to help visual artists resist AI imitation of their artistic styles."
                    },
                    {
                        name: "Nightshade",
                        url: "https://nightshade.cs.uchicago.edu/",
                        description: "Designed to interfere with AI model training when treated images are used as training data."
                    }
                ]
            }
        ]
    },

    "visibility-support": {
        title: "Visibility & Support",
        description: "Human creativity deserves to be seen. Discover meaningful ways to reach your audience, build connections, and find support for your original work.",
        actions: [
            {
                title: "Make your work visible",
                description: "Build a portfolio that reflects your creative identity and shows the kind of work you want to pursue. Include selected projects, short descriptions of your ideas, and clear contact information. Update your portfolio regularly so potential clients and collaborators can understand your skills, interests, and approach to creating.",
                resources: [
                    {
                        name: "Behance",
                        url: "https://www.behance.net/",
                        description: "Showcase creative projects and connect with a wider creative audience."
                    },
                    {
                        name: "Cara",
                        url: "https://cara.app/",
                        description: "Explore an artist-focused portfolio and social platform with restrictions on generative AI content."
                    }
                ]
            },
            {
                title: "Connect with creative communities",
                description: "Look for artist-led communities, local exhibitions, workshops, and opportunities to collaborate with other creators. Connect with people who share your values and take part in conversations about creative work. These relationships can help you find feedback, build professional connections, and discover opportunities that may be difficult to find on your own.",
                resources: [
                    {
                        name: "Toronto Arts Council",
                        url: "https://torontoartscouncil.org/",
                        description: "Find information about arts funding and opportunities for eligible Toronto artists."
                    }
                ]
            },
            {
                title: "Share your creative process",
                description: "Share your creative process and sources of inspiration on social media through sketches, drafts, behind-the-scenes photographs, or short videos. Encourage your followers to ask questions, share their thoughts, and engage in conversations about your work. These interactions can help build a stronger connection with your audience and make them feel more involved in your creative journey.",
                resources: []
            }
        ]
    },

    "content-authenticity": {
        title: "Content Authenticity",
        description: "Behind every human-made creation is a story. Learn how to evaluate creative content and make informed decisions about the work you support.",
        actions: [
            {
                title: "Trace the source of an artwork",
                description: "If you are unsure where an artwork comes from or who created it, use reverse image search tools such as Google Lens or TinEye to find its possible original source. Compare publication dates, visit artists' profiles, and explore their portfolios to learn more about the work. Although these tools cannot definitively identify AI-generated artwork, they can help you make more informed judgments.",
                resources: [
                    {
                        name: "Google Lens",
                        url: "https://lens.google/",
                        description: "Find matching or visually similar images and discover where your work appears online."
                    },
                    {
                        name: "TinEye",
                        url: "https://tineye.com/",
                        description: "Trace matching images and compare indexed versions to investigate possible sources."
                    }
                ]
            },
            {
                title: "Explore the story behind the artwork",
                description: "Take time to explore the creative process behind an artwork, including sketches, drafts, sources of inspiration, and the artist's personal reflections. Where available, use Content Credentials to learn more about how a piece was created or edited. While these details cannot fully verify human authorship, they can help you better appreciate the thought, effort, and individuality behind each creation.",
                resources: [
                    {
                        name: "Content Credentials",
                        url: "https://contentcredentials.org/",
                        description: "Learn how digital provenance information can document aspects of a file's creation and editing history."
                    }
                ]
            },
            {
                title: "Support transparent creators",
                description: "Support creators who communicate openly about their work and creative methods. Whenever possible, credit the original artist, link to their portfolio, and purchase or commission work directly from them. If you are unsure about the origin of a piece, take time to investigate before sharing it or making accusations.",
                resources: []
            }
        ]
    }
};


// Select Page Elements
const solutionPage = document.querySelector(".solution-page");
const exploreButtons = solutionPage.querySelectorAll(".explore-btn");
const challengeCards = solutionPage.querySelectorAll(".challenge-card");
const solutionsSection = document.getElementById("solutions");
const solutionTitle = document.getElementById("solution-title");
const solutionDescription = document.getElementById("solution-description");
const accordionContainer = document.getElementById("accordion-container");
const heroButton = solutionPage.querySelector(".hero-btn");
const backButton = solutionPage.querySelector(".back-to-challenges");
const challengeSection = document.getElementById("challenges");

let activeButton = null;


// Smooth Scrolling
function scrollToSection(section) {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    section.scrollIntoView({
        behavior: reducedMotion ? "instant" : "smooth",
        block: "start"
    });
}


// Hero Button
heroButton.addEventListener("click", function(event) {
    event.preventDefault();
    scrollToSection(challengeSection);
    exploreButtons[0].focus({ preventScroll: true });
});


// Challenge Selection
exploreButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const category = button.dataset.category;
        const data = solutionData[category];

        if (!data) return;

        challengeCards.forEach(function(card) {
            card.classList.remove("active");
        });

        exploreButtons.forEach(function(btn) {
            btn.setAttribute("aria-expanded", "false");
        });

        button.closest(".challenge-card").classList.add("active");
        button.setAttribute("aria-expanded", "true");
        activeButton = button;

        solutionTitle.textContent = data.title;
        solutionDescription.textContent = data.description;

        generateAccordion(data.actions);
        solutionsSection.hidden = false;

        solutionTitle.focus({ preventScroll: true });
        scrollToSection(solutionsSection);
    });
});


// Generate Recommended Actions
function generateAccordion(actions) {
    accordionContainer.innerHTML = "";

    actions.forEach(function(action, index) {
        const number = String(index + 1).padStart(2, "0");
        const item = document.createElement("div");

        item.classList.add("accordion-item");

        const resourceLinks = action.resources.map(function(resource) {
            return `
                <div class="resource-item">
                    <a href="${resource.url}" target="_blank" rel="noopener noreferrer">${resource.name} ↗</a>
                    ${resource.description ? `<p class="resource-description">${resource.description}</p>` : ""}
                </div>
            `;
        }).join("");

        item.innerHTML = `
            <button type="button" class="accordion-header" id="action-button-${index}" aria-expanded="false" aria-controls="action-content-${index}">
                <span class="accordion-heading">
                    <span class="accordion-title">
                        <span class="action-number">${number}</span>
                        <span>${action.title}</span>
                    </span>
                    <span class="accordion-subtitle">View recommended action</span>
                </span>
                <span class="accordion-arrow" aria-hidden="true"></span>
            </button>
            <div class="accordion-content" id="action-content-${index}" role="region" aria-labelledby="action-button-${index}" hidden>
                <p>${action.description}</p>
                ${action.resources.length > 0 ? `
                    <div class="resource-links">
                        <h4>Helpful Resources</h4>
                        ${resourceLinks}
                    </div>
                ` : ""}
            </div>
        `;

        accordionContainer.appendChild(item);
    });
}


// Accordion Interaction
accordionContainer.addEventListener("click", function(event) {
    const header = event.target.closest(".accordion-header");

    if (!header) return;

    const item = header.closest(".accordion-item");
    const isOpen = header.getAttribute("aria-expanded") === "true";

    accordionContainer.querySelectorAll(".accordion-item").forEach(function(accordion) {
        accordion.classList.remove("active");
        accordion.querySelector(".accordion-header").setAttribute("aria-expanded", "false");
        accordion.querySelector(".accordion-content").hidden = true;
        accordion.querySelector(".accordion-subtitle").textContent = "View recommended action";
    });

    if (!isOpen) {
        item.classList.add("active");
        header.setAttribute("aria-expanded", "true");
        item.querySelector(".accordion-content").hidden = false;
        item.querySelector(".accordion-subtitle").textContent = "Hide recommended action";
    }
});


// Back to Challenges
backButton.addEventListener("click", function(event) {
    event.preventDefault();

    solutionsSection.hidden = true;

    challengeCards.forEach(function(card) {
        card.classList.remove("active");
    });

    exploreButtons.forEach(function(button) {
        button.setAttribute("aria-expanded", "false");
    });

    if (activeButton) {
        activeButton.focus({ preventScroll: true });
    }

    scrollToSection(challengeSection);
    activeButton = null;
});