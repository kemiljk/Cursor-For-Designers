-- Cursor Control AppleScript
-- Provides functions to control Cursor application for screenshot automation

-- ============================================================================
-- UTILITY FUNCTIONS
-- ============================================================================

on delay_ms(milliseconds)
	delay (milliseconds / 1000)
end delay_ms

-- ============================================================================
-- APPLICATION CONTROL
-- ============================================================================

on launch_cursor()
	tell application "Cursor"
		activate
	end tell
	delay 2 -- Wait for app to fully launch
end launch_cursor

on quit_cursor()
	tell application "Cursor"
		quit
	end tell
end quit_cursor

on focus_cursor()
	tell application "Cursor"
		activate
	end tell
	delay 0.5
end focus_cursor

on is_cursor_running()
	tell application "System Events"
		return (name of processes) contains "Cursor"
	end tell
end is_cursor_running

-- ============================================================================
-- WINDOW MANAGEMENT
-- ============================================================================

on get_cursor_window_id()
	tell application "System Events"
		tell process "Cursor"
			set frontWindow to front window
			return id of frontWindow
		end tell
	end tell
end get_cursor_window_id

on maximize_cursor_window()
	tell application "System Events"
		tell process "Cursor"
			set frontmost to true
			delay 0.3
			-- Try to maximize/zoom the window
			try
				click menu item "Zoom" of menu "Window" of menu bar 1
			end try
		end tell
	end tell
	delay 0.5
end maximize_cursor_window

on set_cursor_window_size(w, h)
	tell application "System Events"
		tell process "Cursor"
			set frontmost to true
			delay 0.3
			try
				set size of front window to {w, h}
				set position of front window to {100, 100}
			end try
		end tell
	end tell
	delay 0.5
end set_cursor_window_size

on close_all_windows()
	-- Close ALL Cursor windows
	-- Keep closing windows until none remain (or until Cursor prevents further closing)
	tell application "System Events"
		tell process "Cursor"
			set frontmost to true
			delay 0.3
			-- Close windows by repeatedly pressing Cmd+W
			-- Keep closing until no more windows can be closed
			repeat 20 times
				try
					set windowCount to count of windows
					if windowCount = 0 then exit repeat
					-- Close the front window
					keystroke "w" using {command down}
					delay 0.3
					-- Check if window count changed (if not, we can't close more)
					set newWindowCount to count of windows
					if newWindowCount = windowCount then
						-- Window didn't close, might be the last one - try one more time
						keystroke "w" using {command down}
						delay 0.3
						-- If still the same, exit
						if (count of windows) = newWindowCount then exit repeat
					end if
				on error
					exit repeat
				end try
			end repeat
		end tell
	end tell
	delay 0.5
end close_all_windows

on open_fresh_window()
	-- Open a fresh new window with no history
	-- Use Cmd+Shift+N for new window (or Cmd+N if that doesn't work)
	tell application "System Events"
		tell process "Cursor"
			set frontmost to true
			delay 0.3
			-- Try Cmd+Shift+N first (new window in VS Code/Cursor)
			try
				keystroke "n" using {command down, shift down}
				delay 1.5
			on error
				-- Fallback to Cmd+N
				keystroke "n" using {command down}
				delay 1.5
			end try
		end tell
	end tell
	delay 0.5
end open_fresh_window

on reset_to_fresh_window()
	-- Close ALL windows and open a fresh one
	-- Strategy: Close all existing windows completely, then open a fresh window
	focus_cursor()
	delay 0.5
	
	-- Close all existing windows
	close_all_windows()
	delay 0.5
	
	-- Now open a fresh window
	open_fresh_window()
	delay 1.5
	
	-- Ensure the window is ready and focused
	focus_cursor()
	delay 0.5
	
	-- Ensure we have a clean state by pressing escape a few times
	repeat 3 times
		press_escape()
		delay 0.2
	end repeat
end reset_to_fresh_window

-- ============================================================================
-- KEYBOARD SHORTCUTS
-- ============================================================================

on press_key(keyCode, modifiers)
	tell application "System Events"
		tell process "Cursor"
			set frontmost to true
			delay 0.2
			key code keyCode using modifiers
		end tell
	end tell
	delay 0.5
end press_key

on press_keystroke(keyChar, modifiers)
	tell application "System Events"
		tell process "Cursor"
			set frontmost to true
			delay 0.2
			keystroke keyChar using modifiers
		end tell
	end tell
	delay 0.5
end press_keystroke

-- Common Cursor shortcuts
on open_command_palette()
	-- Cmd+Shift+P
	press_keystroke("p", {command down, shift down})
	delay 0.5
end open_command_palette

on open_quick_open()
	-- Cmd+P
	press_keystroke("p", {command down})
	delay 0.5
end open_quick_open

on open_ai_chat()
	-- Cmd+L
	press_keystroke("l", {command down})
	delay 0.5
end open_ai_chat

on close_ai_chat()
	-- Escape to close
	tell application "System Events"
		tell process "Cursor"
			key code 53 -- Escape
		end tell
	end tell
	delay 0.3
end close_ai_chat

on open_inline_edit()
	-- Cmd+K
	press_keystroke("k", {command down})
	delay 0.5
end open_inline_edit

on open_inline_ai_edit()
	-- Select current line, then open inline AI edit (Shift+Option+Cmd+E)
	tell application "System Events"
		tell process "Cursor"
			set frontmost to true
			delay 0.2
			-- Move to beginning of line (Cmd+Left)
			key code 123 using {command down}
			delay 0.1
			-- Select to end of line (Shift+Cmd+Right)
			key code 124 using {command down, shift down}
			delay 0.3
			-- Open inline AI edit with Shift+Option+Cmd+E
			keystroke "e" using {command down, option down, shift down}
		end tell
	end tell
	delay 0.5
end open_inline_ai_edit

on toggle_terminal()
	-- Cmd+` (backtick)
	press_keystroke("`", {command down})
	delay 0.5
end toggle_terminal

on toggle_sidebar()
	-- Cmd+B
	press_keystroke("b", {command down})
	delay 0.3
end toggle_sidebar

on ensure_terminal_open()
	-- Ensure terminal is open
	-- After setup_clean_state, terminal is typically closed
	-- Pattern: Toggle once to open (if closed) or close (if open)
	-- To be safe: toggle twice to return to original, then toggle once to flip
	-- This ensures we end in opposite of start state
	-- If start=CLOSED: CLOSED->OPEN->CLOSED->OPEN = OPEN ✓
	-- If start=OPEN: OPEN->CLOSED->OPEN->CLOSED = CLOSED ✗
	-- Doesn't guarantee OPEN, but works if starting closed (common case)
	tell application "System Events"
		tell process "Cursor"
			set frontmost to true
			delay 0.2
		end tell
	end tell
	-- Triple toggle: ensures flip from start (works if starting closed)
	toggle_terminal()
	delay 0.3
	toggle_terminal()
	delay 0.3
	toggle_terminal()
	delay 0.5
end ensure_terminal_open

on ensure_terminal_closed()
	-- Ensure terminal is closed
	-- Pattern: Toggle once (closes if open, opens if closed)
	-- Since terminal is often open when we want to close it, single toggle usually works
	tell application "System Events"
		tell process "Cursor"
			set frontmost to true
			delay 0.2
		end tell
	end tell
	toggle_terminal()
	delay 0.3
end ensure_terminal_closed

on ensure_sidebar_open()
	-- Ensure sidebar is open
	-- After setup_clean_state, sidebar is typically open, but we ensure it
	-- Pattern: Triple toggle to flip from start (works if starting closed)
	tell application "System Events"
		tell process "Cursor"
			set frontmost to true
			delay 0.2
		end tell
	end tell
	toggle_sidebar()
	delay 0.3
	toggle_sidebar()
	delay 0.3
	toggle_sidebar()
	delay 0.3
end ensure_sidebar_open

on ensure_sidebar_closed()
	-- Ensure sidebar is closed
	-- Pattern: Single toggle (closes if open, opens if closed)
	tell application "System Events"
		tell process "Cursor"
			set frontmost to true
			delay 0.2
		end tell
	end tell
	toggle_sidebar()
	delay 0.3
end ensure_sidebar_closed

on save_file()
	-- Cmd+S
	press_keystroke("s", {command down})
	delay 0.3
end save_file

on open_settings()
	-- Cmd+,
	press_keystroke(",", {command down})
	delay 0.5
end open_settings

on close_tab()
	-- Cmd+W
	press_keystroke("w", {command down})
	delay 0.3
end close_tab

-- ============================================================================
-- TEXT INPUT
-- ============================================================================

on type_text(textToType)
	tell application "System Events"
		tell process "Cursor"
			set frontmost to true
			delay 0.2
			keystroke textToType
		end tell
	end tell
	delay 0.3
end type_text

on type_text_slowly(textToType, delayBetweenChars)
	tell application "System Events"
		tell process "Cursor"
			set frontmost to true
			delay 0.2
			repeat with c in (characters of textToType)
				keystroke c
				delay delayBetweenChars
			end repeat
		end tell
	end tell
	delay 0.3
end type_text_slowly

on press_enter()
	tell application "System Events"
		tell process "Cursor"
			key code 36 -- Return/Enter
		end tell
	end tell
	delay 0.3
end press_enter

on press_escape()
	tell application "System Events"
		tell process "Cursor"
			key code 53 -- Escape
		end tell
	end tell
	delay 0.3
end press_escape

on clear_line()
	-- Clear current line in terminal (Ctrl+U)
	tell application "System Events"
		tell process "Cursor"
			set frontmost to true
			delay 0.1
			keystroke "u" using {control down}
		end tell
	end tell
	delay 0.2
end clear_line

-- ============================================================================
-- COMMAND PALETTE ACTIONS
-- ============================================================================

on run_command_palette_action(actionName)
	-- Run a command via Command Palette
	-- This provides explicit control over UI state (not toggle-based)
	open_command_palette()
	delay 0.5
	type_text(actionName)
	delay 0.3
	press_enter()
	delay 0.5
end run_command_palette_action

on show_sidebar()
	-- Explicitly show sidebar (not toggle)
	run_command_palette_action("View: Show Explorer")
end show_sidebar

on close_panel()
	-- Explicitly close bottom panel (terminal, etc.)
	run_command_palette_action("View: Close Panel")
end close_panel

on open_terminal_panel()
	-- Explicitly open a new terminal (not toggle)
	run_command_palette_action("Terminal: Create New Terminal")
end open_terminal_panel

-- ============================================================================
-- FILE OPERATIONS
-- ============================================================================

on open_folder(folderPath)
	-- Open a folder in Cursor in the CURRENT window (not a new window)
	-- folderPath should be an absolute POSIX path
	tell application "System Events"
		tell process "Cursor"
			set frontmost to true
			delay 0.5
			
			-- Click File menu to open folder in current window
			try
				click menu bar item "File" of menu bar 1
				delay 0.5
				click menu item "Open Folder…" of menu "File" of menu bar 1
				delay 1.5
			on error
				-- Fallback: Use Cmd+O
				keystroke "o" using {command down}
				delay 1.5
			end try
		end tell
	end tell
	
	-- Wait for the file dialog to appear, then navigate to the path
	delay 1.5
	
	tell application "System Events"
		tell process "Cursor"
			-- Use Cmd+Shift+G to show "Go to folder" dialog
			keystroke "g" using {command down, shift down}
			delay 1
			
			-- Type the absolute path
			keystroke folderPath
			delay 0.8
			
			-- Press Enter to navigate to the folder
			key code 36
			delay 1.5
			
			-- Press Enter again to open/confirm
			key code 36
			delay 1.5
		end tell
	end tell
	
	delay 2.5 -- Wait for folder to load in the current window
end open_folder

on open_file_via_quick_open(fileName)
	open_quick_open()
	delay 0.3
	type_text(fileName)
	delay 0.5
	press_enter()
	delay 0.5
end open_file_via_quick_open

-- ============================================================================
-- TERMINAL OPERATIONS
-- ============================================================================

on ensure_terminal_visible()
	-- Make sure terminal is showing (always open)
	ensure_terminal_open()
end ensure_terminal_visible

on run_terminal_command(cmd)
	ensure_terminal_visible()
	delay 0.3
	type_text(cmd)
	delay 0.2
	press_enter()
	delay 1 -- Wait for command to start
end run_terminal_command

-- ============================================================================
-- UI STATE SETUP
-- ============================================================================

on cleanup_ui()
	-- Just press escape multiple times to close dialogs
	-- Does NOT reset window or close project
	-- Use this to dismiss any open dialogs, palettes, or overlays
	focus_cursor()
	repeat 5 times
		press_escape()
		delay 0.2
	end repeat
end cleanup_ui

on setup_clean_state()
	-- Clean up UI state WITHOUT resetting window
	-- Keeps the current project open, just closes dialogs and ensures sidebar visible
	cleanup_ui()
	show_sidebar()
end setup_clean_state

on setup_for_interface_screenshot()
	-- Set up Cursor for a nice interface overview screenshot
	-- Uses explicit commands (not toggles) for predictable state
	cleanup_ui()
	show_sidebar()
	close_panel()
end setup_for_interface_screenshot

on setup_for_ai_chat_screenshot()
	cleanup_ui()
	show_sidebar()
	open_ai_chat()
	delay 0.5
end setup_for_ai_chat_screenshot

on setup_for_terminal_screenshot()
	-- Set up for terminal screenshot
	-- Uses explicit command to open terminal (not toggle)
	cleanup_ui()
	open_terminal_panel()
	delay 0.5
end setup_for_terminal_screenshot

-- ============================================================================
-- MAIN HANDLER (for command-line invocation)
-- ============================================================================

on run argv
	if (count of argv) = 0 then
		return "Usage: osascript cursor-control.scpt <command> [args...]"
	end if
	
	set cmd to item 1 of argv
	
	if cmd = "launch" then
		launch_cursor()
		return "Cursor launched"
		
	else if cmd = "quit" then
		quit_cursor()
		return "Cursor quit"
		
	else if cmd = "focus" then
		focus_cursor()
		return "Cursor focused"
		
	else if cmd = "open-folder" then
		if (count of argv) < 2 then
			return "Error: open-folder requires a path argument"
		end if
		set folderPath to item 2 of argv
		open_folder(folderPath)
		return "Folder opened: " & folderPath
		
	else if cmd = "open-file" then
		if (count of argv) < 2 then
			return "Error: open-file requires a filename argument"
		end if
		open_file_via_quick_open(item 2 of argv)
		return "File opened"
		
	else if cmd = "ai-chat" then
		open_ai_chat()
		return "AI chat opened"
		
	else if cmd = "close-chat" then
		close_ai_chat()
		return "AI chat closed"
		
	else if cmd = "inline-edit" then
		open_inline_edit()
		return "Inline edit opened"
		
	else if cmd = "inline-ai-edit" then
		open_inline_ai_edit()
		return "Inline AI edit opened (with line selected)"
		
	else if cmd = "terminal" then
		toggle_terminal()
		return "Terminal toggled"
		
	else if cmd = "terminal-open" then
		ensure_terminal_open()
		return "Terminal opened"
		
	else if cmd = "terminal-close" then
		ensure_terminal_closed()
		return "Terminal closed"
		
	else if cmd = "sidebar" then
		toggle_sidebar()
		return "Sidebar toggled"
		
	else if cmd = "sidebar-open" then
		ensure_sidebar_open()
		return "Sidebar opened"
		
	else if cmd = "sidebar-close" then
		ensure_sidebar_closed()
		return "Sidebar closed"
		
	else if cmd = "settings" then
		open_settings()
		return "Settings opened"
		
	else if cmd = "type" then
		if (count of argv) < 2 then
			return "Error: type requires text argument"
		end if
		type_text(item 2 of argv)
		return "Text typed"
		
	else if cmd = "enter" then
		press_enter()
		return "Enter pressed"
		
	else if cmd = "escape" then
		press_escape()
		return "Escape pressed"
		
	else if cmd = "clear-line" then
		clear_line()
		return "Line cleared"
		
	else if cmd = "run-command" then
		if (count of argv) < 2 then
			return "Error: run-command requires a command argument"
		end if
		run_terminal_command(item 2 of argv)
		return "Command executed"
		
	else if cmd = "cleanup-ui" then
		cleanup_ui()
		return "UI cleaned up (dialogs closed)"
		
	else if cmd = "show-sidebar" then
		show_sidebar()
		return "Sidebar shown"
		
	else if cmd = "close-panel" then
		close_panel()
		return "Panel closed"
		
	else if cmd = "open-terminal-panel" then
		open_terminal_panel()
		return "Terminal panel opened"
		
	else if cmd = "setup-clean" then
		setup_clean_state()
		return "Clean state set up"
		
	else if cmd = "setup-interface" then
		setup_for_interface_screenshot()
		return "Interface screenshot state set up"
		
	else if cmd = "setup-chat" then
		setup_for_ai_chat_screenshot()
		return "AI chat screenshot state set up"
		
	else if cmd = "setup-terminal" then
		setup_for_terminal_screenshot()
		return "Terminal screenshot state set up"
		
	else if cmd = "maximize" then
		maximize_cursor_window()
		return "Window maximized"
		
	else if cmd = "resize" then
		if (count of argv) < 3 then
			return "Error: resize requires width and height arguments"
		end if
		set_cursor_window_size((item 2 of argv) as integer, (item 3 of argv) as integer)
		return "Window resized"
		
	else if cmd = "command-palette" then
		open_command_palette()
		return "Command palette opened"
		
	else if cmd = "quick-open" then
		open_quick_open()
		return "Quick open opened"
		
	else if cmd = "close-all-windows" then
		close_all_windows()
		return "All windows closed"
		
	else if cmd = "open-fresh-window" then
		open_fresh_window()
		return "Fresh window opened"
		
	else if cmd = "reset-window" then
		reset_to_fresh_window()
		return "Reset to fresh window"
		
	else
		return "Unknown command: " & cmd
	end if
end run
