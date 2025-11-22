import React, { useState, useRef } from 'react';
import { GraduationCap, Upload, Eraser, ArrowRight, Loader2, Image as ImageIcon, X, Camera } from 'lucide-react';
import { TextEditor } from './components/TextEditor';
import { ResultAnalysis } from './components/ResultAnalysis';
import { gradeEssay } from './services/geminiService';
import { GradingResult } from './types';

function App() {
  const [topicText, setTopicText] = useState('');
  const [essayText, setEssayText] = useState('');
  const [topicImage, setTopicImage] = useState<string | undefined>(undefined);
  const [essayImage, setEssayImage] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GradingResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const topicInputRef = useRef<HTMLInputElement>(null);
  const topicCameraRef = useRef<HTMLInputElement>(null);
  const essayInputRef = useRef<HTMLInputElement>(null);
  const essayCameraRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, setter: (val: string | undefined) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setter(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
    // Reset input value so same file can be selected again
    e.target.value = '';
  };

  const handleGrade = async () => {
    if (!essayText.trim() && !essayImage) {
      setError("Please enter an essay text or upload a photo of your essay.");
      return;
    }
    if (!process.env.API_KEY) {
      setError("API Key is missing. Please configure the environment.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const gradingResult = await gradeEssay(topicText, essayText, topicImage, essayImage);
      setResult(gradingResult);
    } catch (err: any) {
      setError(err.message || "Something went wrong during grading. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const resetAll = () => {
    setEssayText('');
    setTopicText('');
    setTopicImage(undefined);
    setEssayImage(undefined);
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row font-sans text-slate-800">
      {/* Left Panel: Inputs */}
      <div className="w-full md:w-1/2 p-4 md:p-8 lg:p-10 flex flex-col gap-6 bg-white border-r border-slate-200 overflow-y-auto h-screen scrollbar-hide">
        <header className="mb-2">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-200">
              <GraduationCap size={24} />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Kyōshi Grader</h1>
          </div>
          <p className="text-slate-500 text-sm">Graduate Entrance Exam English II Assistant</p>
        </header>

        {/* Topic Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">
              Topic / Chart
            </label>
            <div className="flex gap-2">
              {topicImage ? (
                <button onClick={() => setTopicImage(undefined)} className="text-xs text-rose-500 hover:underline flex items-center gap-1">
                  <X size={12} /> Remove
                </button>
              ) : (
                <>
                  <button 
                    onClick={() => topicCameraRef.current?.click()}
                    className="text-xs text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-2 py-1 rounded-md flex items-center gap-1 transition-colors"
                  >
                    <Camera size={14} /> Camera
                  </button>
                  <button 
                    onClick={() => topicInputRef.current?.click()}
                    className="text-xs text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-2 py-1 rounded-md flex items-center gap-1 transition-colors"
                  >
                    <ImageIcon size={14} /> Upload
                  </button>
                </>
              )}
            </div>
            {/* Hidden inputs for Topic */}
            <input type="file" ref={topicInputRef} className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, setTopicImage)} />
            <input type="file" ref={topicCameraRef} className="hidden" accept="image/*" capture="environment" onChange={(e) => handleImageUpload(e, setTopicImage)} />
          </div>

          {topicImage && (
            <div className="relative w-full h-48 rounded-xl overflow-hidden border border-slate-200 group bg-slate-50">
              <img src={topicImage} alt="Topic Chart" className="w-full h-full object-contain" />
            </div>
          )}

          <TextEditor
            label={topicImage ? "Additional Context (Optional)" : "Topic Description"}
            placeholder={topicImage ? "Add any specific notes about the chart..." : "Describe the chart: e.g., 'A bar chart showing the increase in mobile phone usage from 2000 to 2010...'"}
            value={topicText}
            onChange={setTopicText}
            heightClass={topicImage ? "h-20" : "h-32"}
            fontClass="font-sans text-sm"
          />
        </div>

        <div className="h-px bg-slate-100 my-2" />

        {/* Essay Section */}
        <div className="flex-1 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 ml-1">
              Your Essay
            </label>
            <div className="flex gap-2">
               {essayImage ? (
                <button onClick={() => setEssayImage(undefined)} className="text-xs text-rose-500 hover:underline flex items-center gap-1">
                  <X size={12} /> Remove
                </button>
              ) : (
                <>
                  <button 
                    onClick={() => essayCameraRef.current?.click()}
                    className="text-xs text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-2 py-1 rounded-md flex items-center gap-1 transition-colors"
                  >
                    <Camera size={14} /> Camera
                  </button>
                  <button 
                    onClick={() => essayInputRef.current?.click()}
                    className="text-xs text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-2 py-1 rounded-md flex items-center gap-1 transition-colors"
                  >
                    <ImageIcon size={14} /> Upload
                  </button>
                </>
              )}
            </div>
            {/* Hidden inputs for Essay */}
            <input type="file" ref={essayInputRef} className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, setEssayImage)} />
            <input type="file" ref={essayCameraRef} className="hidden" accept="image/*" capture="environment" onChange={(e) => handleImageUpload(e, setEssayImage)} />
          </div>

          {essayImage && (
            <div className="relative w-full h-64 rounded-xl overflow-hidden border border-slate-200 group bg-slate-50 shrink-0">
              <img src={essayImage} alt="Essay" className="w-full h-full object-contain" />
            </div>
          )}

          <div className={`flex-1 flex flex-col transition-all ${essayImage ? 'opacity-50 hover:opacity-100' : 'opacity-100'}`}>
             <TextEditor
              label={essayImage ? "Manual Transcript (Optional)" : "Essay Text"}
              placeholder={essayImage ? "Gemini will read the image, but you can type here to help..." : "Write your essay here..."}
              value={essayText}
              onChange={setEssayText}
              heightClass="h-full min-h-[200px]"
              fontClass="font-serif text-base leading-relaxed"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2 sticky bottom-0 bg-white pb-2">
          <button
            onClick={resetAll}
            className="px-4 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors flex items-center justify-center"
            disabled={loading}
            title="Clear All"
          >
            <Eraser size={20} />
          </button>
          <button
            onClick={handleGrade}
            disabled={loading || (!essayText && !essayImage)}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-semibold py-3 px-6 rounded-xl shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Analyzing...
              </>
            ) : (
              <>
                Grade Essay <ArrowRight size={20} />
              </>
            )}
          </button>
        </div>
        
        {error && (
          <div className="p-4 bg-rose-50 text-rose-700 text-sm rounded-lg border border-rose-100 animate-fade-in">
            {error}
          </div>
        )}
      </div>

      {/* Right Panel: Results */}
      <div className="w-full md:w-1/2 bg-academic-50 h-screen overflow-y-auto p-4 md:p-8 lg:p-10 scrollbar-hide">
        {!result && !loading && (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4 opacity-60">
            <div className="w-24 h-24 rounded-full bg-slate-200 flex items-center justify-center">
               <GraduationCap size={48} />
            </div>
            <p className="text-lg font-medium">Ready to grade</p>
            <p className="text-sm max-w-xs text-center">Upload your essay (photo or text) and chart to receive comprehensive feedback and a model answer.</p>
          </div>
        )}

        {loading && (
          <div className="h-full flex flex-col items-center justify-center space-y-6 animate-pulse">
            <div className="w-full max-w-md space-y-4">
              <div className="h-48 bg-slate-200 rounded-2xl w-full"></div>
              <div className="space-y-2">
                 <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                 <div className="h-4 bg-slate-200 rounded w-1/2"></div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4">
                 <div className="h-32 bg-slate-200 rounded-xl"></div>
                 <div className="h-32 bg-slate-200 rounded-xl"></div>
              </div>
            </div>
            <p className="text-slate-500 font-medium">Reviewing your submission...</p>
          </div>
        )}

        {result && (
           <ResultAnalysis result={result} />
        )}
      </div>
    </div>
  );
}

export default App;