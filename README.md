# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


Cooee Signup Flow

This project is a technical assessment that recreates the multi-step signup and number purchase flow from callcooee.com using React. The application is a single-page, front-end experience built to simulate the user onboarding process.

Architecture Overview
This is a single-file React application designed with a component-based architecture within App.jsx.

State Management: React Hooks, specifically useState and useEffect, are used extensively to manage all application state, including the current step in the signup flow, user selections (country, number, plan), form inputs, and UI messages.

Business Logic: The core logic is contained within App.jsx. It handles the progression between steps, validates form inputs in real-time, and manages the simulation of API calls for number refresh and payment processing using setTimeout.

Data Layer: A real backend is not used. All data, including lists of countries, phone numbers, and subscription plans, is stored as mock JSON objects directly within the application.

Styling & Animation: The UI is styled using Tailwind CSS for a clean, modern, and mobile-responsive design. Animations for transitions between steps are handled by the @react-spring/web library.

Assumptions Made
No Backend: This application uses client-side state and mock data to simulate a real-world flow. There are no API calls to a server.

Simulated API: Payment and number refresh processes are simulated using setTimeout to introduce artificial loading states and a chance of success/failure.

Flexible Phone Number Format: The phone number validation only checks for numeric characters, allowing for varying lengths from different countries.

No User Accounts: User registration is a mock process. The entered user data is not persisted or sent to a database.

Real-time Validation Feedback: The form provides immediate validation feedback on every input change, which is a key usability feature.

Setup Instructions
To get the project running locally, follow these steps.

Clone the Repository

git clone [your-repository-url]
cd [your-project-directory]

Install Dependencies

Make sure you have Node.js and npm installed. Then, install the project dependencies.

npm install

Run the Application

Start the development server. The application will be available at http://localhost:3000.

npm start

