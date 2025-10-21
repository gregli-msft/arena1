# Quick Start Guide

Get Arena up and running in minutes!

## 🚀 Quick Start (Local Development)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The app will open at `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

## 📝 Update Comparison Data

Edit `public/comparisons.json`:

```json
{
  "comparisons": [
    {
      "id": "unique-id",
      "prompt": "Your prompt here",
      "apps": [
        {
          "name": "Version A",
          "url": "https://example.com/app-a"
        },
        {
          "name": "Version B",
          "url": "https://example.com/app-b"
        },
        {
          "name": "Version C",
          "url": "https://example.com/app-c"
        }
      ]
    }
  ]
}
```

**🎲 Random Selection**: Provide 2+ apps and the system will randomly select 2 to compare with random positioning!

## ⚙️ Configure Azure Function

1. Create `.env.local` file:
```
VITE_AZURE_FUNCTION_URL=https://your-function-app.azurewebsites.net/api/submitComparison
```

2. See `azure-function-example/` for backend implementation

## 🌐 Deploy to Azure

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

**Quick Azure Deploy:**
1. Push to GitHub
2. Create Azure Static Web App
3. Connect to GitHub repo
4. Configure build settings:
   - App location: `/`
   - Output location: `dist`
5. Add environment variable: `VITE_AZURE_FUNCTION_URL`

## 📚 Documentation

- **README.md** - Project overview and features
- **DEPLOYMENT.md** - Complete deployment guide
- **PROJECT_DOCUMENTATION.md** - Technical documentation

## 🆘 Troubleshooting

### Build fails
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Iframes not loading
- Check URLs in `comparisons.json`
- Verify sites allow iframe embedding
- Check browser console for errors

### Environment variables not working
- Variable names must start with `VITE_`
- Restart dev server after adding variables
- For production, set in Azure Portal

## 📞 Need Help?

Check the full documentation in:
- `PROJECT_DOCUMENTATION.md` - Complete technical docs
- `DEPLOYMENT.md` - Deployment guide
- `README.md` - Feature overview
