export interface ThemeColors {
  // Base Colors
  "editor.background": string;
  "editor.foreground": string;
  "editor.lineHighlightBackground": string;
  "editor.selectionBackground": string;
  "editorCursor.foreground": string;
  "editorLineNumber.foreground": string;
  
  // UI Layout
  "activityBar.background": string;
  "activityBar.foreground": string;
  "sideBar.background": string;
  "sideBar.foreground": string;
  "sideBarTitle.foreground": string;
  "statusBar.background": string;
  "statusBar.foreground": string;
  "titleBar.activeBackground": string;
  "titleBar.activeForeground": string;
  
  // Syntax Highlighting (simplified mapping)
  "syntax.keyword": string;
  "syntax.function": string;
  "syntax.string": string;
  "syntax.variable": string;
  "syntax.comment": string;
  "syntax.number": string;
  "syntax.class": string;
  "syntax.tag": string;
}

export interface GeneratedTheme {
  name: string;
  type: 'dark' | 'light';
  colors: ThemeColors;
  description?: string;
}

export interface DualTheme {
  name: string;
  description: string;
  darkColors: ThemeColors;
  lightColors: ThemeColors;
}

export const DEFAULT_THEME: GeneratedTheme = {
  name: "Default Dark",
  type: "dark",
  description: "A classic dark theme for coding.",
  colors: {
    "editor.background": "#1e1e1e",
    "editor.foreground": "#d4d4d4",
    "editor.lineHighlightBackground": "#2d2d30",
    "editor.selectionBackground": "#264f78",
    "editorCursor.foreground": "#aeafad",
    "editorLineNumber.foreground": "#858585",
    "activityBar.background": "#333333",
    "activityBar.foreground": "#ffffff",
    "sideBar.background": "#252526",
    "sideBar.foreground": "#cccccc",
    "sideBarTitle.foreground": "#bbbbbb",
    "statusBar.background": "#007acc",
    "statusBar.foreground": "#ffffff",
    "titleBar.activeBackground": "#3c3c3c",
    "titleBar.activeForeground": "#cccccc",
    "syntax.keyword": "#569cd6",
    "syntax.function": "#dcdcaa",
    "syntax.string": "#ce9178",
    "syntax.variable": "#9cdcfe",
    "syntax.comment": "#6a9955",
    "syntax.number": "#b5cea8",
    "syntax.class": "#4ec9b0",
    "syntax.tag": "#569cd6"
  }
};

export const SOLARIZED_LIGHT: GeneratedTheme = {
  name: "Solarized Light",
  type: "light",
  description: "Clean, consistent, low contrast light theme.",
  colors: {
    "editor.background": "#fdf6e3",
    "editor.foreground": "#657b83",
    "editor.lineHighlightBackground": "#eee8d5",
    "editor.selectionBackground": "#eee8d5",
    "editorCursor.foreground": "#657b83",
    "editorLineNumber.foreground": "#93a1a1",
    "activityBar.background": "#eee8d5",
    "activityBar.foreground": "#586e75",
    "sideBar.background": "#eee8d5",
    "sideBar.foreground": "#586e75",
    "sideBarTitle.foreground": "#586e75",
    "statusBar.background": "#eee8d5",
    "statusBar.foreground": "#586e75",
    "titleBar.activeBackground": "#eee8d5",
    "titleBar.activeForeground": "#586e75",
    "syntax.keyword": "#859900",
    "syntax.function": "#268bd2",
    "syntax.string": "#2aa198",
    "syntax.variable": "#268bd2",
    "syntax.comment": "#93a1a1",
    "syntax.number": "#d33682",
    "syntax.class": "#b58900",
    "syntax.tag": "#268bd2"
  }
};

export const MONOKAI: GeneratedTheme = {
  name: "Monokai",
  type: "dark",
  description: "High contrast, vibrant colors.",
  colors: {
    "editor.background": "#272822",
    "editor.foreground": "#f8f8f2",
    "editor.lineHighlightBackground": "#3e3d32",
    "editor.selectionBackground": "#49483e",
    "editorCursor.foreground": "#f8f8f0",
    "editorLineNumber.foreground": "#90908a",
    "activityBar.background": "#272822",
    "activityBar.foreground": "#f8f8f2",
    "sideBar.background": "#272822",
    "sideBar.foreground": "#cccccc",
    "sideBarTitle.foreground": "#cccccc",
    "statusBar.background": "#171814",
    "statusBar.foreground": "#f8f8f2",
    "titleBar.activeBackground": "#1e1f1c",
    "titleBar.activeForeground": "#f8f8f2",
    "syntax.keyword": "#f92672",
    "syntax.function": "#a6e22e",
    "syntax.string": "#e6db74",
    "syntax.variable": "#f8f8f2",
    "syntax.comment": "#75715e",
    "syntax.number": "#ae81ff",
    "syntax.class": "#a6e22e",
    "syntax.tag": "#f92672"
  }
};

export const PRESETS: Record<string, GeneratedTheme> = {
  "Default Dark": DEFAULT_THEME,
  "Solarized Light": SOLARIZED_LIGHT,
  "Monokai": MONOKAI
};

export const DEFAULT_DUAL_THEME: DualTheme = {
  name: "Default Code",
  description: "Standard VS Code experience with both Dark and Light modes.",
  darkColors: DEFAULT_THEME.colors,
  lightColors: SOLARIZED_LIGHT.colors
};