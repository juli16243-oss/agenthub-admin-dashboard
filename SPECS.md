# AgentHub — Administrative Dashboard

## Product & Technical Specification
**Project:** AgentHub — AI Agent Rental Platform
**Deliverable:** Frontend Administrative Dashboard Prototype
**Version:** 1.0
**Status:** Initial Specification
**Technology:** HTML5, Tailwind CSS (CDN), Vanilla JavaScript

---

# 1. Product Overview

## 1.1 Product Description
AgentHub is a Software-as-a-Service (SaaS) platform that allows businesses to rent and deploy preconfigured AI agents for specific business tasks.

AI agents are intelligent assistants that can perform different activities depending on their configuration and enabled skills. Examples of skills include web browsing, document reading, and calendar management.

The AgentHub Administrative Dashboard is an internal management interface that allows the platform administrator to monitor business performance, manage registered users, oversee AI agents, manage available skills, review rental contracts, and monitor execution errors.

The prototype will simulate the administrative experience using hardcoded data. No backend, database, or API connections are required.

## 1.2 Administrator Role
The primary user is the AgentHub platform administrator.

The administrator is responsible for:

- Monitoring platform revenue and operational performance.
- Managing registered customer accounts.
- Reviewing and configuring AI agents.
- Managing the platform's skill catalog.
- Monitoring agent rental contracts and payments.
- Identifying, reviewing, and resolving execution errors.
The interface should prioritize clarity, efficiency, and quick access to administrative actions.

## 1.3 Design Direction
The dashboard must look like a professional, modern SaaS administration platform.

Visual characteristics:

- Clean and structured interface.
- Persistent dark navy or charcoal sidebar.
- Light neutral backgrounds in light mode.
- Clear typography and visual hierarchy.
- Rounded cards and subtle shadows.
- Consistent spacing and alignment.
- Color-coded status indicators.
- Professional icons for navigation and metrics.
- Responsive layout for desktop and tablet.
The dashboard must support both light and dark themes.

---

# 2. Technical Stack & Restrictions

## 2.1 Required Technologies

Technology | Purpose

HTML5 | Semantic page structure

Tailwind CSS via CDN | All interface styling

Vanilla JavaScript | Interactive functionality

Git and GitHub | Version control and delivery

Google Stitch | Initial visual design reference

## 2.2 Technical Restrictions
The implementation must follow these rules:

1. Use HTML5 semantic elements wherever appropriate.
2. Load Tailwind CSS exclusively through its CDN.
3. Use Tailwind utility classes for all styling.
4. Use vanilla JavaScript exclusively for interactions.
5. Do not use React, Vue, Angular, or other frontend frameworks.
6. Do not use jQuery.
7. Do not create custom CSS stylesheets.
8. Do not use inline `style` attributes.
9. Do not use a backend, database, or external API.
10. All demonstration data must be hardcoded in JavaScript or HTML.
11. No build tools or package installation should be necessary.

## 2.3 Project Structure
The initial implementation should use the following structure:

```
agenthub-admin-dashboard/
│
├── .vscode/
├── assets/
│   └── images/
│
├── index.html
├── SPECS.md
├── README.md
└── server.py
```
JavaScript functionality may be organized in separate `.js` files if necessary. No custom CSS files should be created.

---

# 3. Global Layout & Navigation

## 3.1 Main Application Layout
The dashboard must consist of three primary interface areas:

**1. Sidebar**

- Persistent vertical navigation.
- AgentHub logo and brand name.
- Six navigation links.
- Active section indicator.
- Icons accompanying each navigation label.
**2. Top Navigation Bar**

- Current section title.
- Breadcrumb or contextual information.
- Light/dark mode toggle.
- Administrator profile indicator.
**3. Main Content Area**

- Displays the selected dashboard section.
- Uses consistent page padding and content spacing.
- Supports responsive tables, cards, and lists.

## 3.2 Navigation Sections
The sidebar must contain exactly these six primary sections:

1. Dashboard
2. User Management
3. Agent Management
4. Skills
5. Agent Rentals
6. Error Logs
Clicking a navigation item must display its corresponding section and visually identify it as active.

The sidebar must remain accessible while navigating between sections.

---

# 4. Section Specifications

# 4.1 Dashboard

## Purpose
Provide the administrator with an immediate overview of the platform's financial performance and operational status.

## Required Components

### A. Page Header

- Display the title "Dashboard".
- Include a short description such as "Platform overview and performance".
- Maintain consistent heading styles with the other sections.

### B. Metric Cards
Display four metric cards in a responsive 2×2 grid on smaller desktop layouts and a four-column grid when sufficient horizontal space is available.

Each card must include:

- A distinct icon.
- A metric label.
- A hardcoded numerical or currency value.
- A subtle shadow and rounded corners.
- A distinct accent color according to metric type.
The four required metrics are:

Metric | Example Value | Accent

Total Revenue (This Month) | $48,250 | Green

Discount Loss | $3,420 | Orange

Active Agents | 128 | Blue

Failing Agents | 7 | Red

### C. Weekly Activity Chart Placeholder
Below the metric cards, display a full-width chart placeholder.

The component must:

- Have a clearly defined container.
- Include the title "Weekly Activity".
- Display a dashed or subtle bordered chart area.
- Include a centered label identifying it as a weekly activity chart.
- Maintain sufficient height to resemble a future analytics visualization.
A real chart library is not required.

### D. Responsive Behavior

- Metric cards must reorganize according to available screen width.
- The chart must occupy the available content width.
- No horizontal overflow should occur at supported viewport sizes.

---

# 4.2 User Management

## Purpose
Allow the administrator to review and manage registered AgentHub customer accounts.

## Required Components

### A. Page Header
Display:

- Title: "User Management".
- Description: "Manage registered platform users".
- A visual indication of the total number of users.

### B. Users Table
Display at least five hardcoded user records.

The table must contain the following columns:

Column | Content

Name | User's full name

Email | Registered email address

Plan | Subscription plan

Status | Account status badge

Actions | Three-dot action dropdown

Example users:

- Sarah Mitchell — [sarah@company.com](mailto:sarah@company.com) — Enterprise — Active.
- James Wilson — [james@business.com](mailto:james@business.com) — Pro — Active.
- Emily Carter — [emily@startup.com](mailto:emily@startup.com) — Starter — Pending.
- Michael Brown — [michael@agency.com](mailto:michael@agency.com) — Enterprise — Active.
- Olivia Davis — [olivia@company.com](mailto:olivia@company.com) — Pro — Suspended.
All user data must be hardcoded.

### C. Status Badges
Account statuses must be visually differentiated:

- Active: green badge.
- Pending: yellow badge.
- Suspended: red badge.

### D. Actions Dropdown
Each user row must include a three-dot menu button.

The menu must contain:

- "View Details"
- "Delete"
The dropdown must:

- Open when its button is clicked.
- Close when the button is clicked again.
- Close when the administrator clicks outside the menu.
- Close after selecting an action.

### E. User Details Modal
Selecting "View Details" must open a modal overlay.

The modal must display the selected user's complete hardcoded record, including:

- Full name.
- Email address.
- Account ID.
- Subscription plan.
- Account status.
- Registration date.
- Company.
- Country.
The modal must:

- Have a visible title.
- Include a close button.
- Close when the administrator clicks the backdrop.
- Prevent clicks inside the modal from closing it.

### F. Delete Action
Selecting "Delete" must display a confirmation modal identifying the selected user.

The confirmation modal must include:

- A warning message.
- A Cancel button.
- A Delete confirmation button.
The prototype may simulate deletion by removing the selected user from the displayed table.

---

# 4.3 Agent Management

## Purpose
Allow the administrator to review registered AI agents, inspect their enabled skills, and configure their system prompts.

## Required Components

### A. Page Header
Display:

- Title: "Agent Management".
- Description: "Monitor and configure deployed AI agents".
- Total registered agents.

### B. Agent List
Display at least four hardcoded agents.

Each agent entry must show:

- Agent name.
- Owner or customer name.
- Current operational status.
- Collapsible list of enabled skills.
- Three-dot action dropdown.
Example agents:

Agent | Owner | Status | Skills

Sales Assistant | Sarah Mitchell | Active | Web Browsing, CRM Integration

Research Agent | James Wilson | Active | Web Browsing, Document Reading

Calendar Manager | Emily Carter | Inactive | Calendar Management

Support Assistant | Michael Brown | Failing | Document Reading, CRM Integration

Agent information must be consistent throughout the application.

### C. Status Indicators
Use color-coded badges:

- Active: green.
- Inactive: gray.
- Failing: red.

### D. Collapsible Skills List
Each agent must have an expandable control.

Behavior:

- Skills are collapsed by default.
- Clicking the control reveals the associated skills.
- A second click collapses the list.
- The expansion and collapse must have a visible smooth transition.
- Each skill must be displayed as an individual badge or label.

### E. Agent Actions Dropdown
Each agent must have a three-dot action menu containing:

- "Configure"
- "Delete"
Dropdown behavior must follow the same global interaction rules.

### F. Configure Agent Modal
Selecting "Configure" must open a modal displaying the selected agent's configuration.

The modal must include:

- Agent name.
- Agent owner.
- Current status.
- An editable textarea containing the agent's hardcoded system prompt.
- A Save Changes button.
- A Cancel button.
The administrator must be able to edit the system prompt.

Clicking Save Changes must update the displayed in-memory value and close the modal.

No backend persistence is required.

### G. Delete Action
Selecting "Delete" must open a confirmation modal identifying the selected agent.

The administrator must be able to cancel or confirm the action.

---

# 4.4 Skills

## Purpose
Provide a catalog of the skills available on AgentHub and show how frequently each capability is being used.

A skill is a specific capability that can be attached to an AI agent to extend the tasks it can perform.

For example, a web browsing skill allows an agent to retrieve information from websites, while a calendar management skill allows an agent to work with scheduling information.

## Required Components

### A. Page Header
Display:

- Title: "Skills".
- Description: "Explore and manage available AI agent capabilities".

### B. Skills Explanation Panel
Include a visually distinct informational panel explaining what skills mean in the AgentHub environment.

The explanation must communicate that skills are reusable capabilities that extend an AI agent's functionality.

### C. Skills Catalog
Display at least four hardcoded skills.

Each skill must show:

- Skill name.
- Short description.
- Number of agents currently using the skill.
- Three-dot action dropdown.
Example catalog:

Skill | Description | Enabled Agents

Web Browsing | Searches and retrieves information from websites. | 18

Document Reading | Reads and extracts information from documents. | 24

Calendar Management | Organizes and manages scheduling activities. | 12

CRM Integration | Connects agent workflows with customer management systems. | 15

### D. Skills Visual Presentation
Each skill must be presented in a reusable card or structured list item.

Cards must include:

- A representative icon.
- Skill name.
- Short description.
- Usage indicator.
- Action menu.

### E. Skills Actions
Each skill must have a three-dot dropdown containing:

- "View Details"
- "Delete"
Selecting "View Details" must open a modal displaying the complete skill information.

The modal should include:

- Skill name.
- Full description.
- Number of enabled agents.
- List of example agents using the skill.
Selecting "Delete" must open a confirmation modal.

---

# 4.5 Agent Rentals

## Purpose
Allow the administrator to monitor current and historical contracts for rented AI agents.

## Required Components

### A. Page Header
Display:

- Title: "Agent Rentals".
- Description: "Monitor active and completed agent rental contracts".
- Total number of contracts.

### B. Contracts Table
Display at least four hardcoded rental contracts.

Each row must show:

Column | Content

Client | Customer or company name

Agent | Rented AI agent

Skills | Contracted skills

Start Date | Contract start date

End Date | Contract end date

Amount Paid | Total contract amount

Actions | Three-dot dropdown

Example records:

Client | Agent | Contracted Skills | Amount

Sarah Mitchell | Sales Assistant | Web Browsing, CRM Integration | $1,200

James Wilson | Research Agent | Web Browsing, Document Reading | $950

Emily Carter | Calendar Manager | Calendar Management | $650

Michael Brown | Support Assistant | Document Reading, CRM Integration | $1,500

All contract data must be hardcoded.

### C. Contract Actions Dropdown
Each row must include a three-dot dropdown containing:

- "View Details"

### D. Contract Details Modal
Selecting "View Details" must open a modal with the complete contract information.

The modal must display:

- Contract ID.
- Client name.
- Rented agent.
- Contract start date.
- Contract end date.
- Contract status.
- Total amount paid.
- Individual contracted skills and their prices.
Example pricing breakdown:

Skill | Individual Price

Web Browsing | $400

CRM Integration | $800

Total | $1,200

The modal must support closing through its close button and backdrop.

---

# 4.6 Error Logs

## Purpose
Allow the administrator to monitor agent execution failures and review detailed error information.

## Required Components

### A. Page Header
Display:

- Title: "Error Logs".
- Description: "Monitor and investigate AI agent execution errors".
- Total recorded errors.

### B. Error Records
Display at least six hardcoded error entries.

Each entry must show:

- Timestamp.
- Agent name.
- Error type.
- Brief description.
- Severity badge.
- Three-dot action dropdown.
Example error types:

- API Error.
- Timeout.
- Authentication Error.
- Configuration Error.
- Execution Error.

### C. Severity Badges
Use color-coded badges:

- Critical: red.
- Warning: yellow or orange.
- Informational: blue.
The badge must clearly communicate the severity of the error.

### D. Error Actions Dropdown
Each error entry must have a three-dot dropdown containing:

- "View Details"
- "Mark as Resolved"

### E. Error Details Modal
Selecting "View Details" must open a modal displaying:

- Error ID.
- Timestamp.
- Agent name.
- Error category.
- Severity.
- Brief description.
- Complete error message.
- Simulated stack trace.
The stack trace must be displayed in a readable code-style container.

### F. Mark as Resolved
Selecting "Mark as Resolved" must:

- Update the error status to resolved.
- Change its visual status indicator.
- Update the displayed record without reloading the page.
The action must operate on the selected error only.

---

# 5. Reusable UI Component Inventory
The application must use consistent, reusable UI patterns across all six sections.

The following components must be identified and implemented consistently.

Component | Purpose

Sidebar | Persistent application navigation

Topbar | Page context and global controls

Metric Card | Displays dashboard KPIs

Status Badge | Displays user, agent, and error statuses

Action Dropdown | Displays contextual row actions

Modal | Displays details, configuration, and confirmation dialogs

Confirmation Modal | Confirms destructive actions

Skills Accordion | Expands and collapses agent skills

Skills Badge | Identifies enabled capabilities

Data Table | Displays structured administrative records

Skill Card | Presents a catalog skill

Theme Toggle | Switches between light and dark modes

Chart Placeholder | Represents future analytics visualization

## Component Consistency Rules

1. All action dropdowns must share the same opening and closing behavior.
2. All modals must use a consistent visual structure.
3. All modal close buttons must be positioned consistently.
4. Status badges must use consistent colors across sections.
5. Tables must use consistent typography, spacing, and row styling.
6. Buttons must follow a consistent design system.
7. All reusable components must remain readable in both themes.

---

# 6. Global Interactive Behaviors

## 6.1 Light and Dark Mode
A theme toggle must be available in the top navigation bar.

Requirements:

- Clicking the toggle switches the entire dashboard between light and dark themes.
- Use Tailwind's `dark:` utility classes.
- Toggle the `dark` class on the root HTML element.
- Update the toggle icon or label according to the selected theme.
- Preserve the selected theme when navigating between dashboard sections.
- Use browser localStorage to remember the selected theme during the prototype session. No inline CSS styles should be used.

## 6.2 Action Dropdowns
All three-dot menus must follow these rules:

1. Clicking a menu button opens its dropdown.
2. Clicking the same button closes it.
3. Opening another dropdown closes the previously open dropdown.
4. Clicking outside the dropdown closes it.
5. Selecting an action closes the dropdown.
6. Dropdowns must remain usable on tablet and desktop layouts.

## 6.3 Modals
All modals must follow these rules:

1. Open only after the corresponding action is selected.
2. Display a visible backdrop overlay.
3. Include an accessible close button.
4. Close when clicking the backdrop.
5. Do not close when clicking inside the modal.
6. Use consistent spacing and visual styling.
7. Display the relevant selected record rather than generic information.

## 6.4 Collapsible Elements
Agent skills lists must:

- Start collapsed.
- Expand on click.
- Collapse on a second click.
- Provide a visible transition.
- Update the expand/collapse indicator.

## 6.5 Hardcoded Data Consistency
Data must remain consistent throughout the prototype.

For example:

- An agent's owner must be the same in Agent Management and Agent Rentals.
- An agent must use skills that exist in the Skills catalog.
- Contract totals must match the individual skill prices.
- Dashboard metrics must correspond to the illustrative platform data or be clearly identified as static summary values.

---

# 7. Accessibility & Responsive Design

## 7.1 Accessibility
The interface must:

- Use semantic HTML elements.
- Include accessible labels for interactive controls.
- Use descriptive button text or `aria-label` attributes for icon-only buttons.
- Maintain readable color contrast.
- Use proper heading hierarchy.
- Provide meaningful accessible names for modal dialogs.
- Support keyboard interaction where practical.
- Use appropriate table headers.

## 7.2 Responsive Layout
The dashboard must be usable on desktop and tablet viewports.

Requirements:

- Sidebar and content area must adapt to available screen width.
- Metric cards must reorganize into fewer columns when necessary.
- Tables must remain readable without breaking the page layout.
- Cards must stack vertically on smaller screens.
- Modals must fit within the viewport.
- Navigation controls must remain accessible.

---

# 8. Acceptance Criteria
The prototype is considered complete only when all the following conditions are satisfied.

## 8.1 Documentation & Git

1. `SPECS.md` exists in the repository root.
2. `SPECS.md` contains at least three concrete specifications per section.
3. The document includes the product overview and technical restrictions.
4. The document includes a reusable component inventory.
5. The document includes numbered, verifiable acceptance criteria.
6. `SPECS.md` is committed in a separate Git commit before the first HTML file is created.

## 8.2 Application Structure

1. The application includes all six required sections.
2. The persistent sidebar contains navigation links to all six sections.
3. The active section is visually identifiable.
4. The top navigation bar includes a functional theme toggle.
5. The layout is usable on desktop and tablet.

## 8.3 Dashboard

1. Four metric cards are displayed with icons, labels, and hardcoded values.
2. The metric cards use visually distinct accent colors and subtle shadows.
3. A full-width weekly activity chart placeholder appears below the cards.

## 8.4 User Management

1. At least five hardcoded user records are displayed.
2. Each user row includes name, email, plan, status, and actions.
3. Each row has a functional dropdown with "View Details" and "Delete".
4. "View Details" opens a modal showing the complete selected user record.
5. The user modal closes through its close button and backdrop.
6. The delete action displays a confirmation dialog.

## 8.5 Agent Management

1. At least four hardcoded agents are displayed.
2. Each agent displays its name, owner, status, and associated skills.
3. Agent skills are collapsed by default.
4. Skills expand and collapse with a visible transition.
5. Each agent has a functional dropdown with "Configure" and "Delete".
6. "Configure" opens a modal with an editable system prompt.
7. Saving changes updates the in-memory prompt value.

## 8.6 Skills

1. At least four skills are displayed.
2. Each skill includes a name, description, and enabled-agent count.
3. The section contains an explanation of what a skill means in AgentHub.
4. Each skill has a dropdown with "View Details" and "Delete".
5. "View Details" opens a modal with the selected skill information.

## 8.7 Agent Rentals

1. At least four rental contracts are displayed.
2. Each contract includes client, agent, skills, dates, and total amount.
3. Each contract has a functional dropdown.
4. "View Details" opens a modal showing the complete contract.
5. The contract modal displays individual skill prices.
6. The individual skill prices add up to the displayed contract total.

## 8.8 Error Logs

1. At least six error records are displayed.
2. Each record includes timestamp, agent, error type, description, and severity.
3. Severity badges use consistent color coding.
4. Each record has a dropdown with "View Details" and "Mark as Resolved".
5. "View Details" opens a modal containing the full error information and simulated stack trace.
6. "Mark as Resolved" updates the selected error's status.

## 8.9 Global Interactions

1. All action dropdowns open and close correctly.
2. Clicking outside an open dropdown closes it.
3. Opening a new dropdown closes the previously opened one.
4. All required modals close using their close buttons.
5. All required modals close when clicking their backdrops.
6. Clicking inside a modal does not close it.
7. The theme toggle changes the entire interface between light and dark modes.
8. The selected theme persists when navigating between sections.
9. Agent skills remain collapsed by default and expand/collapse correctly.
10. Hardcoded agent, user, skill, contract, and error information remains consistent across sections.

## 8.10 Code Quality

1. Tailwind CSS is loaded exclusively through its CDN.
2. No custom CSS files or inline `style` attributes are used.
3. All interactive functionality uses vanilla JavaScript.
4. Semantic HTML elements are used correctly.
5. No frontend framework, jQuery, backend, or external API is required.

---

# 9. Development & Delivery Workflow
Development must follow this order:

**Phase 1 — Specification**

- Create `SPECS.md`.
- Document all six sections and their interactions.
- Review the specification against the project briefing.
- Commit the specification before creating any HTML.
**Phase 2 — Visual Design**

- Use the specification as the input for Google Stitch.
- Generate an initial dashboard design proposal.
- Review the proposal against the required functionality.
- Adapt the visual direction to meet the project requirements.
**Phase 3 — Prototype Development**

- Build the dashboard structure.
- Implement the sidebar and topbar.
- Implement all six sections.
- Add hardcoded demonstration data.
- Implement reusable interactive components.
**Phase 4 — Testing**

- Verify all dropdowns.
- Verify all modal interactions.
- Verify agent skill accordions.
- Verify theme switching and persistence.
- Review desktop and tablet layouts.
- Compare the implementation against every acceptance criterion.
**Phase 5 — GitHub Delivery**

- Commit all completed project files.
- Push all changes to the public GitHub repository.
- Verify that `SPECS.md` and the HTML implementation are visible.
- Share the public repository URL with the instructor.

---

# 10. Final Product Definition
AgentHub Administrative Dashboard is a frontend-only SaaS management prototype.

Its purpose is to demonstrate how an administrator can monitor business metrics, manage customers and AI agents, review available capabilities, inspect rental contracts, and investigate execution errors.

The final implementation must be visually professional, responsive, consistent, and functionally interactive.

All six sections and their required behaviors must be present.

**The specification is the source of truth for implementation. Any design or development decision must remain consistent with the requirements defined in this document.**