### OVERVIEW

Built a **fully functional jigsaw-style puzzle UI** across six problems. Each problem focuses on one React or JavaScript concept; together they lead to a working puzzle you can drag, drop, and snap to a grid.

- **Problems 1–3:** Build puzzle data with spread and array methods, create a `PuzzlePiece` component, and pass piece data from parent to child components.
- **Problem 4:** Use **state** to hold piece order and react to a “Shuffle” (or similar) action.
- **Problem 5:** Add **drag and drop** so pieces can be moved between slots.
- **Problem 6:** Implement **snap to grid** so dropped pieces align to fixed slots.

---

The project uses:
- **React 18**
- **Vite** as the build tool
---

**Install dependencies inside the Codespace**

   ```bash
   make install
   # or
   npm install
   ```

**Run the dev server**

   ```bash
   make dev
   # or
   npm run dev
   ```

**Preview the app**
   - Codespaces should detect the Vite dev server (usually on port **5173**).
   - Click the forwarded port to open the React app in a browser.


---

### Project structure

Key files and folders:

- `package.json` – project metadata and npm scripts
- `vite.config.js` – Vite configuration
- `index.html` – entry HTML file
- `src/main.jsx` – React entry point
- `src/App.jsx` – root layout with problem dropdown (do not edit unless instructed)
- `src/styles.css` – global styles
- `.gitignore` – ignores `node_modules`, build output, and other transient files

**Problems and the dropdown:** The app discovers problems by scanning `src/problems/problem-*.jsx`. Your last selected problem is saved in the browser (localStorage) so the same problem loads automatically next time you open the app.

---

### NPM scripts

From the project root:

- **Start dev server**

  ```bash
  npm run dev
  ```

- **Build for production**

  ```bash
  npm run build
  ```

- **Preview the production build**

  ```bash
  npm run preview
  ```

