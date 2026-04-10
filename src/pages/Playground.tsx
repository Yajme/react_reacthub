import { useState } from "react";
import { Download, RotateCcw, Copy, Play } from "lucide-react";

const templates: Record<string, string> = {
  "useState Counter": `import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)}
        style={{ marginRight: "8px", padding: "8px 16px", cursor: "pointer" }}>
        Increment
      </button>
      <button onClick={() => setCount(count - 1)}
        style={{ padding: "8px 16px", cursor: "pointer" }}>
        Decrement
      </button>
    </div>
  );
}`,

  "useEffect Fetch": `import { useState, useEffect } from "react";

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos/1")
      .then((res) => res.json())
      .then((json) => { setData(json); setLoading(false); });
  }, []);

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      {loading ? <p>Loading...</p> : <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  );
}`,

  "Custom Hook": `import { useState, useEffect } from "react";

function useWindowSize() {
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const handler = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  return size;
}

export default function App() {
  const { width, height } = useWindowSize();
  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h2>Window Size</h2>
      <p>Width: {width}px</p>
      <p>Height: {height}px</p>
    </div>
  );
}`,

  "Context Provider": `import { createContext, useContext, useState } from "react";

const ThemeContext = createContext("light");

function ThemedBox() {
  const theme = useContext(ThemeContext);
  return (
    <div style={{
      padding: "1rem",
      background: theme === "dark" ? "#1a1a1a" : "#f0f0f0",
      color: theme === "dark" ? "white" : "black",
      borderRadius: "8px"
    }}>
      Current theme: {theme}
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={theme}>
      <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
        <button onClick={() => setTheme(t => t === "light" ? "dark" : "light")}
          style={{ marginBottom: "1rem", padding: "8px 16px", cursor: "pointer" }}>
          Toggle Theme
        </button>
        <ThemedBox />
      </div>
    </ThemeContext.Provider>
  );
}`,
};

const defaultCode = `import { useState } from "react";

export default function App() {
  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h2>Hello from Playground!</h2>
      <p>Edit this code and click Run Code.</p>
    </div>
  );
}`;

const Playground = () => {
  const [code, setCode] = useState(defaultCode);
  const [output, setOutput] = useState<string | null>(null);
  const [activeTemplate, setActiveTemplate] = useState<string | null>(null);

  const handleRun = () => {
    // Strip imports and convert to blob URL for iframe
    const strippedCode = code
      .replace(/import\s+.*?from\s+['"]react['"]/g, "")
      .replace(/export default /g, "");

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
          <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
          <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
        </head>
        <body>
          <div id="root"></div>
          <script type="text/babel">
            const { useState, useEffect, useContext, createContext } = React;
            ${strippedCode}
            ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));
          </script>
        </body>
      </html>
    `;
    setOutput(html);
  };

  const handleReset = () => {
    setCode(defaultCode);
    setOutput(null);
    setActiveTemplate(null);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
  };

  const handleExport = () => {
    const blob = new Blob([code], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "App.jsx";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleTemplate = (name: string) => {
    setActiveTemplate(name);
    setCode(templates[name]);
    setOutput(null);
  };

  return (
    <div className="container">
      <div className="min-h-screen text-white p-8 flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-white font-bold">React Playground</h3>
            <p className="text-zinc-400 text-sm">
              Experiment with React code in real-time
            </p>
          </div>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-zinc-300 hover:border-white/20 transition-colors"
          >
            <Download size={16} />
            Export
          </button>
        </div>

        {/* Editor + Preview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Editor */}
          <div className="bg-[#111827] border border-white/10 rounded-2xl overflow-hidden flex flex-col">
            {/* Editor Top Bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <span className="text-zinc-400 text-sm">App.jsx</span>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleReset}
                  className="text-zinc-400 hover:text-white transition-colors"
                  title="Reset"
                >
                  <RotateCcw size={15} />
                </button>
                <button
                  onClick={handleCopy}
                  className="text-zinc-400 hover:text-white transition-colors"
                  title="Copy"
                >
                  <Copy size={15} />
                </button>
              </div>
            </div>

            {/* Textarea */}
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              className="flex-1 bg-transparent text-zinc-300 text-sm font-mono p-4 outline-none resize-none min-h-64 leading-relaxed"
            />

            {/* Run Button */}
            <div className="p-4 border-t border-white/10">
              <button
                onClick={handleRun}
                className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-white font-semibold py-3 rounded-xl transition-colors duration-200"
              >
                <Play size={16} />
                Run Code
              </button>
            </div>
          </div>

          {/* Preview */}
          <div className="bg-white border border-white/10 rounded-2xl overflow-hidden flex flex-col">
            {/* Preview Top Bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
              <span className="text-gray-500 text-sm">Preview</span>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="w-3 h-3 rounded-full bg-green-500" />
              </div>
            </div>

            {/* Preview Content */}
            {output ? (
              <iframe
                srcDoc={output}
                className="flex-1 w-full min-h-64 border-none"
                sandbox="allow-scripts"
                title="preview"
              />
            ) : (
              <div className="flex-1 flex items-center justify-center min-h-64">
                <p className="text-gray-400 text-sm">
                  Click "Run Code" to see the output
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Templates */}
        <div className="flex flex-col gap-3">
          <p className="text-zinc-500 text-sm">Quick Templates</p>
          <div className="flex flex-wrap gap-3">
            {Object.keys(templates).map((name) => (
              <button
                key={name}
                onClick={() => handleTemplate(name)}
                className={`px-4 py-2 rounded-xl text-sm border transition-all duration-200
                ${
                  activeTemplate === name
                    ? "bg-white/10 border-white/30 text-white"
                    : "bg-white/5 border-white/10 text-zinc-400 hover:border-white/20 hover:text-white"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Playground;
