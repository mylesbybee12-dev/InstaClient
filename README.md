# InstaClient

A fully functional front-end CRM dashboard for tracking Instagram door-to-door recruiting AI performance. Built with HTML, CSS, and JavaScript. No backend, no database, no authentication required.

**🚀 [Live Demo on GitHub Pages](https://YOUR-USERNAME.github.io/InstaClient/)** *(Update this link after deployment)*

## Color Palette

This design uses a consistent color scheme throughout:

- **Icy Blue** (#a9cef4) - Accents and highlights
- **Iron Grey** (#36494e) - Primary dark elements
- **Black** (#000000) - Text and borders
- **Steel Blue** (#7ea0b7) - Buttons and interactive elements
- **Blue Slate** (#597081) - Secondary backgrounds

## Features

### Login Page (index.html)
- Clean, modern login form
- Email and password input fields
- Simple validation (both fields must be filled)
- Redirects to dashboard when credentials are entered
- **No real authentication** - any email/password combination works

### Dashboard Page (dashboard.html)
- **Left Sidebar Navigation**
  - Links to Dashboard, Leads, Tasks, Settings
  - Logout button
  - Styled with iron-grey and blue-slate gradient

- **Top Navbar**
  - Page title
  - User profile display

- **Dashboard Content**
  - **Stats Cards**: Total Leads, Active Tasks, Conversion Rate
  - **Leads Table**: Displays 7 sample leads with name, email, company, status, and value
  - **Tasks List**: 6 sample tasks with checkboxes (functional)
  - **Add Lead Button**: Opens a modal popup

- **Add Lead Modal**
  - Form with fields: Name, Email, Company, Status, Value
  - Adds new lead to the table (front-end only)
  - Close with Cancel button, X button, or Escape key

## File Structure

```
InstaClient/
├── index.html          # Login page
├── dashboard.html      # Main dashboard page
├── styles.css          # All CSS styles with color variables
├── script.js           # JavaScript logic
└── README.md           # This file
```

## How to Run Locally

**To run the mockup, just open index.html in any browser.**

1. Navigate to the `InstaClient` folder
2. Double-click `index.html` to open it in your default browser
3. Enter any email and password (e.g., "test@test.com" / "password")
4. Click "Sign In" to access the dashboard

## Deploy to GitHub Pages

1. **Create a new repository on GitHub:**
   - Go to https://github.com/new
   - Name it `InstaClient` (or any name you prefer)
   - Don't initialize with README (we already have one)
   - Click "Create repository"

2. **Push your code to GitHub:**
   ```bash
   git add .
   git commit -m "Initial commit: InstaClient CRM Dashboard"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/InstaClient.git
   git push -u origin main
   ```

3. **Enable GitHub Pages:**
   - Go to your repository on GitHub
   - Click "Settings" tab
   - Click "Pages" in the left sidebar
   - Under "Source", select "Deploy from a branch"
   - Select "main" branch and "/ (root)" folder
   - Click "Save"

4. **Access your live site:**
   - Wait 1-2 minutes for deployment
   - Your site will be live at: `https://YOUR-USERNAME.github.io/InstaClient/`
   - Share this link with your coworker!

## Quick Deploy Script

Run these commands in the InstaClient directory:

```bash
# Initialize and commit
git add .
git commit -m "Initial commit: InstaClient CRM Dashboard"

# Connect to your GitHub repo (replace YOUR-USERNAME)
git remote add origin https://github.com/YOUR-USERNAME/InstaClient.git
git branch -M main
git push -u origin main
```

Then enable GitHub Pages in repository settings as described above.

## Technology Stack

- **HTML5** - Structure
- **CSS3** - Custom styling with CSS variables
- **JavaScript (Vanilla)** - Interactive functionality
- **Tailwind CSS (CDN)** - Utility classes for layout and spacing

## Dummy Data

The dashboard includes hard-coded sample data:

- **7 sample leads** with various statuses (New, Contacted, Qualified, Negotiating)
- **6 sample tasks** with completion checkboxes
- All data is stored in JavaScript arrays in `script.js`

## Features Implemented

✅ Fake login with validation
✅ Responsive sidebar navigation
✅ Top navbar with user profile
✅ Stats cards with icons
✅ Sortable leads table
✅ Interactive tasks list with checkboxes
✅ Add Lead modal popup
✅ Form submission (adds to table)
✅ Logout functionality
✅ Consistent color palette throughout
✅ Hover states and smooth transitions
✅ Modern SaaS design aesthetic

## Notes

- This is a **front-end prototype only** - no backend or database
- All data resets when you refresh the page
- No real authentication or data persistence
- Perfect for design reviews, client presentations, or UI/UX testing

## Customization

To customize the color scheme, edit the CSS variables in `styles.css`:

```css
:root {
    --icy-blue: #a9cef4;
    --iron-grey: #36494e;
    --black: #000000;
    --steel-blue: #7ea0b7;
    --blue-slate: #597081;
}
```

To add more dummy data, edit the arrays in `script.js`:
- `leadsData` - Add more lead objects
- `tasksData` - Add more task objects

---

**Enjoy your InstaClient dashboard prototype!**
