import React, { useState, useRef } from 'react';
import { generateBeautyEdit, getConsultation } from '../services/geminiService';
import { AIModuleType, AIModule } from '../types';
import { Camera, Upload, RefreshCw, Download, MessageSquare, Sparkles, Check, ChevronRight } from 'lucide-react';

const MODULES: AIModule[] = [
  { id: 'makeup', label: 'Virtual Makeup', icon: '💄', description: 'Try new glam looks.', promptTemplate: () => '' },
  { id: 'hair_style', label: 'Hair Studio', icon: '💇‍♀️', description: 'Visualize new cuts.', promptTemplate: () => '' },
  { id: 'hair_color', label: 'Colorist', icon: '🎨', description: 'Test hair dyes.', promptTemplate: () => '' },
  { id: 'nails', label: 'Nail Bar', icon: '💅', description: 'See gel designs.', promptTemplate: () => '' },
  { id: 'bridal', label: 'Bridal Suite', icon: '👰', description: 'Full wedding preview.', promptTemplate: () => '' },
  { id: 'skin', label: 'Skin Perfector', icon: '✨', description: 'Smooth & glow.', promptTemplate: () => '' },
];

export const AIStudio: React.FC = () => {
  const [selectedModule, setSelectedModule] = useState<AIModuleType>('makeup');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [promptText, setPromptText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fastMode, setFastMode] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
        setGeneratedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!uploadedImage) return;
    if (!promptText) {
       setError("Please describe the look you want (e.g., 'Red lipstick and smoky eyes').");
       return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Clean base64 string (remove header)
      const base64Data = uploadedImage.split(',')[1];
      
      const resultBase64 = await generateBeautyEdit({
        base64Image: base64Data,
        module: selectedModule,
        promptText: promptText,
        fastMode: fastMode
      });

      setGeneratedImage(`data:image/png;base64,${resultBase64}`);
    } catch (err) {
      setError("Something went wrong. Please try again or use a simpler prompt.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg pb-20">
      {/* Header */}
      <div className="bg-charcoal text-white pt-24 pb-12 px-4 text-center rounded-b-[50px] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-hero-glow opacity-20"></div>
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 relative z-10">AI Beauty Lab <span className="text-xs align-top bg-pink px-2 py-0.5 rounded text-white">BETA</span></h1>
        <p className="text-white/70 max-w-2xl mx-auto relative z-10">
          Upload your selfie and let our AI stylists visualize your next Queen look. 
          Powered by Gemini Pro Vision.
        </p>
      </div>

      <div className="container mx-auto px-4 -mt-8 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden min-h-[600px] flex flex-col md:flex-row">
          
          {/* Sidebar Modules */}
          <div className="w-full md:w-1/4 bg-gray-50 border-r border-gray-100 p-4 md:p-6 overflow-x-auto md:overflow-visible flex md:flex-col gap-3">
             {MODULES.map(mod => (
               <button
                 key={mod.id}
                 onClick={() => { setSelectedModule(mod.id); setGeneratedImage(null); }}
                 className={`flex items-center gap-3 p-3 rounded-xl transition-all w-full text-left whitespace-nowrap ${
                    selectedModule === mod.id 
                    ? 'bg-pink text-white shadow-lg shadow-pink/30' 
                    : 'bg-white hover:bg-gray-100 text-charcoal border border-gray-200'
                 }`}
               >
                 <span className="text-xl">{mod.icon}</span>
                 <div>
                    <div className="font-bold text-sm">{mod.label}</div>
                    <div className={`text-[10px] ${selectedModule === mod.id ? 'text-white/80' : 'text-muted'}`}>{mod.description}</div>
                 </div>
               </button>
             ))}
          </div>

          {/* Main Work Area */}
          <div className="flex-1 p-6 md:p-8">
             
             {!uploadedImage ? (
                // Upload State
                <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-2xl bg-gray-50/50 hover:bg-gray-50 transition-colors p-12 text-center">
                   <div className="w-20 h-20 bg-pink/10 rounded-full flex items-center justify-center text-pink mb-6">
                      <Camera size={40} />
                   </div>
                   <h3 className="text-2xl font-bold text-charcoal mb-2">Upload a Selfie</h3>
                   <p className="text-muted mb-8 max-w-md">For best results, use good lighting and face the camera directly.</p>
                   <button 
                     onClick={() => fileInputRef.current?.click()}
                     className="bg-charcoal text-white px-8 py-3 rounded-full font-bold hover:bg-pink transition-colors flex items-center gap-2 shadow-lg"
                   >
                      <Upload size={18} /> Select Photo
                   </button>
                   <input 
                      type="file" 
                      ref={fileInputRef} 
                      className="hidden" 
                      accept="image/*" 
                      onChange={handleFileUpload} 
                   />
                </div>
             ) : (
                // Editor State
                <div className="space-y-6">
                   <div className="flex justify-between items-center">
                      <h2 className="text-2xl font-serif font-bold text-charcoal">{MODULES.find(m => m.id === selectedModule)?.label}</h2>
                      <button onClick={() => { setUploadedImage(null); setGeneratedImage(null); }} className="text-xs text-muted hover:text-red-500 underline">
                         Start Over
                      </button>
                   </div>

                   {/* Before / After Grid */}
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[300px] md:h-[400px]">
                      <div className="relative rounded-xl overflow-hidden shadow-inner bg-black">
                         <img src={uploadedImage} alt="Original" className="w-full h-full object-contain" />
                         <span className="absolute top-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded">Original</span>
                      </div>
                      <div className="relative rounded-xl overflow-hidden shadow-inner bg-gray-100 flex items-center justify-center">
                         {isLoading ? (
                            <div className="text-center space-y-4">
                               <RefreshCw className="animate-spin text-pink w-10 h-10 mx-auto" />
                               <p className="text-sm font-semibold text-charcoal animate-pulse">Designing your look...</p>
                            </div>
                         ) : generatedImage ? (
                            <img src={generatedImage} alt="Generated" className="w-full h-full object-contain" />
                         ) : (
                            <div className="text-center text-muted opacity-50 p-4">
                               <Sparkles className="w-12 h-12 mx-auto mb-2" />
                               <p>Result will appear here</p>
                            </div>
                         )}
                         {generatedImage && <span className="absolute top-2 left-2 bg-pink text-white text-xs px-2 py-1 rounded">AI Result</span>}
                      </div>
                   </div>

                   {/* Controls */}
                   <div className="bg-ivory p-6 rounded-2xl border border-gold/20">
                      <label className="block text-sm font-bold text-charcoal mb-2">
                        Describe the look (e.g., "Burgundy hair", "Soft glam makeup", "French tip nails")
                      </label>
                      <div className="flex gap-2">
                         <input 
                           type="text" 
                           value={promptText}
                           onChange={(e) => setPromptText(e.target.value)}
                           className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-pink focus:border-transparent outline-none"
                           placeholder="Type your instructions..."
                         />
                         <button 
                           onClick={handleGenerate}
                           disabled={isLoading || !promptText}
                           className={`px-6 py-3 rounded-lg font-bold text-white flex items-center gap-2 transition-colors ${isLoading || !promptText ? 'bg-gray-400 cursor-not-allowed' : 'bg-pink hover:bg-orchid shadow-lg shadow-pink/30'}`}
                         >
                            {isLoading ? 'Processing...' : 'Generate'} <Sparkles size={18} />
                         </button>
                      </div>
                      
                      <div className="mt-4 flex items-center gap-4 text-xs text-muted">
                        <label className="flex items-center gap-2 cursor-pointer">
                           <input type="checkbox" checked={fastMode} onChange={e => setFastMode(e.target.checked)} className="rounded text-pink focus:ring-pink" />
                           <span>Fast Mode (Lower Quality)</span>
                        </label>
                      </div>

                      {error && (
                         <div className="mt-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-center gap-2">
                            <span className="font-bold">Error:</span> {error}
                         </div>
                      )}
                   </div>

                   {/* Success Actions */}
                   {generatedImage && (
                      <div className="flex flex-col md:flex-row gap-4 justify-between items-center pt-4 border-t border-gray-100">
                         <div className="text-sm text-muted">
                            <p className="font-bold text-charcoal">Love this look?</p>
                            <p>Our stylists can make it real.</p>
                         </div>
                         <div className="flex gap-3">
                            <a href={generatedImage} download="queen-beauty-look.png" className="border border-gray-300 px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-50 flex items-center gap-2">
                               <Download size={16} /> Save
                            </a>
                            <a href="/book" className="bg-gold text-white px-6 py-2 rounded-lg text-sm font-bold hover:bg-gold2 flex items-center gap-2 shadow-md">
                               Book This Service <ChevronRight size={16} />
                            </a>
                         </div>
                      </div>
                   )}
                </div>
             )}

          </div>
        </div>
      </div>
    </div>
  );
};