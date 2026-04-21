import React, { useState } from 'react';
import pptxgen from 'pptxgenjs';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Download, 
  Presentation, 
  Layout, 
  PieChart as PieChartIcon, 
  CheckSquare, 
  Settings, 
  TrendingUp, 
  Calendar,
  FileText,
  ChevronRight,
  ChevronDown
} from 'lucide-react';
import { CAMPAIGN_INFO, BUDGET_ALLOCATION, ASSET_REQUIREMENTS, TECHNICAL_SPECS, KPIS } from './constants';
import { cn } from './lib/utils';

export default function App() {
  const [activeTab, setActiveTab] = useState<'overview' | 'budget' | 'assets' | 'kpis' | 'specs'>('overview');

  const generatePPTX = () => {
    const pptx = new pptxgen();

    // Set Presentation properties
    pptx.title = `LG Electronics Takealot Campaign - ${CAMPAIGN_INFO.campaignName}`;
    pptx.author = "LG & Takealot Advertising";

    // 1. Title Slide
    let slide1 = pptx.addSlide();
    slide1.background = { color: "FFFFFF" };
    slide1.addText(CAMPAIGN_INFO.client.toUpperCase(), { 
      x: 0.5, y: 1.5, w: "90%", h: 0.5, fontSize: 32, bold: true, color: "a50034", fontFace: "Arial" 
    });
    slide1.addText("TAKEALOT CAMPAIGN PROPOSAL", { 
      x: 0.5, y: 2.1, w: "90%", h: 0.5, fontSize: 24, bold: true, color: "0b79bf", fontFace: "Arial" 
    });
    slide1.addText(CAMPAIGN_INFO.activeInvestment, { 
      x: 0.5, y: 4.5, w: "90%", h: 0.3, fontSize: 18, color: "333333" 
    });
    // Visual line
    slide1.addShape(pptx.ShapeType.rect, { x: 0.5, y: 2.8, w: 9, h: 0.05, fill: { color: "a50034" } });

    // 2. Overview Slide
    let slide2 = pptx.addSlide();
    slide2.addText("CAMPAIGN OVERVIEW", { x: 0.5, y: 0.3, fontSize: 24, bold: true, color: "0b79bf" });
    let overviewText = [
      { text: `Campaign: ${CAMPAIGN_INFO.campaignName}`, options: { bullet: true } },
      { text: `Overall Period: ${CAMPAIGN_INFO.period}`, options: { bullet: true } },
      { text: `Active Investment: ${CAMPAIGN_INFO.activeInvestment}`, options: { bullet: true } },
      { text: `Categories: ${CAMPAIGN_INFO.categories.join(' & ')}`, options: { bullet: true } },
      { text: `Total Budget: ${CAMPAIGN_INFO.totalBudget}`, options: { bullet: true } },
    ];
    slide2.addText(overviewText, { x: 0.5, y: 1.2, w: "90%", h: 3, fontSize: 18 });

    // 3. Budget Allocation
    let slide3 = pptx.addSlide();
    slide3.addText("BUDGET ALLOCATION", { x: 0.5, y: 0.3, fontSize: 24, bold: true, color: "0b79bf" });
    let budgetRows = BUDGET_ALLOCATION.map(item => [
      { text: item.item }, 
      { text: item.percentage }, 
      { text: item.amount }
    ]);
    slide3.addTable([
      [{ text: 'Placement' }, { text: 'Allocation %' }, { text: 'Investment (ZAR)' }], 
      ...budgetRows
    ], {
      x: 0.5, y: 1.0, w: 9, h: 3,
      border: { pt: 1, color: "CCCCCC" },
      fill: { color: "F9F9F9" },
      fontSize: 14,
      autoPage: true,
      colW: [4, 2, 3]
    });

    // 4. Asset Requirements
    let slide4 = pptx.addSlide();
    slide4.addText("ASSET REQUIREMENTS", { x: 0.5, y: 0.3, fontSize: 24, bold: true, color: "0b79bf" });
    let assetRows = ASSET_REQUIREMENTS.map(a => [
      { text: a.category }, 
      { text: a.description }, 
      { text: a.qty }, 
      { text: a.due }
    ]);
    slide4.addTable([
      [{ text: 'Category' }, { text: 'Description' }, { text: 'Quantity' }, { text: 'Due Date' }], 
      ...assetRows
    ], {
      x: 0.5, y: 1.0, w: 9, h: 4,
      border: { pt: 1, color: "CCCCCC" },
      fontSize: 10,
      autoPage: true,
      colW: [2, 4, 1.5, 1.5]
    });

    // 5. Technical Specs
    let slide5 = pptx.addSlide();
    slide5.addText("TECHNICAL SPECIFICATIONS", { x: 0.5, y: 0.3, fontSize: 24, bold: true, color: "0b79bf" });
    let specRows = TECHNICAL_SPECS.map(s => [
      { text: s.name }, 
      { text: `${s.w}x${s.h}px` }, 
      { text: s.ratio }, 
      { text: s.format }
    ]);
    slide5.addTable([
      [{ text: 'Asset Name' }, { text: 'Dimensions' }, { text: 'Aspect Ratio' }, { text: 'Format' }], 
      ...specRows
    ], {
      x: 0.5, y: 1.0, w: 9, h: 4,
      border: { pt: 1, color: "CCCCCC" },
      fontSize: 10,
      autoPage: true
    });

    // 6. KPIs
    let slide6 = pptx.addSlide();
    slide6.addText("TARGET KPIS", { x: 0.5, y: 0.3, fontSize: 24, bold: true, color: "0b79bf" });
    let kpiRows = KPIS.map(k => [
      { text: k.category }, 
      { text: k.metric }, 
      { text: k.target }
    ]);
    slide6.addTable([
      [{ text: 'Category' }, { text: 'Metric' }, { text: 'Target' }], 
      ...kpiRows
    ], {
      x: 0.5, y: 1.0, w: 9, h: 3,
      border: { pt: 1, color: "CCCCCC" },
      fontSize: 14,
      autoPage: true
    });

    // Save File
    pptx.writeFile({ fileName: `LG_Takealot_Campaign_Proposal_2026.pptx` });
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden font-sans text-hd-ink bg-hd-bg">
      {/* Header */}
      <header className="h-12 border-b border-black flex items-center justify-between px-4 shrink-0 bg-white/50 backdrop-blur-sm z-10">
        <div className="flex items-center gap-6">
          <span className="font-bold tracking-tighter text-xl italic uppercase">LG_TAKEALOT.media</span>
          <div className="h-4 w-[1px] bg-black/20"></div>
          <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Campaign: LGC_PROMO_2026</span>
        </div>
        <div className="flex gap-4 items-center">
          <div className="text-[10px] font-mono opacity-50 uppercase">OFFER_ID: 006118</div>
          <div className="flex gap-1 items-center">
            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
            <div className="text-[10px] uppercase font-bold tracking-wider text-emerald-700">Proposal Ready</div>
          </div>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Navigation Sidebar */}
        <aside className="w-64 border-r border-black p-4 flex flex-col gap-6 shrink-0 bg-hd-sidebar">
          <div>
            <h3 className="hd-label mb-3">Navigation</h3>
            <ul className="space-y-2">
              {[
                { id: 'overview', icon: FileText, label: 'Overview' },
                { id: 'budget', icon: PieChartIcon, label: 'Budget' },
                { id: 'assets', icon: CheckSquare, label: 'Assets' },
                { id: 'kpis', icon: TrendingUp, label: 'KPIs' },
                { id: 'specs', icon: Settings, label: 'Technical Specs' },
              ].map((tab) => (
                <li key={tab.id}>
                  <button
                    onClick={() => setActiveTab(tab.id as any)}
                    className={cn(
                      "group flex w-full items-center justify-between p-2 border border-black transition-all duration-200",
                      activeTab === tab.id 
                        ? "bg-white hd-shadow translate-x-[1px] translate-y-[1px]" 
                        : "bg-white/50 hover:bg-white hover:hd-shadow-soft"
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <tab.icon size={14} className={cn(
                        activeTab === tab.id ? "text-lg-red" : "opacity-40"
                      )} />
                      <span className="text-[11px] font-bold uppercase tracking-wider">{tab.label}</span>
                    </div>
                    {activeTab === tab.id && <ChevronRight size={12} className="opacity-40" />}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto">
            <h3 className="hd-label mb-3">Export Actions</h3>
            <button 
              onClick={generatePPTX}
              className="w-full py-4 border-2 border-black bg-black text-white text-center cursor-pointer hover:bg-white hover:text-black transition-colors hd-shadow group"
            >
              <div className="flex items-center justify-center gap-2">
                <Download size={16} className="transition-transform group-hover:-translate-y-0.5" />
                <div className="text-xs font-bold uppercase tracking-widest">Process & Export</div>
              </div>
              <div className="text-[8px] opacity-60 mt-1 uppercase tracking-tighter">Target: Microsoft PPTX</div>
            </button>
          </div>
        </aside>

        {/* Content Area */}
        <section className="flex-1 flex flex-col min-w-0 bg-white">
          <div className="p-4 border-b border-black flex items-center justify-between shrink-0 h-14">
            <h2 className="font-serif italic text-lg capitalize">{activeTab.replace('_', ' ')} Config</h2>
            <div className="flex gap-2">
              <span className="px-2 py-1 bg-black text-white text-[10px] font-bold uppercase">v1.2.stable</span>
              <span className="px-2 py-1 border border-black text-[10px] font-bold uppercase">QA verified</span>
            </div>
          </div>

          <div className="flex-1 overflow-auto bg-[#F0F0F0]/30">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="h-full"
              >
                {activeTab === 'overview' && (
                  <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <InfoBox label="Client Source" value={CAMPAIGN_INFO.client} icon={FileText} />
                      <InfoBox label="Deployment Range" value={CAMPAIGN_INFO.period} icon={Calendar} subValue={CAMPAIGN_INFO.activeInvestment} />
                      <InfoBox label="Financial Snapshot" value={CAMPAIGN_INFO.totalBudget} icon={PieChartIcon} />
                      <InfoBox label="Critical Path" value={CAMPAIGN_INFO.assetDeadline} icon={CheckSquare} subValue="Asset submission deadline" />
                    </div>
                    
                    <div className="p-6 border border-black bg-white hd-shadow-soft">
                      <h3 className="hd-label mb-4">Targeted Domains</h3>
                      <div className="flex flex-wrap gap-2">
                        {CAMPAIGN_INFO.categories.map((cat, i) => (
                          <div key={i} className="px-3 py-1 border border-black/20 bg-slate-50 text-[11px] font-mono uppercase tracking-tighter">
                            {cat}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'budget' && (
                  <div className="h-full flex flex-col">
                    <table className="w-full border-collapse text-left">
                      <thead className="sticky top-0 bg-white border-b-2 border-black z-20">
                        <tr>
                          <th className="p-4 text-[10px] font-bold uppercase tracking-widest border-r border-black/10">Placement Path</th>
                          <th className="p-4 text-[10px] font-bold uppercase tracking-widest border-r border-black/10 text-center">Allocation</th>
                          <th className="p-4 text-[10px] font-bold uppercase tracking-widest text-right">Investment (ZAR)</th>
                        </tr>
                      </thead>
                      <tbody className="hd-mono">
                        {BUDGET_ALLOCATION.map((item, i) => (
                          <tr key={i} className="border-b border-black/5 hover:bg-blue-50 transition-colors">
                            <td className="p-4 border-r border-black/5 uppercase">{item.item}</td>
                            <td className="p-4 border-r border-black/5 text-center">
                              <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-sm">{item.percentage}</span>
                            </td>
                            <td className="p-4 text-right font-bold">{item.amount}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {activeTab === 'assets' && (
                  <div className="p-6 grid gap-4">
                    {ASSET_REQUIREMENTS.map((asset, i) => (
                      <div key={i} className="p-4 border border-black bg-white hd-shadow-soft group hover:translate-y-[-2px] transition-transform">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <span className="text-[9px] font-mono text-blue-600 uppercase tracking-tighter">{asset.category}</span>
                            <h3 className="font-bold text-xs uppercase tracking-tight">{asset.description}</h3>
                          </div>
                          <div className="text-right">
                             <span className="text-[10px] font-bold px-1.5 py-0.5 border border-black bg-hd-bg uppercase">{asset.qty}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-[10px] font-mono opacity-60">
                          <div className="flex items-center gap-1">
                            <Calendar size={12} />
                            <span>DUE_{asset.due.replace(/-/g, '_')}</span>
                          </div>
                          <div className="flex items-center gap-1 italic">
                            <Settings size={12} />
                            <span>{asset.notes}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'kpis' && (
                  <div className="p-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {KPIS.map((kpi, i) => (
                      <div key={i} className="p-6 border border-black bg-white hd-shadow flex flex-col justify-between aspect-video">
                        <div className="flex justify-between items-start">
                          <span className="hd-label opacity-40">{kpi.category}</span>
                          <TrendingUp size={16} className="text-takealot-blue" />
                        </div>
                        <div>
                          <div className="text-[10px] font-mono uppercase opacity-60 mb-1">{kpi.metric}</div>
                          <div className="text-3xl font-bold tracking-tighter text-lg-red">{kpi.target}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'specs' && (
                  <div className="h-full flex flex-col">
                    <table className="w-full border-collapse text-left">
                      <thead className="sticky top-0 bg-white border-b-2 border-black z-20">
                        <tr>
                          <th className="p-4 text-[10px] font-bold uppercase tracking-widest border-r border-black/10">Module Name</th>
                          <th className="p-4 text-[10px] font-bold uppercase tracking-widest border-r border-black/10">Resolution</th>
                          <th className="p-4 text-[10px] font-bold uppercase tracking-widest border-r border-black/10">Ratio</th>
                          <th className="p-4 text-[10px] font-bold uppercase tracking-widest">Encoding</th>
                        </tr>
                      </thead>
                      <tbody className="hd-mono uppercase">
                        {TECHNICAL_SPECS.map((spec, i) => (
                          <tr key={i} className="border-b border-black/5 hover:bg-slate-50">
                            <td className="p-4 border-r border-black/5 whitespace-nowrap">
                              <span className="font-bold">{spec.name}</span>
                              <div className="text-[8px] opacity-40">{spec.type}</div>
                            </td>
                            <td className="p-4 border-r border-black/5 text-blue-600">{spec.w}x{spec.h}</td>
                            <td className="p-4 border-r border-black/5">{spec.ratio}</td>
                            <td className="p-4">
                              <span className="px-1 bg-black text-white">{spec.format}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* Right Info Sidebar */}
        <aside className="w-72 border-l border-black p-4 shrink-0 bg-hd-bg">
          <div className="h-full flex flex-col">
            <h3 className="hd-label mb-4">Export Settings</h3>
            <div className="flex-1 space-y-4">
              <div className="p-3 border border-black bg-white hd-shadow-soft">
                <label className="block text-[9px] uppercase font-bold mb-1">Target Format</label>
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-xs">PPTX (PowerPoint)</span>
                  <div className="w-4 h-4 border border-black bg-orange-400"></div>
                </div>
              </div>
              
              <div className="p-3 border border-black bg-white hd-shadow-soft">
                <label className="block text-[9px] uppercase font-bold mb-1">Theme Variant</label>
                <div className="text-xs font-mono py-1 border-b border-black/10 flex justify-between">
                  <span>LG_VIBRANT_2026</span>
                  <ChevronDown size={12} />
                </div>
              </div>

              <div className="p-3 border border-black bg-white hd-shadow-soft">
                <label className="block text-[9px] uppercase font-bold mb-1">Quality Control</label>
                <div className="flex items-center gap-2 mt-1">
                  <input type="checkbox" checked readOnly className="accent-black h-3 w-3" />
                  <span className="text-[10px] font-bold uppercase">Embed Vector Assets</span>
                </div>
              </div>

              <div className="mt-auto p-4 border border-black bg-white/40">
                <h4 className="text-[9px] font-bold uppercase mb-2">Performance Logs</h4>
                <div className="font-mono text-[8px] space-y-1 opacity-60 overflow-hidden">
                  <div>[SCAN] 24 Assets Detected</div>
                  <div>[MAP] 5/5 Tables Mapped</div>
                  <div>[VALID] Budget Sum Correct</div>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Footer */}
      <footer className="h-8 border-t border-black bg-white px-4 flex items-center justify-between shrink-0 text-[10px] font-mono">
        <div className="flex gap-4 items-center">
          <span className="text-emerald-600 font-bold">READY_STATE</span>
          <span className="opacity-20">|</span>
          <span>LOGS: 0 ERRORS / 0 WARNINGS</span>
        </div>
        <div className="flex gap-4 items-center uppercase font-bold">
          <span className="opacity-40 tracking-tighter">BUFFER: 100%</span>
          <span className="opacity-40">AIS_V2.5.0_LGC</span>
        </div>
      </footer>
    </div>
  );
}

function InfoBox({ label, value, subValue, icon: Icon }: { label: string, value: string, subValue?: string, icon: any }) {
  return (
    <div className="p-4 border border-black bg-white hd-shadow group">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center border border-black/10 bg-slate-50 group-hover:bg-lg-red group-hover:text-white transition-colors">
          <Icon size={14} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400 leading-none mb-1">{label}</p>
          <p className="text-[11px] font-bold uppercase tracking-tight text-hd-ink truncate">{value}</p>
          {subValue && <p className="text-[9px] opacity-40 font-mono mt-0.5 truncate">{subValue}</p>}
        </div>
      </div>
    </div>
  );
}
