# Deployment Guide for Azure Static Web Apps

This guide will walk you through deploying the Arena comparison app to Azure Static Web Apps.

## Prerequisites

- Azure account with active subscription
- GitHub account (for CI/CD)
- Git installed locally
- Azure CLI (optional, for command-line deployment)

## Method 1: Deploy via Azure Portal (Recommended)

### Step 1: Create GitHub Repository

1. Create a new repository on GitHub
2. Initialize git in your project folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

### Step 2: Create Azure Static Web App

1. Go to [Azure Portal](https://portal.azure.com)
2. Click "Create a resource"
3. Search for "Static Web Apps" and click "Create"
4. Fill in the details:
   - **Subscription**: Select your subscription
   - **Resource Group**: Create new or select existing
   - **Name**: `arena-comparison-app` (or your preferred name)
   - **Plan type**: Free (for development) or Standard (for production)
   - **Region**: Choose closest to your users
   - **Source**: GitHub
   - **GitHub account**: Sign in and authorize Azure
   - **Organization**: Your GitHub username/organization
   - **Repository**: Select your repository
   - **Branch**: `main`

5. Build Details:
   - **Build presets**: Custom
   - **App location**: `/`
   - **Api location**: (leave empty)
   - **Output location**: `dist`

6. Click "Review + Create", then "Create"

### Step 3: Wait for Deployment

Azure will automatically create a GitHub Actions workflow in your repository. The first deployment will start automatically.

You can monitor the deployment:
- In Azure Portal: Go to your Static Web App resource → Deployments
- In GitHub: Go to your repository → Actions tab

### Step 4: Configure Environment Variables

1. In Azure Portal, go to your Static Web App resource
2. Click "Configuration" in the left menu
3. Click "Application settings"
4. Add a new setting:
   - **Name**: `VITE_AZURE_FUNCTION_URL`
   - **Value**: Your Azure Function URL (e.g., `https://your-function-app.azurewebsites.net/api/submitComparison`)
5. Click "Save"

### Step 5: Update Comparison Data

After deployment, you can update the comparison data:

1. In Azure Portal, go to your Static Web App resource
2. Click "Storage" in the left menu
3. Navigate to the `dist` folder
4. Upload your updated `comparisons.json` file

Alternatively, update the file in your repository and push to trigger a new deployment.

## Method 2: Deploy via Azure CLI

### Step 1: Install Azure CLI and Static Web Apps CLI

```bash
# Install Azure CLI (if not already installed)
# Windows (PowerShell):
winget install Microsoft.AzureCLI

# Login to Azure
az login

# Install Static Web Apps CLI
npm install -g @azure/static-web-apps-cli
```

### Step 2: Create Static Web App

```bash
az staticwebapp create \
  --name arena-comparison-app \
  --resource-group <your-resource-group> \
  --location "East US 2" \
  --source https://github.com/<username>/<repo> \
  --branch main \
  --app-location "/" \
  --output-location "dist" \
  --token <github-personal-access-token>
```

### Step 3: Deploy

The GitHub Actions workflow will be created automatically and deployment will start.

## Setting Up Azure Function (Backend)

### Step 1: Create Azure Function App

1. In Azure Portal, click "Create a resource"
2. Search for "Function App" and click "Create"
3. Fill in the details:
   - **Resource Group**: Same as Static Web App
   - **Function App name**: `arena-comparison-api`
   - **Runtime stack**: Node.js
   - **Version**: 18 LTS (or latest)
   - **Region**: Same as Static Web App
4. Click "Review + Create", then "Create"

### Step 2: Deploy Function Code

1. Use the code from `azure-function-example/submitComparison.ts`
2. Deploy via:
   - **VS Code**: Install Azure Functions extension, right-click on function, "Deploy to Function App"
   - **Azure CLI**: `func azure functionapp publish arena-comparison-api`
   - **GitHub Actions**: Set up CI/CD workflow

### Step 3: Configure CORS

1. In Azure Portal, go to your Function App
2. Click "CORS" in the left menu
3. Add your Static Web App URL (e.g., `https://arena-comparison-app.azurestaticapps.net`)
4. Click "Save"

### Step 4: Get Function URL

1. Go to your Function App → Functions
2. Click on "submitComparison"
3. Click "Get Function URL"
4. Copy the URL
5. Add it to your Static Web App's environment variables (see Method 1, Step 4)

## Testing Your Deployment

1. Navigate to your Static Web App URL (found in Azure Portal → Overview)
2. Verify:
   - ✅ Page loads correctly
   - ✅ Comparison data is displayed
   - ✅ Iframes load (or show placeholder if URLs are invalid)
   - ✅ Voting buttons work
   - ✅ Explanation textarea appears after voting
   - ✅ Submit button sends data to Azure Function
   - ✅ Navigation between comparisons works

## Updating Comparison Data After Deployment

You have two options:

### Option 1: Update via Repository (Recommended)

1. Update `public/comparisons.json` in your repository
2. Commit and push:
   ```bash
   git add public/comparisons.json
   git commit -m "Update comparison data"
   git push
   ```
3. GitHub Actions will automatically rebuild and redeploy

### Option 2: Direct File Upload

1. Use Azure Storage Explorer or Azure Portal
2. Navigate to your Static Web App's storage
3. Upload the updated `comparisons.json` to the `dist` folder

**Note**: Option 1 is recommended as it keeps your repository in sync.

## Custom Domain (Optional)

1. In Azure Portal, go to your Static Web App
2. Click "Custom domains"
3. Click "Add"
4. Follow the instructions to add your domain
5. Azure will provide DNS records to add to your domain registrar

## Monitoring and Logs

### View Logs

1. Go to your Static Web App → Logs
2. View build logs, deployment logs, and application logs

### Application Insights (Optional)

1. Enable Application Insights in your Static Web App settings
2. Monitor performance, errors, and usage

## Troubleshooting

### Build Fails

- Check GitHub Actions logs in your repository
- Verify all dependencies are in `package.json`
- Ensure build command is correct: `npm run build`

### Environment Variables Not Working

- Ensure variable name starts with `VITE_`
- Restart your Static Web App after adding variables
- Trigger a new deployment

### CORS Errors

- Verify CORS settings in Azure Function App
- Add your Static Web App domain to allowed origins

### Iframes Not Loading

- Check if the URLs in `comparisons.json` are accessible
- Verify the sites allow iframe embedding (check X-Frame-Options)
- Check browser console for errors

## Cost Considerations

### Free Tier Includes:
- 100 GB bandwidth per month
- 0.5 GB storage
- Custom domains
- SSL certificates

### Standard Tier Includes:
- Additional bandwidth and storage
- SLA
- More build minutes

### Function App:
- Consumption plan: Pay per execution (very low cost for this use case)
- First 1 million executions per month are free

## Security Best Practices

1. **Enable Authentication** (if needed):
   - Configure Azure AD, GitHub, or other providers in Static Web App settings

2. **Secure Function App**:
   - Use function keys or Azure AD authentication
   - Validate all inputs in the function

3. **Content Security Policy**:
   - Review and adjust CSP in `staticwebapp.config.json`
   - Restrict iframe sources if possible

4. **Environment Variables**:
   - Never commit `.env` file to repository
   - Use Azure Static Web App configuration for secrets

## Additional Resources

- [Azure Static Web Apps Documentation](https://docs.microsoft.com/azure/static-web-apps/)
- [Azure Functions Documentation](https://docs.microsoft.com/azure/azure-functions/)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
