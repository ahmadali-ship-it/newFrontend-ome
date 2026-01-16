# Employee Management System - Frontend

Before you begin, ensure you have the following installed on your machine:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** (for cloning the repository)

To verify your installation:

```bash
node --version
npm --version
git --version
```

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd frontend
```

### 2. Install Dependencies

Install all required packages using npm:

```bash
npm install
```

This will install all dependencies listed in `package.json`, including:
- React 19.2.0
- React Router DOM 7.12.0
- Axios 1.13.2
- Tailwind CSS 4.1.18
- Radix UI components
- And other dependencies


### Backend API Configuration

The application is configured to connect to a backend API running on `http://localhost:3000`.

If your backend runs on a different URL or port, you'll need to update the `baseURL` in the following files:

- `src/pages/login.jsx` (line 10)
- `src/pages/AdminDash.jsx` (line 13)
- `src/pages/EmployeeDash.jsx` (line 13)
- `src/pages/MyProfile.jsx` (line 18)
- `src/pages/EmployeesDirectoryPage.jsx` (line 8)
- `src/components/NewEmplyee.jsx` (line 16)
- `src/components/EditEmployeeForm.jsx` (line 13)
- `src/components/common/Table.jsx` (line 36)

Look for:
```javascript
const api = axios.create({
  baseURL: "http://localhost:3000",
})
```

Change `http://localhost:3000` to your backend URL.

### Ensure Backend is Running

**Important**: Make sure your backend server is running on `http://localhost:3000` before starting the frontend. The application requires the backend API to be available for authentication and data fetching.

## 🚀 Running the Application

### Development Mode

Start the development server:

```bash
npm run dev
```

The application will start on `http://localhost:5173` (or the next available port).

Open your browser and navigate to:
```
http://localhost:5173
```



## 📝 Available Scripts

  Command | Description 
 `npm run dev` | Start development server 



