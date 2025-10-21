# Testing Checklist

Use this checklist to verify Arena is working correctly before deployment.

## ✅ Pre-Deployment Testing

### Installation & Build
- [ ] `npm install` completes without errors
- [ ] `npm run build` completes without errors
- [ ] Build output is in `dist/` folder
- [ ] No TypeScript errors
- [ ] No ESLint warnings (or acceptable warnings only)
- [ ] Bundle size is reasonable (< 200KB gzipped)

### Development Server
- [ ] `npm run dev` starts without errors
- [ ] App loads at `http://localhost:5173`
- [ ] Hot Module Replacement (HMR) works
- [ ] No console errors on page load
- [ ] TailwindCSS styles are applied

### Data Loading
- [ ] Comparisons load from `comparisons.json`
- [ ] Loading spinner shows while loading
- [ ] Error message shows if file not found
- [ ] Retry button works on error
- [ ] Multiple comparisons load correctly

## ✅ Functional Testing

### Display & Layout
- [ ] Header displays app title and description
- [ ] Progress indicator shows correct comparison number
- [ ] Prompt text displays correctly
- [ ] Left iframe container renders
- [ ] Right iframe container renders
- [ ] App names display above each iframe
- [ ] Footer displays

### Iframes
- [ ] Iframes attempt to load (even if URLs are example.com)
- [ ] Minimum height is set correctly (600px)
- [ ] Iframes are sandboxed properly
- [ ] No errors in console about iframe loading

### Voting System
- [ ] All 4 voting buttons are visible
- [ ] Button labels are correct:
  - "Left is Better"
  - "Right is Better"
  - "Both are Good"
  - "Both are Bad"
- [ ] Clicking a button selects it (visual feedback)
- [ ] Only one button can be selected at a time
- [ ] Previously selected button deselects when new one is clicked

### Explanation Form
- [ ] Explanation textarea appears after vote selection
- [ ] Textarea has appropriate placeholder text
- [ ] Textarea accepts text input
- [ ] Character count works (if implemented)
- [ ] Submit button appears
- [ ] Submit button is disabled when explanation is empty
- [ ] Submit button enables when text is entered

### Submission Flow
- [ ] Submit button shows loading state when clicked
- [ ] Loading spinner appears on button
- [ ] Button text changes to "Submitting..."
- [ ] Button is disabled during submission
- [ ] Success message appears after submission
- [ ] Success message is green with checkmark icon
- [ ] Auto-navigation occurs after success (1.5s delay)

### Navigation
- [ ] Previous button is disabled on first comparison
- [ ] Next button is enabled (if not last comparison)
- [ ] Previous button navigates backward
- [ ] Next button navigates forward
- [ ] Next button is disabled on last comparison
- [ ] Progress counter updates correctly
- [ ] Form resets when navigating
- [ ] Messages clear when navigating

### Error Handling
- [ ] Network error shows error message
- [ ] Error message is red with warning icon
- [ ] Error message can be dismissed
- [ ] Failed submission allows retry
- [ ] Invalid comparison data handled gracefully

### Completion Flow
- [ ] Completion message shows after last comparison
- [ ] Message indicates all comparisons are done
- [ ] No errors on completion

## ✅ Responsive Design Testing

### Mobile (320px - 767px)
- [ ] Layout stacks vertically
- [ ] All content is visible
- [ ] Buttons are tappable (not too small)
- [ ] Iframes render properly
- [ ] Text is readable
- [ ] No horizontal scroll
- [ ] Vote buttons grid adapts (2x2)
- [ ] Navigation buttons are accessible

### Tablet (768px - 1023px)
- [ ] Layout is comfortable
- [ ] Iframes may still stack or show side-by-side
- [ ] All interactions work
- [ ] Vote buttons display well

### Desktop (1024px+)
- [ ] Iframes display side-by-side
- [ ] Maximum width is enforced (7xl)
- [ ] Centered layout looks good
- [ ] Plenty of white space
- [ ] Vote buttons in single row (4 columns)

## ✅ Browser Compatibility

### Chrome/Edge
- [ ] App loads correctly
- [ ] All features work
- [ ] Styles render correctly
- [ ] No console errors

### Firefox
- [ ] App loads correctly
- [ ] All features work
- [ ] Styles render correctly
- [ ] No console errors

### Safari
- [ ] App loads correctly
- [ ] All features work
- [ ] Styles render correctly
- [ ] No console errors

### Mobile Browsers
- [ ] iOS Safari works
- [ ] Android Chrome works
- [ ] Touch interactions work
- [ ] No layout issues

## ✅ Performance Testing

### Load Time
- [ ] Initial page load < 3 seconds
- [ ] Comparisons data loads quickly
- [ ] No blocking resources
- [ ] Images/assets load efficiently

### Runtime Performance
- [ ] Smooth scrolling
- [ ] No lag when typing
- [ ] Button clicks are responsive
- [ ] Navigation is instant
- [ ] No memory leaks (check DevTools)

### Build Performance
- [ ] Build completes in reasonable time (< 1 minute)
- [ ] Dist folder size is reasonable
- [ ] Assets are optimized
- [ ] CSS is purged (no unused styles)

## ✅ Accessibility Testing

### Keyboard Navigation
- [ ] Tab key moves through interactive elements
- [ ] Shift+Tab moves backward
- [ ] Enter key activates buttons
- [ ] Enter key submits form
- [ ] Focus indicators are visible
- [ ] Tab order is logical

### Screen Reader
- [ ] Page title is announced
- [ ] Headings are announced
- [ ] Button labels are clear
- [ ] Form labels are associated
- [ ] Status messages are announced
- [ ] Error messages are announced

### Visual Accessibility
- [ ] Color contrast is sufficient (WCAG AA)
- [ ] Text is readable at 200% zoom
- [ ] Focus indicators are visible
- [ ] No text in images
- [ ] Sufficient spacing between interactive elements

## ✅ Security Testing

### Content Security
- [ ] No inline scripts (or justified exceptions)
- [ ] HTTPS enforced in production
- [ ] External resources from trusted sources only
- [ ] No sensitive data exposed in client

### Iframe Security
- [ ] Sandbox attribute is set
- [ ] Only necessary permissions granted
- [ ] Cannot navigate top window
- [ ] Isolated from main app

### API Security
- [ ] CORS configured correctly
- [ ] No API keys in client code
- [ ] Environment variables used correctly
- [ ] Input validation on backend

## ✅ Azure Integration Testing

### Function App (After Deployment)
- [ ] Function URL is accessible
- [ ] POST request accepted
- [ ] CORS allows Static Web App domain
- [ ] Valid request returns 200
- [ ] Invalid request returns appropriate error
- [ ] Response format is correct
- [ ] Data is stored correctly

### Static Web App (After Deployment)
- [ ] App loads at Azure URL
- [ ] All assets load correctly
- [ ] Environment variables work
- [ ] Custom domain works (if configured)
- [ ] SSL certificate is valid
- [ ] Routing works correctly

### End-to-End Flow
- [ ] User can load comparisons
- [ ] User can vote and explain
- [ ] Submission reaches Azure Function
- [ ] Data is stored in database
- [ ] Success message shown to user
- [ ] User can complete all comparisons

## ✅ Data Validation

### Comparisons.json
- [ ] Valid JSON format
- [ ] All required fields present
- [ ] IDs are unique
- [ ] URLs are properly formatted
- [ ] Prompts are meaningful
- [ ] App names are descriptive

### Environment Variables
- [ ] VITE_AZURE_FUNCTION_URL is set
- [ ] URL format is correct (https://)
- [ ] Variable is accessible in app
- [ ] Falls back to default if not set

## ✅ Production Checklist

Before going live:
- [ ] All tests above passed
- [ ] Real comparison data loaded
- [ ] Azure Function endpoint configured
- [ ] Environment variables set in Azure
- [ ] Domain configured (if using custom domain)
- [ ] SSL certificate active
- [ ] Analytics configured (if desired)
- [ ] Monitoring enabled
- [ ] Error tracking set up
- [ ] Backup plan in place
- [ ] Rollback procedure documented
- [ ] Team trained on updates
- [ ] Documentation finalized

## 🐛 Bug Report Template

If you find a bug, document it:

**Bug Description:**
_What happened?_

**Steps to Reproduce:**
1. _Step 1_
2. _Step 2_
3. _Step 3_

**Expected Behavior:**
_What should have happened?_

**Actual Behavior:**
_What actually happened?_

**Environment:**
- Browser: _Chrome 120, Safari 17, etc._
- Device: _Desktop, iPhone 14, etc._
- Screen size: _1920x1080, 375x667, etc._

**Console Errors:**
_Any errors in browser console?_

**Screenshots:**
_If applicable_

## 📊 Test Results Log

Document your test results:

| Test Category | Date | Tester | Result | Notes |
|--------------|------|--------|--------|-------|
| Installation | YYYY-MM-DD | Name | ✅ Pass | All deps installed |
| Build | YYYY-MM-DD | Name | ✅ Pass | No errors |
| Functional | YYYY-MM-DD | Name | ✅ Pass | All features work |
| Responsive | YYYY-MM-DD | Name | ✅ Pass | Mobile tested |
| Browsers | YYYY-MM-DD | Name | ⚠️ Partial | Safari issue found |
| Azure Deploy | YYYY-MM-DD | Name | ✅ Pass | Successfully deployed |

---

**Happy Testing! 🎉**
