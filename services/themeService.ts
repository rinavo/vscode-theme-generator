import { GoogleGenAI, Type, Schema } from "@google/genai";
import { GeneratedTheme, DEFAULT_THEME, DualTheme, DEFAULT_DUAL_THEME } from "../types";

const COLOR_PROPERTIES = {
  "editor.background": { type: Type.STRING, description: "Hex code for editor background" },
  "editor.foreground": { type: Type.STRING, description: "Hex code for default text color" },
  "editor.lineHighlightBackground": { type: Type.STRING, description: "Hex code for current line highlight" },
  "editor.selectionBackground": { type: Type.STRING, description: "Hex code for text selection" },
  "editorCursor.foreground": { type: Type.STRING, description: "Hex code for cursor" },
  "editorLineNumber.foreground": { type: Type.STRING, description: "Hex code for line numbers" },
  "activityBar.background": { type: Type.STRING, description: "Hex code for the left-most icon bar" },
  "activityBar.foreground": { type: Type.STRING, description: "Hex code for activity bar icons" },
  "sideBar.background": { type: Type.STRING, description: "Hex code for the file explorer background" },
  "sideBar.foreground": { type: Type.STRING, description: "Hex code for file explorer text" },
  "sideBarTitle.foreground": { type: Type.STRING, description: "Hex code for sidebar headers" },
  "statusBar.background": { type: Type.STRING, description: "Hex code for the bottom status bar" },
  "statusBar.foreground": { type: Type.STRING, description: "Hex code for status bar text" },
  "titleBar.activeBackground": { type: Type.STRING, description: "Hex code for the top window bar" },
  "titleBar.activeForeground": { type: Type.STRING, description: "Hex code for title bar text" },
  "syntax.keyword": { type: Type.STRING, description: "Hex code for keywords like import, const, function" },
  "syntax.function": { type: Type.STRING, description: "Hex code for function names" },
  "syntax.string": { type: Type.STRING, description: "Hex code for strings" },
  "syntax.variable": { type: Type.STRING, description: "Hex code for variables" },
  "syntax.comment": { type: Type.STRING, description: "Hex code for comments" },
  "syntax.number": { type: Type.STRING, description: "Hex code for numbers" },
  "syntax.class": { type: Type.STRING, description: "Hex code for class names" },
  "syntax.tag": { type: Type.STRING, description: "Hex code for HTML/XML tags" }
};

const REQUIRED_COLORS = [
  "editor.background", "editor.foreground", "editor.lineHighlightBackground",
  "editor.selectionBackground", "editorCursor.foreground", "editorLineNumber.foreground",
  "activityBar.background", "activityBar.foreground", "sideBar.background",
  "sideBar.foreground", "statusBar.background", "statusBar.foreground",
  "titleBar.activeBackground", "syntax.keyword", "syntax.function",
  "syntax.string", "syntax.variable", "syntax.comment", "syntax.number",
  "syntax.class", "syntax.tag"
];

const DUAL_THEME_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING, description: "A creative name for the theme" },
    description: { type: Type.STRING, description: "A short description of the theme's mood" },
    darkColors: {
      type: Type.OBJECT,
      properties: COLOR_PROPERTIES,
      required: REQUIRED_COLORS
    },
    lightColors: {
      type: Type.OBJECT,
      properties: COLOR_PROPERTIES,
      required: REQUIRED_COLORS
    }
  },
  required: ["name", "description", "darkColors", "lightColors"]
};

export const generateTheme = async (prompt: string): Promise<DualTheme> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Create a comprehensive VS Code theme package based on this description: "${prompt}". 
      
      You must generate TWO cohesive color palettes:
      1. 'darkColors': A dark mode interpretation of the theme.
      2. 'lightColors': A light mode interpretation of the theme.
      
      Ensure high contrast and readability for both. 
      For the light theme, ensure backgrounds are light and text is dark. 
      For the dark theme, ensure backgrounds are dark.
      The colors should share the same "mood" or accent colors (e.g., if it's a "forest" theme, both should use greens, but with appropriate brightness for the background).
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: DUAL_THEME_SCHEMA,
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as DualTheme;
    }
    throw new Error("No response text");
  } catch (error) {
    console.error("Theme generation failed:", error);
    return DEFAULT_DUAL_THEME;
  }
};