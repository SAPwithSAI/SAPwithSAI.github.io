const articles = [
    {
    title: "Workflows in SAP SuccessFactors Employee Central: Approvers, Dynamic Roles, Triggers and Troubleshooting",

    description:
        "Learn how workflows work in SAP SuccessFactors Employee Central: the workflow foundation object, approvers, contributors and CC roles, dynamic roles and groups, triggering a workflow with a business rule, delegation, escalation and troubleshooting.",

    category: "Employee Central",

    date: "December 2026",

    readTime: "11 min read",

    featured: false,

    url:
        "articles/employee-central/workflows.html"
},
    {
    title: "Business Rules in SAP SuccessFactors Employee Central: Triggers, Scenarios and Worked Examples",

    category: "Employee Central",

    description:
        "Learn business rules in SAP SuccessFactors Employee Central: IF, THEN and ELSE logic, triggers such as onInit, onView, onChange, onSave and onPostSave, rule scenarios, base objects, how to assign a rule, worked examples and troubleshooting.",

    url:
        "articles/employee-central/business-rules-triggers-scenarios-worked-examples.html",

    date: "December 2026",

    readTime: "12 min read",

    featured: false
},
    {
    title: "Events and Event Reasons in SAP SuccessFactors Employee Central: Hire, Data Change, Termination and Derivation",

    description:
        "Learn how events and event reasons work in SAP SuccessFactors Employee Central: the event picklist, employee status, creating an event reason, event reason derivation rules, and the errors consultants meet most often.",

    category: "Employee Central",

    date: "December 2026",

    readTime: "10 min read",

    featured: false,

    url:
        "articles/employee-central/events-and-event-reasons.html"
},
    {
    title: "Effective Dating in SAP SuccessFactors Employee Central: Time Slices, Insert vs Correct and History",

    description:
        "Learn how effective dating works in SAP SuccessFactors Employee Central: start and end dates, time slices, effective-dated vs non-effective-dated data, insert vs correct, future-dated changes, hire date rules and common mistakes.",

    category: "Employee Central",

    date: "December 2026",

    readTime: "10 min read",

    featured: false,

    url:
        "articles/employee-central/effective-dating.html"
},
    {
    title: "Imports and Exports in SAP SuccessFactors Employee Central: Import Employee Data, MDF Import, Exports and Monitor Jobs",

    description:
        "A practical guide to importing and exporting data in SAP SuccessFactors Employee Central: Import Employee Data vs Import and Export Data, partial imports, delimiting records, import permissions, exports, scheduled jobs and Monitor Jobs.",

    category: "Employee Central",

    date: "December 2026",

    readTime: "11 min read",

    featured: false,

    url:
        "articles/employee-central/imports-and-exports.html"
},
    {
    title: "Picklist Management in SAP SuccessFactors: Picklist Center, MDF vs Legacy and Parent-Child Picklists",

    description:
        "Learn picklist management in SAP SuccessFactors Employee Central: what picklists are, MDF vs legacy picklists, option ID vs external code, parent-child picklists, inactive values, and how to avoid common import and integration errors.",

    category: "Employee Central",

    date: "December 2026",

    readTime: "9 min read",

    featured: false,

    url:
        "articles/employee-central/picklist-management.html"
},
    {
    title: "Introduction to MDF (Metadata Framework) in SAP SuccessFactors: Objects, Associations, Rules and Security",

    description:
        "Learn the Metadata Framework (MDF) in SAP SuccessFactors: object definitions, effective dating, field data types, composite associations, rules, workflow, security and Manage Data, with an end-to-end custom object example.",

    category: "Employee Central",

    date: "December 2026",

    readTime: "12 min read",

    featured: false,

    url:
        "articles/employee-central/mdf-meta-data-framework.html"
},
    {
    title: "XML for SAP SuccessFactors Consultants: How to Read and Edit a Data Model Safely",

    description:
        "Learn XML from scratch for SAP SuccessFactors Employee Central: elements, attributes, the rules of well-formed XML, how to read a data model with hris-element and hris-field, and how to edit and import it safely.",

    category: "Employee Central",

    date: "December 2026",

    readTime: "10 min read",

    featured: false,

    url:
        "articles/employee-central/extended-markup-language-xml.html"
},
    {
    title: "Role-Based Permissions (RBP) in SAP SuccessFactors: Roles, Groups and Target Population Explained",

    description:
        "Learn how Role-Based Permissions work in SAP SuccessFactors Employee Central: permission groups, permission roles, granted users and target population, how to create a role, and how to troubleshoot why a user cannot see a field.",

    category: "Employee Central",

    date: "December 2026",

    readTime: "11 min read",

    featured: false,

    url:
        "articles/employee-central/role-based-permissions-rbp.html"
},
    {
    title: "Employee Profile in SAP SuccessFactors: Sections, Blocks and Configure People Profile Explained",

    description:
        "Learn how the Employee Profile (People Profile) is built in SAP SuccessFactors Employee Central: sections, subsections and blocks, the Configure People Profile tool, field order in view and edit mode, and why a field may not show.",

    category: "Employee Central",

    date: "December 2026",

    readTime: "9 min read",

    featured: false,

    url:
        "articles/employee-central/employee-profile.html"
},
    {
    title: "Proxy Management in SAP SuccessFactors: Assign Proxy, Proxy Now and Permissions Explained",

    description:
        "Learn how Proxy Management works in SAP SuccessFactors: what a proxy is, how to assign and import proxy rights, how Proxy Now helps administrators, and the permissions and audit points consultants must know.",

    category: "Employee Central",

    date: "December 2026",

    readTime: "9 min read",

    featured: false,

    url:
        "articles/employee-central/proxy-management.html"
},
    {
    title: "Generic Objects and Cost Center in SAP SuccessFactors Employee Central: MDF Basics Explained",

    description:
        "Understand Generic Objects in SAP SuccessFactors MDF, how Configure Object Definitions and Manage Data work together, and how to create and maintain a Cost Center, including parent cost centers and associations.",

    category: "Employee Central",

    date: "December 2026",

    readTime: "10 min read",

    featured: false,

    url:
        "articles/employee-central/generic-objects-cost-center.html"
},
    {
    title: "Manage Business Configuration in SAP SuccessFactors Employee Central: Fields, Labels, Visibility and Custom Fields",

    description:
        "Learn how to use Manage Business Configuration (BCUI) in SAP SuccessFactors Employee Central to relabel fields, make fields required, change visibility, add custom fields and assign rules, without editing XML.",

    category: "Employee Central",

    date: "December 2026",

    readTime: "10 min read",

    featured: false,

    url:
        "articles/employee-central/manage-business-configuration.html"
},
    {
    title: "Foundation Objects in SAP SuccessFactors Employee Central: Legal Entity, Department, Location and Cost Center",

    description:
        "Learn what foundation objects are in SAP SuccessFactors Employee Central: legal entity, business unit, division, department, location and cost center, the difference between MDF-based and legacy objects, associations, and how to create records.",

    category: "Employee Central",

    date: "December 2026",

    readTime: "11 min read",

    featured: false,

    url:
        "articles/employee-central/foundation-objects-configuration.html"
},
    {
    title: "SuccessFactors Data Models Explained: Corporate Data Model, Succession Data Model and Country-Specific Models",

    description:
        "Understand the four data models in SAP SuccessFactors Employee Central: Corporate Data Model, Succession Data Model and their country-specific versions. Learn what each controls, where to find it and how to change it safely.",

    category: "Employee Central",

    date: "December 2026",

    readTime: "10 min read",

    featured: false,

    url:
        "articles/employee-central/data-models-corporate-data-model.html"
},
    {
    title: "Introduction to CSV Files in SAP SuccessFactors Employee Central: Templates, Encoding and Import Errors",

    description:
        "Learn how CSV files are used to load data into SAP SuccessFactors Employee Central: downloading templates, UTF-8 encoding, date formats, full purge vs incremental load, and common import errors.",

    category: "Employee Central",

    date: "December 2026",

    readTime: "10 min read",

    featured: false,

    url:
        "articles/employee-central/data-csv-files.html"
},
    {
    title: "Position Management in SuccessFactors Employee Central: Positions, Hierarchy and Position Org Chart",

    description:
        "Understand Position Management in SAP SuccessFactors Employee Central: what a position is, how it differs from a job and an employee, the position hierarchy, and how to use the Position Org Chart.",

    category: "Employee Central",

    date: "December 2026",

    readTime: "10 min read",

    featured: false,

    url:
        "articles/employee-central/position-org.html"
},
    {
    title: "SAP SuccessFactors Org Chart Explained: Views, Configuration and Troubleshooting",

    description:
        "Learn how the SAP SuccessFactors Org Chart works: where to find it, display options, matrix managers, Org Chart Configuration, permissions, and common problems when a manager's team does not show.",

    category: "Employee Central",

    date: "December 2026",

    readTime: "9 min read",

    featured: false,

    url:
        "articles/employee-central/organization-chart.html"
},

    {
    title: "Personalizing the SAP SuccessFactors Instance: Logo, Themes and Branding",

    description:
        "Learn how to personalize an SAP SuccessFactors instance with your company logo, Theme Manager, login page branding and email logos, and what changes with the latest home page.",

    category: "Employee Central",

    date: "December 2026",

    readTime: "8 min read",

    featured: false,

    url:
        "articles/employee-central/personalizing-the-instance.html"
},
    {
    title: "SAP SuccessFactors Welcome Menu Options: Main Menu, Name Menu and Settings",

    description:
        "Learn the SAP SuccessFactors menus every user sees after login: the main navigation menu, the name menu and the Settings page, including password, language, notifications and proxy options.",

    category: "Employee Central",

    date: "December 2026",

    readTime: "8 min read",

    featured: false,

    url:
        "articles/employee-central/welcome-menu-options.html"
},
    {
    title: "SAP SuccessFactors Home Page Tour: Quick Actions, Needs Attention and Admin Center",

    description:
        "A beginner's tour of the latest SAP SuccessFactors home page: quick actions, quick links, the Needs Attention section, Organizational Updates, personalization, Action Search and Admin Center.",

    category: "Employee Central",

    date: "December 2026",

    readTime: "9 min read",

    featured: false,

    url:
        "articles/employee-central/home-page-acquaintance.html"
},
    {
    title: "SAP SuccessFactors Terminology: Key Terms Every Beginner Must Know",

    description:
        "A beginner-friendly glossary of SAP SuccessFactors Employee Central terms: instance, foundation objects, effective dating, MDF, picklists, RBP, business rules and more, with simple examples.",

    category: "Employee Central",

    date: "December 2026",

    readTime: "9 min read",

    featured: false,

    url:
        "articles/employee-central/successfactors-terminology.html"
},
    
    {
    title: "SAP SuccessFactors BizX Explained: Platform and Implementation Methodology",

    description:
        "Understand what BizX means in SAP SuccessFactors, how the shared platform works, and the implementation methodology used in Employee Central projects.",

    category: "Employee Central",

    date: "December 2026",

    readTime: "8 min read",

    featured: false,

    url:
        "articles/employee-central/successfactors-bizx-methodology.html"
},

    {
        title: "Business Rules in SAP SuccessFactors Employee Central: Triggers, Scenarios and Worked Examples",

        category: "Employee Central",

        description:
            "IF, THEN and ELSE, the six triggers, rule scenarios and base objects, with worked examples and common problems.",

        url:
            "articles/employee-central/business-rules-triggers-scenarios-worked-examples.html",

        date: "November 2026",

        readTime: "12 min read",

        featured: false
    },

    {
        title: "SAP CPI Palette Explained: Every Step in the Integration Flow Editor (with a Real-World Example)",

        category: "SAP CPI",

        description:
            "Every step group of the SAP CPI palette explained in plain words, with a cheat sheet and a real-world HR example.",

        url:
            "articles/sap-cpi/sap-cpi-palette-every-step-explained-real-world-example.html",

        date: "November 2026",

        readTime: "13 min read",

        featured: false
    },

    {
        title: "Termination and Rehire in SAP SuccessFactors Employee Central: Old vs New Employment Explained",

        category: "Employee Central",

        description:
            "Termination and rehire in Employee Central: old vs new employment, Person ID and User ID, dates and common problems.",

        url:
            "articles/employee-central/termination-and-rehire-old-vs-new-employment.html",

        date: "November 2026",

        readTime: "10 min read",

        featured: false
    },

    {
        title: "SAP CPI Router Step: Route Messages by Condition (Using Postman)",

        category: "SAP CPI",

        description:
            "Learn the Router step in SAP CPI, write conditions, use a default route and test it with Postman.",

        url:
            "articles/sap-cpi/router-conditional-routing-postman.html",

        date: "November 2026",

        readTime: "7 min read",

        featured: false
    },


    {
        title: "Import and Export Data in SAP SuccessFactors Employee Central: Full Purge vs Incremental Load",

        category: "Employee Central",

        description:
            "Which import tool to use, how Full Purge and Incremental Load differ, and a safe routine for mass loads in Employee Central.",

        url:
            "articles/employee-central/import-and-export-data-full-purge-vs-incremental-load.html",

        date: "November 2026",

        readTime: "9 min read",

        featured: false
    },


    {
        title: "SAP CPI Content Modifier: Headers, Properties and Body Explained (Using Postman)",

        category: "SAP CPI",

        description:
            "Learn headers, properties and body in SAP CPI, build a Content Modifier flow and test it with Postman.",

        url:
            "articles/sap-cpi/content-modifier-headers-properties-body-postman.html",

        date: "November 2026",

        readTime: "8 min read",

        featured: false
    },



    {
        title: "SAP BTP and SAP CPI Basics: Palette, Adapters and Every Option in the Cockpit",

        category: "SAP CPI",

        description:
            "A beginner-friendly tour of SAP BTP and Cloud Integration: the cockpit areas, the integration flow palette and the main adapters.",

        url:
            "articles/sap-cpi/sap-btp-and-cpi-basics-palette-adapters-cockpit.html",

        date: "November 2026",

        readTime: "13 min read",

        featured: false
    },


    {
        title: "Why Is SAP CPI Used? Use Cases and Real-World Company Examples",

        category: "SAP CPI",

        description:
            "Why companies use SAP CPI, typical project scenarios and real examples from companies that published their integration stories.",

        url:
            "articles/sap-cpi/why-sap-cpi-is-used-use-cases-and-real-world-examples.html",

        date: "November 2026",

        readTime: "7 min read",

        featured: false
    },


    {
        title: "Build Your First SAP CPI Integration Flow: Sender and Receiver Explained (Using Postman)",

        category: "SAP CPI",

        description:
            "Build a first integration flow step by step, understand sender and receiver, and test it from Postman.",

        url:
            "articles/sap-cpi/first-cpi-integration-flow-sender-receiver-postman.html",

        date: "November 2026",

        readTime: "10 min read",

        featured: false
    },


    {
        title: "SAP CPI Encryption and Decryption in a Simple Flow (Using Postman)",

        category: "SAP CPI",

        description:
            "Encrypt and decrypt a message in SAP CPI with PKCS7/CMS and test the flows with Postman.",

        url:
            "articles/sap-cpi/sap-cpi-encryption-decryption-pkcs7-postman.html",

        date: "November 2026",

        readTime: "9 min read",

        featured: false
    },



    {
        title: "Concurrent Employment in SAP SuccessFactors Employee Central",

        category: "Employee Central",

        description:
            "Understand Concurrent Employment, when it is used, and the key concepts SAP consultants should know.",

        url:
            "articles/employee-central/concurrent-employment.html",

        date: "August 2026",

        readTime: "8 min read",

        featured: false
    },


    {
        title: "Effective Dating in SAP SuccessFactors Employee Central",

        category: "Employee Central",

        description:
            "Learn how Effective Dating works in Employee Central, including past, current and future records, real-world scenarios and consultant considerations.",

        url:
            "articles/employee-central/effective-dating.html",

        date: "August 2026",

        readTime: "8 min read",

        featured: false
    },

    {
    title: "What Is SAP and What Is SAP SuccessFactors? A Complete Beginner's Guide",

    description:
        "Learn what SAP and SAP SuccessFactors are, how they support businesses and HR, and explore the basics of SAP SuccessFactors for beginners.",

    category: "Employee Central",

    date: "August 2026",

    readTime: "10 min read",

    featured: false,

    url:
    "articles/employee-central/what-is-sap-and-successfactors.html"
    },

    {
    title: "What Is SAP SuccessFactors Employee Central? A Complete Beginner's Guide",

    description:
        "Learn what SAP SuccessFactors Employee Central is, why it is called Core HR, and understand the key concepts every beginner should know.",

    category: "Employee Central",

    date: "August 2026",

    readTime: "12 min read",

    featured: false,

    url:
        "articles/employee-central/what-is-sap-successfactors-employee-central.html"
    },

    {
    title: "What Is Cloud? Cloud Basics for SAP SuccessFactors Beginners",

    description:
        "Learn what cloud computing is, how SaaS and multi-tenant software work, and why SAP SuccessFactors Employee Central is a cloud solution.",

    category: "Employee Central",

    date: "December 2026",

    readTime: "7 min read",

    featured: true,

    url:
        "articles/employee-central/what-is-cloud.html"
},

];



/* =========================================================
   EMPLOYEE CENTRAL ARTICLES
   ========================================================= */

function displayECArticles() {

    const container =
        document.getElementById("ec-articles");

    if (!container) {
        return;
    }


    const ecArticles =
        articles.filter(
            article =>
                article.category === "Employee Central"
        );


    container.innerHTML = "";


    ecArticles.forEach(article => {

        const card =
            document.createElement("article");

        card.className =
            "article-card";


        card.innerHTML = `

            <div class="article-category">
                ${article.category}
            </div>

            <h3>
                ${article.title}
            </h3>

            <p>
                ${article.description}
            </p>

            <div class="article-card-meta">

                <span>
                    ${article.date}
                </span>

                <span>•</span>

                <span>
                    ${article.readTime}
                </span>

            </div>

            <a href="${article.url}">
                Read Article →
            </a>

        `;


        container.appendChild(card);

    });

}


displayECArticles();


function displayCPIArticles() {

    const container =
        document.getElementById("cpi-articles");

    if (!container) {
        return;
    }


    const cpiArticles =
        articles.filter(
            article =>
                article.category === "SAP CPI"
        );


    container.innerHTML = "";


    cpiArticles.forEach(article => {

        const card =
            document.createElement("article");

        card.className =
            "article-card";


        card.innerHTML = `

            <div class="article-category">
                ${article.category}
            </div>

            <h3>
                ${article.title}
            </h3>

            <p>
                ${article.description}
            </p>

            <div class="article-card-meta">

                <span>
                    ${article.date}
                </span>

                <span>•</span>

                <span>
                    ${article.readTime}
                </span>

            </div>

            <a href="${article.url}">
                Read Article →
            </a>

        `;


        container.appendChild(card);

    });

}


displayCPIArticles();



/* =========================================================
   HOMEPAGE - LATEST ARTICLES
   ========================================================= */

function displayLatestArticles() {

    const container =
        document.getElementById("latest-articles");

    if (!container) {
        return;
    }


    articles.slice(0, 6).forEach(article => {

        const card =
            document.createElement("article");

        card.className = "article-card";


        card.innerHTML = `

            <div class="article-category">
                ${article.category}
            </div>

            <h3>
                ${article.title}
            </h3>

            <p>
                ${article.description}
            </p>

            <div class="article-card-meta">

                <span>
                    ${article.date}
                </span>

                <span>•</span>

                <span>
                    ${article.readTime}
                </span>

            </div>

            <a href="${article.url}">
                Read Article →
            </a>

        `;


        container.appendChild(card);

    });

}


displayLatestArticles();



/* =========================================================
   BLOG PAGE
   ========================================================= */

function displayBlogArticles() {

    const container =
        document.getElementById("blog-articles");

    const searchInput =
        document.getElementById("article-search");

    const count =
        document.getElementById("article-count");

    const noResults =
        document.getElementById("no-results");


    if (!container) {
        return;
    }


    let selectedCategory = "All";


    function renderArticles() {

        const searchTerm =
            searchInput.value
                .toLowerCase()
                .trim();


        const filteredArticles =
            articles.filter(article => {

                const matchesCategory =
                    selectedCategory === "All" ||
                    article.category === selectedCategory;


                const matchesSearch =
                    article.title
                        .toLowerCase()
                        .includes(searchTerm) ||

                    article.description
                        .toLowerCase()
                        .includes(searchTerm) ||

                    article.category
                        .toLowerCase()
                        .includes(searchTerm);


                return (
                    matchesCategory &&
                    matchesSearch
                );

            });


        container.innerHTML = "";


        filteredArticles.forEach(article => {

            const card =
                document.createElement("article");

            card.className =
                "article-card";


            card.innerHTML = `

                <div class="article-category">
                    ${article.category}
                </div>

                <h3>
                    ${article.title}
                </h3>

                <p>
                    ${article.description}
                </p>

                <div class="article-card-meta">

                    <span>
                        ${article.date}
                    </span>

                    <span>•</span>

                    <span>
                        ${article.readTime}
                    </span>

                </div>

                <a href="${article.url}">
                    Read Article →
                </a>

            `;


            container.appendChild(card);

        });


        count.textContent =
            filteredArticles.length +
            (
                filteredArticles.length === 1
                    ? " Article"
                    : " Articles"
            );


        if (filteredArticles.length === 0) {

            noResults.style.display =
                "block";

        } else {

            noResults.style.display =
                "none";

        }

    }


    searchInput.addEventListener(
        "input",
        renderArticles
    );


    const filterButtons =
        document.querySelectorAll(
            ".filter-button"
        );


    filterButtons.forEach(button => {

        button.addEventListener(
            "click",
            function () {

                filterButtons.forEach(btn =>
                    btn.classList.remove("active")
                );


                this.classList.add("active");


                selectedCategory =
                    this.dataset.category;


                renderArticles();

            }
        );

    });


    renderArticles();

}


displayBlogArticles();

function displayFeaturedArticle() {

    const title =
        document.getElementById("featured-title");

    const description =
        document.getElementById("featured-description");

    const meta =
        document.getElementById("featured-meta");

    const link =
        document.getElementById("featured-link");


    if (!title || !description || !meta || !link) {
        return;
    }


    const featuredArticle =
        articles.find(article => article.featured === true);


    if (!featuredArticle) {
        return;
    }


    title.textContent =
        featuredArticle.title;


    description.textContent =
        featuredArticle.description;


    meta.innerHTML = `
        <span>${featuredArticle.date}</span>
        <span>•</span>
        <span>${featuredArticle.readTime}</span>
    `;


    link.href =
        featuredArticle.url;

}

/* ========================================
   SOCIAL LINKS ("Follow SAPwithSAI" card)
======================================== */

/* Paste your full links between the quotes, for example:
       telegram: "https://t.me/yourchannel",
       youtube: "https://www.youtube.com/@yourchannel",
   Leave a link empty ("") to hide that button.
   If every link is empty, the whole card stays hidden. */

const SOCIAL_LINKS = {
    telegram: "https://t.me/sapwithsai",
    youtube: "https://www.youtube.com/@DRS-26",
    instagram: "https://www.instagram.com/sapwithsai",
    linkedin: ""
};

(function showSocialLinks() {

    const card = document.getElementById("followCard");

    if (!card) {
        return;
    }

    let visibleCount = 0;

    Object.keys(SOCIAL_LINKS).forEach(function (name) {

        const link = card.querySelector('[data-social="' + name + '"]');

        if (!link) {
            return;
        }

        const url = (SOCIAL_LINKS[name] || "").trim();

        /* only secure https links are accepted */
        if (url.indexOf("https://") === 0) {
            link.href = url;
            link.style.display = "";
            visibleCount++;
        } else {
            link.style.display = "none";
        }

    });

    card.style.display = visibleCount > 0 ? "" : "none";

})();

displayFeaturedArticle();
