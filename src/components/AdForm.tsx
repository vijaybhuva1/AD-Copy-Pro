import React from 'react';
import { AdInputs, AdLanguage, AdObjective, AdTone } from '../types';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Sparkles, Loader2 } from 'lucide-react';

interface AdFormProps {
  onSubmit: (inputs: AdInputs) => void;
  isLoading: boolean;
}

export function AdForm({ onSubmit, isLoading }: AdFormProps) {
  const [formData, setFormData] = React.useState<AdInputs>({
    productName: '',
    targetAudience: '',
    location: '',
    language: 'English',
    objective: 'Sales',
    features: '',
    offer: '',
    tone: 'Professional',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Card className="border-none shadow-xl bg-white/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl font-bold text-slate-800">
          <Sparkles className="w-6 h-6 text-indigo-600" />
          Campaign Details
        </CardTitle>
        <CardDescription>
          Fill in your product details to generate high-converting ad copy.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="productName">Product/Service Name</Label>
              <Input
                id="productName"
                placeholder="e.g. AdCopy Pro AI"
                value={formData.productName}
                onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="targetAudience">Target Audience</Label>
              <Input
                id="targetAudience"
                placeholder="e.g. Small Business Owners"
                value={formData.targetAudience}
                onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label htmlFor="language">Language</Label>
              <Select
                value={formData.language}
                onValueChange={(value: AdLanguage) => setFormData({ ...formData, language: value })}
              >
                <SelectTrigger id="language">
                  <SelectValue placeholder="Select Language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="English">English</SelectItem>
                  <SelectItem value="Gujarati">Gujarati</SelectItem>
                  <SelectItem value="Hinglish">Hinglish</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="objective">Ad Objective</Label>
              <Select
                value={formData.objective}
                onValueChange={(value: AdObjective) => setFormData({ ...formData, objective: value })}
              >
                <SelectTrigger id="objective">
                  <SelectValue placeholder="Select Objective" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Leads">Leads</SelectItem>
                  <SelectItem value="Sales">Sales</SelectItem>
                  <SelectItem value="Awareness">Awareness</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="tone">Tone</Label>
              <Select
                value={formData.tone}
                onValueChange={(value: AdTone) => setFormData({ ...formData, tone: value })}
              >
                <SelectTrigger id="tone">
                  <SelectValue placeholder="Select Tone" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Professional">Professional</SelectItem>
                  <SelectItem value="Emotional">Emotional</SelectItem>
                  <SelectItem value="Aggressive">Aggressive</SelectItem>
                  <SelectItem value="Friendly">Friendly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Location (Optional)</Label>
            <Input
              id="location"
              placeholder="e.g. Mumbai, India"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="features">Key Features or Benefits</Label>
            <Textarea
              id="features"
              placeholder="List your top 3-5 features or benefits..."
              className="min-h-[100px]"
              value={formData.features}
              onChange={(e) => setFormData({ ...formData, features: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="offer">Offer (Discount / USP / None)</Label>
            <Input
              id="offer"
              placeholder="e.g. 50% Off for first 100 customers"
              value={formData.offer}
              onChange={(e) => setFormData({ ...formData, offer: e.target.value })}
            />
          </div>

          <Button 
            type="submit" 
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-6 text-lg transition-all duration-200 shadow-lg shadow-indigo-200"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Generating Magic...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-5 w-5" />
                Generate Ad Copy
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
