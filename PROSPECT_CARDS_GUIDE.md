# Prospect Cards Component Guide

## Overview
The prospect cards component displays Instagram prospects in a beautiful, interactive card format based on your Canva design. The cards are fully responsive and integrate seamlessly with your existing InstaClient dashboard.

## Files Modified
- `prospects.html` - Added cards grid section
- `styles.css` - Added all prospect card styling (lines 720-938)
- `script.js` - Added card data and rendering functions

## How It Works

### 1. Data Structure
Each prospect card is generated from an object with these properties:

```javascript
{
    id: 1,                                      // Unique identifier
    instagramHandle: '@lulugirl48',             // Instagram username
    name: 'Lulu Martinez',                      // Full name
    profilePhotoUrl: 'https://...',             // Profile photo URL
    rating: 4.9,                                // Rating (0-5)
    status: 'OPENED',                           // Status (OPENED, PENDING, REPLIED)
    followerCount: '1.8K',                      // Follower count as string
    postCount: 101                              // Number of posts
}
```

### 2. Adding New Prospects
To add more prospects to the cards, edit `script.js` and add to the `featuredProspectsData` array:

```javascript
const featuredProspectsData = [
    // ... existing prospects ...
    {
        id: 5,
        instagramHandle: '@newprospect',
        name: 'New Prospect',
        profilePhotoUrl: 'https://i.pravatar.cc/150?img=10',
        rating: 4.5,
        status: 'PENDING',
        followerCount: '15.2K',
        postCount: 78
    }
];
```

### 3. Using Real API Data
When you're ready to connect to a real API, replace the static array with API data:

```javascript
// Example: Fetch from API
async function loadProspectsFromAPI() {
    try {
        const response = await fetch('https://your-api.com/prospects');
        const apiData = await response.json();

        // Transform API data to match your card structure
        featuredProspectsData = apiData.map(item => ({
            id: item.id,
            instagramHandle: item.instagram_username,
            name: item.full_name,
            profilePhotoUrl: item.profile_pic_url,
            rating: item.rating,
            status: item.status.toUpperCase(),
            followerCount: formatFollowerCount(item.followers),
            postCount: item.post_count
        }));

        // Re-render cards with new data
        renderProspectCards();
    } catch (error) {
        console.error('Error loading prospects:', error);
    }
}

// Helper function to format follower counts
function formatFollowerCount(count) {
    if (count >= 1000000) {
        return (count / 1000000).toFixed(1) + 'M';
    } else if (count >= 1000) {
        return (count / 1000).toFixed(1) + 'K';
    }
    return count.toString();
}
```

### 4. Customizing the Design

#### Change Gradient Colors
Edit `styles.css` line 743:

```css
.prospect-card-header {
    background: linear-gradient(135deg, #4fc3f7 0%, #2196f3 100%);
    /* Change to your custom colors */
}
```

#### Change Card Size
Edit `styles.css` line 723:

```css
.prospect-cards-grid {
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    /* Change 320px to your preferred minimum card width */
}
```

#### Change Button Color
Edit `styles.css` line 896:

```css
.prospect-card-message-btn {
    background: #90caf9;
    /* Change to your preferred button color */
}
```

### 5. Card Actions

The "Message" button currently shows an alert. To implement real functionality:

```javascript
// In script.js, update the messageProspect function:
function messageProspect(instagramHandle) {
    // Option 1: Open Instagram direct messages (requires login)
    window.open(`https://instagram.com/direct/t/${instagramHandle.replace('@', '')}`, '_blank');

    // Option 2: Open your custom messaging interface
    // openMessagingModal(instagramHandle);

    // Option 3: Track the action in your analytics
    // trackEvent('message_prospect', { handle: instagramHandle });
}
```

## Features

✅ **Responsive Design** - Cards adapt to all screen sizes
✅ **Hover Effects** - Smooth animations on hover
✅ **Dynamic Rendering** - Cards are generated from JavaScript data
✅ **Easy to Update** - Simply modify the data array to add/remove prospects
✅ **Profile Photos** - Uses placeholder service (pravatar.cc) - replace with real photos
✅ **Star Ratings** - Visual rating display
✅ **Bookmark Icon** - Ready for save/favorite functionality
✅ **Status Indicators** - OPENED, PENDING, REPLIED statuses
✅ **Follower & Post Counts** - Formatted display

## Profile Photo Options

### Current (Placeholder):
```javascript
profilePhotoUrl: 'https://i.pravatar.cc/150?img=5'
```

### For Real Photos:
```javascript
// From your server
profilePhotoUrl: '/images/profiles/lulugirl48.jpg'

// From Instagram API (if available)
profilePhotoUrl: prospect.profile_pic_url

// From uploaded files
profilePhotoUrl: `${BASE_URL}/uploads/${prospect.instagram_id}.jpg`
```

## Grid Layout

The cards use CSS Grid with automatic columns:
- **Desktop**: 3-4 cards per row (depending on screen width)
- **Tablet**: 2-3 cards per row
- **Mobile**: 1 card per row

To force a specific number of columns:

```css
/* Always show exactly 3 columns */
.prospect-cards-grid {
    grid-template-columns: repeat(3, 1fr);
}

/* Always show exactly 4 columns */
.prospect-cards-grid {
    grid-template-columns: repeat(4, 1fr);
}
```

## Next Steps

1. **Test the cards** - Open prospects.html and view the "Featured Prospects" section
2. **Customize the data** - Add your own prospect information
3. **Connect to API** - Replace static data with real API calls
4. **Add interactions** - Implement bookmark saving, messaging, etc.
5. **Upload real photos** - Replace placeholder images with actual profile photos

## Troubleshooting

**Cards not showing?**
- Check browser console for errors (F12)
- Verify `renderProspectCards()` is being called
- Make sure the grid container exists: `<div id="prospectCardsGrid">`

**Styling looks different?**
- Hard refresh your browser (Ctrl+Shift+R or Cmd+Shift+R)
- Check that styles.css?v=6 is loading

**Photos not loading?**
- Verify the image URLs are accessible
- Check network tab in browser dev tools
- Consider using a CDN or local images

## Support

For questions or issues with the prospect cards component, check:
- Browser console for JavaScript errors
- Network tab for failed resource loads
- Ensure all files are properly linked in prospects.html
