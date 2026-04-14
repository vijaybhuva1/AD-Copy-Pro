import React from 'react';
import { AdForm } from './components/AdForm';
import { AdResults } from './components/AdResults';
import { AdInputs, AdCopyOutput } from './types';
import { generateAdCopy } from './lib/gemini';
import { Toaster } from './components/ui/sonner';
import { motion, AnimatePresence } from 'motion/react';
import { Megaphone, Sparkles, History, LayoutDashboard, Settings, HelpCircle } from 'lucide-react';

export default function App() {
  const [results, setResults] = React.useState<AdCopyOutput | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const handleGenerate = async (inputs: AdInputs) => {
    setIsLoading(true);
    try {
      const data = await generateAdCopy(inputs);
      setResults(data);
      // Scroll to results on mobile
      if (window.innerWidth < 768) {
        setTimeout(() => {
          document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Toaster position="top-center" />
      
      {/* Sidebar - Desktop only */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-slate-200 hidden lg:flex flex-col p-6 z-20">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
            <Megaphone className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800">AdCopy Pro</span>
        </div>

        <nav className="space-y-2 flex-1">
          <NavItem icon={LayoutDashboard} label="Generator" active />
          <NavItem icon={History} label="History" />
          <NavItem icon={Settings} label="Settings" />
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-100">
          <NavItem icon={HelpCircle} label="Support" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 p-4 md:p-8 lg:p-12 max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-12">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase tracking-wider rounded-md">AI Powered</span>
                <span className="text-slate-400 text-[10px] font-medium uppercase tracking-wider">v2.0.4</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 mb-3">
                Stop Guessing. <br />
                <span className="text-indigo-600">Start Converting.</span>
              </h1>
              <p className="text-slate-500 text-lg max-w-xl leading-relaxed">
                Generate high-converting ad copy for Meta and Google Ads in seconds. 
                Powered by Gemini AI for maximum performance.
              </p>
            </div>
          </motion.div>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12">
          {/* Form Section */}
          <div className="xl:col-span-5">
            <AdForm onSubmit={handleGenerate} isLoading={isLoading} />
          </div>

          {/* Results Section */}
          <div id="results-section" className="xl:col-span-7">
            <AnimatePresence mode="wait">
              {results ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <AdResults results={results} />
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-12 rounded-3xl border-2 border-dashed border-slate-200 bg-white/50"
                >
                  <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                    <Sparkles className="w-10 h-10 text-slate-300" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">Ready to grow?</h3>
                  <p className="text-slate-400 max-w-xs">
                    Fill in the details on the left and click "Generate" to see the magic happen.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Background Decorative Elements */}
      <div className="fixed top-0 right-0 -z-10 w-[500px] h-[500px] bg-indigo-100/30 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
      <div className="fixed bottom-0 left-0 -z-10 w-[400px] h-[400px] bg-blue-100/20 blur-[100px] rounded-full -translate-x-1/2 translate-y-1/2" />
    </div>
  );
}

function NavItem({ icon: Icon, label, active = false }: { icon: any, label: string, active?: boolean }) {
  return (
    <button className={`
      w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
      ${active 
        ? 'bg-indigo-50 text-indigo-600 shadow-sm shadow-indigo-100' 
        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}
    `}>
      <Icon className={`w-5 h-5 ${active ? 'text-indigo-600' : 'text-slate-400'}`} />
      {label}
    </button>
  );
}
