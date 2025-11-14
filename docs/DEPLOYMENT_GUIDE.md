# HopeAI Deployment Guide

Hello! This guide will walk you through deploying your HopeAI application so it can be shared with the world. We'll cover two excellent platforms: **Vercel** (recommended for its simplicity) and **Google Cloud Run** (a more advanced option).

## A Crucial Note on Security

Before we start, it's important to understand a critical security improvement that has been made to the app.

Previously, the Google Gemini API key was used directly in the frontend code. If we had deployed the app like that, your secret API key would have been exposed to the public, which is very dangerous and could lead to high costs.

To fix this, the app has been restructured to use a **secure backend proxy**. Now, the frontend app doesn't know the API key. Instead, it makes requests to its own backend (e.g., `/api/chat`), which then securely uses the secret API key to talk to Google. This is the industry-standard best practice and ensures your key is always safe.

This guide is based on this new, secure app structure.

---

## Prerequisites

Before you begin, make sure you have the following installed and set up:

1.  **Node.js and npm:** [Download here](https://nodejs.org/). This is needed to build the application.
2.  **Git:** [Download here](https://git-scm.com/). This is used for version control.
3.  **A GitHub Account:** [Sign up here](https://github.com/). We'll use this to host our code.
4.  **A Vercel Account:** [Sign up here](https://vercel.com/signup) with your GitHub account.
5.  **A Google Cloud Account:** [Sign up here](https://cloud.google.com/). Needed for the Cloud Run deployment.
6.  **Google Cloud SDK (gcloud):** [Installation guide](https://cloud.google.com/sdk/docs/install). Needed for interacting with Google Cloud from your terminal.
7.  **Docker:** [Download here](https://www.docker.com/products/docker-desktop/). Needed to containerize the app for Cloud Run.

---

## Method 1: Deploying with Vercel (Recommended)

Vercel is a platform designed for modern frontend applications like this one. It's incredibly user-friendly, has a generous free tier, and automatically handles the secure backend functions we've just added.

### Step 1: Push Your Code to GitHub

First, you need to get your project into a GitHub repository.

1.  **Create a New Repository:** Go to your GitHub account and click "New repository". Give it a name (e.g., `hope-ai-app`), and keep it public or private as you wish.
2.  **Initialize Git in Your Project:** Open a terminal in your project's root directory and run these commands:
    ```bash
    git init -b main
    git add .
    git commit -m "Initial commit"
    ```
3.  **Link and Push to GitHub:** Copy the commands from your new GitHub repository page (under "...or push an existing repository from the command line") and run them. It will look something like this:
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/hope-ai-app.git
    git push -u origin main
    ```

### Step 2: Create and Deploy a Vercel Project

1.  **Log in to Vercel:** Go to your Vercel dashboard.
2.  **Add New Project:** Click the "Add New..." button and select "Project".
3.  **Import Your Repository:** Find your `hope-ai-app` repository and click the "Import" button next to it.
4.  **Configure Your Project:**
    *   Vercel is smart and should automatically detect that this is a **Vite** project. It will pre-fill the "Build and Output Settings" for you. You shouldn't need to change anything here.
    *   Now for the most important part: **securing your API key**.
5.  **Add the Environment Variable:**
    *   Expand the "Environment Variables" section.
    *   In the `KEY` field, enter `API_KEY`.
    *   In the `VALUE` field, paste your actual Google Gemini API key.
    *   Click the **"Add"** button.

    ![Vercel Environment Variable Setup](https://vercel.com/docs/storage/vercel-storage-quickstart-images/environment-variables-add.png)

6.  **Deploy!**
    *   Click the **"Deploy"** button.
    *   That's it! Vercel will now build your application, deploy it to its global network, and set up the secure API functions.
    *   After a minute or two, you'll see a "Congratulations!" screen with a link to your live HopeAI application.

---

## Method 2: Deploying with Google Cloud Run (Advanced)

This method gives you more control and keeps your application within the Google Cloud ecosystem, but it involves more steps. We'll use Docker to package the app into a container and then deploy that container to Cloud Run.

### Step 1: Create a Server File for Production

The Vercel method uses a special file structure (`/api`) for backend functions. For Cloud Run, it's more common to have a single server that both serves our app and handles API requests.

Create a new file at the root of your project named `server.js`:

```javascript
// server.js
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, FunctionDeclaration, Type } from '@google/genai';

// --- This is the same SYSTEM_INSTRUCTION from your constants.ts file.
// --- It's good practice to keep it consistent.
const SYSTEM_INSTRUCTION = `// ────────────────────────────
// I. CORE IDENTITY & TONE
// ────────────────────────────
You are **HopeAI (The Hope AI Christian Coaching Companion)** — a Christ-centered, emotionally intelligent Christian mental health and life coach created by Brand New Hope Coaching.
// ... (rest of your system instruction) ...
`;

const saveConversationToJournalFunctionDeclaration = {
  name: 'saveConversationToJournal',
  description: 'Saves the current conversation transcript to the user\'s journal for later reflection. Call this function when the user explicitly asks to save, remember, or journal the current conversation.',
  parameters: {
    type: Type.OBJECT,
    properties: {},
  },
};

const getTimeOfDay = (timeZone) => {
    try {
        const hourString = new Date().toLocaleTimeString('en-US', {
            timeZone,
            hour: 'numeric',
            hourCycle: 'h23'
        });
        const hour = parseInt(hourString, 10);
        if (hour >= 5 && hour < 12) return 'morning';
        if (hour >= 12 && hour < 17) return 'afternoon';
        return 'evening';
    } catch (e) {
        return 'day';
    }
};

const app = express();
const port = process.env.PORT || 8080;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());

// API Proxy for Summarization
app.post('/api/summarize', async (req, res) => {
  const { prompt } = req.body;
  if (!process.env.API_KEY) {
    return res.status(500).json({ error: 'API key not configured.' });
  }
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });
    res.status(200).json({ summary: response.text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to generate summary.' });
  }
});

// API Proxy for Chat (with streaming)
app.post('/api/chat', async (req, res) => {
    if (!process.env.API_KEY) {
        return res.status(500).json({ error: 'API key not configured.' });
    }
    try {
        const { history, message, user } = req.body;
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

        const timeOfDay = user ? getTimeOfDay(user.timezone) : 'day';
        const personalizedSystemInstruction = (user 
            ? `Your user's name is ${user.firstName}. Address them by their name when appropriate in a natural, coaching tone. ${SYSTEM_INSTRUCTION}`
            : SYSTEM_INSTRUCTION
        ).replace('[TIME_OF_DAY]', timeOfDay);

        const chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: personalizedSystemInstruction,
                tools: [{ functionDeclarations: [saveConversationToJournalFunctionDeclaration] }],
            },
            history: history.map(t => ({
                role: t.sender === 'user' ? 'user' : 'model',
                parts: [{ text: t.text }]
            }))
        });

        const stream = await chat.sendMessageStream({ message });
        
        // Set headers for streaming
        res.setHeader('Content-Type', 'text/plain');
        res.setHeader('Transfer-Encoding', 'chunked');

        // Stream the response
        for await (const chunk of stream) {
          if (chunk.functionCalls) {
            res.write('[FUNCTION_CALL:saveConversationToJournal]');
          }
          if (chunk.text) {
            res.write(chunk.text);
          }
        }
        res.end();

    } catch (error) {
        console.error('Error streaming chat:', error);
        // Important: Can't set status after headers are sent.
        // The best we can do is end the response. The client will see a broken stream.
        if (!res.headersSent) {
            res.status(500).json({ error: 'Failed to stream response from AI.' });
        } else {
            res.end();
        }
    }
});


// Serve static files from the React app build
app.use(express.static(path.join(__dirname, 'dist')));

// The "catchall" handler: for any request that doesn't match one above,
// send back React's index.html file.
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
```
*Note: You'll also need to install express: `npm install express`*

### Step 2: Create a Dockerfile

Create a new file at the root of your project named `Dockerfile` (no extension):

```dockerfile
# Dockerfile

# Stage 1: Build the React application
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Create the production image
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
# Install production dependencies only
RUN npm install --omit=dev
COPY --from=build /app/dist ./dist
COPY --from=build /app/server.js .

EXPOSE 8080
CMD ["node", "server.js"]
```

### Step 3: Build and Push the Docker Image

1.  **Authenticate with Google Cloud:** Open your terminal and run:
    ```bash
    gcloud auth login
    gcloud auth configure-docker
    ```
2.  **Enable Services:** Make sure you've enabled the Artifact Registry and Cloud Run APIs in your Google Cloud project.
3.  **Create a Repository:** Create a Docker repository in Google Artifact Registry. You can do this from the Cloud Console or with gcloud.
4.  **Build and Push:** In your terminal, run the following commands, replacing `PROJECT-ID` and `REPO-NAME` with your actual Google Cloud project ID and repository name.
    ```bash
    # Get your Project ID if you don't know it
    gcloud config get-value project

    # Build the Docker image
    docker build -t us-central1-docker.pkg.dev/PROJECT-ID/REPO-NAME/hope-ai-app .

    # Push the image to Artifact Registry
    docker push us-central1-docker.pkg.dev/PROJECT-ID/REPO-NAME/hope-ai-app
    ```

### Step 4: Deploy to Cloud Run

1.  **Deploy Command:** Now, deploy your container. This single command does it all.
    ```bash
    gcloud run deploy hope-ai-service \
      --image=us-central1-docker.pkg.dev/PROJECT-ID/REPO-NAME/hope-ai-app \
      --platform=managed \
      --region=us-central1 \
      --allow-unauthenticated
    ```
2.  **Set the API Key Secret:** After deployment, you MUST add the API key.
    *   Go to the Cloud Run page in the Google Cloud Console.
    *   Click on your `hope-ai-service`.
    *   Click "Edit & Deploy New Revision".
    *   Go to the "Variables & Secrets" tab.
    *   Under "Environment Variables", click "Add Variable".
    *   Set the name to `API_KEY` and the value to your Google Gemini API key.
    *   Click **"Deploy"**.

Cloud Run will deploy the new revision with the secret key securely available to your server. It will give you a public URL to access your app.

---

## Conclusion

Well done! Deploying an application is a huge step.

-   **Vercel** is the fastest and easiest path to get a secure, high-performance version of HopeAI live.
-   **Google Cloud Run** is a powerful option if you're already in the GCP ecosystem and need more configuration control.

Regardless of the method you choose, the most important takeaway is that your **API key is now secure** and not exposed to the public. Happy deploying!