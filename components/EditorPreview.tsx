import React from 'react';
import { GeneratedTheme } from '../types';
import { FileIcon, Search, GitBranch, Terminal, Menu, X, Minus, Square, Settings, Bell, ChevronRight, ChevronDown } from 'lucide-react';

interface EditorPreviewProps {
  theme: GeneratedTheme;
}

const EditorPreview: React.FC<EditorPreviewProps> = ({ theme }) => {
  const c = theme.colors;

  // Generate a style object for CSS variables to easily map colors
  const styleVars = {
    '--editor-bg': c["editor.background"],
    '--editor-fg': c["editor.foreground"],
    '--activity-bg': c["activityBar.background"],
    '--activity-fg': c["activityBar.foreground"],
    '--sidebar-bg': c["sideBar.background"],
    '--sidebar-fg': c["sideBar.foreground"],
    '--statusbar-bg': c["statusBar.background"],
    '--statusbar-fg': c["statusBar.foreground"],
    '--titlebar-bg': c["titleBar.activeBackground"],
    '--titlebar-fg': c["titleBar.activeForeground"],
    '--line-hl': c["editor.lineHighlightBackground"],
    '--selection': c["editor.selectionBackground"],
    '--ln-fg': c["editorLineNumber.foreground"],
    
    // Syntax
    '--syn-kw': c["syntax.keyword"],
    '--syn-fn': c["syntax.function"],
    '--syn-str': c["syntax.string"],
    '--syn-var': c["syntax.variable"],
    '--syn-cmt': c["syntax.comment"],
    '--syn-num': c["syntax.number"],
    '--syn-cls': c["syntax.class"],
    '--syn-tag': c["syntax.tag"],
  } as React.CSSProperties;

  return (
    <div 
      className="w-full h-full flex flex-col overflow-hidden shadow-2xl rounded-lg border border-white/10 text-[13px]"
      style={styleVars}
    >
      {/* Title Bar */}
      <div style={{ backgroundColor: 'var(--titlebar-bg)', color: 'var(--titlebar-fg)' }} className="h-8 flex items-center justify-between px-3 select-none shrink-0">
        <div className="flex items-center space-x-2 opacity-80">
           <img src="https://upload.wikimedia.org/wikipedia/commons/9/9a/Visual_Studio_Code_1.35_icon.svg" className="w-4 h-4" alt="vscode" />
           <span className="text-xs font-medium">App.tsx - chroma-code</span>
        </div>
        <div className="flex space-x-2">
          <Minus size={14} className="opacity-70 hover:opacity-100" />
          <Square size={12} className="opacity-70 hover:opacity-100" />
          <X size={14} className="opacity-70 hover:opacity-100" />
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Activity Bar */}
        <div style={{ backgroundColor: 'var(--activity-bg)', color: 'var(--activity-fg)' }} className="w-12 flex flex-col items-center py-3 space-y-6 shrink-0">
          <FileIcon size={24} className="opacity-100 border-l-2 border-current pl-3 w-full" />
          <Search size={24} className="opacity-50 hover:opacity-100 transition-opacity" />
          <GitBranch size={24} className="opacity-50 hover:opacity-100 transition-opacity" />
          <div className="flex-1" />
          <Settings size={24} className="opacity-50 hover:opacity-100 transition-opacity" />
        </div>

        {/* Side Bar */}
        <div style={{ backgroundColor: 'var(--sidebar-bg)', color: 'var(--sidebar-fg)' }} className="w-60 flex flex-col shrink-0">
          <div className="h-9 px-4 flex items-center text-xs font-bold uppercase tracking-wider opacity-80">Explorer</div>
          <div className="px-2 py-1 flex items-center space-x-1 cursor-pointer hover:bg-white/5">
             <ChevronDown size={14} />
             <span className="font-bold text-xs">CHROMA-CODE</span>
          </div>
          <div className="pl-4">
            <div className="flex items-center space-x-1 py-1 cursor-pointer hover:bg-white/5">
                <ChevronRight size={14} className="opacity-70" />
                <span className="text-blue-400">src</span>
            </div>
            <div className="pl-4">
                <div className="flex items-center space-x-2 py-1 cursor-pointer hover:bg-white/5">
                    <span className="text-yellow-400 text-xs">TS</span>
                    <span>App.tsx</span>
                </div>
                <div className="flex items-center space-x-2 py-1 cursor-pointer hover:bg-white/5 opacity-70">
                    <span className="text-yellow-400 text-xs">TS</span>
                    <span>types.ts</span>
                </div>
                <div className="flex items-center space-x-2 py-1 cursor-pointer hover:bg-white/5 opacity-70">
                    <span className="text-purple-400 text-xs">CSS</span>
                    <span>styles.css</span>
                </div>
            </div>
          </div>
        </div>

        {/* Editor Area */}
        <div style={{ backgroundColor: 'var(--editor-bg)', color: 'var(--editor-fg)' }} className="flex-1 flex flex-col overflow-hidden relative">
          {/* Tabs */}
          <div style={{ backgroundColor: 'var(--titlebar-bg)' }} className="flex h-9 shrink-0">
            <div style={{ backgroundColor: 'var(--editor-bg)' }} className="px-3 flex items-center space-x-2 border-t-2 border-blue-400 min-w-[120px]">
              <span className="text-yellow-400 text-xs">TS</span>
              <span className="text-sm">App.tsx</span>
              <X size={12} className="ml-auto opacity-70 hover:opacity-100 cursor-pointer" />
            </div>
            <div className="px-3 flex items-center space-x-2 opacity-60 min-w-[120px] hover:bg-white/5 cursor-pointer">
              <span className="text-yellow-400 text-xs">TS</span>
              <span className="text-sm">types.ts</span>
            </div>
          </div>

          {/* Breadcrumbs */}
          <div className="h-6 flex items-center px-4 text-xs opacity-60 space-x-2 shrink-0">
            <span>src</span>
            <ChevronRight size={10} />
            <span>App.tsx</span>
            <ChevronRight size={10} />
            <span>ThemeGenerator</span>
          </div>

          {/* Code */}
          <div className="flex-1 overflow-auto font-mono text-sm p-4 vscode-scrollbar">
             <CodeLine num={1} content={<><span style={{color: 'var(--syn-kw)'}}>import</span> React, {'{'} <span style={{color: 'var(--syn-cls)'}}>useState</span> {'}'} <span style={{color: 'var(--syn-kw)'}}>from</span> <span style={{color: 'var(--syn-str)'}}>'react'</span>;</>} />
             <CodeLine num={2} content={<><span style={{color: 'var(--syn-kw)'}}>import</span> {'{'} <span style={{color: 'var(--syn-cls)'}}>Theme</span> {'}'} <span style={{color: 'var(--syn-kw)'}}>from</span> <span style={{color: 'var(--syn-str)'}}>'./types'</span>;</>} />
             <CodeLine num={3} content={<>&nbsp;</>} />
             <CodeLine num={4} content={<><span style={{color: 'var(--syn-cmt)'}}>// Use Gemini to generate themes</span></>} />
             <CodeLine num={5} content={<><span style={{color: 'var(--syn-kw)'}}>export const</span> <span style={{color: 'var(--syn-fn)'}}>ThemeGenerator</span> = () <span style={{color: 'var(--syn-kw)'}}>=&gt;</span> {'{'}</>} />
             
             <CodeLine num={6} active content={<>  <span style={{color: 'var(--syn-kw)'}}>const</span> [active, setActive] = <span style={{color: 'var(--syn-cls)'}}>useState</span>&lt;<span style={{color: 'var(--syn-cls)'}}>boolean</span>&gt;(<span style={{color: 'var(--syn-kw)'}}>false</span>);</>} />
             
             <CodeLine num={7} content={<>&nbsp;</>} />
             <CodeLine num={8} content={<>  <span style={{color: 'var(--syn-kw)'}}>return</span> (</>} />
             <CodeLine num={9} content={<>    &lt;<span style={{color: 'var(--syn-tag)'}}>div</span> className=<span style={{color: 'var(--syn-str)'}}>"container"</span>&gt;</>} />
             <CodeLine num={10} content={<>      &lt;<span style={{color: 'var(--syn-tag)'}}>h1</span>&gt;Hello World&lt;/<span style={{color: 'var(--syn-tag)'}}>h1</span>&gt;</>} />
             <CodeLine num={11} content={<>      &lt;<span style={{color: 'var(--syn-tag)'}}>Button</span> onClick={'{'}() <span style={{color: 'var(--syn-kw)'}}>=&gt;</span> <span style={{color: 'var(--syn-fn)'}}>setActive</span>(<span style={{color: 'var(--syn-kw)'}}>true</span>){'}'} /&gt;</>} />
             <CodeLine num={12} content={<>    &lt;/<span style={{color: 'var(--syn-tag)'}}>div</span>&gt;</>} />
             <CodeLine num={13} content={<>  );</>} />
             <CodeLine num={14} content={<>{'}'};</>} />
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div style={{ backgroundColor: 'var(--statusbar-bg)', color: 'var(--statusbar-fg)' }} className="h-6 flex items-center justify-between px-3 text-xs shrink-0 z-10">
        <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
                <GitBranch size={10} />
                <span>main*</span>
            </div>
            <div className="flex items-center space-x-1">
                <div className="w-3 h-3 rounded-full border border-current flex items-center justify-center text-[8px]">0</div>
                <span>0</span>
            </div>
        </div>
        <div className="flex items-center space-x-4">
            <span>Ln 6, Col 43</span>
            <span>UTF-8</span>
            <span>TypeScript React</span>
            <Bell size={12} />
        </div>
      </div>
    </div>
  );
};

const CodeLine: React.FC<{ num: number; content: React.ReactNode; active?: boolean }> = ({ num, content, active }) => (
    <div className={`flex w-full ${active ? 'bg-[var(--line-hl)]' : ''}`}>
        <div className="w-10 text-right pr-4 shrink-0 select-none text-[var(--ln-fg)] font-mono">{num}</div>
        <div className="whitespace-pre font-mono">{content}</div>
    </div>
)

export default EditorPreview;