# Qurrat Ayn Association API

This is a Node.js Express backend for the Qurrat Ayn Association website, built with TypeScript.

## Prerequisites

Before you can install and run this application on a server, you'll need to make sure the following are installed:
- [Node.js](https://nodejs.org/) (version 18 or higher recommended)
- `npm` (comes with Node.js)

For production, it is highly recommended to use a process manager like [PM2](https://pm2.keymetrics.io/) to keep the server running continuously.

## Installation on a Server

### 1. Clone or Upload the Code
Upload this backend folder to your server, or clone the repository and navigate to the backend directory:
```bash
git clone <your-repository-url>
cd qurratayn/backend
```

### 2. Install Dependencies
Install all required Node modules:
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory of the backend (if it doesn't already exist). We can copy the sample configuration or create one manually:

```bash
touch .env
```

Open the `.env` file using a text editor (e.g., `nano .env` or `vim .env`) and add the following variables:
```env
# Application Port
PORT=5001

# Allowed Origins for CORS (Frontend Address)
ALLOWED_ORIGINS=http://localhost:3000,https://qurratayn.org,https://www.qurratayn.org

# JWT Secret Key for authentication (Change this to a strong, random string in production!)
JWT_SECRET=

# Default Admin Credentials
ADMIN_USERNAME=admin
ADMIN_PASSWORD=
```

### 4. Build the Project
Since this project is written in TypeScript, you need to compile it to regular plain JavaScript. Run the build command:
```bash
npm run build
```
This will create a `dist/` containing the compiled `.js` files.

### 5. Running the Application (Production)

To run the app in production so that it stays alive even if the server restarts or crashes, use **PM2**:

**Install PM2 globally:**
```bash
npm install pm2 -g
```

**Start the application with PM2:**
```bash
pm2 start dist/index.js --name "qurrat-ayn-api"
```

**Save the PM2 process list to load on server startup:**
```bash
pm2 save
pm2 startup
```
*(Note: `pm2 startup` will output a command that you need to run to configure the startup script).*

### 6. Set Up Nginx Reverse Proxy (Optional but Recommended)
Usually, Node.js applications run on a specific port (like `5001`). To expose this over standard HTTP/HTTPS (port 80 or 443), you should use a reverse proxy like Nginx or Apache. Make sure to point API traffic to `http://localhost:5001`.

An `nginx.conf` file has been provided in this directory. When you are on your Ubuntu server, you can copy the contents of this `.conf` file into `/etc/nginx/sites-available/`.

For example, replace `api.yourdomain.com` with `api.qurratayn.org` in the file. After saving it on the server, link it to `sites-enabled` and reload Nginx:

```bash
sudo cp nginx.conf /etc/nginx/sites-available/backend.conf
# Edit the server_name in the copied file: sudo nano /etc/nginx/sites-available/backend.conf
sudo ln -s /etc/nginx/sites-available/backend.conf /etc/nginx/sites-enabled/
sudo systemctl reload nginx
```

## Local Development
If you just want to run the application locally for development or testing:
```bash
npm install
npm run dev
```
The server will start with `nodemon`, automatically restarting if you make changes to the code.

## Scripts Available
- `npm run dev`: Starts the application in development mode with `nodemon` and `ts-node`.
- `npm run build`: Compiles TypeScript files to the `dist` directory.
- `npm start`: Runs the compiled build from the `dist` folder.
