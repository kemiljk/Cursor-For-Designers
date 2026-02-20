#!/bin/bash

# Cursor Screenshot Automation Tool
# Captures screenshots of Cursor for the Cursor for Designers educational webapp

set -e

# ============================================================================
# CONFIGURATION
# ============================================================================

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
OUTPUT_DIR="$PROJECT_DIR/public/screenshots"
LIB_DIR="$SCRIPT_DIR/lib"
SAMPLE_PROJECT_DIR="$PROJECT_DIR/.screenshot-demo-project"

# Screenshot settings
SCREENSHOT_DELAY=1  # Delay before taking screenshot (seconds)
WINDOW_WIDTH=1400
WINDOW_HEIGHT=900

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# ============================================================================
# UTILITY FUNCTIONS
# ============================================================================

log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

log_step() {
    echo -e "\n${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${GREEN}  $1${NC}"
    echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}\n"
}

# Run AppleScript command
run_cursor_cmd() {
    osascript "$LIB_DIR/cursor-control.scpt" "$@"
}

# Ensure the sample project is open in Cursor
# This allows individual lessons to run independently
ensure_project_open() {
    if [ -d "$SAMPLE_PROJECT_DIR" ]; then
        log_info "Ensuring project is open..."
        local abs_path
        abs_path=$(cd "$SAMPLE_PROJECT_DIR" && pwd)
        run_cursor_cmd focus
        sleep 0.5
        run_cursor_cmd open-folder "$abs_path"
        sleep 3
    else
        log_warning "Sample project not found: $SAMPLE_PROJECT_DIR"
    fi
}

# ============================================================================
# PREREQUISITES CHECK
# ============================================================================

check_prerequisites() {
    log_step "Checking Prerequisites"
    
    local has_errors=false
    
    # Check if Cursor is installed
    if [ ! -d "/Applications/Cursor.app" ]; then
        log_error "Cursor is not installed at /Applications/Cursor.app"
        has_errors=true
    else
        log_success "Cursor is installed"
    fi
    
    # Check if screencapture is available
    if ! command -v screencapture &> /dev/null; then
        log_error "screencapture command not found"
        has_errors=true
    else
        log_success "screencapture is available"
    fi
    
    # Check if AppleScript file exists
    if [ ! -f "$LIB_DIR/cursor-control.scpt" ]; then
        log_error "cursor-control.scpt not found at $LIB_DIR"
        has_errors=true
    else
        log_success "AppleScript control file found"
    fi
    
    # Check for Accessibility permissions (this will prompt if not granted)
    log_info "Checking Accessibility permissions..."
    log_info "If prompted, please grant Accessibility access to Terminal/iTerm"
    
    # Check for Screen Recording permissions
    log_info "Checking Screen Recording permissions..."
    log_info "If prompted, please grant Screen Recording access to Terminal/iTerm"
    
    if [ "$has_errors" = true ]; then
        log_error "Prerequisites check failed. Please fix the issues above."
        exit 1
    fi
    
    log_success "All prerequisites met!"
}

# ============================================================================
# DIRECTORY SETUP
# ============================================================================

setup_directories() {
    log_step "Setting Up Directories"
    
    # Create main output directory
    mkdir -p "$OUTPUT_DIR"
    log_success "Created output directory: $OUTPUT_DIR"
    
    # Create lesson-specific directories
    for i in {1..10}; do
        mkdir -p "$OUTPUT_DIR/lesson-$i"
        log_info "Created: $OUTPUT_DIR/lesson-$i"
    done
    
    log_success "All directories created"
}

# ============================================================================
# SCREENSHOT CAPTURE FUNCTIONS
# ============================================================================

# Source the screenshot utilities
source "$LIB_DIR/screenshot-utils.sh"

# ============================================================================
# LESSON CAPTURE SEQUENCES
# ============================================================================

capture_lesson_1() {
    log_step "Capturing Lesson 1: What is Cursor?"
    
    local lesson_dir="$OUTPUT_DIR/lesson-1"
    
    # Phase 1: No Project - Launch and reset to fresh window
    log_info "Launching Cursor..."
    run_cursor_cmd launch
    sleep 2
    
    log_info "Resetting to fresh window..."
    run_cursor_cmd reset-window
    sleep 2
    
    run_cursor_cmd resize $WINDOW_WIDTH $WINDOW_HEIGHT
    sleep 1
    
    # Capture 1: Interface overview
    log_info "Capturing interface overview..."
    run_cursor_cmd setup-interface
    sleep $SCREENSHOT_DELAY
    capture_cursor_window "$lesson_dir/cursor-interface-overview.png"
    
    # Capture 2: AI Chat panel
    log_info "Capturing AI chat panel..."
    run_cursor_cmd ai-chat
    sleep 1
    run_cursor_cmd type "How do I create a button component in React?"
    sleep $SCREENSHOT_DELAY
    capture_cursor_window "$lesson_dir/ai-chat-example.png"
    run_cursor_cmd escape
    
    log_success "Lesson 1 screenshots captured"
}

capture_lesson_2() {
    log_step "Capturing Lesson 2: Installing Cursor"
    
    local lesson_dir="$OUTPUT_DIR/lesson-2"
    
    # Phase 1: Continue from lesson 1 - just cleanup UI, don't reset
    log_info "Cleaning up UI..."
    run_cursor_cmd cleanup-ui
    sleep 1
    
    run_cursor_cmd resize $WINDOW_WIDTH $WINDOW_HEIGHT
    sleep 1
    
    # Capture 1: Settings/Preferences
    log_info "Capturing settings..."
    run_cursor_cmd settings
    sleep $SCREENSHOT_DELAY
    capture_cursor_window "$lesson_dir/cursor-settings.png"
    run_cursor_cmd escape
    
    # Capture 2: Clean welcome state
    log_info "Capturing welcome screen..."
    run_cursor_cmd setup-clean
    sleep $SCREENSHOT_DELAY
    capture_cursor_window "$lesson_dir/cursor-welcome.png"
    
    log_success "Lesson 2 screenshots captured"
}

capture_lesson_3() {
    log_step "Capturing Lesson 3: The Cursor Interface"
    
    local lesson_dir="$OUTPUT_DIR/lesson-3"
    
    # Phase 2: Project Session A Start - reset and open project
    log_info "Resetting to fresh window..."
    run_cursor_cmd reset-window
    sleep 2
    
    run_cursor_cmd resize $WINDOW_WIDTH $WINDOW_HEIGHT
    sleep 1
    
    # Open project
    ensure_project_open
    sleep 3
    
    # Capture 1: Full interface with all panels
    log_info "Capturing full interface..."
    run_cursor_cmd setup-interface
    sleep $SCREENSHOT_DELAY
    capture_cursor_window "$lesson_dir/full-interface.png"
    
    # Capture 2: Sidebar focused
    log_info "Capturing sidebar..."
    run_cursor_cmd show-sidebar
    sleep $SCREENSHOT_DELAY
    capture_cursor_window "$lesson_dir/sidebar-explorer.png"
    
    # Capture 3: Command palette
    log_info "Capturing command palette..."
    run_cursor_cmd command-palette
    sleep $SCREENSHOT_DELAY
    capture_cursor_window "$lesson_dir/command-palette.png"
    run_cursor_cmd escape
    
    # Capture 4: Quick open
    log_info "Capturing quick open..."
    run_cursor_cmd quick-open
    sleep $SCREENSHOT_DELAY
    capture_cursor_window "$lesson_dir/quick-open.png"
    run_cursor_cmd escape
    
    log_success "Lesson 3 screenshots captured"
}

capture_lesson_4() {
    log_step "Capturing Lesson 4: Files and Folders"
    
    local lesson_dir="$OUTPUT_DIR/lesson-4"
    
    # Keep project from lesson 3, ensure it's open for individual runs
    ensure_project_open
    
    log_info "Cleaning up UI..."
    run_cursor_cmd cleanup-ui
    sleep 1
    
    run_cursor_cmd resize $WINDOW_WIDTH $WINDOW_HEIGHT
    sleep 1
    
    # Capture 1: File tree expanded
    log_info "Capturing file tree..."
    run_cursor_cmd setup-interface
    sleep $SCREENSHOT_DELAY
    capture_cursor_window "$lesson_dir/file-tree.png"
    
    # Capture 2: Open a file
    log_info "Capturing file open..."
    run_cursor_cmd open-file "page.tsx"
    sleep $SCREENSHOT_DELAY
    capture_cursor_window "$lesson_dir/file-open.png"
    
    # Capture 3: Multiple tabs
    log_info "Capturing multiple tabs..."
    run_cursor_cmd open-file "layout.tsx"
    sleep 0.5
    run_cursor_cmd open-file "globals.css"
    sleep $SCREENSHOT_DELAY
    capture_cursor_window "$lesson_dir/multiple-tabs.png"
    
    log_success "Lesson 4 screenshots captured"
}

capture_lesson_5() {
    log_step "Capturing Lesson 5: Terminal Basics"
    
    local lesson_dir="$OUTPUT_DIR/lesson-5"
    
    # Phase 3: Terminal Demo - fresh window for clean terminal basics
    log_info "Resetting to fresh window..."
    run_cursor_cmd reset-window
    sleep 2
    
    run_cursor_cmd resize $WINDOW_WIDTH $WINDOW_HEIGHT
    sleep 1
    
    # Capture 1: Terminal panel
    log_info "Capturing terminal panel..."
    run_cursor_cmd setup-terminal
    sleep $SCREENSHOT_DELAY
    capture_cursor_window "$lesson_dir/terminal-panel.png"
    
    # Capture 2: Running a command
    log_info "Capturing terminal command..."
    run_cursor_cmd type "ls -la"
    sleep 0.5
    run_cursor_cmd enter
    sleep 1
    capture_cursor_window "$lesson_dir/terminal-ls-command.png"
    
    # Capture 3: pwd command
    log_info "Capturing pwd command..."
    run_cursor_cmd type "pwd"
    sleep 0.5
    run_cursor_cmd enter
    sleep 1
    capture_cursor_window "$lesson_dir/terminal-pwd.png"
    
    log_success "Lesson 5 screenshots captured"
}

capture_lesson_6() {
    log_step "Capturing Lesson 6: Creating a React Project"
    
    local lesson_dir="$OUTPUT_DIR/lesson-6"
    
    # Phase 4: Project Session B Start - reset for clean terminal demo
    log_info "Resetting to fresh window..."
    run_cursor_cmd reset-window
    sleep 2
    
    run_cursor_cmd resize $WINDOW_WIDTH $WINDOW_HEIGHT
    sleep 1
    
    # Capture 1: Terminal ready for npx command
    log_info "Capturing npx command..."
    run_cursor_cmd setup-terminal
    sleep 0.5
    run_cursor_cmd type "npx create-next-app@latest my-first-app"
    sleep $SCREENSHOT_DELAY
    capture_cursor_window "$lesson_dir/create-next-app-command.png"
    
    # Capture 2: Project structure after creation
    # Open project for structure shot
    ensure_project_open
    sleep 3
    
    log_info "Capturing project structure..."
    run_cursor_cmd setup-interface
    sleep $SCREENSHOT_DELAY
    capture_cursor_window "$lesson_dir/project-structure.png"
    
    log_success "Lesson 6 screenshots captured"
}

capture_lesson_7() {
    log_step "Capturing Lesson 7: Using AI in Cursor"
    
    local lesson_dir="$OUTPUT_DIR/lesson-7"
    
    # Keep project from lesson 6, ensure it's open for individual runs
    ensure_project_open
    
    log_info "Cleaning up UI..."
    run_cursor_cmd cleanup-ui
    sleep 1
    
    run_cursor_cmd resize $WINDOW_WIDTH $WINDOW_HEIGHT
    sleep 1
    
    # Open a file first
    run_cursor_cmd open-file "page.tsx"
    sleep 1
    
    # Capture 1: AI Chat (Cmd+L)
    log_info "Capturing AI chat..."
    run_cursor_cmd ai-chat
    sleep 0.5
    run_cursor_cmd type "Create a hero section with a title, subtitle, and CTA button"
    sleep $SCREENSHOT_DELAY
    capture_cursor_window "$lesson_dir/ai-chat-prompt.png"
    run_cursor_cmd escape
    
    # Capture 2: Inline AI edit (Shift+Option+Cmd+E with line selected)
    log_info "Capturing inline AI edit..."
    run_cursor_cmd inline-ai-edit
    sleep 0.5
    run_cursor_cmd type "Add hover styles to this button"
    sleep $SCREENSHOT_DELAY
    capture_cursor_window "$lesson_dir/inline-edit.png"
    run_cursor_cmd escape
    
    log_success "Lesson 7 screenshots captured"
}

capture_lesson_8() {
    log_step "Capturing Lesson 8: Packages and Dependencies"
    
    local lesson_dir="$OUTPUT_DIR/lesson-8"
    
    # Keep project, ensure it's open for individual runs
    ensure_project_open
    
    log_info "Cleaning up UI..."
    run_cursor_cmd cleanup-ui
    sleep 1
    
    run_cursor_cmd resize $WINDOW_WIDTH $WINDOW_HEIGHT
    sleep 1
    
    # Capture 1: package.json file
    log_info "Capturing package.json..."
    run_cursor_cmd open-file "package.json"
    sleep $SCREENSHOT_DELAY
    capture_cursor_window "$lesson_dir/package-json.png"
    
    # Capture 2: npm install command
    log_info "Capturing npm install..."
    run_cursor_cmd setup-terminal
    sleep 0.5
    run_cursor_cmd type "npm install framer-motion"
    sleep $SCREENSHOT_DELAY
    capture_cursor_window "$lesson_dir/npm-install.png"
    
    log_success "Lesson 8 screenshots captured"
}

capture_lesson_9() {
    log_step "Capturing Lesson 9: Building Components"
    
    local lesson_dir="$OUTPUT_DIR/lesson-9"
    
    # Keep project, ensure it's open for individual runs
    ensure_project_open
    
    log_info "Cleaning up UI..."
    run_cursor_cmd cleanup-ui
    sleep 1
    
    run_cursor_cmd resize $WINDOW_WIDTH $WINDOW_HEIGHT
    sleep 1
    
    # Capture 1: Component file
    log_info "Capturing component file..."
    run_cursor_cmd open-file "Button"
    sleep 1
    capture_cursor_window "$lesson_dir/component-file.png"
    
    # Capture 2: Components folder structure
    log_info "Capturing components folder..."
    run_cursor_cmd setup-interface
    sleep $SCREENSHOT_DELAY
    capture_cursor_window "$lesson_dir/components-folder.png"
    
    # Capture 3: Using AI to create component
    log_info "Capturing AI component creation..."
    # First cleanup any panels that setup-interface might have affected
    run_cursor_cmd cleanup-ui
    sleep 0.5
    # Now open AI chat
    run_cursor_cmd ai-chat
    sleep 1
    run_cursor_cmd type "Create a Card component with title, description, and image props"
    sleep $SCREENSHOT_DELAY
    capture_cursor_window "$lesson_dir/ai-create-component.png"
    run_cursor_cmd escape
    
    log_success "Lesson 9 screenshots captured"
}

capture_lesson_10() {
    log_step "Capturing Lesson 10: Deploying Your Project"
    
    local lesson_dir="$OUTPUT_DIR/lesson-10"
    
    # Keep project, ensure it's open for individual runs
    ensure_project_open
    
    log_info "Cleaning up UI..."
    run_cursor_cmd cleanup-ui
    sleep 1
    
    run_cursor_cmd resize $WINDOW_WIDTH $WINDOW_HEIGHT
    sleep 1
    
    # Capture 1: Git panel (Source Control)
    log_info "Capturing source control..."
    # Open source control panel via command palette
    run_cursor_cmd command-palette
    sleep 0.5
    run_cursor_cmd type "View: Show Source Control"
    sleep 0.5
    run_cursor_cmd enter
    sleep $SCREENSHOT_DELAY
    capture_cursor_window "$lesson_dir/source-control.png"
    
    # Capture 2: Terminal with git commands
    log_info "Capturing git commands..."
    run_cursor_cmd setup-terminal
    sleep 0.5
    run_cursor_cmd type "git status"
    sleep $SCREENSHOT_DELAY
    capture_cursor_window "$lesson_dir/git-status.png"
    
    # Capture 3: Build command
    log_info "Capturing build command..."
    # Clear the terminal line first (Ctrl+U)
    run_cursor_cmd clear-line
    sleep 0.3
    run_cursor_cmd type "npm run build"
    sleep $SCREENSHOT_DELAY
    capture_cursor_window "$lesson_dir/npm-build.png"
    
    log_success "Lesson 10 screenshots captured"
}

# ============================================================================
# MAIN EXECUTION
# ============================================================================

main() {
    echo ""
    echo "╔══════════════════════════════════════════════════════════════╗"
    echo "║       Cursor Screenshot Automation Tool                      ║"
    echo "║       For: Cursor for Designers                              ║"
    echo "╚══════════════════════════════════════════════════════════════╝"
    echo ""
    
    # Parse arguments
    local lesson_filter=""
    while [[ $# -gt 0 ]]; do
        case $1 in
            --lesson)
                lesson_filter="$2"
                shift 2
                ;;
            --help|-h)
                echo "Usage: $0 [options]"
                echo ""
                echo "Options:"
                echo "  --lesson N    Capture only lesson N (1-10)"
                echo "  --help, -h    Show this help message"
                echo ""
                echo "Examples:"
                echo "  $0                 # Capture all lessons"
                echo "  $0 --lesson 3      # Capture only lesson 3"
                exit 0
                ;;
            *)
                log_error "Unknown option: $1"
                exit 1
                ;;
        esac
    done
    
    # Run prerequisites check
    check_prerequisites
    
    # Setup directories
    setup_directories
    
    # Check/setup sample project
    if [ ! -d "$SAMPLE_PROJECT_DIR" ]; then
        log_warning "Sample project not found. Run setup-sample-project.sh first for best results."
        log_info "Continuing without sample project..."
    fi
    
    # Capture screenshots
    if [ -n "$lesson_filter" ]; then
        log_info "Capturing only lesson $lesson_filter"
        case $lesson_filter in
            1) capture_lesson_1 ;;
            2) capture_lesson_2 ;;
            3) capture_lesson_3 ;;
            4) capture_lesson_4 ;;
            5) capture_lesson_5 ;;
            6) capture_lesson_6 ;;
            7) capture_lesson_7 ;;
            8) capture_lesson_8 ;;
            9) capture_lesson_9 ;;
            10) capture_lesson_10 ;;
            *) log_error "Invalid lesson number: $lesson_filter"; exit 1 ;;
        esac
    else
        log_info "Capturing all lessons..."
        capture_lesson_1
        capture_lesson_2
        capture_lesson_3
        capture_lesson_4
        capture_lesson_5
        capture_lesson_6
        capture_lesson_7
        capture_lesson_8
        capture_lesson_9
        capture_lesson_10
    fi
    
    # Summary
    log_step "Screenshot Capture Complete!"
    echo ""
    log_info "Screenshots saved to: $OUTPUT_DIR"
    echo ""
    
    # List captured files
    log_info "Captured files:"
    find "$OUTPUT_DIR" -name "*.png" -type f | sort | while read -r file; do
        echo "  - ${file#$OUTPUT_DIR/}"
    done
    
    echo ""
    log_success "All done! 🎉"
}

# Run main function
main "$@"
