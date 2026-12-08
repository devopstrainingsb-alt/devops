# Northstar DevOps showcase

A small, responsive slide-style website for presenting freelance DevOps and cloud support services. It uses Node.js built-ins only, so there are no packages to install.

## Run locally

Install Node.js 20 or newer, then run:

```powershell
npm start
```

jsjnsjfnsjnjfnfjfdsnjsnfs

Open [http://localhost:3000](http://localhost:3000). The server uses the `PORT` environment variable when provided, as required by Azure App Service.

## Customize before publishing

- Replace `Northstar DevOps` and the sample service copy in `public/index.html`.
- Change `hello@example.com` in `public/index.html` to your contact email.
- Adjust the colors and typography in `public/styles.css`.

The sample has four manually navigated slides, including a detailed Git and GitHub notes slide with commands, a contact section, and mobile-friendly styling. The contact link opens the visitor's email app; it does not submit to a backend.

## Deploy to Azure App Service

1. Sign in to Azure CLI and choose the subscription to use:

   ```powershell
   az login
   az account set --subscription "<subscription-name-or-id>"
   ```

2. From this project directory, create and deploy the app. Replace the app name with a globally unique name:

   ```powershell
   az webapp up --name "<globally-unique-app-name>" --runtime "NODE:20-lts" --sku B1 --location "<azure-region>"
   ```

   For example, use `eastus` as the region if that is where you want the app hosted.

3. Open the URL printed by the command (usually `https://<globally-unique-app-name>.azurewebsites.net`).

The start command is `npm start`, defined in `package.json`. To deploy later changes, run the same `az webapp up` command again from this directory. Azure App Service bills for the selected plan; check the current Azure pricing and your subscription before creating resources.
doing for 1st jsbjsb


adding some changesjksjfjfbj jfjnjsmfjm fs
