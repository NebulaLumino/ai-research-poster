'use client';
import { useState } from 'react';

export default function ResearchPosterPage() {
  const [title, setTitle] = useState('');
  const [authors, setAuthors] = useState('');
  const [field, setField] = useState('');
  const [abstract, setAbstract] = useState('');
  const [conference, setConference] = useState('');
  const [posterSize, setPosterSize] = useState('A0');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !abstract.trim()) return;
    setLoading(true); setError(''); setResult('');
    const prompt = `Design a research poster layout and speaker notes for an academic conference.

Research Title: ${title}
Authors: ${authors || 'Not specified'}
Field: ${field || 'General'}
Conference: ${conference || 'General Academic Conference'}
Poster Size: ${posterSize}
Abstract / Summary:
${abstract}

Provide a complete research poster design including:

**POSTER LAYOUT RECOMMENDATION**
- Panel structure (number of columns: 3 or 4)
- Suggested layout grid
- Section order and hierarchy
- Visual hierarchy recommendations

**CONTENT SECTIONS** with character counts:
1. Title & Authors (large, eye-catching)
2. Introduction / Background (2-3 sentences + key citation)
3. Research Question / Objective (1-2 sentences)
4. Methods (brief, visual if possible)
5. Results (key findings with suggested figure/chart placeholders)
6. Discussion / Conclusions (2-3 key takeaways)
7. References (3-5 key citations)
8. Acknowledgments & Contact

**SPEAKER NOTES** for each section (1-2 minute talking points per section)
- What to say when presenting each panel
- Common questions to anticipate
- Key statistic or fact to emphasize

**DESIGN TIPS** — font sizes, color coding, visual elements`;
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-2xl">🗺️</div>
            <h1 className="text-3xl font-bold text-white">AI Research Poster Designer</h1>
          </div>
          <p className="text-gray-400 text-sm ml-13">Generate research poster layouts and speaker notes</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-5 backdrop-blur-sm">
            <h2 className="text-sm font-semibold text-orange-300 uppercase tracking-wider mb-4">Poster Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1.5 font-semibold uppercase tracking-wider">Research Title</label>
                <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Your research poster title" className="w-full bg-gray-800/70 border border-gray-700/60 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/70 focus:ring-1 focus:ring-orange-500/30 transition-all" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1.5 font-semibold uppercase tracking-wider">Authors</label>
                <input value={authors} onChange={e => setAuthors(e.target.value)} placeholder="Author names and affiliations" className="w-full bg-gray-800/70 border border-gray-700/60 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/70 focus:ring-1 focus:ring-orange-500/30 transition-all" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1.5 font-semibold uppercase tracking-wider">Academic Field</label>
                <input value={field} onChange={e => setField(e.target.value)} placeholder="e.g. Neuroscience, Economics" className="w-full bg-gray-800/70 border border-gray-700/60 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/70 focus:ring-1 focus:ring-orange-500/30 transition-all" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1.5 font-semibold uppercase tracking-wider">Conference</label>
                <input value={conference} onChange={e => setConference(e.target.value)} placeholder="e.g. IEEE VIS 2024" className="w-full bg-gray-800/70 border border-gray-700/60 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/70 focus:ring-1 focus:ring-orange-500/30 transition-all" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1.5 font-semibold uppercase tracking-wider">Poster Size</label>
                <select value={posterSize} onChange={e => setPosterSize(e.target.value)} className="w-full bg-gray-800/70 border border-gray-700/60 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500/70 focus:ring-1 focus:ring-orange-500/30 transition-all">
                  <option>A0 (33.1 × 46.8 in)</option>
                  <option>A1 (23.4 × 33.1 in)</option>
                  <option>B1 (27.8 × 39.4 in)</option>
                  <option>Custom</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1.5 font-semibold uppercase tracking-wider">Research Abstract / Summary</label>
              <textarea value={abstract} onChange={e => setAbstract(e.target.value)} placeholder="Paste your research abstract or a summary of your findings..." rows={8} className="w-full bg-gray-800/70 border border-gray-700/60 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/70 focus:ring-1 focus:ring-orange-500/30 transition-all resize-none" />
            </div>
          </div>
          <button type="submit" disabled={loading || !title.trim() || !abstract.trim()} className="w-full bg-orange-600 hover:bg-orange-500 disabled:bg-orange-900 disabled:cursor-not-allowed text-white text-sm font-semibold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2">
            {loading ? <><span className="animate-spin">⟳</span> Designing Poster...</> : <><>✦ Generate Poster Layout & Notes</></>}
          </button>
          {error && <div className="bg-red-900/20 border border-red-800/50 rounded-xl px-4 py-3 text-red-300 text-sm">{error}</div>}
        </form>
        {result && (
          <div className="mt-6 bg-gray-900/60 border border-gray-700/50 rounded-2xl p-5 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-orange-300 uppercase tracking-wider">Poster Layout & Speaker Notes</h3>
              <button onClick={() => navigator.clipboard.writeText(result)} className="text-xs text-gray-400 hover:text-white bg-gray-800/70 px-3 py-1.5 rounded-lg border border-gray-700/50">Copy</button>
            </div>
            <pre className="text-gray-300 text-sm whitespace-pre-wrap font-mono leading-relaxed bg-gray-950/60 rounded-xl p-4 border border-gray-800/50 overflow-auto max-h-[500px]">{result}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
