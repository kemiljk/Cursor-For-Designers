#!/bin/bash

# Screenshot Utilities for Cursor Screenshot Automation
# Provides functions for capturing and processing screenshots

# ============================================================================
# CONFIGURATION
# ============================================================================

# Default settings (can be overridden)
SCREENSHOT_FORMAT="${SCREENSHOT_FORMAT:-png}"
SCREENSHOT_SHADOW="${SCREENSHOT_SHADOW:-true}"
SCREENSHOT_BORDER="${SCREENSHOT_BORDER:-true}"
BORDER_WIDTH="${BORDER_WIDTH:-1}"
BORDER_COLOR="${BORDER_COLOR:-#E5E5E5}"

# ============================================================================
# CORE SCREENSHOT FUNCTIONS
# ============================================================================

# Capture the entire screen
capture_screen() {
    local output_path="$1"
    
    if [ -z "$output_path" ]; then
        echo "Error: Output path required"
        return 1
    fi
    
    screencapture -x "$output_path"
    
    if [ -f "$output_path" ]; then
        log_success "Captured screen: $output_path"
        return 0
    else
        log_error "Failed to capture screen"
        return 1
    fi
}

# Capture a specific window (interactive selection)
capture_window_interactive() {
    local output_path="$1"
    
    if [ -z "$output_path" ]; then
        echo "Error: Output path required"
        return 1
    fi
    
    # -w: window mode, -o: exclude shadow
    screencapture -w "$output_path"
    
    if [ -f "$output_path" ]; then
        log_success "Captured window: $output_path"
        return 0
    else
        log_error "Failed to capture window"
        return 1
    fi
}

# Capture the frontmost Cursor window
capture_cursor_window() {
    local output_path="$1"
    
    if [ -z "$output_path" ]; then
        echo "Error: Output path required"
        return 1
    fi
    
    # Ensure Cursor is frontmost
    osascript -e 'tell application "Cursor" to activate'
    sleep 0.5
    
    # Get window bounds and capture that exact region (no padding)
    local bounds
    bounds=$(osascript -e '
        tell application "System Events"
            tell process "Cursor"
                set frontmost to true
                delay 0.2
                try
                    set winPos to position of front window
                    set winSize to size of front window
                    set x to item 1 of winPos
                    set y to item 2 of winPos
                    set w to item 1 of winSize
                    set h to item 2 of winSize
                    return (x as text) & "," & (y as text) & "," & (w as text) & "," & (h as text)
                on error
                    return ""
                end try
            end tell
        end tell
    ' 2>/dev/null)
    
    if [ -n "$bounds" ] && [ "$bounds" != "" ]; then
        # Parse bounds and capture exact window region (no padding)
        local x y w h
        IFS=',' read -r x y w h <<< "$bounds"
        
        screencapture -x -R"$x,$y,$w,$h" "$output_path" 2>/dev/null
    else
        # Fallback: capture full screen
        log_warning "Could not get window bounds, capturing full screen"
        screencapture -x "$output_path"
    fi
    
    if [ -f "$output_path" ] && [ -s "$output_path" ]; then
        log_info "Captured: $(basename "$output_path")"
        return 0
    else
        log_error "Failed to capture Cursor window"
        return 1
    fi
}

# Capture a specific region of the screen
capture_region() {
    local output_path="$1"
    local x="$2"
    local y="$3"
    local width="$4"
    local height="$5"
    
    if [ -z "$output_path" ] || [ -z "$x" ] || [ -z "$y" ] || [ -z "$width" ] || [ -z "$height" ]; then
        echo "Error: All parameters required (output_path, x, y, width, height)"
        return 1
    fi
    
    # Capture region using -R flag
    screencapture -R"$x,$y,$width,$height" "$output_path"
    
    if [ -f "$output_path" ]; then
        log_success "Captured region: $output_path"
        return 0
    else
        log_error "Failed to capture region"
        return 1
    fi
}

# ============================================================================
# IMAGE PROCESSING FUNCTIONS (requires ImageMagick)
# ============================================================================

# Check if ImageMagick is available
has_imagemagick() {
    command -v convert &> /dev/null
}

# Add a border to an image
add_border() {
    local input_path="$1"
    local output_path="${2:-$input_path}"
    local border_width="${3:-$BORDER_WIDTH}"
    local border_color="${4:-$BORDER_COLOR}"
    
    if ! has_imagemagick; then
        log_warning "ImageMagick not installed, skipping border"
        return 0
    fi
    
    convert "$input_path" \
        -bordercolor "$border_color" \
        -border "$border_width" \
        "$output_path"
    
    log_info "Added border to: $(basename "$output_path")"
}

# Add rounded corners to an image
add_rounded_corners() {
    local input_path="$1"
    local output_path="${2:-$input_path}"
    local radius="${3:-12}"
    
    if ! has_imagemagick; then
        log_warning "ImageMagick not installed, skipping rounded corners"
        return 0
    fi
    
    # Get image dimensions
    local dimensions
    dimensions=$(identify -format "%wx%h" "$input_path")
    local width height
    width=$(echo "$dimensions" | cut -d'x' -f1)
    height=$(echo "$dimensions" | cut -d'x' -f2)
    
    convert "$input_path" \
        \( +clone -alpha extract \
            -draw "fill black polygon 0,0 0,$radius $radius,0 fill white circle $radius,$radius $radius,0" \
            \( +clone -flip \) -compose Multiply -composite \
            \( +clone -flop \) -compose Multiply -composite \
        \) -alpha off -compose CopyOpacity -composite \
        "$output_path"
    
    log_info "Added rounded corners to: $(basename "$output_path")"
}

# Add a drop shadow to an image
add_shadow() {
    local input_path="$1"
    local output_path="${2:-$input_path}"
    local shadow_opacity="${3:-60}"
    local shadow_blur="${4:-10}"
    local shadow_offset="${5:-5}"
    
    if ! has_imagemagick; then
        log_warning "ImageMagick not installed, skipping shadow"
        return 0
    fi
    
    convert "$input_path" \
        \( +clone -background black -shadow "${shadow_opacity}x${shadow_blur}+${shadow_offset}+${shadow_offset}" \) \
        +swap -background none -layers merge +repage \
        "$output_path"
    
    log_info "Added shadow to: $(basename "$output_path")"
}

# Resize image while maintaining aspect ratio
resize_image() {
    local input_path="$1"
    local output_path="${2:-$input_path}"
    local max_width="${3:-1200}"
    
    if ! has_imagemagick; then
        log_warning "ImageMagick not installed, skipping resize"
        return 0
    fi
    
    convert "$input_path" \
        -resize "${max_width}>" \
        "$output_path"
    
    log_info "Resized: $(basename "$output_path")"
}

# Optimize PNG file size
optimize_png() {
    local input_path="$1"
    
    # Try pngquant first (best compression)
    if command -v pngquant &> /dev/null; then
        pngquant --force --quality=65-80 --output "$input_path" "$input_path" 2>/dev/null
        log_info "Optimized with pngquant: $(basename "$input_path")"
        return 0
    fi
    
    # Fallback to optipng
    if command -v optipng &> /dev/null; then
        optipng -quiet "$input_path"
        log_info "Optimized with optipng: $(basename "$input_path")"
        return 0
    fi
    
    log_warning "No PNG optimizer found (pngquant or optipng)"
}

# ============================================================================
# ANNOTATION FUNCTIONS
# ============================================================================

# Add text annotation to image
add_annotation() {
    local input_path="$1"
    local output_path="${2:-$input_path}"
    local text="$3"
    local position="${4:-South}"  # North, South, East, West, Center, etc.
    local font_size="${5:-24}"
    local bg_color="${6:-#000000CC}"
    local text_color="${7:-white}"
    
    if ! has_imagemagick; then
        log_warning "ImageMagick not installed, skipping annotation"
        return 0
    fi
    
    convert "$input_path" \
        -gravity "$position" \
        -background "$bg_color" \
        -fill "$text_color" \
        -pointsize "$font_size" \
        -splice 0x40 \
        -annotate +0+10 "$text" \
        "$output_path"
    
    log_info "Added annotation to: $(basename "$output_path")"
}

# Add a numbered callout/badge to image
add_callout() {
    local input_path="$1"
    local output_path="${2:-$input_path}"
    local number="$3"
    local x="$4"
    local y="$5"
    local bg_color="${6:-#E85D04}"  # Accent primary color
    
    if ! has_imagemagick; then
        log_warning "ImageMagick not installed, skipping callout"
        return 0
    fi
    
    convert "$input_path" \
        -fill "$bg_color" \
        -draw "circle $x,$y $((x+15)),$y" \
        -fill white \
        -pointsize 16 \
        -gravity NorthWest \
        -annotate "+$((x-5))+$((y-8))" "$number" \
        "$output_path"
    
    log_info "Added callout #$number to: $(basename "$output_path")"
}

# ============================================================================
# BATCH PROCESSING
# ============================================================================

# Process all screenshots in a directory
process_screenshots() {
    local dir="$1"
    local add_borders="${2:-true}"
    local optimize="${3:-true}"
    
    if [ ! -d "$dir" ]; then
        log_error "Directory not found: $dir"
        return 1
    fi
    
    log_info "Processing screenshots in: $dir"
    
    find "$dir" -name "*.png" -type f | while read -r file; do
        if [ "$add_borders" = "true" ]; then
            add_border "$file"
        fi
        
        if [ "$optimize" = "true" ]; then
            optimize_png "$file"
        fi
    done
    
    log_success "Processed all screenshots in: $dir"
}

# ============================================================================
# UTILITY FUNCTIONS
# ============================================================================

# Get screenshot dimensions
get_dimensions() {
    local file="$1"
    
    if has_imagemagick; then
        identify -format "%wx%h" "$file"
    else
        # Fallback using sips (built into macOS)
        local width height
        width=$(sips -g pixelWidth "$file" | tail -1 | awk '{print $2}')
        height=$(sips -g pixelHeight "$file" | tail -1 | awk '{print $2}')
        echo "${width}x${height}"
    fi
}

# Get file size in human-readable format
get_file_size() {
    local file="$1"
    ls -lh "$file" | awk '{print $5}'
}

# Generate a thumbnail
generate_thumbnail() {
    local input_path="$1"
    local output_path="$2"
    local thumb_width="${3:-300}"
    
    if has_imagemagick; then
        convert "$input_path" -thumbnail "${thumb_width}x" "$output_path"
    else
        # Fallback using sips
        sips -Z "$thumb_width" "$input_path" --out "$output_path" 2>/dev/null
    fi
    
    log_info "Generated thumbnail: $(basename "$output_path")"
}

# ============================================================================
# WAIT FOR CURSOR READY
# ============================================================================

# Wait for Cursor to be ready (window visible and responsive)
wait_for_cursor_ready() {
    local max_attempts="${1:-10}"
    local attempt=0
    
    while [ $attempt -lt $max_attempts ]; do
        if osascript -e 'tell application "System Events" to (name of processes) contains "Cursor"' | grep -q "true"; then
            # Check if window is available
            if osascript -e 'tell application "Cursor" to count windows' 2>/dev/null | grep -q "[1-9]"; then
                log_info "Cursor is ready"
                return 0
            fi
        fi
        
        attempt=$((attempt + 1))
        sleep 0.5
    done
    
    log_warning "Cursor may not be fully ready"
    return 1
}

# ============================================================================
# EXPORTS (for sourcing)
# ============================================================================

# These functions are available when this script is sourced:
# - capture_screen
# - capture_window_interactive
# - capture_cursor_window
# - capture_region
# - add_border
# - add_rounded_corners
# - add_shadow
# - resize_image
# - optimize_png
# - add_annotation
# - add_callout
# - process_screenshots
# - get_dimensions
# - get_file_size
# - generate_thumbnail
# - wait_for_cursor_ready
