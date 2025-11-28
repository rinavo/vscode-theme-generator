import React, { useState } from 'react';
import { generateTheme } from './services/themeService';
import { GeneratedTheme, DEFAULT_THEME, ThemeColors, PRESETS, DualTheme, DEFAULT_DUAL_THEME, SOLARIZED_LIGHT } from './types';
import EditorPreview from './components/EditorPreview';
import { Sparkles, Download, Copy, RefreshCw, Palette, Github, Loader2, Sliders, Wand2, Sun, Moon, X, Check } from 'lucide-react';

// Utility to convert our flat theme to a valid VS Code JSON structure for download
const convertToVsCodeJson = (theme: GeneratedTheme) => {
  return {
    name: theme.name,
    type: theme.type,
    colors: {
      "editor.background": theme.colors["editor.background"],
      "editor.foreground": theme.colors["editor.foreground"],
      "editor.lineHighlightBackground": theme.colors["editor.lineHighlightBackground"],
      "editor.selectionBackground": theme.colors["editor.selectionBackground"],
      "editorCursor.foreground": theme.colors["editorCursor.foreground"],
      "editorLineNumber.foreground": theme.colors["editorLineNumber.foreground"],
      "activityBar.background": theme.colors["activityBar.background"],
      "activityBar.foreground": theme.colors["activityBar.foreground"],
      "sideBar.background": theme.colors["sideBar.background"],
      "sideBar.foreground": theme.colors["sideBar.foreground"],
      "sideBarTitle.foreground": theme.colors["sideBarTitle.foreground"],
      "statusBar.background": theme.colors["statusBar.background"],
      "statusBar.foreground": theme.colors["statusBar.foreground"],
      "titleBar.activeBackground": theme.colors["titleBar.activeBackground"],
      "titleBar.activeForeground": theme.colors["titleBar.activeForeground"],
    },
    tokenColors: [
      {
        scope: ["keyword", "storage", "variable.language"],
        settings: { foreground: theme.colors["syntax.keyword"], fontStyle: "bold" }
      },
      {
        scope: ["entity.name.function", "support.function"],
        settings: { foreground: theme.colors["syntax.function"] }
      },
      {
        scope: ["string", "string.template"],
        settings: { foreground: theme.colors["syntax.string"] }
      },
      {
        scope: ["variable", "variable.parameter"],
        settings: { foreground: theme.colors["syntax.variable"] }
      },
      {
        scope: ["comment", "punctuation.definition.comment"],
        settings: { foreground: theme.colors["syntax.comment"], fontStyle: "italic" }
      },
      {
        scope: ["constant.numeric", "constant.language"],
        settings: { foreground: theme.colors["syntax.number"] }
      },
      {
        scope: ["entity.name.type", "support.class"],
        settings: { foreground: theme.colors["syntax.class"] }
      },
      {
        scope: ["entity.name.tag", "support.class.component"],
        settings: { foreground: theme.colors["syntax.tag"] }
      }
    ]
  };
};

const ColorPicker = ({ label, value, onChange }: { label: string, value: string, onChange: (val: string) => void }) => (
  <div className="flex items-center justify-between group">
    <label className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors">{label}</label>
    <div className="flex items-center gap-2">
      <span className="text-[10px] font-mono text-gray-500 hidden group-hover:block uppercase">{value}</span>
      <div className="relative w-6 h-6 rounded-full overflow-hidden border border-gray-600 shadow-sm cursor-pointer hover:scale-110 transition-transform">
        <input 
          type="color" 
          value={value} 
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 w-[150%] h-[150%] -top-1/4 -left-1/4 p-0 m-0 cursor-pointer"
        />
      </div>
    </div>
  </div>
);

const ThemeDetailsModal = ({ dualTheme, onClose, onSave }: { dualTheme: DualTheme, onClose: () => void, onSave: (name: string, desc: string, preferredMode: 'dark'|'light') => void }) => {
  const [name, setName] = useState(dualTheme.name);
  const [desc, setDesc] = useState(dualTheme.description || "");
  const [preferredMode, setPreferredMode] = useState<'dark'|'light'>('dark');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#161b22] border border-gray-700 rounded-xl shadow-2xl p-6 w-full max-w-md space-y-5 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white">
          <X size={16} />
        </button>
        
        <div className="space-y-1">
           <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles size={18} className="text-blue-400" />
              Theme Generated!
           </h3>
           <p className="text-xs text-gray-400">We've created both Dark and Light versions.</p>
        </div>
        
        <div className="space-y-4">
             <div>
                <label className="text-xs uppercase text-gray-500 font-semibold mb-1 block">Theme Name</label>
                <input 
                    value={name} 
                    onChange={e => setName(e.target.value)}
                    className="w-full bg-[#0d1117] border border-gray-700 rounded-md p-2.5 text-sm text-white focus:border-blue-500 outline-none transition-colors"
                />
             </div>
             <div>
                <label className="text-xs uppercase text-gray-500 font-semibold mb-1 block">Description</label>
                <textarea 
                    value={desc} 
                    onChange={e => setDesc(e.target.value)}
                    className="w-full bg-[#0d1117] border border-gray-700 rounded-md p-2.5 text-sm text-white focus:border-blue-500 outline-none h-24 resize-none transition-colors placeholder:text-gray-700"
                    placeholder="Describe your theme..."
                    autoFocus
                />
             </div>
             <div>
                <label className="text-xs uppercase text-gray-500 font-semibold mb-1 block">Preferred Starting Mode</label>
                <div className="flex bg-[#0d1117] p-1 rounded-md border border-gray-700">
                  <button 
                    onClick={() => setPreferredMode('dark')}
                    className={`flex-1 py-1.5 text-xs rounded font-medium transition-all ${preferredMode === 'dark' ? 'bg-gray-700 text-white shadow' : 'text-gray-400 hover:text-gray-300'}`}
                  >
                    <div className="flex items-center justify-center gap-2">
                       <Moon size={12} /> Dark
                    </div>
                  </button>
                  <button 
                    onClick={() => setPreferredMode('light')}
                    className={`flex-1 py-1.5 text-xs rounded font-medium transition-all ${preferredMode === 'light' ? 'bg-gray-200 text-gray-900 shadow' : 'text-gray-400 hover:text-gray-300'}`}
                  >
                     <div className="flex items-center justify-center gap-2">
                       <Sun size={12} /> Light
                    </div>
                  </button>
                </div>
             </div>
        </div>

        <div className="flex gap-3 pt-2">
            <button onClick={onClose} className="flex-1 py-2.5 text-sm font-medium text-gray-400 hover:text-white bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors">
              Customize Later
            </button>
            <button onClick={() => onSave(name, desc, preferredMode)} className="flex-1 py-2.5 text-sm font-medium bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2">
              <Check size={16} />
              Save & Edit
            </button>
        </div>
      </div>
    </div>
  )
}

const SAMPLE_PROMPTS = [
  "Cyberpunk neon city with pink and cyan",
  "Deep ocean abyss, high contrast",
  "Soft pastel sakura garden",
  "Warm coffee latte tones",
  "Midnight purple and gold luxury"
];

export default function App() {
  // We now store the entire dual theme (both modes)
  const [dualTheme, setDualTheme] = useState<DualTheme>(DEFAULT_DUAL_THEME);
  // We track which mode is currently active/visible
  const [activeMode, setActiveMode] = useState<'dark' | 'light'>('dark');
  
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<DualTheme[]>([DEFAULT_DUAL_THEME]);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'generate' | 'customize'>('generate');
  const [showSaveModal, setShowSaveModal] = useState(false);

  // Derive the current "GeneratedTheme" object for previews and downloads based on active mode
  const currentTheme: GeneratedTheme = {
    name: dualTheme.name,
    description: dualTheme.description,
    type: activeMode,
    colors: activeMode === 'dark' ? dualTheme.darkColors : dualTheme.lightColors
  };

  const handleGenerate = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!prompt.trim() || loading) return;

    setLoading(true);
    const newDualTheme = await generateTheme(prompt);
    setDualTheme(newDualTheme);
    setHistory(prev => [newDualTheme, ...prev].slice(0, 10)); // Keep last 10
    setLoading(false);
    setShowSaveModal(true);
  };

  const handleDownload = () => {
    const json = convertToVsCodeJson(currentTheme);
    const blob = new Blob([JSON.stringify(json, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentTheme.name.toLowerCase().replace(/\s+/g, '-')}-${activeMode}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopy = () => {
    const json = convertToVsCodeJson(currentTheme);
    navigator.clipboard.writeText(JSON.stringify(json, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const loadHistoryItem = (item: DualTheme) => {
    setDualTheme(item);
    setActiveTab('customize');
  };

  const handleColorChange = (key: keyof ThemeColors, value: string) => {
    // Only update colors for the active mode
    setDualTheme(prev => ({
      ...prev,
      darkColors: activeMode === 'dark' ? { ...prev.darkColors, [key]: value } : prev.darkColors,
      lightColors: activeMode === 'light' ? { ...prev.lightColors, [key]: value } : prev.lightColors,
    }));
  };

  const handleBaseThemeChange = (presetName: string) => {
    const preset = PRESETS[presetName];
    if (preset) {
      // If user picks a preset, we fill the active mode with it
      // For the inactive mode, we default to a standard placeholder (Default Dark or Solarized Light)
      // to ensure the DualTheme structure is valid.
      const isDarkPreset = preset.type === 'dark';
      
      setDualTheme({
        name: preset.name,
        description: preset.description || "",
        darkColors: isDarkPreset ? preset.colors : DEFAULT_THEME.colors,
        lightColors: !isDarkPreset ? preset.colors : SOLARIZED_LIGHT.colors
      });
      setActiveMode(preset.type);
    }
  };

  const handleSaveDetails = (name: string, desc: string, preferredMode: 'dark' | 'light') => {
    setDualTheme(prev => ({
        ...prev,
        name,
        description: desc
    }));
    setActiveMode(preferredMode);
    setShowSaveModal(false);
    setActiveTab('customize');
  };

  return (
    <div className="flex h-screen w-full bg-[#0d1117] text-gray-300 font-sans selection:bg-blue-500/30">
      {showSaveModal && (
        <ThemeDetailsModal 
            dualTheme={dualTheme} 
            onClose={() => setShowSaveModal(false)} 
            onSave={handleSaveDetails} 
        />
      )}

      {/* Left Panel: Controls */}
      <div className="w-full md:w-[450px] flex flex-col border-r border-gray-800 bg-[#161b22] relative z-20 shadow-xl">
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Palette size={18} className="text-white" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">ChromaCode</h1>
          </div>
          <p className="text-sm text-gray-500">AI-Powered VS Code Theme Generator</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-gray-800">
          <button
            onClick={() => setActiveTab('generate')}
            className={`flex-1 py-3 text-xs font-medium uppercase tracking-wider flex items-center justify-center gap-2 transition-colors ${
              activeTab === 'generate' 
                ? 'text-white border-b-2 border-blue-500 bg-gray-800/20' 
                : 'text-gray-500 hover:text-gray-300 hover:bg-gray-800/10'
            }`}
          >
            <Wand2 size={14} />
            AI Generator
          </button>
          <button
            onClick={() => setActiveTab('customize')}
            className={`flex-1 py-3 text-xs font-medium uppercase tracking-wider flex items-center justify-center gap-2 transition-colors ${
              activeTab === 'customize' 
                ? 'text-white border-b-2 border-blue-500 bg-gray-800/20' 
                : 'text-gray-500 hover:text-gray-300 hover:bg-gray-800/10'
            }`}
          >
            <Sliders size={14} />
            Customize
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
          
          {/* AI Generator Tab */}
          {activeTab === 'generate' && (
            <div className="space-y-8 animate-in fade-in duration-300">
              {/* Input Section */}
              <form onSubmit={handleGenerate} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400 uppercase tracking-wider">Describe your theme</label>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g. A foggy forest in the morning, muted greens and grays..."
                    className="w-full h-32 bg-[#0d1117] border border-gray-700 rounded-lg p-4 text-sm focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none resize-none transition-all placeholder:text-gray-600 text-white"
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleGenerate();
                        }
                    }}
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={loading || !prompt.trim()}
                  className="w-full h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold rounded-lg shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-[0.98]"
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>Generating Dual Theme...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles size={18} />
                      <span>Generate Magic</span>
                    </>
                  )}
                </button>
              </form>

              {/* Suggestions */}
              <div className="space-y-3">
                <label className="text-xs font-semibold text-gray-500 uppercase">Try these prompts</label>
                <div className="flex flex-wrap gap-2">
                  {SAMPLE_PROMPTS.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => setPrompt(s)}
                      className="px-3 py-1.5 text-xs bg-gray-800/50 hover:bg-gray-700 border border-gray-700 rounded-full transition-colors text-left"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

               {/* History */}
              {history.length > 0 && (
                <div className="space-y-3 pt-4 border-t border-gray-800">
                  <label className="text-xs font-semibold text-gray-500 uppercase flex items-center gap-2">
                      <RefreshCw size={12} />
                      Recent Generations
                  </label>
                  <div className="space-y-2">
                      {history.map((h, i) => (
                        <div 
                          key={i} 
                          onClick={() => loadHistoryItem(h)}
                          className={`group p-3 rounded-md border cursor-pointer transition-all flex items-center gap-3 ${dualTheme === h ? 'bg-blue-500/10 border-blue-500/50' : 'bg-gray-800/30 border-gray-800 hover:border-gray-600'}`}
                        >
                          {/* Show split circle for dual theme */}
                          <div className="w-8 h-8 rounded-full shadow-inner shrink-0 overflow-hidden relative border border-gray-700">
                            <div className="absolute inset-0 w-1/2 bg-current" style={{ color: h.darkColors["editor.background"] }}></div>
                            <div className="absolute inset-0 left-1/2 w-1/2 bg-current" style={{ color: h.lightColors["editor.background"] }}></div>
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-medium text-gray-200 truncate">{h.name}</h4>
                            <p className="text-xs text-gray-500 truncate">Dark & Light included</p>
                          </div>
                          {dualTheme === h && <div className="w-2 h-2 rounded-full bg-blue-500"></div>}
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Customize Tab */}
          {activeTab === 'customize' && (
             <div className="space-y-8 animate-in fade-in duration-300">
                
                {/* General Info Editing */}
                <div className="space-y-3">
                   <label className="text-xs font-semibold text-gray-500 uppercase">General Info</label>
                   <div className="grid grid-cols-1 gap-3">
                        <input 
                            value={dualTheme.name} 
                            onChange={(e) => setDualTheme(p => ({...p, name: e.target.value}))}
                            placeholder="Theme Name"
                            className="bg-[#0d1117] border border-gray-700 text-gray-300 text-sm rounded-lg p-2.5 outline-none focus:border-blue-500"
                        />
                        <textarea 
                            value={dualTheme.description || ""} 
                            onChange={(e) => setDualTheme(p => ({...p, description: e.target.value}))}
                            placeholder="Theme Description"
                            className="bg-[#0d1117] border border-gray-700 text-gray-300 text-sm rounded-lg p-2.5 outline-none focus:border-blue-500 h-20 resize-none"
                        />
                   </div>
                </div>

                {/* Mode Toggle */}
                <div className="space-y-3">
                   <label className="text-xs font-semibold text-gray-500 uppercase">Active Mode Editing</label>
                   <div className="flex bg-gray-800/50 p-1 rounded-lg border border-gray-700">
                      <button
                         onClick={() => setActiveMode('dark')}
                         className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-xs font-medium transition-all ${activeMode === 'dark' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-gray-300'}`}
                      >
                        <Moon size={14} /> Dark Mode
                      </button>
                      <button
                         onClick={() => setActiveMode('light')}
                         className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-xs font-medium transition-all ${activeMode === 'light' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:text-gray-300'}`}
                      >
                        <Sun size={14} /> Light Mode
                      </button>
                   </div>
                   <p className="text-[10px] text-gray-500 px-1">Switching modes allows you to edit and preview that specific version.</p>
                </div>

                {/* Base Theme Selector */}
                <div className="space-y-3">
                  <label className="text-xs font-semibold text-gray-500 uppercase">Reset Current Mode to Preset</label>
                  <select 
                    onChange={(e) => handleBaseThemeChange(e.target.value)}
                    className="w-full bg-[#0d1117] border border-gray-700 text-gray-300 text-sm rounded-lg p-2.5 outline-none focus:border-blue-500"
                    value="" // Always show placeholder to act as an action
                  >
                    <option value="" disabled>Select a preset to apply...</option>
                    {Object.keys(PRESETS).map(key => (
                      <option key={key} value={key}>{key}</option>
                    ))}
                  </select>
                </div>

                {/* Interface Colors */}
                <div className="space-y-3 pt-4 border-t border-gray-800">
                  <label className="text-xs font-semibold text-gray-500 uppercase flex items-center gap-2">
                    <Sliders size={12} />
                    {activeMode === 'dark' ? 'Dark' : 'Light'} Interface Colors
                  </label>
                  <div className="grid grid-cols-1 gap-4 bg-gray-800/30 p-4 rounded-lg border border-gray-800">
                    <ColorPicker 
                      label="Editor Background" 
                      value={currentTheme.colors["editor.background"]} 
                      onChange={(v) => handleColorChange("editor.background", v)} 
                    />
                    <ColorPicker 
                      label="Editor Text" 
                      value={currentTheme.colors["editor.foreground"]} 
                      onChange={(v) => handleColorChange("editor.foreground", v)} 
                    />
                    <ColorPicker 
                      label="Sidebar Background" 
                      value={currentTheme.colors["sideBar.background"]} 
                      onChange={(v) => handleColorChange("sideBar.background", v)} 
                    />
                     <ColorPicker 
                      label="Activity Bar Icons" 
                      value={currentTheme.colors["activityBar.foreground"]} 
                      onChange={(v) => handleColorChange("activityBar.foreground", v)} 
                    />
                  </div>
                </div>

                 {/* Syntax Highlighting */}
                 <div className="space-y-3 pt-4 border-t border-gray-800">
                  <label className="text-xs font-semibold text-gray-500 uppercase flex items-center gap-2">
                    <Wand2 size={12} />
                    {activeMode === 'dark' ? 'Dark' : 'Light'} Syntax Colors
                  </label>
                  <div className="grid grid-cols-1 gap-4 bg-gray-800/30 p-4 rounded-lg border border-gray-800">
                    <ColorPicker 
                      label="Keywords (import, return)" 
                      value={currentTheme.colors["syntax.keyword"]} 
                      onChange={(v) => handleColorChange("syntax.keyword", v)} 
                    />
                    <ColorPicker 
                      label="Strings" 
                      value={currentTheme.colors["syntax.string"]} 
                      onChange={(v) => handleColorChange("syntax.string", v)} 
                    />
                    <ColorPicker 
                      label="Comments" 
                      value={currentTheme.colors["syntax.comment"]} 
                      onChange={(v) => handleColorChange("syntax.comment", v)} 
                    />
                     <ColorPicker 
                      label="Variables" 
                      value={currentTheme.colors["syntax.variable"]} 
                      onChange={(v) => handleColorChange("syntax.variable", v)} 
                    />
                  </div>
                </div>
             </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-800 text-xs text-gray-600 flex justify-between items-center bg-[#161b22]">
            <span>Powered by Gemini 2.5 Flash</span>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-gray-400">
                <Github size={16} />
            </a>
        </div>
      </div>

      {/* Right Panel: Preview */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#0d1117] h-screen overflow-hidden">
        {/* Toolbar */}
        <div className="h-16 border-b border-gray-800 flex items-center justify-between px-8 bg-[#0d1117]">
          <div>
            <div className="flex items-center gap-2">
               <h2 className="text-lg font-bold text-white">{currentTheme.name}</h2>
               <span className={`text-[10px] px-2 py-0.5 rounded-full border ${activeMode === 'dark' ? 'border-gray-700 bg-gray-800 text-gray-300' : 'border-yellow-900/30 bg-yellow-500/10 text-yellow-500'}`}>
                 {activeMode.toUpperCase()}
               </span>
            </div>
            <p className="text-xs text-gray-500 max-w-md truncate">{currentTheme.description || "Custom AI Generated Theme"}</p>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={handleCopy}
              className="px-4 py-2 text-sm font-medium text-gray-300 bg-gray-800 hover:bg-gray-700 rounded-md transition-colors flex items-center gap-2"
            >
              {copied ? <span className="text-green-400">Copied!</span> : <><Copy size={16} /> Copy JSON</>}
            </button>
            <button 
              onClick={handleDownload}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-md transition-colors flex items-center gap-2 shadow-lg shadow-blue-900/20"
            >
              <Download size={16} /> Download .json
            </button>
          </div>
        </div>

        {/* Preview Area */}
        <div className="flex-1 p-8 overflow-hidden flex items-center justify-center bg-grid-pattern relative">
          {/* Subtle grid background for the canvas */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ 
              backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', 
              backgroundSize: '20px 20px' 
          }}></div>
          
          <div className="w-full max-w-5xl h-[600px] relative z-10 transition-all duration-500 ease-in-out">
             <EditorPreview theme={currentTheme} />
          </div>
        </div>
      </div>

    </div>
  );
}