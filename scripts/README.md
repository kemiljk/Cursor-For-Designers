# Cursor Screenshot Automation

Automated screenshot capture tool for the "Cursor for Designers" educational webapp. Uses AppleScript and native macOS tools to control Cursor and capture consistent screenshots for all 10 lessons.

## Prerequisites

### Required

- **macOS** (tested on Sonoma 14.0+)
- **Cursor** installed at `/Applications/Cursor.app`
- **Accessibility permissions** for Terminal/iTerm
- **Screen Recording permissions** for Terminal/iTerm

### Optional (for image processing)

- **ImageMagick** - for adding borders, shadows, annotations
  ```bash
  brew install imagemagick
  ```
- **pngquant** or **optipng** - for PNG optimization
  ```bash
  brew install pngquant optipng
  ```

## Setup

### 1. Grant System Permissions

Before running the automation, you need to grant permissions:

1. **Accessibility**: System Settings → Privacy & Security → Accessibility → Add Terminal (or iTerm)
2. **Screen Recording**: System Settings → Privacy & Security → Screen Recording → Add Terminal (or iTerm)

The first time you run the script, macOS will prompt you for these permissions.

### 2. Create Sample Project (Recommended)

The automation works best with a sample Next.js project that has consistent file structure:

```bash
./scripts/setup-sample-project.sh
```

This creates a demo project at `.screenshot-demo-project/` with:
- Standard Next.js App Router structure
- Sample components (Button, Card, Header)
- Proper TypeScript and Tailwind configuration

### 3. Run Screenshot Capture

Capture all lessons:
```bash
./scripts/capture-screenshots.sh
```

Capture a specific lesson:
```bash
./scripts/capture-screenshots.sh --lesson 3
```

## Output

Screenshots are saved to:
```
public/screenshots/
├── lesson-1/
│   ├── cursor-interface-overview.png
│   └── ai-chat-example.png
├── lesson-2/
│   ├── cursor-settings.png
│   └── cursor-welcome.png
├── lesson-3/
│   ├── full-interface.png
│   ├── sidebar-explorer.png
│   ├── command-palette.png
│   └── quick-open.png
... (continues for all 10 lessons)
```

## Available Commands

### Main Script
```bash
./scripts/capture-screenshots.sh [options]

Options:
  --lesson N    Capture only lesson N (1-10)
  --help, -h    Show help message
```

### AppleScript Control (for manual testing)
```bash
# Launch Cursor
osascript scripts/lib/cursor-control.scpt launch

# Focus Cursor window
osascript scripts/lib/cursor-control.scpt focus

# Open a folder
osascript scripts/lib/cursor-control.scpt open-folder /path/to/project

# Toggle AI chat (Cmd+L)
osascript scripts/lib/cursor-control.scpt ai-chat

# Toggle terminal
osascript scripts/lib/cursor-control.scpt terminal

# Toggle sidebar
osascript scripts/lib/cursor-control.scpt sidebar

# Open settings
osascript scripts/lib/cursor-control.scpt settings

# Type text
osascript scripts/lib/cursor-control.scpt type "Hello, world!"

# Press enter
osascript scripts/lib/cursor-control.scpt enter

# Press escape
osascript scripts/lib/cursor-control.scpt escape

# Resize window
osascript scripts/lib/cursor-control.scpt resize 1400 900

# Run terminal command
osascript scripts/lib/cursor-control.scpt run-command "npm run dev"
```

## Troubleshooting

### "Cursor is not installed"
Make sure Cursor is installed at `/Applications/Cursor.app`. If it's installed elsewhere, update the path in `capture-screenshots.sh`.

### "Permission denied" errors
1. Open System Settings → Privacy & Security → Accessibility
2. Remove and re-add Terminal (or your terminal app)
3. Do the same for Screen Recording

### Screenshots are blank or incorrect
- Increase `SCREENSHOT_DELAY` in `capture-screenshots.sh`
- Make sure Cursor is not minimized
- Close any modal dialogs in Cursor before running

### AppleScript errors
If you see "System Events got an error", try:
1. Restart Terminal
2. Restart Cursor
3. Check Accessibility permissions again

### Window not capturing correctly
The script tries to capture by window ID first, then falls back to interactive mode. If issues persist:
1. Make sure only one Cursor window is open
2. Ensure Cursor is the frontmost application

## Customization

### Screenshot Resolution
Edit `capture-screenshots.sh`:
```bash
WINDOW_WIDTH=1400   # Window width in pixels
WINDOW_HEIGHT=900   # Window height in pixels
```

### Capture Delay
Edit `capture-screenshots.sh`:
```bash
SCREENSHOT_DELAY=1  # Seconds to wait before capture
```

### Adding New Screenshots
1. Add a new capture function in `capture-screenshots.sh`
2. Use the AppleScript commands to set up the desired state
3. Call `capture_cursor_window` with the output path

Example:
```bash
capture_custom_screenshot() {
    local lesson_dir="$OUTPUT_DIR/lesson-X"
    
    run_cursor_cmd focus
    run_cursor_cmd open-file "myfile.tsx"
    sleep 1
    capture_cursor_window "$lesson_dir/my-screenshot.png"
}
```

## File Structure

```
scripts/
├── capture-screenshots.sh      # Main orchestration script
├── setup-sample-project.sh     # Creates demo Next.js project
├── lib/
│   ├── cursor-control.scpt     # AppleScript for Cursor control
│   └── screenshot-utils.sh     # Screenshot capture utilities
└── README.md                   # This file
```

## Tips for Best Results

1. **Close other applications** - Reduces visual clutter
2. **Use a clean desktop** - No notifications or overlays
3. **Consistent display settings** - Same resolution each time
4. **Run during quiet times** - Fewer interruptions
5. **Review and retake** - Some screenshots may need manual adjustment

## Manual Capture Fallback

If automation doesn't work for specific screenshots, you can:

1. Set up the desired state manually using the AppleScript commands
2. Use macOS native screenshot: `Cmd+Shift+4` then `Space` to capture window
3. Save to the appropriate lesson directory

## License

Internal use only.
