# Christ University – Next-Gen Admission Portal

A highly interactive and fully responsive Fullstack admission landing page built for Christ University.

This project transforms a traditional webpage into an immersive experience utilizing HTML, CSS, JavaScript, and `Three.js` (WebGL) for real-time 3D particle animations. The UI includes custom staggered scroll-reveals, automated metric counters, and "magnetic" hover buttons that react to the user’s cursor for a premium, tactile feel.

The portal connects to a custom **Node.js & Express** backend to capture student inquiries. It utilizes **NeDB**—a completely JavaScript-based database that mirrors the MongoDB API—to provide embedded data storage. This guarantees zero configuration errors and instant lead-generation logging. Finally, the strategic "Apply Now" buttons seamlessly bridge the demonstration site directly to the official Christ University application portal.

## Project Structure
- `index.html`: The fully integrated Frontend with 3D interactions, functional buttons, and dynamic Inquiry Form.
- `server.js`: The Express.js backend API.
- `leads.db`: The embedded NeDB database (100% JS MongoDB API clone) for zero-setup robustness.

## Running Locally

1. **Install Node.js**: Ensure Node is installed on your machine.
2. **Install Dependencies**: Open a terminal in this folder (`christ-uni-app`) and run:
   ```bash
   npm install
   ```
3. **Start the Backend**:
   ```bash
   node server.js
   ```
   > The backend runs on `http://localhost:5000` and automatically builds/connects to the local database file `leads.db`.

4. **Open the Frontend**: 
   Simply double click the `project1.html` file in your `Downloads` folder to open it in any browser! Fill out the "Request Information" form and test the success message.

## How to Deploy Online (Free and Zero-Cost)

You can easily deploy both the frontend and backend online to share with the world.

### Deploying the Backend (Render)
1. Push this `christ-uni-app` folder to a GitHub repository.
2. Go to **[Render.com](https://render.com)** and sign up.
3. Click "New Web Service" and link your GitHub repo.
4. Set the Build Command to `npm install` and Start Command to `node server.js`.
5. Click **Deploy**. Render will give you a live URL (e.g., `https://christ-backend.onrender.com`).

### Deploying the Frontend (Vercel or Netlify)
1. In `project1.html`, locate the `fetch('http://localhost:5000/api/leads')` function inside the script near the bottom.
2. Change the `localhost` URL to the live Render URL you got in the step above.
3. Go to **[Vercel.com](https://vercel.com)** or **Netlify**.
4. Drag and drop your `project1.html` file into the "Drag & Drop Deploy" zone.
5. You instantly get a live, working URL!
