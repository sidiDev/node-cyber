const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 8000;

// Middleware to parse JSON bodies
app.use(express.json());

// Enable CORS for all origins
app.use(cors());

// Mock users data
const mockUsers = [
  {
    id: 1,
    name: "Elena Rodriguez",
    profilePicture: "https://randomuser.me/api/portraits/women/44.jpg",
    job: "Senior Software Engineer",
    description: "Full-stack developer with 8 years of experience in building scalable web applications. Passionate about clean code and mentoring junior developers."
  },
  {
    id: 2,
    name: "Marcus Chen",
    profilePicture: "https://randomuser.me/api/portraits/men/32.jpg",
    job: "UX Designer",
    description: "Creative designer focused on crafting intuitive user experiences. Specializes in mobile-first design and accessibility standards."
  },
  {
    id: 3,
    name: "Amara Johnson",
    profilePicture: "https://randomuser.me/api/portraits/women/68.jpg",
    job: "Data Scientist",
    description: "Machine learning enthusiast with expertise in predictive analytics and natural language processing. PhD in Computer Science from MIT."
  },
  {
    id: 4,
    name: "Nikolai Petrov",
    profilePicture: "https://randomuser.me/api/portraits/men/75.jpg",
    job: "DevOps Engineer",
    description: "Infrastructure specialist who loves automating everything. Certified in AWS and Kubernetes with a passion for CI/CD pipelines."
  },
  {
    id: 5,
    name: "Yuki Tanaka",
    profilePicture: "https://randomuser.me/api/portraits/women/26.jpg",
    job: "Product Manager",
    description: "Strategic thinker bridging the gap between technology and business. 5+ years leading cross-functional teams to deliver impactful products."
  }
];

// POST route for /users
app.get('/users', (req, res) => {
  res.json({
    success: true,
    count: mockUsers.length,
    data: mockUsers
  });
});

// Health check route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Users API. Use POST /users to get mock users.' });
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 POST /users - Get mock users data`);
});
