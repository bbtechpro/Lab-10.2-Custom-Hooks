# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

Custom Hooks Implementation
Scenario
In modern React development, abstracting reusable logic into custom Hooks is a fundamental practice for building maintainable and scalable applications. You’ve been tasked with developing two common custom Hooks: usePagination for managing client-side pagination logic, and useDebounce for debouncing rapidly changing values, often used with search inputs.

This lab will challenge you to think about hook design, state management within hooks, handling dependencies, and ensuring your hooks are generic enough for reuse.

Learning Objectives
Upon successful completion of this lab, you will be able to:

Design and implement reusable custom React Hooks from scratch.
Encapsulate complex logic and state management within a custom Hook.
Effectively manage dependencies and side effects within custom Hooks.
Understand how to return values and functions from custom Hooks for use in components.
Apply custom Hooks to solve common problems like pagination and debouncing input.
Consider basic performance aspects (e.g., memoization) where applicable within custom Hooks.
Project Requirements
You will create two custom Hooks in this lab. Each hook should be implemented in its own file (e.g., usePagination.ts or usePagination.js, useDebounce.ts or useDebounce.js).

You should also create an example components directory to demonstrate the usage of your custom hooks.

usePagination Hook
Objective: Create a hook to manage pagination logic for a list of items.

Functionality:

Inputs:
totalItems: The total number of items to be paginated.
itemsPerPage: The number of items to display per page (default to 10).
initialPage: The page to start on (default to 1).
Return Values (Object):
currentPage: The current active page number.
totalPages: The total number of pages calculated based on totalItems and itemsPerPage.
startIndex: The starting index of items for the current page (0-based).
endIndex: The ending index of items for the current page (0-based).
itemsOnCurrentPage: The actual number of items on the current page (useful for the last page).
setPage(pageNumber): A function to jump to a specific page number.
nextPage(): A function to go to the next page.
prevPage(): A function to go to the previous page.
canNextPage: Boolean indicating if there is a next page.
canPrevPage: Boolean indicating if there is a previous page.
Implementation Details:

Calculate totalPages correctly (e.g., using Math.ceil).
Ensure currentPage does not go below 1 or above totalPages.
startIndex and endIndex should be calculated based on the currentPage and itemsPerPage.
itemsOnCurrentPage should correctly reflect the count for the last page if it’s not full.
Example Usage Component (PaginationDemo.tsx):

Create a component that uses your usePagination hook.
Simulate a list of items (e.g., an array of 100 numbers or strings).
Display the current page number, total pages, and the slice of items for the current page.
Include buttons for “Previous”, “Next”, and jumping to specific page numbers (if you wish to demonstrate setPage more thoroughly).
Disable Previous/Next buttons when canPrevPage or canNextPage is false.

Objective: Create a hook to debounce a rapidly changing value.

Functionality:

Inputs:
value: The value to debounce (e.g., a search string from an input field).
delay: The debounce delay in milliseconds (default to 500ms).
Return Value:
debouncedValue: The value after the debounce delay has passed without value changing.
Implementation Details:

Use useState to store the debouncedValue.
Use useEffect to set up a timer (setTimeout) whenever the input value or delay changes.
The effect should clear the timer (using clearTimeout) if value or delay changes before the timer fires (this is the core of debouncing).
When the timer finally fires, update the debouncedValue state.
Example Usage Component (DebounceSearchDemo.tsx):

Create a component with an input field.
As the user types into the input, use the useDebounce hook to get the debounced version of the input’s value.
Display both the current input value and the debounced value.
You can simulate an API call or filtering action whenever the debouncedValue changes by logging to the console (e.g., “Searching for: [debouncedValue]”).

Implementation Guidelines
Hook Design: Strive for clarity and reusability in your hook’s API.
State Management: Use useState appropriately within your hooks.
Side Effects: Use useEffect for any side effects. Ensure correct dependency arrays and cleanup functions.
TypeScript (Optional but Recommended): If you are comfortable with TypeScript, try to type your hook inputs and return values for better self-documentation and safe

Note
Focus on the internal logic and API design of your custom Hooks. The visual styling of the demo components is secondary to the correct functionality of the hooks themselves.

Tip
Test your hooks thoroughly. Consider edge cases. For usePagination, what happens if totalItems is 0? 
- totalPages is 0 (Math.ceil isn’t used on an empty list, so no bogus pages).
currentItems is [] (slice still lands on an empty range).
currentPage surfaces as 1 so you never sit on an invalid index; setCurrentPage can’t move you elsewhere when there are no pages.
Invalid itemsPerPage (0, negative, NaN) is treated as 10 so you never divide by zero or get Infinity pages.

Create a component with an input field.
As the user types into the input, use the useDebounce hook to get the debounced version of the input’s value.
Display both the current input value and the debounced value.
You can simulate an API call or filtering action whenever the debouncedValue changes by logging to the console (e.g., “Searching for: [debouncedValue]”).

For useDebounce, how does it behave if the delay changes?
- The effect depends on [value, safeDelay]. When delay changes, React runs the cleanup from the last effect run, which clearTimeout’s the old timer, then schedules a new timeout with the new delay. So a pending debounce is reset from “now,” not from when typing started.

Non-finite delay (NaN) falls back to 500 ms; negative delay is clamped to 0 (fires as soon as timers flush).

Example Usage Component (DebounceSearchDemo.tsx):

