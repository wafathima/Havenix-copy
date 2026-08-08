// const express = require("express");
// const dotenv = require("dotenv");
// const connectDB = require("./config/db");
// const cors = require("cors");
// const fs = require('fs');
// const path = require('path');
// const http = require('http'); 
// const { initializeSocket } = require('./socket'); 
// const propertyRoutes = require("./routes/user/propertyRoutes");
// const enquiryRoutes = require("./routes/user/enquiryRoutes");
// const chatRoutes = require("./routes/user/chatRoutes"); 
// const reviewRoutes = require("./routes/user/reviewRoutes");
// const projectRoutes = require('./routes/builder/projectRoutes');
// const expenseRoutes = require('./routes/builder/expenseRoutes');
// const trackingRoutes = require('./routes/builder/TrackingRoutes');
// const notificationRoutes = require("./routes/user/notificationRoutes");
// const builderPropertyRoutes = require("./routes/builder/propertyRoutes");
// const sellerPropertyPurchaseRoutes = require("./routes/seller/propertyPurchaseRoutes");

// dotenv.config();
// connectDB();

// const app = express();
// const server = http.createServer(app);
// const io = initializeSocket(server);

// app.use(cors({
//   origin: "http://localhost:4000",
//   credentials: true,
//   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS','PATCH'],
//   allowedHeaders: ['Content-Type', 'Authorization']
// }));

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// const uploadDir = path.join(__dirname, 'uploads/profile');
// if (!fs.existsSync(uploadDir)) {
//   fs.mkdirSync(uploadDir, { recursive: true });
// }

// const projectsUploadDir = path.join(__dirname, 'uploads/projects');
// if (!fs.existsSync(projectsUploadDir)) {
//   fs.mkdirSync(projectsUploadDir, { recursive: true });
// }

// const expenseUploadDir = path.join(__dirname, 'uploads/expenses');
// if (!fs.existsSync(expenseUploadDir)) {
//   fs.mkdirSync(expenseUploadDir, { recursive: true });
//   console.log('✅ Expense receipts upload directory created');
// }

// app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// app.use("/api/user", require("./routes/user/authRoutes"));
// app.use("/api/admin", require("./routes/admin/adminAuthRoutes"));
// app.use("/api/properties", propertyRoutes);
// app.use("/api/enquiries", enquiryRoutes);
// app.use("/api/chats", chatRoutes);
// app.use("/api/seller/properties", require("./routes/seller/propertyRoutes"));
// app.use("/api/users", require("./routes/user/userRoutes"));
// app.use("/api/reviews", reviewRoutes);
// app.use("/api/auth", require("./routes/user/authRoutes"));
// app.use("/api/admin", require("./routes/admin/adminRoutes"));
// app.use("/api/notifications", notificationRoutes);
// app.use("/api/enquiries", require("./routes/user/enquiryRoutes"));
// app.use("/api/builder/properties", builderPropertyRoutes);
// app.use("/api/seller/properties/purchased", sellerPropertyPurchaseRoutes);
// app.use("/api/purchase-requests", require("./routes/seller/propertyPurchaseRoutes"));
// app.use("/api/purchase-requests", require("./routes/seller/purchaseRequestRoutes"));
// app.use("/api/seller/builder", require("./routes/seller/builderRoutes"));


// app.use("/api/builder/expenses", expenseRoutes);
// app.use("/api/builder/tracking", trackingRoutes);

// app.use("/api/builder", projectRoutes);

// app.get("/", (req, res) => {
//   res.send("Havenix API is running...");
// });

// const PORT = process.env.PORT || 5050;
// server.listen(PORT, () => {
// });

//server
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");
const fs = require('fs');
const path = require('path');
const http = require('http'); 
const { initializeSocket } = require('./socket'); 
const propertyRoutes = require("./routes/user/propertyRoutes");
const enquiryRoutes = require("./routes/user/enquiryRoutes");
const chatRoutes = require("./routes/user/chatRoutes"); 
const reviewRoutes = require("./routes/user/reviewRoutes");
const projectRoutes = require('./routes/builder/projectRoutes');
const expenseRoutes = require('./routes/builder/expenseRoutes');
const trackingRoutes = require('./routes/builder/TrackingRoutes');
const notificationRoutes = require("./routes/user/notificationRoutes");
const builderPropertyRoutes = require("./routes/builder/propertyRoutes");
const sellerPropertyPurchaseRoutes = require("./routes/seller/propertyPurchaseRoutes");

dotenv.config();
connectDB();

const app = express();
const server = http.createServer(app);
const io = initializeSocket(server);

// ✅ CORS configuration
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : "http://localhost:4000",
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS','PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Create upload directories
const uploadDir = path.join(__dirname, 'uploads/profile');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const projectsUploadDir = path.join(__dirname, 'uploads/projects');
if (!fs.existsSync(projectsUploadDir)) {
  fs.mkdirSync(projectsUploadDir, { recursive: true });
}

const expenseUploadDir = path.join(__dirname, 'uploads/expenses');
if (!fs.existsSync(expenseUploadDir)) {
  fs.mkdirSync(expenseUploadDir, { recursive: true });
  console.log('✅ Expense receipts upload directory created');
}

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ✅ HEALTH CHECK ENDPOINT - ADD THIS
app.get('/health', (req, res) => {
  const mongoose = require('mongoose');
  const dbStatus = mongoose.connection.readyState;
  
  let status = 'OK';
  let dbConnected = 'disconnected';
  
  if (dbStatus === 1) {
    dbConnected = 'connected';
  } else if (dbStatus === 2) {
    dbConnected = 'connecting';
  } else if (dbStatus === 3) {
    dbConnected = 'disconnecting';
  }
  
  res.status(200).json({
    status: status,
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    mongodb: dbConnected,
    environment: process.env.NODE_ENV || 'development'
  });
});

// ✅ Routes
app.use("/api/user", require("./routes/user/authRoutes"));
app.use("/api/admin", require("./routes/admin/adminAuthRoutes"));
app.use("/api/properties", propertyRoutes);
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/chats", chatRoutes);
app.use("/api/seller/properties", require("./routes/seller/propertyRoutes"));
app.use("/api/users", require("./routes/user/userRoutes"));
app.use("/api/reviews", reviewRoutes);
app.use("/api/auth", require("./routes/user/authRoutes"));
app.use("/api/admin", require("./routes/admin/adminRoutes"));
app.use("/api/notifications", notificationRoutes);
app.use("/api/enquiries", require("./routes/user/enquiryRoutes"));
app.use("/api/builder/properties", builderPropertyRoutes);
app.use("/api/seller/properties/purchased", sellerPropertyPurchaseRoutes);
app.use("/api/purchase-requests", require("./routes/seller/propertyPurchaseRoutes"));
app.use("/api/purchase-requests", require("./routes/seller/purchaseRequestRoutes"));
app.use("/api/seller/builder", require("./routes/seller/builderRoutes"));
app.use("/api/builder/expenses", expenseRoutes);
app.use("/api/builder/tracking", trackingRoutes);
app.use("/api/builder", projectRoutes);

// ✅ Root endpoint
app.get("/", (req, res) => {
  res.send("Havenix API is running...");

});

// ✅ 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    message: 'Route not found',
    path: req.originalUrl
  });
});

// ✅ Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({ 
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

const PORT = process.env.PORT || 5050;

// ✅ Server startup with proper logging
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`✅ Health check: http://localhost:${PORT}/health`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});

// ✅ Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});