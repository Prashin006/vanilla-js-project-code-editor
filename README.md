# ⚡ Lightweight Browser Code Editor

Access the Code Editor Live [here](https://prashin-tech-n-innovation-code-editor.netlify.app/)

This project is a **lightweight, browser-based code editor designed to run entirely on a single HTML page, requiring no downloads, accounts, setup, or servers.**

The editor is built for simplicity, speed, and modern web standards, featuring a responsive, keyboard-friendly interface and robust accessibility features.

Users can input HTML, CSS, and JavaScript, and view the immediate results in an instant live preview

---

## 🚀 Project Overview

The goal was to create a self-contained, client-side development tool. It requires **no downloads, accounts, setup, or server-side components** to function.

The core functionality involves capturing user input from dedicated editor tabs (HTML, CSS, JavaScript) and dynamically combining and rendering the output in a secure, sandboxed `<iframe>` for an instant live preview.

---

## ✨ Key Features and Functionality

The editor is packed with features designed for both simple learning and practical web development work.

| Feature | Functionality | Rationale for Inclusion |
| :--- | :--- | :--- |
| **Tabbed Editor Interface** | Provides dedicated editor tabs for HTML, CSS, and JavaScript code input. | Keeps the development process simple and fast by organizing the three core web languages in separate, focused areas. |
| **Instant Live Preview** | Displays the output of the combined HTML, CSS, and JavaScript instantly in a dedicated preview section. | Allows learners and developers to watch the code come alive right away, providing **immediate feedback** on visual changes. |
| **Sandboxed Iframe** | The live preview is rendered inside a `sandboxed <iframe>` element. | Provides a crucial security layer by defining restrictions (`allow-scripts`, `allow-same-origin`) to safely execute user code without compromising the main application. |
| **Validation/Test Panel** | A side panel where instructors can write simple JavaScript checks and students can read task assignments. | Perfect for giving instant feedback, especially useful for instructors needing quick assessment options. |
| **Save and Load Functionality** | Enables users to save work as a **JSON file** via download and remembers progress using **Local Storage**. | Ensures that learners never lose progress and supports work on projects that require more time. |
| **Accessibility & Responsiveness** | Responsive interface built with ARIA states, and full keyboard navigation. Utilizes semantic HTML5 elements (`<main>`, `<aside>`) and ARIA attributes (`role="tablist"`, `aria-selected`, `aria-label`). | Ensures the application is usable by people utilizing assistive technologies like screen readers and is effective on various device sizes. |
| **Dynamic Output Logging** | A dedicated output panel uses the `aria-live="polite"` attribute. | Informs assistive technologies that the content of the log will change dynamically without a page reload, improving accessibility for updates and errors. |

---

## 🛠️ Technology Stack

The project relies on a minimal and robust web stack:

| Technology | Role and Usage |
| :--- | :--- |
| **HTML5** | Provides the foundational structure, utilizing **semantic HTML5 elements** for a clear document outline. |
| **CSS3** | Handles all styling and layout. Employs modern techniques like **CSS Grid** (for the main 2D layout) and **Flexbox** (for 1D arrangement). **CSS variables** are used for efficient theme and color management. |
| **JavaScript** | Manages all interactivity, tab switching, saving/loading, and the core editor logic for combining code and generating the live preview. |
| **ACE Editor Library** | An external CDN-pinned library imported to provide rich code editing features, **syntax highlighting**, and themes (e.g., Dracula theme). |

---

## ⚙️ Setup and Usage

Since the project is entirely client-side, setup is extremely simple.

### Installation

1.  **Clone** this repository to your local machine:
    ```bash
    git clone https://github.com/Prashin006/vanilla-js-project-code-editor.git
    ```
2.  Navigate to the project folder.
3.  Open the `index.html` file directly in any modern web browser (Chrome, Firefox, Edge, Safari).

### Key Bindings

The editor supports keyboard shortcuts to help users maintain momentum:

| Action | Windows/Linux Shortcut | Mac Shortcut |
| :--- | :--- | :--- |
| **Run Code** | `Ctrl + Enter` | `Command + Enter` |
| **Save Project** | `Ctrl + S` | `Command + S` |