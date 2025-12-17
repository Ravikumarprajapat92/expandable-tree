## Steerwise – Virtualized Expandable Tree (User Profiles UI)

This project implements a **high‑performance, pixel‑perfect “User Profiles” data browser**, based on the *Steerwise – Virtualized Expandable Tree Component* specification and its Figma design ([Codia AI Design – Screenshot to Editable Figma Design – Community](https://www.figma.com/design/9OjqTu1PdOe185CKyWURID/Codia-AI-Design--Screenshot-to-Editable-Figma-Design--Community-?t=VyzmnX7ynW4itjik-0)).  
It is built with React 18 and Create React App and is designed to handle very large, deeply nested datasets for enterprise data catalog experiences.

---

## Features

- **Virtualized hierarchical tree**  
  - Recursive `TreeNode` component for unlimited nesting (e.g., `User → Business Domain → Organization → Position → Partner Organization`).  
  - Only visible rows are rendered at any time for smooth scrolling with large datasets.  
  - SVG connector lines visually link parents and children, matching the reference design.

- **Per‑node pagination & smart loading**  
  - Each branch shows a fixed number of child rows (e.g., 10 at a time) with **First / Previous / Next / Last** controls.  
  - Background prefetching of the next page to avoid visible loading delays.  
  - LRU cache keeps memory usage bounded even with thousands of child rows.

- **Viewport‑aware auto‑scroll**  
  - When a node near the bottom of the viewport is expanded, the tree smoothly scrolls to keep the newly visible children in view.  
  - Scroll listeners are throttled and layout reads use `ResizeObserver` to avoid jank.

- **Pixel‑perfect two‑panel layout**  
  - **Left panel** – `User Profiles` tree with header, object counts, tree depth, and field statistics.  
  - **Right panel** – `Well API – Unique Well Identifier` details view with “Standardized Name”, “Machine Name”, and the three spec’d sections (Domain Value Type, Domain Object Identity, Data Privacy Protection).  
  - Typography, spacing, colors, and badges are driven by CSS custom properties so the UI can be tuned precisely to match the Figma design across 1920p → 8K resolutions.

- **AI‑first development workflow**  
  - Code, refactors, and documentation are generated and refined using AI tools (e.g., Cursor AI, GitHub Copilot) following the Steerwise AI‑first engineering guidelines.

---

## Tech Stack

- **Framework:** React 18 (Create React App)
- **Language:** JavaScript (ES2015+ with React Hooks)
- **Styling:** Plain CSS with design tokens and responsive `clamp()`/`@media` breakpoints
- **State management:** React Context + `useReducer` for tree/viewport state
- **Tooling:** `react-scripts`, Jest/React Testing Library, ESLint (via CRA)

---

## Getting Started

### Prerequisites

- Node.js ≥ 18.x  
- npm ≥ 8.x (or yarn/pnpm, though examples below use npm)

### Install dependencies

```bash
npm install
```

### Run the app in development

```bash
npm start
```

- Starts the dev server on `http(s)://localhost:3000`.  
- Supports hot reloading; edits under `src/` automatically refresh the UI.

### Run tests

```bash
npm test
```

Runs unit tests with Jest and React Testing Library in watch mode.

### Create a production build

```bash
npm run build
```

Builds an optimized, minified production bundle into the `build/` directory, ready to deploy to any static host.

---

## Project Structure (high‑level)

```text
src/
  App.js                  # App entry – wires providers and main layout
  App.css                 # App container styles
  index.js                # CRA bootstrap
  index.css               # Global reset + design tokens import

  styles/
    design-tokens.css     # Typography, color, spacing, radii tokens
    breakpoints.css       # Multi‑resolution breakpoint / scaling rules

  components/
    Layout/
      TwoPanelLayout.jsx  # Left (tree) + right (details) layout & header
      TwoPanelLayout.css
      Breadcrumb.jsx
    VirtualizedTree/
      VirtualizedTree.jsx
      TreeNode.jsx
      NodePagination.jsx
      ConnectorLines.jsx
      VirtualizedTree.css
      hooks/
        usePagination.js
        useVirtualization.js
        useAutoScroll.js
        useViewport.js
    DetailsPanel/
      DetailsPanel.jsx
      DetailsPanel.css

  contexts/
    TreeStateContext.js   # Expanded nodes, pagination, selection
    ViewportContext.js    # Global viewport dimensions

  hooks/
    useResizeObserver.js  # Shared ResizeObserver wrapper

  utils/
    viewport.js           # Viewport & scroll utilities (debounce/throttle)
    virtualization.js     # Visible‑range calculations
    dataHelpers.js        # Tree path & formatting helpers

  data/
    mockData.js           # Mock User Profiles tree data for local dev

  docs/
    ARCHITECTURE.md       # Design & architecture rationale
    prompts/              # AI prompt & workflow documentation
```

---

## Development Guidelines

- Prefer **functional components** and **Hooks** (`useState`, `useEffect`, `useMemo`, `useCallback`).  
- Use **Context + `useReducer`** for cross‑cutting UI state (expansion, pagination, selection).  
- Keep visual tokens (colors, spacing, typography) in `styles/design-tokens.css` and use those variables in component styles.  
- Leverage AI tools for scaffolding and refactoring, but always review generated code for correctness, accessibility, and performance.

---

## Extending the UI

Potential next steps and enhancements:

- Add global search and filters across users, organizations, and fields.  
- Implement drag‑and‑drop re‑ordering or hierarchy editing.  
- Replace mock data with real APIs and add loading/error states.  
- Introduce role‑based access control and audit logging.  
- Add visual regression testing (e.g., with `Percy`, `Playwright`, or `Chromatic`).

---

## License

This project is provided as part of the **Steerwise** technical assessment and demonstrates a modern, AI‑driven approach to building a viewport‑aware, virtualized tree UI. Feel free to adapt and extend it for your own internal tooling or data products.


