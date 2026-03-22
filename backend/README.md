# Portfolio Analytics & Contact Backend

A Node.js/Express backend to handle contact form submissions and basic visitor analytics for the developer portfolio.

## 🚀 Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment**:
   Create a `.env` file (optional, defaults provided):
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/portfolio
   ```

3. **Run server**:
   ```bash
   node server.js
   # Or use nodemon for dev
   npx nodemon server.js
   ```

## 🛠 Features
- **Contact API**: Securely saves messages to MongoDB.
- **Visitor Tracking**: Logs page views and user agents silently.
- **Stats API**: Simple overview of engagement metrics.

## 📂 Models
- `Contact`: Name, Email, Message, Date.
- `Visitor`: IP, Path, UserAgent, Timestamp.
