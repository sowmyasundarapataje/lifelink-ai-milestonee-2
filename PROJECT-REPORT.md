# MILESTONE 2 PROJECT REPORT
## LifeLink AI – AI-Powered Blood Donation & Emergency Donor Finder

### 1. Introduction
LifeLink AI is a responsive web application designed to support blood donation coordination. During emergencies, families and hospitals may need to identify potential blood donors quickly. The application provides a central interface for donor registration, donor searching and emergency blood request management. It also includes an AI-assisted feature that summarizes available donor records to support coordination.

### 2. Problem Statement
Finding a potential blood donor with the required listed blood group and nearby location can be difficult and time-consuming. Donor information may be scattered across personal contacts and informal groups. LifeLink AI aims to organize donor profiles and emergency requests in a single web application.

### 3. Objectives
- Allow donors to register their name, blood group, contact number, city and availability.
- Search donor profiles by name, blood group and city.
- Create emergency blood requests with hospital, city, units and urgency.
- Update donor availability and request status.
- Use AI to summarize available donor records and provide coordination suggestions.
- Build a responsive interface using Next.js, React and Tailwind CSS.

### 4. Target Users
The intended users are volunteer donors, people coordinating donation requests, and community organizers. The prototype is for educational demonstration only and is not a replacement for hospitals, blood banks or emergency services.

### 5. Technology Stack
- Next.js App Router for application structure and API routing.
- React functional components and JSX for the user interface.
- Tailwind CSS and responsive CSS for styling.
- React Hooks (`useState`, `useEffect`, `useMemo`) for state and effects.
- React Context API for sharing donor and request data.
- Fetch API for communicating with the AI endpoint.
- Google Gemini API for AI-generated donor-record summaries.
- Browser localStorage for persistence in the demonstration.

### 6. Modules
**6.1 Dashboard:** Displays total donors, available donors, open requests and completed requests.

**6.2 Donor Registration:** Collects donor details through a controlled form and validates required fields.

**6.3 Donor Search:** Filters donor profiles by name, city and blood group. Donor availability can be updated and records can be deleted.

**6.4 Emergency Request:** Collects patient/request label, blood group, units, urgency, hospital and city.

**6.5 Request Management:** Displays requests and supports marking a request completed or deleting it.

**6.6 AI-Assisted Matching:** Sends the request details and available donor records to a server-side API route. Gemini generates a concise summary. If no API key is configured, a basic transparent matching summary is shown.

### 7. AI Integration
The application uses a Next.js server route (`/api/match`) to call the Gemini API. The API key is stored in `.env.local` and is not exposed in browser code. The prompt asks the model to summarize donor records by listed blood group and city and to remind users that medical suitability must be confirmed by professionals. The AI feature does not determine transfusion compatibility or guarantee donor availability.

### 8. State Management
The Context API creates a shared state provider for donor and request arrays. Components access shared data through a custom `useLifeLink` hook. React state manages controlled form values, page selection, filters and loading messages. `useEffect` loads and saves demonstration data in localStorage.

### 9. CRUD Operations
- Create: register donors and create emergency requests.
- Read: display donor profiles, dashboard statistics and requests.
- Update: change donor availability and request status.
- Delete: remove donor profiles and requests.

### 10. Testing
Test the application by registering a donor, searching by blood group, filtering by city, changing availability, creating an emergency request, marking it completed and deleting a record. Test AI mode with and without a Gemini key. Test the interface on both desktop and mobile screen sizes.

### 11. Limitations and Future Scope
The current prototype stores data in browser localStorage and does not support secure multi-user synchronization. Future improvements can include a database, authentication, verified donor consent, hospital/blood-bank integration, secure role-based access, notifications and an audit trail. Any real deployment must follow applicable privacy and healthcare requirements.

### 12. Conclusion
LifeLink AI demonstrates how modern frontend technologies and AI integration can be combined to address a community problem. The application provides donor registration, search, emergency request management and AI-assisted summaries. It applies React components, Hooks, Context API, responsive design, API integration and CRUD operations as required by Milestone 2.

### 13. Demo and Safety Notice
All sample donor data is fictional. This project is an academic prototype and must not be used for real medical decisions. Hospitals and licensed blood banks must verify donor eligibility, testing, crossmatching and compatibility.
