# Portfolio SPA (React)

A simple single-page application built with React that displays projects, allows adding new projects dynamically, and supports searching/filtering.

## Features
- Project landing page (list of projects)
- Add project form (dynamic updates using useState)
- Search/filter projects in real time
- Responsive layout (mobile + desktop)

## Setup
1. Install dependencies:
   npm install
2. Run dev server:
   npm run dev

## How it works (Simple Explanation)
- `projects` is stored in state using `useState`
- The form uses controlled inputs (also state)
- When you submit the form, a new project is added to the list
- Search filters the list dynamically
