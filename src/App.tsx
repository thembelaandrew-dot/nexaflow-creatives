import { Routes, Route, Link, useLocation } from 'react-router';
import { LayoutDashboard, Sparkles, Image as ImageIcon, Video, Share2, Settings as SettingsIcon, Bookmark, Library, ChevronLeft, Hexagon, ArrowRight, CheckCircle2, MessageSquare } from 'lucide-react';
import { useState } from 'react';

// --- Placeholder Pages ---
const CreatePage = () => <div className="p-8"><h1 className="text-2xl font-semibold mb-4">Create</h1><p className="text-brand-secondary">Start a new creation flow.</p></div>;
const ImageStudioPage = () => <div className="p-8"><h1 className="text-2xl font-semibold mb-4">Image Studio</h1><p className="text-brand-secondary">Generate and edit images.</p></div>;
const ShortsStudioPage = () => <div className="p-8"><h1 className="text-2xl font-semibold mb-4">Shorts Studio</h1><p className="text-brand-secondary">Create short-form video concepts.</p></div>;
const SocialContentPage = () => <div className="p-8"><h1 className="text-2xl font-semibold mb-4">Social Content</h1><p className="text-brand-secondary">Manage social media posts.</p></div>;
const CreativeLibraryPage = () => <div className="p-8"><h1 className="text-2xl font-semibold mb-4">Creative Library</h1><p className="text-brand-secondary">Your saved assets.</p></div>;

// --- Brand Memory Page ---
const BrandMemoryPage = () => {
  const [memoryEnabled, setMemoryEnabled] = useState(true);
  
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 w-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-brand-primary">Brand Memory</h1>
          <p className="text-brand-secondary mt-1 text-sm md:text-base">Teach Nexaflow about your brand to ensure consistent outputs.</p>
        </div>
        <div className="flex items-center gap-3 bg-brand-surface p-1 rounded-full border border-brand-border self-start">
          <button 
            onClick={() => setMemoryEnabled(false)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${!memoryEnabled ? 'bg-brand-border text-brand-primary' : 'text-brand-secondary hover:text-brand-primary'}`}
          >
            Off
          </button>
          <button 
            onClick={() => setMemoryEnabled(true)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${memoryEnabled ? 'bg-white text-black' : 'text-brand-secondary hover:text-brand-primary'}`}
          >
            On
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-brand-surface border border-brand-border rounded-xl p-6">
          <h2 className="text-lg font-medium text-brand-primary mb-4">Brand Identity</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-brand-secondary mb-2">Brand Name</label>
              <input type="text" defaultValue="Acme Corp" className="w-full bg-brand-background border border-brand-border rounded-lg px-4 py-2.5 text-brand-primary focus:outline-none focus:border-brand-muted transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-secondary mb-2">Industry</label>
              <input type="text" defaultValue="SaaS / Technology" className="w-full bg-brand-background border border-brand-border rounded-lg px-4 py-2.5 text-brand-primary focus:outline-none focus:border-brand-muted transition-colors" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-brand-secondary mb-2">Target Audience</label>
              <textarea rows={3} defaultValue="Mid-market B2B companies looking to streamline their workflow and improve team productivity." className="w-full bg-brand-background border border-brand-border rounded-lg px-4 py-2.5 text-brand-primary focus:outline-none focus:border-brand-muted transition-colors resize-none" />
            </div>
          </div>
        </div>

        <div className="bg-brand-surface border border-brand-border rounded-xl p-6">
          <h2 className="text-lg font-medium text-brand-primary mb-4">Voice & Tone</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-brand-secondary mb-2">Core Message</label>
              <textarea rows={2} defaultValue="We help teams do their best work, together." className="w-full bg-brand-background border border-brand-border rounded-lg px-4 py-2.5 text-brand-primary focus:outline-none focus:border-brand-muted transition-colors resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-secondary mb-2">Tone</label>
              <select className="w-full bg-brand-background border border-brand-border rounded-lg px-4 py-2.5 text-brand-primary focus:outline-none focus:border-brand-muted transition-colors appearance-none">
                <option>Professional & Direct</option>
                <option>Friendly & Approachable</option>
                <option>Bold & Innovative</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-secondary mb-2">Preferred CTA</label>
              <input type="text" defaultValue="Start your free trial" className="w-full bg-brand-background border border-brand-border rounded-lg px-4 py-2.5 text-brand-primary focus:outline-none focus:border-brand-muted transition-colors" />
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4 pb-12 md:pb-0">
          <button className="bg-brand-accent text-brand-background hover:opacity-90 px-6 py-2.5 rounded-lg font-bold transition-opacity">
            Save Brand Profile
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Home / Dashboard Page ---
const DashboardPage = () => {
  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 w-full pb-24 md:pb-8">
      <div className="mb-8 mt-4 md:mt-10">
        <h2 className="text-2xl md:text-4xl font-light text-brand-primary mb-2">Good evening 👋</h2>
        <p className="text-lg text-brand-secondary">What are we creating today?</p>
      </div>

      <div className="relative mb-10 h-32 md:h-40 group">
        <textarea 
          placeholder="Tell Nexaflow what you want to create..." 
          className="w-full h-full bg-brand-surface border border-brand-border rounded-2xl p-6 text-lg text-brand-primary placeholder:text-brand-muted focus:outline-none focus:border-brand-accent transition-colors resize-none"
        ></textarea>
        <button className="absolute bottom-4 right-4 bg-brand-accent text-brand-background font-bold px-6 py-2 rounded-xl text-sm flex items-center gap-2 hover:opacity-90 transition-opacity">
          Create with Nexaflow AI <Sparkles className="w-4 h-4" />
        </button>
      </div>
      <div className="mb-12 flex flex-wrap gap-2 px-1">
          <span className="text-xs text-brand-muted font-medium uppercase tracking-wider mr-2 self-center">Suggestions:</span>
          {["Facebook ad for construction", "Luxury Instagram post", "30s TikTok script"].map((suggestion, i) => (
            <button key={i} className="text-xs md:text-sm text-brand-secondary bg-brand-surface border border-brand-border hover:border-brand-muted px-3 py-1.5 rounded-full transition-colors">
              "{suggestion}"
            </button>
          ))}
        </div>

      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-medium text-brand-primary">Quick Actions</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { title: "Create Ad", desc: "Generate high-quality advertising creatives.", icon: Sparkles, short: "AD" },
            { title: "Creative Campaign", desc: "Generate an entire campaign around one offer.", icon: LayoutDashboard, link: "/campaigns", flagship: true, short: "★" },
            { title: "Create Image", desc: "Generate professional marketing visuals.", icon: ImageIcon, short: "IMG" },
            { title: "Create Short", desc: "Create short-form video concepts.", icon: Video, short: "VID" },
            { title: "Create Post", desc: "Turn an idea into platform-specific content.", icon: Share2, short: "SOC" },
            { title: "Product Shoot", desc: "Transform a product image into marketing photography.", icon: ImageIcon, short: "PS" }
          ].map((action, i) => {
            if (action.flagship) {
              return (
                <Link to="/campaigns" key={i} className="bg-gradient-to-br from-brand-accent/20 to-transparent border border-brand-accent/40 p-5 rounded-2xl hover:border-brand-accent transition-all cursor-pointer relative overflow-hidden group flex flex-col items-start text-left">
                  <div className="w-10 h-10 bg-brand-accent text-brand-background rounded-lg flex items-center justify-center mb-4 font-bold">
                    {action.short}
                  </div>
                  <h3 className="text-brand-primary font-semibold mb-1 text-sm md:text-base">{action.title}</h3>
                  <p className="text-brand-secondary text-xs md:text-sm leading-relaxed">{action.desc}</p>
                  <div className="absolute top-3 right-3 text-[9px] font-bold bg-brand-accent text-brand-background px-1.5 py-0.5 rounded uppercase">Flagship</div>
                </Link>
              )
            }
            return (
              <Link 
                to={action.link || "/create"} 
                key={i} 
                className="bg-brand-surface border border-brand-border p-5 rounded-2xl hover:border-brand-accent/50 transition-all cursor-pointer group flex flex-col items-start text-left"
              >
                <div className="w-10 h-10 bg-brand-accent/10 text-brand-accent rounded-lg flex items-center justify-center mb-4 font-bold group-hover:bg-brand-accent group-hover:text-brand-background transition-colors">
                  {action.short}
                </div>
                <h3 className="text-brand-primary font-semibold mb-1 text-sm md:text-base">{action.title}</h3>
                <p className="text-brand-secondary text-xs md:text-sm leading-relaxed">{action.desc}</p>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  );
};

// --- Campaigns / Builder Page ---
const CampaignsPage = () => {
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [images, setImages] = useState<Record<number, string>>({});
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [formData, setFormData] = useState({
    name: 'Winter Collection Launch',
    product: 'Premium insulated jackets',
    offer: '20% off all winter gear for 48 hours',
    audience: 'Urban Professionals (25-45)',
    objective: 'Direct Sales / Conversions',
    platforms: 'Meta (FB/IG) + TikTok'
  });

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setGenerating(true);
    setResult(null);
    setImages({});
    
    try {
      const res = await fetch('/api/generate-campaign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, brandMemory: 'Acme Corp' })
      });
      if (!res.ok) throw new Error('API Error');
      const data = await res.json();
      setResult(data);
      
      // Start fetching images asynchronously for the creativeSet
      if (data.creativeSet && Array.isArray(data.creativeSet)) {
        data.creativeSet.forEach(async (item: any, i: number) => {
          try {
             const imgRes = await fetch('/api/generate-image', {
               method: 'POST',
               headers: { 'Content-Type': 'application/json' },
               body: JSON.stringify({ prompt: item.imagePrompt, aspectRatio: item.aspectRatio })
             });
             const imgData = await imgRes.json();
             setImages(prev => ({ ...prev, [i]: imgData.image }));
          } catch (err) {
             console.error('Failed to generate image for item', i, err);
          }
        });
      }
    } catch (error) {
      console.error(error);
      alert('Failed to generate campaign. Check console.');
    } finally {
      setGenerating(false);
    }
  };

  if (result) {
    return (
      <div className="max-w-6xl mx-auto p-4 md:p-8 w-full pb-24 md:pb-8 flex flex-col lg:flex-row gap-6 items-start relative">
        
        {/* Video MP4 Export Modal */}
        {showVideoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="bg-brand-surface border border-brand-border rounded-2xl p-6 max-w-xl w-full shadow-2xl relative">
              <div className="w-12 h-12 bg-brand-accent/10 rounded-xl flex items-center justify-center mb-4 text-brand-accent">
                <Video className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-brand-primary mb-2">Generate MP4 Video</h3>
              <p className="text-brand-secondary text-sm mb-6 leading-relaxed">
                Direct AI video APIs are highly compute-intensive and rarely free. As a workaround, you can take your Gemini-crafted video prompt and paste it into these free third-party video generators to instantly download your MP4.
              </p>
              
              <div className="space-y-4 mb-6">
                <div className="p-4 border border-brand-border rounded-xl bg-brand-background">
                  <h4 className="text-sm text-brand-primary font-bold mb-3 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-brand-accent text-brand-background flex items-center justify-center text-xs">1</span> Copy your generated video prompt:</h4>
                  <div className="bg-brand-surface p-3 rounded-lg border border-brand-border text-xs text-brand-secondary flex items-center justify-between gap-4">
                    <span className="truncate flex-1 font-mono italic text-brand-primary">"{result?.videoConcept?.visualInstructions || 'Cinematic video of a product...'}"</span>
                    <button 
                      onClick={() => navigator.clipboard.writeText(result?.videoConcept?.visualInstructions || '')}
                      className="bg-brand-accent/10 text-brand-accent hover:bg-brand-accent hover:text-brand-background px-3 py-1.5 rounded font-bold uppercase tracking-wider text-[10px] transition-colors shrink-0"
                    >
                      Copy Prompt
                    </button>
                  </div>
                </div>
                
                <div className="p-4 border border-brand-border rounded-xl bg-brand-background">
                  <h4 className="text-sm text-brand-primary font-bold mb-3 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-brand-accent text-brand-background flex items-center justify-center text-xs">2</span> Generate for free & Download:</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <a href="https://lumalabs.ai/dream-machine" target="_blank" rel="noopener noreferrer" className="p-3 border border-brand-border rounded-lg bg-brand-surface hover:border-brand-accent transition-colors flex items-center justify-between group">
                      <span className="text-xs font-bold text-brand-primary group-hover:text-brand-accent transition-colors">Luma Dream Machine</span>
                      <ArrowRight className="w-3 h-3 text-brand-muted group-hover:text-brand-accent transition-colors" />
                    </a>
                    <a href="https://klingai.com/" target="_blank" rel="noopener noreferrer" className="p-3 border border-brand-border rounded-lg bg-brand-surface hover:border-brand-accent transition-colors flex items-center justify-between group">
                      <span className="text-xs font-bold text-brand-primary group-hover:text-brand-accent transition-colors">Kling AI (Free Tier)</span>
                      <ArrowRight className="w-3 h-3 text-brand-muted group-hover:text-brand-accent transition-colors" />
                    </a>
                    <a href="https://hailuoai.video/" target="_blank" rel="noopener noreferrer" className="p-3 border border-brand-border rounded-lg bg-brand-surface hover:border-brand-accent transition-colors flex items-center justify-between group">
                      <span className="text-xs font-bold text-brand-primary group-hover:text-brand-accent transition-colors">Hailuo / Minimax</span>
                      <ArrowRight className="w-3 h-3 text-brand-muted group-hover:text-brand-accent transition-colors" />
                    </a>
                    <a href="https://app.runwayml.com/" target="_blank" rel="noopener noreferrer" className="p-3 border border-brand-border rounded-lg bg-brand-surface hover:border-brand-accent transition-colors flex items-center justify-between group">
                      <span className="text-xs font-bold text-brand-primary group-hover:text-brand-accent transition-colors">Runway Gen-3 (Trial)</span>
                      <ArrowRight className="w-3 h-3 text-brand-muted group-hover:text-brand-accent transition-colors" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 justify-between items-center border-t border-brand-border pt-4 mt-2">
                <p className="text-[10px] text-brand-muted italic">Developer? Check out Fal.ai for cheap API keys.</p>
                <button onClick={() => setShowVideoModal(false)} className="px-6 py-2 bg-brand-surface border border-brand-border text-brand-primary hover:bg-brand-background rounded-lg text-sm font-bold transition-colors uppercase tracking-wider">Close</button>
              </div>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 w-full space-y-6">
          <div className="flex items-center gap-3 text-sm text-brand-secondary mb-2">
            <Link to="/campaigns" onClick={() => setResult(null)} className="hover:text-brand-primary transition-colors flex items-center gap-1"><ChevronLeft className="w-4 h-4"/> Back to Builder</Link>
            <span>/</span>
            <span className="text-brand-primary">Campaign Ready</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-brand-primary">{formData.name}</h1>
              <p className="text-brand-secondary mt-1">AI-generated multi-platform campaign.</p>
            </div>
            <button className="bg-brand-accent text-brand-background hover:opacity-90 px-5 py-2 rounded-lg font-bold transition-opacity text-sm shadow-[0_0_15px_rgba(0,209,255,0.3)]">
              Export Campaign Assets
            </button>
          </div>

          {/* Core Strategy */}
          <div className="bg-brand-surface border border-brand-border rounded-xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/5 rounded-full blur-3xl"></div>
            <h2 className="text-lg font-medium text-brand-primary mb-4 relative z-10">Campaign Strategy</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
              <div>
                <p className="text-xs text-brand-muted uppercase tracking-wider font-bold mb-1">Objective</p>
                <p className="text-brand-primary text-sm font-medium">{result.strategy?.objective || formData.objective}</p>
              </div>
              <div>
                <p className="text-xs text-brand-muted uppercase tracking-wider font-bold mb-1">Target</p>
                <p className="text-brand-primary text-sm font-medium">{result.strategy?.target || formData.audience}</p>
              </div>
              <div>
                <p className="text-xs text-brand-muted uppercase tracking-wider font-bold mb-1">Offer</p>
                <p className="text-brand-primary text-sm font-medium">{result.strategy?.offer || formData.offer}</p>
              </div>
              <div>
                <p className="text-xs text-brand-muted uppercase tracking-wider font-bold mb-1">Platforms</p>
                <p className="text-brand-primary text-sm font-medium">{result.strategy?.platforms || formData.platforms}</p>
              </div>
            </div>
          </div>

          {/* Creative Set */}
          <div>
            <h2 className="text-xl font-medium text-brand-primary mb-4 mt-8 flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-brand-accent" /> Generated Imagery
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(result.creativeSet || []).map((item: any, i: number) => {
                const aspectClass = item.aspectRatio === '16:9' ? 'aspect-video' : item.aspectRatio === '9:16' ? 'aspect-[9/16]' : 'aspect-square';
                return (
                  <div key={i} className="bg-brand-surface border border-brand-border rounded-xl overflow-hidden group">
                    <div className={`w-full bg-brand-background ${aspectClass} flex items-center justify-center relative overflow-hidden`}>
                      {images[i] ? (
                        <img src={images[i]} alt={item.type} className="w-full h-full object-cover" />
                      ) : (
                        <div className="flex flex-col items-center gap-2">
                          <Sparkles className="w-6 h-6 text-brand-accent animate-pulse" />
                          <span className="text-[10px] font-medium text-brand-secondary uppercase tracking-widest">Generating...</span>
                        </div>
                      )}
                      {images[i] && (
                        <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
                          <button className="bg-brand-accent text-brand-background px-4 py-2 rounded-lg text-sm font-bold mb-2">Download Image</button>
                          <p className="text-[10px] text-gray-400 line-clamp-3">{item.imagePrompt}</p>
                        </div>
                      )}
                    </div>
                    <div className="p-4 border-t border-brand-border bg-brand-surface">
                      <p className="text-sm font-bold text-brand-primary">{item.type}</p>
                      <p className="text-[10px] text-brand-secondary mt-1 uppercase tracking-widest">{item.aspectRatio} Aspect Ratio</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Copy Set */}
          <div>
            <h2 className="text-xl font-medium text-brand-primary mb-4 mt-8 flex items-center gap-2">
              <Share2 className="w-5 h-5 text-brand-accent" /> Ad Copy Variations
            </h2>
            <div className="space-y-3">
              {(result.copySet || []).map((item: any, i: number) => (
                <div key={i} className="bg-brand-surface border border-brand-border rounded-xl p-4 flex gap-4 group hover:border-brand-accent/50 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-brand-background border border-brand-border flex items-center justify-center text-sm font-bold text-brand-accent shrink-0">
                    {i+1}
                  </div>
                  <div className="w-full">
                    <p className="text-brand-primary font-medium mb-2 leading-relaxed">"{item.hook}"</p>
                    <p className="text-brand-secondary text-sm mb-3">{item.body}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs px-2 py-1 bg-brand-background border border-brand-border rounded text-brand-accent font-bold uppercase tracking-wider">{item.cta}</span>
                      <button className="text-xs text-brand-muted hover:text-brand-primary transition-colors uppercase font-bold tracking-wider">Copy Text</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Video Concept */}
          {result.videoConcept && (
            <div>
              <div className="flex items-center justify-between mb-4 mt-8">
                <h2 className="text-xl font-medium text-brand-primary flex items-center gap-2">
                  <Video className="w-5 h-5 text-brand-accent" /> Video Concept
                </h2>
                <button onClick={() => setShowVideoModal(true)} className="flex items-center gap-1.5 text-xs bg-brand-accent/10 text-brand-accent px-3 py-1.5 rounded-lg font-bold uppercase tracking-wider hover:bg-brand-accent hover:text-brand-background transition-colors">
                  <Sparkles className="w-3 h-3"/> Export MP4
                </button>
              </div>
              <div className="bg-brand-surface border border-brand-border rounded-xl p-6">
                <h3 className="text-lg font-bold text-brand-primary mb-2">{result.videoConcept.title}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                  <div>
                    <h4 className="text-xs font-bold text-brand-secondary uppercase tracking-wider mb-2">Voiceover / Script</h4>
                    <p className="text-sm text-brand-primary italic bg-brand-background p-4 rounded-lg border border-brand-border">"{result.videoConcept.script}"</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-brand-secondary uppercase tracking-wider mb-2">Visual Instructions</h4>
                    <p className="text-sm text-brand-secondary bg-brand-background p-4 rounded-lg border border-brand-border">{result.videoConcept.visualInstructions}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* AI Assistant Sidebar */}
        <div className="w-full lg:w-80 shrink-0 space-y-4">
          <div className="bg-brand-surface border border-brand-border rounded-xl p-5 sticky top-6">
            <div className="flex items-center gap-2 mb-4 pb-4 border-b border-brand-border">
              <div className="w-6 h-6 bg-brand-accent rounded-sm flex items-center justify-center shrink-0">
                <div className="w-3 h-3 bg-brand-background rounded-[1px] rotate-45"></div>
              </div>
              <h3 className="font-bold text-brand-primary tracking-wide">Nexaflow AI</h3>
            </div>
            
            <div className="mb-6 space-y-4">
              <div className="bg-brand-surface rounded-xl p-4 border border-brand-border shadow-inner">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-brand-accent uppercase tracking-tight">Creative Score</span>
                  <span className="text-sm font-black text-brand-accent">96</span>
                </div>
                <div className="h-1.5 w-full bg-brand-background rounded-full overflow-hidden mb-3">
                  <div className="h-full bg-brand-accent w-[96%] shadow-[0_0_10px_rgba(0,209,255,0.8)]"></div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[10px] text-brand-secondary">
                    <div className="w-1 h-1 bg-brand-accent rounded-full"></div>
                    <span>Data-driven copy generated</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-brand-secondary">
                    <div className="w-1 h-1 bg-brand-accent rounded-full"></div>
                    <span>Images processing...</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex gap-2 text-sm">
                  <div className="w-6 h-6 rounded-md bg-brand-background border border-brand-border flex items-center justify-center shrink-0">
                    <MessageSquare className="w-3 h-3 text-brand-accent" />
                  </div>
                  <div className="bg-brand-background border border-brand-border rounded-lg p-2.5 rounded-tl-none">
                    <p className="text-brand-secondary text-xs leading-relaxed">Here is your customized campaign structure. The visual concepts are currently generating based on the specific {formData.platforms} requirements. Need me to adjust the tone?</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <input type="text" placeholder="Tell Nexaflow AI..." className="w-full bg-brand-background border border-brand-border rounded-lg pl-3 pr-8 py-2 text-sm text-brand-primary placeholder:text-brand-muted focus:outline-none focus:border-brand-accent transition-colors" />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-accent transition-colors">
                <Sparkles className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-8 w-full pb-24 md:pb-8">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-light tracking-tight text-brand-primary mb-2">Nexaflow Campaign Builder</h1>
        <p className="text-brand-secondary">Generate an entire multi-channel campaign from a single brief using Gemini.</p>
      </div>

      <form onSubmit={handleGenerate} className="bg-brand-surface border border-brand-border rounded-2xl p-4 md:p-6 space-y-6">
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-brand-secondary uppercase tracking-wider mb-2">Campaign Name</label>
              <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-brand-background border border-brand-border rounded-xl px-4 py-3 text-brand-primary focus:outline-none focus:border-brand-accent transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-bold text-brand-secondary uppercase tracking-wider mb-2">Product/Service</label>
              <input required type="text" value={formData.product} onChange={e => setFormData({...formData, product: e.target.value})} className="w-full bg-brand-background border border-brand-border rounded-xl px-4 py-3 text-brand-primary focus:outline-none focus:border-brand-accent transition-colors" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-brand-secondary uppercase tracking-wider mb-2">Primary Offer</label>
            <input required type="text" value={formData.offer} onChange={e => setFormData({...formData, offer: e.target.value})} className="w-full bg-brand-background border border-brand-border rounded-xl px-4 py-3 text-brand-primary focus:outline-none focus:border-brand-accent transition-colors" />
          </div>

          <div>
            <label className="block text-xs font-bold text-brand-secondary uppercase tracking-wider mb-2">Target Audience</label>
            <textarea required rows={2} value={formData.audience} onChange={e => setFormData({...formData, audience: e.target.value})} className="w-full bg-brand-background border border-brand-border rounded-xl px-4 py-3 text-brand-primary focus:outline-none focus:border-brand-accent transition-colors resize-none" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-brand-secondary uppercase tracking-wider mb-2">Campaign Objective</label>
              <select value={formData.objective} onChange={e => setFormData({...formData, objective: e.target.value})} className="w-full bg-brand-background border border-brand-border rounded-xl px-4 py-3 text-brand-primary focus:outline-none focus:border-brand-accent transition-colors appearance-none">
                <option>Direct Sales / Conversions</option>
                <option>Brand Awareness</option>
                <option>Lead Generation</option>
                <option>Engagement</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-brand-secondary uppercase tracking-wider mb-2">Platforms</label>
              <div className="relative">
                <select value={formData.platforms} onChange={e => setFormData({...formData, platforms: e.target.value})} className="w-full bg-brand-background border border-brand-border rounded-xl px-4 py-3 text-brand-primary focus:outline-none focus:border-brand-accent transition-colors appearance-none">
                  <option>Meta (FB/IG) + TikTok</option>
                  <option>LinkedIn B2B + Email</option>
                  <option>YouTube + Display</option>
                  <option>Omnichannel (All)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-brand-border flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold text-brand-secondary uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4 text-brand-accent" />
            Using Brand Memory (Acme Corp)
          </div>
          <button 
            type="submit" 
            disabled={generating}
            className="w-full md:w-auto bg-brand-accent text-brand-background hover:opacity-90 px-8 py-3 rounded-xl font-bold transition-opacity flex items-center justify-center min-w-[180px] disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(0,209,255,0.2)]"
          >
            {generating ? (
              <span className="flex items-center gap-2"><Sparkles className="w-4 h-4 animate-spin"/> GENERATING...</span>
            ) : (
              "BUILD CAMPAIGN"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
// --- App Layout ---
export default function App() {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Create', path: '/create', icon: Sparkles },
    { name: 'Campaigns', path: '/campaigns', icon: Bookmark },
    { name: 'Image Studio', path: '/images', icon: ImageIcon },
    { name: 'Shorts Studio', path: '/shorts', icon: Video },
    { name: 'Social Content', path: '/social', icon: Share2 },
    { name: 'Brand Memory', path: '/brand', icon: SettingsIcon },
    { name: 'Library', path: '/library', icon: Library },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-brand-background text-brand-text font-sans">
      
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-[240px] flex-col border-r border-brand-border bg-brand-background h-screen sticky top-0 shrink-0">
        <div className="p-6 pb-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-brand-accent rounded flex items-center justify-center shrink-0">
              <div className="w-4 h-4 bg-brand-background rounded-sm rotate-45"></div>
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-widest uppercase text-white">Nexaflow AI</h1>
              <p className="text-[10px] text-brand-accent font-semibold opacity-80 uppercase tracking-widest leading-tight">Creative Studio</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-6 space-y-1 overflow-y-auto hide-scrollbar">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive 
                    ? 'bg-brand-surface text-brand-accent font-medium' 
                    : 'text-brand-secondary hover:text-white'
                }`}
              >
                <item.icon className={`w-4 h-4 ${isActive ? 'text-brand-accent' : 'text-brand-muted'}`} />
                {item.name}
              </Link>
            )
          })}
          
          <div className="mt-6 pt-6 border-t border-brand-border">
            <div className="flex items-center justify-between px-3 py-2 text-brand-secondary">
              <span className="text-[10px] uppercase tracking-wider font-bold">Brand Memory</span>
              <div className="w-6 h-3 bg-brand-accent rounded-full relative">
                <div className="absolute right-0.5 top-0.5 w-2 h-2 bg-white rounded-full"></div>
              </div>
            </div>
            <div className="px-3 py-2 text-xs text-brand-muted italic">Active: Acme Corp</div>
          </div>
        </nav>

        <div className="p-6 mt-auto border-t border-brand-border/30">
          <a href="https://nexaflowafrica.netlify.app/" target="_blank" rel="noopener noreferrer" className="text-[10px] text-brand-muted hover:text-brand-accent flex items-center gap-1 transition-colors uppercase font-bold tracking-wider">
            <span>← Back to Nexaflow AI</span>
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 overflow-y-auto">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 border-b border-brand-border bg-brand-background sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-brand-accent rounded flex items-center justify-center shrink-0">
              <div className="w-3.5 h-3.5 bg-brand-background rounded-sm rotate-45"></div>
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-widest text-white leading-tight uppercase">NEXAFLOW AI</h1>
              <p className="text-[9px] text-brand-accent font-bold tracking-widest uppercase leading-tight">Creative Studio</p>
            </div>
          </div>
          <a href="https://nexaflowafrica.netlify.app/" className="w-8 h-8 rounded-full bg-brand-background border border-brand-border flex items-center justify-center">
            <span className="sr-only">Nexaflow Home</span>
            <ChevronLeft className="w-4 h-4 text-brand-secondary" />
          </a>
        </header>

        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path="/campaigns" element={<CampaignsPage />} />
          <Route path="/images" element={<ImageStudioPage />} />
          <Route path="/shorts" element={<ShortsStudioPage />} />
          <Route path="/social" element={<SocialContentPage />} />
          <Route path="/brand" element={<BrandMemoryPage />} />
          <Route path="/library" element={<CreativeLibraryPage />} />
        </Routes>

        {/* Global Footer (Desktop only) */}
        <footer className="hidden md:flex h-12 border-t border-brand-border px-8 items-center justify-between text-[10px] text-brand-muted mt-auto shrink-0 bg-brand-background">
          <div className="flex items-center gap-4">
            <span className="font-bold text-brand-secondary">POWERED BY NEXAFLOW AI</span>
            <span className="opacity-50">|</span>
            <span>AI solutions for modern businesses.</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              <span>System Optimized</span>
            </div>
            <span className="hover:text-brand-secondary cursor-pointer transition-colors">Documentation</span>
          </div>
        </footer>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-brand-surface border-t border-brand-border px-2 py-2 flex items-center justify-around z-50 pb-safe">
        {[
          { name: 'Home', path: '/', icon: LayoutDashboard },
          { name: 'Campaigns', path: '/campaigns', icon: Bookmark },
          { name: 'Create', path: '/create', icon: Sparkles, primary: true },
          { name: 'Brand', path: '/brand', icon: SettingsIcon },
          { name: 'Library', path: '/library', icon: Library },
        ].map((item) => {
          const isActive = location.pathname === item.path;
          
          if (item.primary) {
            return (
              <Link key={item.name} to={item.path} className="flex flex-col items-center gap-1 -mt-5 relative z-10 group">
                <div className="w-12 h-12 rounded-xl bg-brand-accent text-brand-background flex items-center justify-center shadow-lg border-4 border-brand-background rotate-45 group-hover:scale-105 transition-transform">
                  <item.icon className="w-5 h-5 -rotate-45" />
                </div>
                <span className="text-[10px] font-bold text-brand-accent uppercase mt-1">{item.name}</span>
              </Link>
            )
          }

          return (
            <Link key={item.name} to={item.path} className={`flex flex-col items-center gap-1 p-2 ${isActive ? 'text-brand-accent' : 'text-brand-secondary'}`}>
              <item.icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{item.name}</span>
            </Link>
          )
        })}
      </nav>
    </div>
  );
}
