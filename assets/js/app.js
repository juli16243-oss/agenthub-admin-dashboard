
// ========================================
// AGENTHUB - MAIN JAVASCRIPT
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    // ------------------------------------
    // 
    // ------------------------------------
    // 1. THEME MANAGEMENT
    // ------------------------------------

    const themeToggle = document.getElementById("theme-toggle");

    const savedTheme = localStorage.getItem("agenthub-theme");

    // Apply saved theme when the page loads
    if (savedTheme === "dark") {
        document.documentElement.classList.add("dark");
    } else {
        document.documentElement.classList.remove("dark");
    }

    // Toggle between light and dark mode
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {

            document.documentElement.classList.toggle("dark");

            const currentTheme = document.documentElement.classList.contains("dark")
                ? "dark"
                : "light";

            localStorage.setItem("agenthub-theme", currentTheme);

            console.log("Current theme:", currentTheme);
        });
    }

    // ------------------------------------
    // 2. SECTION NAVIGATION
    // ------------------------------------

    const navigationLinks = document.querySelectorAll("nav a");

    const sections = document.querySelectorAll("main section");

    const pageTitle = document.querySelector("header h2");

    function showSection(sectionId) {

        const targetSection = document.getElementById(sectionId);

        if (!targetSection || !targetSection.closest("main")) {
            return;
        }

        sections.forEach((section) => {
            section.classList.add("hidden");
        });

        targetSection.classList.remove("hidden");

        navigationLinks.forEach((link) => {

            const isActive = link.getAttribute("href") === `#${sectionId}`;

            link.classList.toggle("bg-slate-800", isActive);
            link.classList.toggle("font-medium", isActive);

        });

        if (pageTitle) {
            pageTitle.textContent = targetSection.querySelector("h2")?.textContent || "Dashboard";
        }

    }

    // ------------------------------------
    // 3. NAVIGATION EVENTS
    // ------------------------------------

    navigationLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            event.preventDefault();

            const sectionId = link.getAttribute("href").substring(1);

            showSection(sectionId);

            window.location.hash = sectionId;

        });

    });

    // ------------------------------------
    // 4. INITIAL SECTION
    // ------------------------------------

    const initialSection = window.location.hash.substring(1);

    const validSection = document.getElementById(initialSection)?.closest("main")
        ? initialSection
        : "dashboard";

    showSection(validSection);

});

// USER MANAGEMENT INTERACTIONS

document.addEventListener("DOMContentLoaded", () => {
    const usersTable = document.getElementById("users-table-body");
    const totalUsers = document.getElementById("total-users");

    if (!usersTable || !totalUsers) return;

    const userDetails = {
        sarah: {
            name: "Sarah Mitchell",
            email: "sarah@company.com",
            id: "USR-001",
            plan: "Enterprise",
            status: "Active",
            date: "January 15, 2026",
            company: "Northstar Logistics",
            country: "United States"
        },
        james: {
            name: "James Wilson",
            email: "james@business.com",
            id: "USR-002",
            plan: "Pro",
            status: "Active",
            date: "February 08, 2026",
            company: "Wilson Business Group",
            country: "United States"
        },
        emily: {
            name: "Emily Carter",
            email: "emily@startup.com",
            id: "USR-003",
            plan: "Starter",
            status: "Pending",
            date: "March 12, 2026",
            company: "Carter Startup",
            country: "Canada"
        },
        michael: {
            name: "Michael Brown",
            email: "michael@agency.com",
            id: "USR-004",
            plan: "Enterprise",
            status: "Active",
            date: "April 20, 2026",
            company: "Brown Digital Agency",
            country: "United Kingdom"
        },
        olivia: {
            name: "Olivia Davis",
            email: "olivia@company.com",
            id: "USR-005",
            plan: "Pro",
            status: "Suspended",
            date: "May 05, 2026",
            company: "Davis Enterprises",
            country: "United States"
        }
    };

    let selectedUserId = null;

    function closeDropdowns() {
        document.querySelectorAll(".user-dropdown").forEach(menu => {
            menu.classList.add("hidden");
        });
    }

    function closeModal() {
        const modal = document.getElementById("user-modal");
        if (modal) modal.remove();
    }

    function createModal(content) {
        closeModal();

        const modal = document.createElement("div");
        modal.id = "user-modal";
        modal.className = "fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4";

        modal.innerHTML = content;

        modal.addEventListener("click", event => {
            if (event.target === modal) closeModal();
        });

        document.body.appendChild(modal);
    }

    function showUserDetails(user) {
        createModal(`
            <div class="bg-white dark:bg-[#191B23] rounded-xl shadow-xl w-full max-w-lg p-6">
                <div class="flex justify-between items-center mb-6">
                    <h3 class="text-xl font-semibold text-slate-900 dark:text-white">
                        User Details
                    </h3>
                    <button id="close-user-modal" class="text-slate-500 hover:text-slate-900 dark:hover:text-white text-2xl" aria-label="Close">&times;</button>
                </div>

                <div class="space-y-4">
                    ${[
                        ["Full Name", user.name],
                        ["Email Address", user.email],
                        ["Account ID", user.id],
                        ["Subscription Plan", user.plan],
                        ["Account Status", user.status],
                        ["Registration Date", user.date],
                        ["Company", user.company],
                        ["Country", user.country]
                    ].map(([label, value]) => `
                        <div class="flex justify-between gap-4 border-b border-slate-100 dark:border-slate-700 pb-3">
                            <span class="text-sm text-slate-500 dark:text-slate-400">${label}</span>
                            <span class="text-sm font-medium text-slate-900 dark:text-white text-right">${value}</span>
                        </div>
                    `).join("")}
                </div>

                <div class="flex justify-end mt-6">
                    <button id="close-user-modal-footer" class="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
                        Close
                    </button>
                </div>
            </div>
        `);

        document.getElementById("close-user-modal").addEventListener("click", closeModal);
        document.getElementById("close-user-modal-footer").addEventListener("click", closeModal);
    }

    function confirmUserDeletion(user) {
        createModal(`
            <div class="bg-white dark:bg-[#191B23] rounded-xl shadow-xl w-full max-w-md p-6">
                <h3 class="text-xl font-semibold text-slate-900 dark:text-white mb-3">
                    Delete User
                </h3>

                <p class="text-sm text-slate-600 dark:text-slate-300 mb-6">
                    Are you sure you want to delete <strong>${user.name}</strong>?
                    This action cannot be undone.
                </p>

                <div class="flex justify-end gap-3">
                    <button id="cancel-user-delete" class="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200">
                        Cancel
                    </button>
                    <button id="confirm-user-delete" class="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700">
                        Delete
                    </button>
                </div>
            </div>
        `);

        document.getElementById("cancel-user-delete").addEventListener("click", closeModal);

        document.getElementById("confirm-user-delete").addEventListener("click", () => {
            const row = usersTable.querySelector(`[data-user-row="${selectedUserId}"]`);
            if (row) row.remove();

            delete userDetails[selectedUserId];
            totalUsers.textContent = usersTable.querySelectorAll("tr").length;

            closeModal();
        });
    }

    // Give each existing row its user ID
    Object.keys(userDetails).forEach(id => {
        const button = document.querySelector(`[data-user-menu="${id}"]`);
        const row = button?.closest("tr");

        if (row) row.dataset.userRow = id;
    });

    // Open and close dropdown menus
    usersTable.addEventListener("click", event => {
        const menuButton = event.target.closest("[data-user-menu]");

        if (menuButton) {
            const id = menuButton.dataset.userMenu;
            const dropdown = usersTable.querySelector(`[data-user-dropdown="${id}"]`);
            const wasHidden = dropdown.classList.contains("hidden");

            closeDropdowns();

            if (wasHidden) dropdown.classList.remove("hidden");
            return;
        }

        const actionButton = event.target.closest("[data-user-action]");

        if (actionButton) {
            selectedUserId = actionButton.dataset.userId;
            const action = actionButton.dataset.userAction;
            const user = userDetails[selectedUserId];

            closeDropdowns();

            if (!user) return;

            if (action === "view") {
                showUserDetails(user);
            }

            if (action === "delete") {
                confirmUserDeletion(user);
            }
        }
    });

    // Close dropdown when clicking outside
    document.addEventListener("click", event => {
        if (!event.target.closest("#users-table-body")) {
            closeDropdowns();
        }
    });
});

// AGENT SKILLS EXPAND / COLLAPSE

document.addEventListener("DOMContentLoaded", () => {
    const agentsList = document.getElementById("agents-list");

    if (!agentsList) return;

    agentsList.addEventListener("click", event => {
        const button = event.target.closest("[data-agent-skills]");

        if (!button) return;

        const agentId = button.dataset.agentSkills;
        const panel = agentsList.querySelector(
            `[data-agent-skills-panel="${agentId}"]`
        );

        if (!panel) return;

        const isExpanded = button.getAttribute("aria-expanded") === "true";

        if (isExpanded) {
            panel.classList.remove("max-h-48", "opacity-100");
            panel.classList.add("max-h-0", "opacity-0");
            button.setAttribute("aria-expanded", "false");
            button.textContent = "View Skills";
        } else {
            panel.classList.remove("max-h-0", "opacity-0");
            panel.classList.add("max-h-48", "opacity-100");
            button.setAttribute("aria-expanded", "true");
            button.textContent = "Hide Skills";
        }
    });
});

// AGENT CONFIGURATION

document.addEventListener("DOMContentLoaded", () => {
    const agentsList = document.getElementById("agents-list");

    if (!agentsList) return;

    const agents = {
        sales: {
            name: "Sales Assistant",
            owner: "Sarah Mitchell",
            status: "Active",
            prompt: "You are a professional sales assistant. Help customers understand products, answer questions, identify their needs, and guide them through the sales process. Maintain a friendly and professional tone."
        },
        research: {
            name: "Research Agent",
            owner: "James Wilson",
            status: "Active",
            prompt: "You are a research specialist. Find relevant information, analyze sources, summarize findings, and provide accurate, organized answers. Always distinguish verified facts from assumptions."
        },
        calendar: {
            name: "Calendar Manager",
            owner: "Emily Carter",
            status: "Inactive",
            prompt: "You are a calendar management assistant. Help organize schedules, identify available time slots, manage appointments, and provide clear scheduling information."
        },
        support: {
            name: "Support Assistant",
            owner: "Michael Brown",
            status: "Failing",
            prompt: "You are a customer support assistant. Help users resolve common issues, explain procedures clearly, and provide helpful troubleshooting guidance. Maintain a calm and professional tone."
        }
    };

    let selectedAgentId = null;

    function closeAgentDropdowns() {
        agentsList.querySelectorAll(".agent-dropdown").forEach(menu => {
            menu.classList.add("hidden");
        });
    }

    function closeAgentModal() {
        document.getElementById("agent-config-modal")?.remove();
    }

    function openConfigureModal(agentId) {
        const agent = agents[agentId];

        if (!agent) return;

        selectedAgentId = agentId;
        closeAgentModal();

        const modal = document.createElement("div");

        modal.id = "agent-config-modal";
        modal.className = "fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4";

        modal.innerHTML = `
            <div class="bg-white dark:bg-[#191B23] rounded-xl shadow-xl w-full max-w-2xl p-6">

                <div class="flex items-center justify-between mb-6">
                    <div>
                        <h3 class="text-xl font-semibold text-slate-900 dark:text-white">
                            Configure Agent
                        </h3>
                        <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">
                            Edit agent configuration and system prompt
                        </p>
                    </div>

                    <button type="button" id="close-agent-config"
                        class="text-slate-500 hover:text-slate-900 dark:hover:text-white text-2xl"
                        aria-label="Close">&times;</button>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label class="block text-xs text-slate-500 dark:text-slate-400 mb-1">Agent Name</label>
                        <p class="font-medium text-slate-900 dark:text-white">${agent.name}</p>
                    </div>

                    <div>
                        <label class="block text-xs text-slate-500 dark:text-slate-400 mb-1">Owner</label>
                        <p class="font-medium text-slate-900 dark:text-white">${agent.owner}</p>
                    </div>

                    <div>
                        <label class="block text-xs text-slate-500 dark:text-slate-400 mb-1">Current Status</label>
                        <p class="font-medium text-slate-900 dark:text-white">${agent.status}</p>
                    </div>
                </div>

                <div class="mb-6">
                    <label for="agent-system-prompt"
                        class="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                        System Prompt
                    </label>

                    <textarea id="agent-system-prompt" rows="7"
                        class="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#11131B] text-slate-800 dark:text-slate-200 p-4 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none">${agent.prompt}</textarea>

                    <p class="text-xs text-slate-500 dark:text-slate-400 mt-2">
                        Define how this AI agent should behave and respond.
                    </p>
                </div>

                <div class="flex justify-end gap-3">
                    <button type="button" id="cancel-agent-config"
                        class="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700">
                        Cancel
                    </button>

                    <button type="button" id="save-agent-config"
                        class="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
                        Save Changes
                    </button>
                </div>

            </div>
        `;

        modal.addEventListener("click", event => {
            if (event.target === modal) closeAgentModal();
        });

        document.body.appendChild(modal);

        document.getElementById("close-agent-config")
            .addEventListener("click", closeAgentModal);

        document.getElementById("cancel-agent-config")
            .addEventListener("click", closeAgentModal);

        document.getElementById("save-agent-config")
            .addEventListener("click", () => {
                const newPrompt = document.getElementById("agent-system-prompt").value;

                if (!newPrompt.trim()) {
                    alert("The system prompt cannot be empty.");
                    return;
                }

                agents[selectedAgentId].prompt = newPrompt;
                closeAgentModal();

                console.log("Updated system prompt:", agents[selectedAgentId]);
            });
    }

    // Agent action menus
    agentsList.addEventListener("click", event => {
        const menuButton = event.target.closest("[data-agent-menu]");

        if (menuButton) {
            const agentId = menuButton.dataset.agentMenu;
            const dropdown = agentsList.querySelector(
                `[data-agent-dropdown="${agentId}"]`
            );

            const wasHidden = dropdown.classList.contains("hidden");

            closeAgentDropdowns();

            if (wasHidden) dropdown.classList.remove("hidden");

            return;
        }

        const actionButton = event.target.closest("[data-agent-action]");

        if (actionButton) {
            const action = actionButton.dataset.agentAction;
            const agentId = actionButton.dataset.agentId;

            closeAgentDropdowns();

            if (action === "configure") {
                openConfigureModal(agentId);
            }
        }
    });

    // Close menus when clicking outside
    document.addEventListener("click", event => {
        if (!event.target.closest("#agents-list")) {
            closeAgentDropdowns();
        }
    });
});

// DELETE AGENT

document.addEventListener("DOMContentLoaded", () => {
    const agentsList = document.getElementById("agents-list");
    const totalAgents = document.getElementById("total-agents");

    if (!agentsList || !totalAgents) return;

    let selectedAgent = null;

    function closeDeleteModal() {
        document.getElementById("delete-agent-modal")?.remove();
        selectedAgent = null;
    }

    function openDeleteModal(agentId) {
        const agentArticle = agentsList
            .querySelector(`[data-agent-menu="${agentId}"]`)
            ?.closest("article");

        if (!agentArticle) return;

        const agentName = agentArticle.querySelector("h4")?.textContent;

        if (!agentName) return;

        selectedAgent = agentArticle;
        closeDeleteModal();
        selectedAgent = agentArticle;

        const modal = document.createElement("div");

        modal.id = "delete-agent-modal";
        modal.className = "fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4";

        modal.innerHTML = `
            <div class="w-full max-w-md rounded-xl bg-white dark:bg-[#191B23] p-6 shadow-xl">

                <div class="flex items-center gap-3 mb-4">
                    <div class="w-11 h-11 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-red-600 dark:text-red-400">
                        <span class="material-symbols-outlined">delete</span>
                    </div>

                    <h3 class="text-xl font-semibold text-slate-900 dark:text-white">
                        Delete Agent
                    </h3>
                </div>

                <p class="text-sm text-slate-600 dark:text-slate-300 mb-6">
                    Are you sure you want to delete
                    <strong>${agentName}</strong>?
                    This action cannot be undone.
                </p>

                <div class="flex justify-end gap-3">
                    <button type="button" id="cancel-agent-delete"
                        class="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700">
                        Cancel
                    </button>

                    <button type="button" id="confirm-agent-delete"
                        class="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700">
                        Delete Agent
                    </button>
                </div>

            </div>
        `;

        modal.addEventListener("click", event => {
            if (event.target === modal) closeDeleteModal();
        });

        document.body.appendChild(modal);

        document.getElementById("cancel-agent-delete")
            .addEventListener("click", closeDeleteModal);

        document.getElementById("confirm-agent-delete")
            .addEventListener("click", () => {
                if (!selectedAgent) return;

                selectedAgent.remove();

                const remainingAgents = agentsList.querySelectorAll(":scope > article").length;

                totalAgents.textContent = remainingAgents;

                closeDeleteModal();
            });
    }

    agentsList.addEventListener("click", event => {
        const deleteButton = event.target.closest(
            '[data-agent-action="delete"]'
        );

        if (!deleteButton) return;

        const agentId = deleteButton.dataset.agentId;

        openDeleteModal(agentId);
    });
});

// SKILLS - VIEW DETAILS

document.addEventListener("DOMContentLoaded", () => {
    const skillsList = document.getElementById("skills-list");

    if (!skillsList) return;

    const skills = {
        web: {
            name: "Web Browsing",
            description: "Retrieve information and research content from websites.",
            agents: ["Sales Assistant", "Research Agent"],
            purpose: "Allows AI agents to search websites, retrieve relevant information, and support research tasks."
        },
        crm: {
            name: "CRM Integration",
            description: "Connect agents with customer relationship management systems.",
            agents: ["Sales Assistant", "Support Assistant"],
            purpose: "Allows AI agents to work with customer information and support CRM-related workflows."
        },
        documents: {
            name: "Document Reading",
            description: "Read, extract, and summarize information from documents.",
            agents: ["Research Agent", "Support Assistant"],
            purpose: "Allows AI agents to analyze documents, extract relevant information, and create summaries."
        },
        calendar: {
            name: "Calendar Management",
            description: "Organize schedules, appointments, and calendar events.",
            agents: ["Calendar Manager"],
            purpose: "Allows AI agents to organize appointments, review schedules, and manage calendar events."
        }
    };

    function closeSkillDropdowns() {
        skillsList.querySelectorAll(".skill-dropdown").forEach(menu => {
            menu.classList.add("hidden");
        });
    }

    function closeSkillModal() {
        document.getElementById("skill-details-modal")?.remove();
    }

    function openSkillDetails(skillId) {
        const skill = skills[skillId];

        if (!skill) return;

        closeSkillModal();

        const modal = document.createElement("div");

        modal.id = "skill-details-modal";
        modal.className = "fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4";

        modal.innerHTML = `
            <div class="w-full max-w-xl rounded-xl bg-white dark:bg-[#191B23] p-6 shadow-xl">

                <div class="flex items-start justify-between mb-6">
                    <div>
                        <h3 class="text-xl font-semibold text-slate-900 dark:text-white">
                            Skill Details
                        </h3>
                        <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">
                            Information about this AI capability
                        </p>
                    </div>

                    <button type="button" id="close-skill-details"
                        class="text-slate-500 hover:text-slate-900 dark:hover:text-white text-2xl"
                        aria-label="Close">&times;</button>
                </div>

                <div class="space-y-5">

                    <div>
                        <p class="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                            Skill Name
                        </p>
                        <p class="text-lg font-semibold text-slate-900 dark:text-white">
                            ${skill.name}
                        </p>
                    </div>

                    <div>
                        <p class="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                            Description
                        </p>
                        <p class="text-sm text-slate-700 dark:text-slate-300">
                            ${skill.description}
                        </p>
                    </div>

                    <div>
                        <p class="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                            Purpose
                        </p>
                        <p class="text-sm text-slate-700 dark:text-slate-300">
                            ${skill.purpose}
                        </p>
                    </div>

                    <div>
                        <p class="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
                            Enabled Agents (${skill.agents.length})
                        </p>

                        <div class="flex flex-wrap gap-2">
                            ${skill.agents.map(agent => `
                                <span class="px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-sm">
                                    ${agent}
                                </span>
                            `).join("")}
                        </div>
                    </div>

                </div>

                <div class="flex justify-end mt-7">
                    <button type="button" id="close-skill-details-footer"
                        class="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
                        Close
                    </button>
                </div>

            </div>
        `;

        modal.addEventListener("click", event => {
            if (event.target === modal) closeSkillModal();
        });

        document.body.appendChild(modal);

        document.getElementById("close-skill-details")
            .addEventListener("click", closeSkillModal);

        document.getElementById("close-skill-details-footer")
            .addEventListener("click", closeSkillModal);
    }

    skillsList.addEventListener("click", event => {
        const menuButton = event.target.closest("[data-skill-menu]");

        if (menuButton) {
            const skillId = menuButton.dataset.skillMenu;

            const dropdown = skillsList.querySelector(
                `[data-skill-dropdown="${skillId}"]`
            );

            const wasHidden = dropdown.classList.contains("hidden");

            closeSkillDropdowns();

            if (wasHidden) dropdown.classList.remove("hidden");

            return;
        }

        const actionButton = event.target.closest("[data-skill-action]");

        if (!actionButton) return;

        const action = actionButton.dataset.skillAction;
        const skillId = actionButton.dataset.skillId;

        closeSkillDropdowns();

        if (action === "view") {
            openSkillDetails(skillId);
        }
    });

    document.addEventListener("click", event => {
        if (!event.target.closest("#skills-list")) {
            closeSkillDropdowns();
        }
    });
});

// SKILLS - DELETE

document.addEventListener("DOMContentLoaded", () => {
    const skillsList = document.getElementById("skills-list");
    const totalSkills = document.getElementById("total-skills");

    if (!skillsList || !totalSkills) return;

    let selectedSkill = null;

    function closeDeleteSkillModal() {
        document.getElementById("delete-skill-modal")?.remove();
        selectedSkill = null;
    }

    function openDeleteSkillModal(skillId) {
        const skillArticle = skillsList
            .querySelector(`[data-skill-menu="${skillId}"]`)
            ?.closest("article");

        if (!skillArticle) return;

        const skillName = skillArticle.querySelector("h4")?.textContent;

        if (!skillName) return;

        selectedSkill = skillArticle;
        closeDeleteSkillModal();
        selectedSkill = skillArticle;

        const modal = document.createElement("div");

        modal.id = "delete-skill-modal";
        modal.className = "fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4";

        modal.innerHTML = `
            <div class="w-full max-w-md rounded-xl bg-white dark:bg-[#191B23] p-6 shadow-xl">

                <div class="flex items-center gap-3 mb-4">
                    <div class="w-11 h-11 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-red-600 dark:text-red-400">
                        <span class="material-symbols-outlined">delete</span>
                    </div>

                    <h3 class="text-xl font-semibold text-slate-900 dark:text-white">
                        Delete Skill
                    </h3>
                </div>

                <p class="text-sm text-slate-600 dark:text-slate-300 mb-6">
                    Are you sure you want to delete
                    <strong>${skillName}</strong>?
                    This action cannot be undone.
                </p>

                <div class="flex justify-end gap-3">
                    <button type="button" id="cancel-skill-delete"
                        class="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700">
                        Cancel
                    </button>

                    <button type="button" id="confirm-skill-delete"
                        class="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700">
                        Delete Skill
                    </button>
                </div>

            </div>
        `;

        modal.addEventListener("click", event => {
            if (event.target === modal) closeDeleteSkillModal();
        });

        document.body.appendChild(modal);

        document.getElementById("cancel-skill-delete")
            .addEventListener("click", closeDeleteSkillModal);

        document.getElementById("confirm-skill-delete")
            .addEventListener("click", () => {
                if (!selectedSkill) return;

                selectedSkill.remove();

                const remainingSkills = skillsList.querySelectorAll(":scope > article").length;

                totalSkills.textContent = remainingSkills;

                closeDeleteSkillModal();
            });
    }

    skillsList.addEventListener("click", event => {
        const deleteButton = event.target.closest(
            '[data-skill-action="delete"]'
        );

        if (!deleteButton) return;

        const skillId = deleteButton.dataset.skillId;

        openDeleteSkillModal(skillId);
    });
});

// AGENT RENTALS - VIEW DETAILS

document.addEventListener("DOMContentLoaded", () => {
    const rentalsTable = document.getElementById("rentals-table-body");

    if (!rentalsTable) return;

    const contracts = {
        "rental-001": {
            id: "RNT-2026-001",
            client: "Sarah Mitchell",
            agent: "Sales Assistant",
            startDate: "December 01, 2026",
            endDate: "December 31, 2026",
            status: "Active",
            amount: 1200,
            skills: [
                { name: "Web Browsing", price: 400 },
                { name: "CRM Integration", price: 800 }
            ]
        },
        "rental-002": {
            id: "RNT-2026-002",
            client: "James Wilson",
            agent: "Research Agent",
            startDate: "November 15, 2026",
            endDate: "December 15, 2026",
            status: "Completed",
            amount: 950,
            skills: [
                { name: "Web Browsing", price: 400 },
                { name: "Document Reading", price: 550 }
            ]
        },
        "rental-003": {
            id: "RNT-2026-003",
            client: "Emily Carter",
            agent: "Calendar Manager",
            startDate: "December 01, 2026",
            endDate: "December 31, 2026",
            status: "Active",
            amount: 650,
            skills: [
                { name: "Calendar Management", price: 650 }
            ]
        },
        "rental-004": {
            id: "RNT-2026-004",
            client: "Michael Brown",
            agent: "Support Assistant",
            startDate: "November 20, 2026",
            endDate: "December 20, 2026",
            status: "Active",
            amount: 1500,
            skills: [
                { name: "Document Reading", price: 700 },
                { name: "CRM Integration", price: 800 }
            ]
        }
    };

    function closeRentalDropdowns() {
        rentalsTable.querySelectorAll(".rental-dropdown").forEach(menu => {
            menu.classList.add("hidden");
        });
    }

    function closeRentalModal() {
        document.getElementById("rental-details-modal")?.remove();
    }

    function openRentalDetails(contractId) {
        const contract = contracts[contractId];

        if (!contract) return;

        closeRentalModal();

        const calculatedTotal = contract.skills.reduce(
            (sum, skill) => sum + skill.price,
            0
        );

        const modal = document.createElement("div");

        modal.id = "rental-details-modal";
        modal.className = "fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4";

        modal.innerHTML = `
            <div class="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-white dark:bg-[#191B23] p-6 shadow-xl">

                <div class="flex items-start justify-between mb-6">
                    <div>
                        <h3 class="text-xl font-semibold text-slate-900 dark:text-white">
                            Contract Details
                        </h3>
                        <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">
                            Complete rental contract information
                        </p>
                    </div>

                    <button type="button" id="close-rental-details"
                        class="text-slate-500 hover:text-slate-900 dark:hover:text-white text-2xl"
                        aria-label="Close">&times;</button>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">

                    <div>
                        <p class="text-xs text-slate-500 dark:text-slate-400 mb-1">Contract ID</p>
                        <p class="font-semibold text-slate-900 dark:text-white">${contract.id}</p>
                    </div>

                    <div>
                        <p class="text-xs text-slate-500 dark:text-slate-400 mb-1">Contract Status</p>
                        <span class="inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                            contract.status === "Active"
                                ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
                                : "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300"
                        }">
                            ${contract.status}
                        </span>
                    </div>

                    <div>
                        <p class="text-xs text-slate-500 dark:text-slate-400 mb-1">Client Name</p>
                        <p class="font-medium text-slate-900 dark:text-white">${contract.client}</p>
                    </div>

                    <div>
                        <p class="text-xs text-slate-500 dark:text-slate-400 mb-1">Rented Agent</p>
                        <p class="font-medium text-slate-900 dark:text-white">${contract.agent}</p>
                    </div>

                    <div>
                        <p class="text-xs text-slate-500 dark:text-slate-400 mb-1">Start Date</p>
                        <p class="font-medium text-slate-900 dark:text-white">${contract.startDate}</p>
                    </div>

                    <div>
                        <p class="text-xs text-slate-500 dark:text-slate-400 mb-1">End Date</p>
                        <p class="font-medium text-slate-900 dark:text-white">${contract.endDate}</p>
                    </div>

                </div>

                <div class="border-t border-slate-200 dark:border-slate-700 pt-5">
                    <h4 class="font-semibold text-slate-900 dark:text-white mb-4">
                        Contracted Skills & Pricing
                    </h4>

                    <div class="space-y-3">
                        ${contract.skills.map(skill => `
                            <div class="flex justify-between items-center gap-4 text-sm">
                                <span class="text-slate-600 dark:text-slate-300">${skill.name}</span>
                                <span class="font-medium text-slate-900 dark:text-white">
                                    $${skill.price.toLocaleString("en-US")}
                                </span>
                            </div>
                        `).join("")}
                    </div>

                    <div class="flex justify-between items-center border-t border-slate-200 dark:border-slate-700 mt-5 pt-4">
                        <span class="font-semibold text-slate-900 dark:text-white">
                            Total Amount Paid
                        </span>
                        <span class="text-xl font-bold text-blue-600 dark:text-blue-400">
                            $${calculatedTotal.toLocaleString("en-US")}
                        </span>
                    </div>
                </div>

                <div class="flex justify-end mt-7">
                    <button type="button" id="close-rental-details-footer"
                        class="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
                        Close
                    </button>
                </div>

            </div>
        `;

        modal.addEventListener("click", event => {
            if (event.target === modal) closeRentalModal();
        });

        document.body.appendChild(modal);

        document.getElementById("close-rental-details")
            .addEventListener("click", closeRentalModal);

        document.getElementById("close-rental-details-footer")
            .addEventListener("click", closeRentalModal);
    }

    rentalsTable.addEventListener("click", event => {
        const menuButton = event.target.closest("[data-rental-menu]");

        if (menuButton) {
            const contractId = menuButton.dataset.rentalMenu;

            const dropdown = rentalsTable.querySelector(
                `[data-rental-dropdown="${contractId}"]`
            );

            const wasHidden = dropdown.classList.contains("hidden");

            closeRentalDropdowns();

            if (wasHidden) dropdown.classList.remove("hidden");

            return;
        }

        const actionButton = event.target.closest('[data-rental-action="view"]');

        if (actionButton) {
            const contractId = actionButton.dataset.rentalId;

            closeRentalDropdowns();
            openRentalDetails(contractId);
        }
    });

    document.addEventListener("click", event => {
        if (!event.target.closest("#rentals-table-body")) {
            closeRentalDropdowns();
        }
    });
});

// ERROR LOGS - VIEW DETAILS

document.addEventListener("DOMContentLoaded", () => {
    const errorsTable = document.getElementById("errors-table-body");

    if (!errorsTable) return;

    const errors = {
        "error-001": {
            id: "ERR-2026-001",
            timestamp: "December 18, 2026 - 09:42 AM",
            agent: "Sales Assistant",
            type: "API Error",
            severity: "Critical",
            description: "External CRM request failed.",
            message: "The CRM API returned HTTP 503 Service Unavailable while the Sales Assistant was attempting to retrieve customer information.",
            trace: `Error: CRM API request failed
    at CRMService.fetchCustomer (crm-service.js:42:15)
    at SalesAssistant.processLead (sales-agent.js:87:22)
    at AgentRuntime.execute (runtime.js:125:18)`
        },
        "error-002": {
            id: "ERR-2026-002",
            timestamp: "December 18, 2026 - 08:15 AM",
            agent: "Research Agent",
            type: "Timeout",
            severity: "Warning",
            description: "Research task exceeded the time limit.",
            message: "The research operation exceeded the maximum execution time of 30 seconds.",
            trace: `TimeoutError: Operation exceeded 30000ms
    at ResearchService.searchSources (research.js:61:12)
    at ResearchAgent.analyzeTopic (research-agent.js:94:20)
    at AgentRuntime.execute (runtime.js:125:18)`
        },
        "error-003": {
            id: "ERR-2026-003",
            timestamp: "December 17, 2026 - 04:30 PM",
            agent: "Support Assistant",
            type: "Authentication Error",
            severity: "Critical",
            description: "CRM authentication token expired.",
            message: "Authentication failed because the CRM access token expired. A valid token is required to access customer records.",
            trace: `AuthenticationError: Access token expired
    at AuthService.validateToken (auth.js:33:14)
    at CRMService.connect (crm-service.js:21:10)
    at SupportAssistant.handleRequest (support.js:76:16)`
        },
        "error-004": {
            id: "ERR-2026-004",
            timestamp: "December 17, 2026 - 02:10 PM",
            agent: "Calendar Manager",
            type: "Configuration Error",
            severity: "Warning",
            description: "Calendar integration settings are incomplete.",
            message: "The calendar integration is missing a required calendar identifier. The agent cannot retrieve available time slots.",
            trace: `ConfigurationError: Missing calendarId
    at CalendarService.validateConfig (calendar.js:28:11)
    at CalendarManager.initialize (calendar-agent.js:45:19)
    at AgentRuntime.start (runtime.js:52:12)`
        },
        "error-005": {
            id: "ERR-2026-005",
            timestamp: "December 16, 2026 - 11:05 AM",
            agent: "Research Agent",
            type: "Execution Error",
            severity: "Informational",
            description: "Document extraction process failed.",
            message: "The document extraction service could not process the uploaded file because its content format was unsupported.",
            trace: `ExecutionError: Unsupported document format
    at DocumentReader.extractText (documents.js:58:17)
    at ResearchAgent.processDocument (research-agent.js:112:21)
    at AgentRuntime.execute (runtime.js:125:18)`
        },
        "error-006": {
            id: "ERR-2026-006",
            timestamp: "December 15, 2026 - 09:20 AM",
            agent: "Sales Assistant",
            type: "API Error",
            severity: "Warning",
            description: "Product data service returned an invalid response.",
            message: "The product data service returned an unexpected response format. The Sales Assistant could not retrieve the requested product information.",
            trace: `APIError: Invalid response structure
    at ProductService.fetchData (products.js:39:13)
    at SalesAssistant.getProductInfo (sales-agent.js:105:18)
    at AgentRuntime.execute (runtime.js:125:18)`
        }
    };

    function closeErrorDropdowns() {
        errorsTable.querySelectorAll(".error-dropdown").forEach(menu => {
            menu.classList.add("hidden");
        });
    }

    function closeErrorModal() {
        document.getElementById("error-details-modal")?.remove();
    }

    function openErrorDetails(errorId) {
        const error = errors[errorId];

        if (!error) return;

        closeErrorModal();

        const severityStyle = {
            Critical: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
            Warning: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
            Informational: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
        };

        const modal = document.createElement("div");

        modal.id = "error-details-modal";
        modal.className = "fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4";

        modal.innerHTML = `
            <div class="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-white dark:bg-[#191B23] p-6 shadow-xl">

                <div class="flex items-start justify-between mb-6">
                    <div>
                        <h3 class="text-xl font-semibold text-slate-900 dark:text-white">
                            Error Details
                        </h3>
                        <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">
                            Complete error information and execution trace
                        </p>
                    </div>

                    <button type="button" id="close-error-details"
                        class="text-slate-500 hover:text-slate-900 dark:hover:text-white text-2xl"
                        aria-label="Close">&times;</button>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">

                    <div>
                        <p class="text-xs text-slate-500 dark:text-slate-400 mb-1">Error ID</p>
                        <p class="font-semibold text-slate-900 dark:text-white">${error.id}</p>
                    </div>

                    <div>
                        <p class="text-xs text-slate-500 dark:text-slate-400 mb-1">Severity</p>
                        <span class="inline-flex px-3 py-1 rounded-full text-xs font-semibold ${severityStyle[error.severity]}">
                            ${error.severity}
                        </span>
                    </div>

                    <div>
                        <p class="text-xs text-slate-500 dark:text-slate-400 mb-1">Timestamp</p>
                        <p class="font-medium text-slate-900 dark:text-white">${error.timestamp}</p>
                    </div>

                    <div>
                        <p class="text-xs text-slate-500 dark:text-slate-400 mb-1">Agent</p>
                        <p class="font-medium text-slate-900 dark:text-white">${error.agent}</p>
                    </div>

                    <div>
                        <p class="text-xs text-slate-500 dark:text-slate-400 mb-1">Error Category</p>
                        <p class="font-medium text-slate-900 dark:text-white">${error.type}</p>
                    </div>

                </div>

                <div class="mb-6">
                    <p class="text-xs text-slate-500 dark:text-slate-400 mb-2">Description</p>
                    <p class="text-sm text-slate-700 dark:text-slate-300">
                        ${error.description}
                    </p>
                </div>

                <div class="mb-6">
                    <p class="text-xs text-slate-500 dark:text-slate-400 mb-2">Complete Error Message</p>
                    <div class="rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/40 p-4 text-sm text-red-800 dark:text-red-300">
                        ${error.message}
                    </div>
                </div>

                <div>
                    <p class="text-xs text-slate-500 dark:text-slate-400 mb-2">Stack Trace</p>
                    <pre class="overflow-x-auto whitespace-pre-wrap rounded-lg bg-slate-950 p-4 text-xs leading-6 text-green-300"><code>${error.trace}</code></pre>
                </div>

                <div class="flex justify-end mt-7">
                    <button type="button" id="close-error-details-footer"
                        class="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
                        Close
                    </button>
                </div>

            </div>
        `;

        modal.addEventListener("click", event => {
            if (event.target === modal) closeErrorModal();
        });

        document.body.appendChild(modal);

        document.getElementById("close-error-details")
            .addEventListener("click", closeErrorModal);

        document.getElementById("close-error-details-footer")
            .addEventListener("click", closeErrorModal);
    }

    errorsTable.addEventListener("click", event => {
        const menuButton = event.target.closest("[data-error-menu]");

        if (menuButton) {
            const errorId = menuButton.dataset.errorMenu;

            const dropdown = errorsTable.querySelector(
                `[data-error-dropdown="${errorId}"]`
            );

            const wasHidden = dropdown.classList.contains("hidden");

            closeErrorDropdowns();

            if (wasHidden) dropdown.classList.remove("hidden");

            return;
        }

        const actionButton = event.target.closest("[data-error-action]");

if (!actionButton) return;

const action = actionButton.dataset.errorAction;
const errorId = actionButton.dataset.errorId;

closeErrorDropdowns();

if (action === "view") {
    openErrorDetails(errorId);
}

if (action === "resolve") {
    const row = actionButton.closest("tr");

    if (!row) return;

    const severityCell = row.children[4];

    severityCell.innerHTML = `
        <span class="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300">
            Resolved
        </span>
    `;

    const dropdown = errorsTable.querySelector(
        `[data-error-dropdown="${errorId}"]`
    );

    const resolveButton = dropdown?.querySelector(
        '[data-error-action="resolve"]'
    );

    resolveButton?.remove();
}
    });

    document.addEventListener("click", event => {
        if (!event.target.closest("#errors-table-body")) {
            closeErrorDropdowns();
        }
    });
});
