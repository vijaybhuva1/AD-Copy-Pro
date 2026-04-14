import { AdCopyOutput } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Copy, Check, Facebook, Instagram, Search, MousePointer2, Zap } from 'lucide-react';
import React from 'react';
import { toast } from 'sonner';

interface AdResultsProps {
  results: AdCopyOutput;
}

export function AdResults({ results }: AdResultsProps) {
  const [copiedIndex, setCopiedIndex] = React.useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(id);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const ResultSection = ({ title, items, icon: Icon, idPrefix }: { title: string, items: string[], icon: any, idPrefix: string }) => (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="w-5 h-5 text-indigo-600" />
        <h3 className="text-lg font-bold text-slate-800">{title}</h3>
      </div>
      <div className="grid gap-4">
        {items.map((item, index) => {
          const id = `${idPrefix}-${index}`;
          return (
            <div key={id} className="group relative p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-md transition-all duration-200">
              <p className="text-slate-700 whitespace-pre-wrap leading-relaxed pr-10">{item}</p>
              <Button
                size="icon"
                variant="ghost"
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => copyToClipboard(item, id)}
              >
                {copiedIndex === id ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );

  const copyAll = () => {
    const allText = [
      '--- PRIMARY TEXT ---',
      ...results.primaryText,
      '\n--- HEADLINES ---',
      ...results.headlines,
      '\n--- HOOKS ---',
      ...results.hooks,
      '\n--- DESCRIPTIONS ---',
      ...results.descriptions,
      '\n--- CTA OPTIONS ---',
      ...results.ctaOptions
    ].join('\n');
    
    navigator.clipboard.writeText(allText);
    toast.success('All copy variations copied to clipboard!');
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">Generated Copy</h2>
        <Button variant="outline" size="sm" onClick={copyAll} className="gap-2">
          <Copy className="w-4 h-4" />
          Copy All
        </Button>
      </div>

      <Tabs defaultValue="primary" className="w-full">
        <TabsList className="grid grid-cols-5 w-full mb-8 bg-slate-100 p-1 rounded-xl">
          <TabsTrigger value="primary" className="rounded-lg">Primary</TabsTrigger>
          <TabsTrigger value="headlines" className="rounded-lg">Headlines</TabsTrigger>
          <TabsTrigger value="hooks" className="rounded-lg">Hooks</TabsTrigger>
          <TabsTrigger value="descriptions" className="rounded-lg">Desc</TabsTrigger>
          <TabsTrigger value="cta" className="rounded-lg">CTA</TabsTrigger>
        </TabsList>

        <TabsContent value="primary">
          <ResultSection title="Primary Text Variations" items={results.primaryText} icon={Facebook} idPrefix="primary" />
        </TabsContent>

        <TabsContent value="headlines">
          <ResultSection title="Punchy Headlines" items={results.headlines} icon={Search} idPrefix="headline" />
        </TabsContent>

        <TabsContent value="hooks">
          <ResultSection title="Scroll-Stopping Hooks" items={results.hooks} icon={Zap} idPrefix="hook" />
        </TabsContent>

        <TabsContent value="descriptions">
          <ResultSection title="Supportive Descriptions" items={results.descriptions} icon={Instagram} idPrefix="desc" />
        </TabsContent>

        <TabsContent value="cta">
          <ResultSection title="Call to Action Options" items={results.ctaOptions} icon={MousePointer2} idPrefix="cta" />
        </TabsContent>
      </Tabs>

      <Card className="border-indigo-100 bg-indigo-50/30">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-indigo-800 flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Pro Tip
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-indigo-700/80 leading-relaxed">
            Mix and match these variations to find the perfect combination for your audience. 
            A/B testing different hooks with the same primary text often yields the best results.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
