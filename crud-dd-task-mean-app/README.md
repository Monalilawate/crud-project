# CRUD MEAN Stack Application

## Project Setup

### Prerequisites
- Docker & Docker Compose installed
- Ubuntu VM (AWS, Azure, etc.)
- Node.js & NPM installed (for local dev)

### Running Locally
1. Clone the repo:
```bash
git clone https://github.com/<your-username>/crude-app.git
cd crude-app
```

2. Build & run containers:
```bash
docker-compose up -d --build
```

3. Access app:
- Frontend: http://<VM_PUBLIC_IP>
- Backend API: http://<VM_PUBLIC_IP>/api

### CI/CD Pipeline
- GitHub Actions builds images on push to main branch  
- Pushes images to Docker Hub  
- Deploys to VM automatically via SSH + Docker Compose
