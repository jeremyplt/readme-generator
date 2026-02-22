"use client";
import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    name: "", description: "", features: "", install: "npm install", usage: "npm run dev",
    tech: "", license: "MIT", author: "", badges: true, contributing: true, demo: "",
  });

  const generate = () => {
    let md = "";
    if (form.badges) {
      md += `![License](https://img.shields.io/badge/license-${form.license}-blue)\n`;
      if (form.author) md += `![Author](https://img.shields.io/badge/author-${form.author}-green)\n`;
      md += "\n";
    }
    md += `# ${form.name || "Project Name"}\n\n`;
    md += `${form.description || "A brief description of your project."}\n\n`;
    if (form.demo) md += `🔗 **[Live Demo](${form.demo})**\n\n`;
    if (form.features) {
      md += "## Features\n\n";
      form.features.split("\n").filter(Boolean).forEach((f) => { md += `- ${f.trim()}\n`; });
      md += "\n";
    }
    if (form.tech) {
      md += "## Tech Stack\n\n";
      form.tech.split(",").filter(Boolean).forEach((t) => { md += `- ${t.trim()}\n`; });
      md += "\n";
    }
    md += "## Getting Started\n\n";
    md += "### Installation\n\n```bash\n" + (form.install || "npm install") + "\n```\n\n";
    md += "### Usage\n\n```bash\n" + (form.usage || "npm run dev") + "\n```\n\n";
    if (form.contributing) {
      md += "## Contributing\n\n";
      md += "1. Fork the project\n2. Create your feature branch (`git checkout -b feature/amazing`)\n3. Commit your changes\n4. Push to the branch\n5. Open a Pull Request\n\n";
    }
    md += `## License\n\n${form.license}\n`;
    if (form.author) md += `\n## Author\n\n**${form.author}**\n`;
    return md;
  };

  const md = generate();

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">📄 README Generator</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <input placeholder="Project name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm" />
          <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm min-h-[60px]" />
          <textarea placeholder="Features (one per line)" value={form.features} onChange={(e) => setForm({ ...form, features: e.target.value })} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm min-h-[80px]" />
          <input placeholder="Tech stack (comma-separated)" value={form.tech} onChange={(e) => setForm({ ...form, tech: e.target.value })} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm" />
          <div className="grid grid-cols-2 gap-3">
            <input placeholder="Install command" value={form.install} onChange={(e) => setForm({ ...form, install: e.target.value })} className="bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm" />
            <input placeholder="Usage command" value={form.usage} onChange={(e) => setForm({ ...form, usage: e.target.value })} className="bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <input placeholder="Author" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} className="bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm" />
            <input placeholder="Demo URL" value={form.demo} onChange={(e) => setForm({ ...form, demo: e.target.value })} className="bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm" />
          </div>
          <select value={form.license} onChange={(e) => setForm({ ...form, license: e.target.value })} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm">
            {["MIT", "Apache-2.0", "GPL-3.0", "BSD-3-Clause", "ISC", "Unlicense"].map((l) => <option key={l}>{l}</option>)}
          </select>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.badges} onChange={(e) => setForm({ ...form, badges: e.target.checked })} /> Badges</label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.contributing} onChange={(e) => setForm({ ...form, contributing: e.target.checked })} /> Contributing section</label>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Preview</span>
            <button onClick={() => { navigator.clipboard.writeText(md); alert("Copied!"); }} className="bg-blue-600 hover:bg-blue-500 px-4 py-1.5 rounded-lg text-sm">📋 Copy</button>
          </div>
          <pre className="bg-gray-900 rounded-xl p-5 border border-gray-800 text-sm font-mono whitespace-pre-wrap overflow-auto max-h-[600px]">{md}</pre>
        </div>
      </div>
    </main>
  );
}
