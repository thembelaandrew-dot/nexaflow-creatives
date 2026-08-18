# Nexaflow Creative Studio

AI-powered content creation for modern businesses. Built with React, Tailwind CSS, and the Gemini AI API.

## Local Development

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment:**
   Create a `.env` file in the root directory and add your Google Gemini API key:
   ```env
   GEMINI_API_KEY="your_api_key_here"
   ```

3. **Run the Development Server:**
   ```bash
   npm run dev
   ```
   *Note: The app runs via a custom Express server (`server.ts`) to keep your Gemini API keys secure.*

## Deployment 

### Deploying to Netlify (Recommended)

This project is pre-configured to be deployed immediately to Netlify via GitHub. Because this app uses a secure backend for the AI features, it utilizes **Netlify Functions** under the hood.

1. Push this code to a GitHub repository.
2. Log into [Netlify](https://www.netlify.com/) and click **Add new site** -> **Import an existing project**.
3. Connect your GitHub account and select your repository.
4. Netlify will automatically detect the settings from the `netlify.toml` file.
5. **Crucial Step:** Before deploying, click **Site Settings** -> **Environment Variables** in Netlify and add:
   - Key: `GEMINI_API_KEY`
   - Value: `[Your Google Gemini API Key]`
6. Deploy the site!

### Deploying to Render / Railway / Heroku

If you prefer deploying a standard Node.js Express server instead of serverless functions:

1. Push to GitHub.
2. Connect your repository to your hosting provider.
3. Set the build command to `npm install && npm run build`.
4. Set the start command to `npm start`.
5. Add your `GEMINI_API_KEY` as an environment variable in the dashboard.
