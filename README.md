# Page Up/Down Floating Buttons - Firefox Extension

A Firefox extension that adds convenient floating buttons for easy page navigation. Scroll up and down with just a click!

## Features

- **Two floating buttons**: Page Up (↑) and Page Down (↓)
- **Smart positioning**: Buttons appear on the right side of the page
- **Smooth scrolling**: Animated page transitions for better user experience
- **Keyboard shortcuts**: Alt + ↑/↓ for quick navigation
- **Responsive design**: Adapts to different screen sizes
- **Accessibility**: Full keyboard support and screen reader compatible
- **Auto-hide**: Buttons become semi-transparent when at top/bottom of page
- **Dark mode support**: Adapts to system theme preferences
- **Performance optimized**: Minimal impact on page load times

## Installation

### Option 1: Manual Installation (Recommended for Development)

1. Download or clone this repository to your local machine
2. Open Firefox and navigate to `about:debugging`
3. Click "This Firefox" in the left sidebar
4. Click "Load Temporary Add-on..."
5. Navigate to the extension folder and select the `manifest.json` file
6. The extension will be loaded and active immediately

### Option 2: Permanent Installation

1. Package the extension:
   - Zip all files in the extension directory
   - Rename the zip file to have a `.xpi` extension
2. Open Firefox and navigate to `about:addons`
3. Click the gear icon and select "Install Add-on From File..."
4. Select your `.xpi` file

## Usage

### Floating Buttons

Once installed, you'll see two circular floating buttons on the right side of web pages:

- **↑ Button**: Scrolls up by approximately 80% of the viewport height
- **↓ Button**: Scrolls down by approximately 80% of the viewport height

The buttons will:
- Appear automatically on pages that are scrollable
- Become semi-transparent when you're at the top/bottom of the page
- Provide visual feedback when clicked
- Hide on very short pages where scrolling isn't needed

### Keyboard Shortcuts

- **Alt + ↑**: Scroll page up
- **Alt + ↓**: Scroll page down

### Button Behavior

- **Smooth scrolling**: All scrolling is animated for a better user experience
- **Smart visibility**: Buttons automatically adjust opacity based on scroll position
- **Responsive sizing**: Buttons resize on smaller screens
- **Non-intrusive**: Buttons won't interfere with page content or other functionality

## Customization

You can modify the extension behavior by editing the configuration in `content.js`:

```javascript
const config = {
    scrollAmount: window.innerHeight * 0.8, // Scroll distance (80% of viewport)
    animationDuration: 300,                 // Animation duration in ms
    buttonSize: 50,                         // Button size in pixels
    buttonSpacing: 10,                      // Space between buttons
    rightOffset: 20,                        // Distance from right edge
    bottomOffset: 80                        // Distance from bottom
};
```

## Compatibility

- **Firefox Version**: 109+ (Manifest V3 support)
- **Platforms**: Windows, macOS, Linux
- **Mobile**: Responsive design works on mobile Firefox

## Permissions

The extension requests minimal permissions:

- `activeTab`: Required to inject the floating buttons into web pages
- `<all_urls>`: Allows the extension to work on all websites

## File Structure

```
browser-ext-page-updown/
├── manifest.json          # Extension configuration
├── content.js            # Main functionality script
├── styles.css            # Button styling
├── icons/
│   ├── arrow-up.svg      # Up arrow icon
│   └── arrow-down.svg    # Down arrow icon
└── README.md             # This file
```

## Development

### Making Changes

1. Edit the relevant files (`content.js`, `styles.css`, etc.)
2. Go to `about:debugging` in Firefox
3. Click "Reload" next to your extension
4. Refresh any open web pages to see changes

### Debugging

- Open Firefox Developer Tools (F12)
- Check the Console tab for any error messages
- The extension logs "Page Up/Down buttons loaded" when successfully initialized

## Troubleshooting

### Buttons not appearing
- Ensure the page is long enough to require scrolling
- Check that the extension is enabled in `about:addons`
- Try refreshing the page

### Buttons appear but don't work
- Check the browser console for JavaScript errors
- Ensure the page allows content scripts (some security-restricted pages may block them)

### Styling issues
- The extension uses `!important` declarations to override page styles
- If conflicts occur, you may need to adjust the CSS specificity

## Contributing

Feel free to submit issues and enhancement requests! To contribute:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Changelog

### Version 1.0.0
- Initial release
- Basic up/down floating buttons
- Keyboard shortcuts support
- Responsive design
- Accessibility features
- Dark mode support