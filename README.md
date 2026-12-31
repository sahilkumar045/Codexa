# Codexa – Interactive Coding Platform

Codexa is a web-based coding practice platform that provides developers with an environment to solve programming challenges, test their solutions, and monitor their coding activity.

## What You Can Do

- **Create an Account:** Register and securely log in using JWT-based authentication.
- **Explore Challenges:** Access programming problems across different difficulty levels.
- **Write Code:** Use the Monaco Editor to write JavaScript solutions.
- **Execute Solutions:** Run code against sample test cases.
- **Test Custom Inputs:** Experiment with your own inputs.
- **Submit Solutions:** Evaluate submissions and view their results.
- **Track Progress:** Review previous submissions and coding activity.
- **View Your Profile:** Monitor personal coding statistics.
- **Check the Leaderboard:** Compare performance with other platform users.

## Built With

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, CSS |
| Code Editor | Monaco Editor |
| Routing | React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |

## Getting Started

### Requirements
- Node.js and npm
- MongoDB

### Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
cd Codexa
```

Install dependencies in the project directories:

```bash
cd backend
npm install
```

In another terminal:

```bash
cd frontend
npm install
```

### Environment Configuration

Create the required `.env` file using the environment variable names expected by the backend.

Example:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/codexa
JWT_SECRET=your_jwt_secret
```

Use your actual project configuration and never upload private credentials.

### Run the Application

Start the backend and frontend using the development scripts defined in their respective `package.json` files.

## Platform Sections

- Authentication
- Coding Challenges
- JavaScript Editor
- Code Execution
- Submission Tracking
- User Profiles
- Activity Calendar
- Leaderboard

## Future Scope

- Coding contests
- Advanced problem categorization
- More detailed performance insights
- Additional programming language support

## Objective

Codexa aims to make coding practice more organized and accessible by bringing problem-solving, code execution, and progress tracking together in one platform.

**Codexa – Learn. Practice. Improve.**
