
import { useState, useMemo, useRef, useEffect, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Thermometer, 
  Wind, 
  Mountain, 
  Ruler, 
  Info, 
  CheckCircle2, 
  AlertTriangle,
  ChevronRight,
  Settings2,
  Calculator,
  Database,
  Upload,
  FileJson,
  X,
  Activity,
  ArrowDownToLine,
  Scale,
  Maximize2,
  CircleDot
} from 'lucide-react';
import { 
  LV_COPPER_XLPE_1C,
  LV_AL_XLPE_1C,
  LV_COPPER_XLPE_3C, 
  LV_AL_XLPE_3C,
  LV_CU_PVC_3C,
  LV_AL_PVC_3C,
  MV_3_6_6KV_COPPER_XLPE_3C,
  MV_3_6_6KV_AL_XLPE_3C,
  MV_6_10KV_COPPER_XLPE_3C, 
  MV_6_10KV_AL_XLPE_3C,
  MV_8_7_15KV_COPPER_XLPE_3C,
  MV_8_7_15KV_AL_XLPE_3C,
  MV_12_20KV_COPPER_XLPE_3C,
  MV_12_20KV_AL_XLPE_3C,
  MV_18_30KV_COPPER_XLPE_3C,
  MV_18_30KV_AL_XLPE_3C,
  FACTORS, 
  CableSpec 
} from './data/cableData';

type VoltageLevel = 'LV_1.1KV' | 'MV_3.6_6.6KV' | 'MV_6.6_11KV' | 'MV_8.7_15KV' | 'MV_12_20KV' | 'MV_18_30KV';
type InstallationMethod = 'ground' | 'duct' | 'air';
type CableMaterial = 'Cu' | 'Al';
type InsulationType = 'XLPE' | 'PVC';
type CoreType = '1C' | '3C';
type LengthUnit = 'm' | 'km' | 'ft';

export default function App() {
  // Inputs
  const [voltage, setVoltage] = useState<VoltageLevel>('LV_1.1KV');
  const [material, setMaterial] = useState<CableMaterial>('Cu');
  const [insulation, setInsulation] = useState<InsulationType>('XLPE');
  const [coreType, setCoreType] = useState<CoreType>('3C');
  const [loadMode, setLoadMode] = useState<'amps' | 'power'>('amps');
  const [loadAmps, setLoadAmps] = useState<number>(50);
  const [powerKW, setPowerKW] = useState<number>(30);
  const [powerFactor, setPowerFactor] = useState<number>(0.85);
  const [length, setLength] = useState<number>(100);
  const [lengthUnit, setLengthUnit] = useState<LengthUnit>('m');
  const [method, setMethod] = useState<InstallationMethod>('ground');
  const [temp, setTemp] = useState<number>(30);
  const [resistivity, setResistivity] = useState<number>(1.5);
  const [vdLimit, setVdLimit] = useState<number>(5); // 5% limit
  const [hoveredCable, setHoveredCable] = useState<number | null>(null);
  const [selectedCable, setSelectedCable] = useState<number | null>(null);

  const getSystemVoltageValue = (v: VoltageLevel) => {
    switch(v) {
      case 'LV_1.1KV': return 415;
      case 'MV_3.6_6.6KV': return 6600;
      case 'MV_6.6_11KV': return 11000;
      case 'MV_8.7_15KV': return 15000;
      case 'MV_12_20KV': return 20000;
      case 'MV_18_30KV': return 30000;
      default: return 415;
    }
  };

  // Custom Data State
  const [customCables, setCustomCables] = useState<CableSpec[] | null>(null);
  const [pendingCables, setPendingCables] = useState<CableSpec[] | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const [useCustomData, setUseCustomData] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync Power and Amps
  useEffect(() => {
    if (loadMode === 'power') {
      const v = getSystemVoltageValue(voltage);
      const amps = (powerKW * 1000) / (Math.sqrt(3) * v * powerFactor);
      setLoadAmps(Number(amps.toFixed(2)));
    }
  }, [powerKW, powerFactor, voltage, loadMode]);

  const handleAmpsChange = (val: number) => {
    setLoadAmps(val);
    if (loadMode === 'amps') {
      const v = getSystemVoltageValue(voltage);
      const kw = (Math.sqrt(3) * v * val * powerFactor) / 1000;
      setPowerKW(Number(kw.toFixed(2)));
    }
  };

  const handlePowerChange = (val: number) => {
    setPowerKW(val);
  };

  const handlePFChange = (val: number) => {
    setPowerFactor(val);
  };

  const handleFileUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setImportError(null);
    setPendingCables(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        if (!content) throw new Error("File is empty");
        
        const json = JSON.parse(content);
        
        if (!Array.isArray(json)) {
          setImportError("Invalid format: Root element must be an array of cable specifications.");
          return;
        }

        if (json.length === 0) {
          setImportError("Invalid format: The array is empty.");
          return;
        }

        const requiredFields: (keyof CableSpec)[] = ['size', 'currentGround', 'currentDuct', 'currentAir', 'voltageDrop', 'r20', 'x'];
        const validationErrors: string[] = [];
        const seenSizes = new Set<number>();

        json.forEach((item, index) => {
          const itemLabel = `Item #${index + 1}${item.size ? ` (${item.size} sqmm)` : ''}`;
          
          requiredFields.forEach(field => {
            const value = item[field];
            if (value === undefined || value === null) {
              validationErrors.push(`${itemLabel}: Missing required field '${field}'`);
            } else if (typeof value !== 'number') {
              validationErrors.push(`${itemLabel}: Field '${field}' must be a numeric value`);
            } else if (value <= 0 && field !== 'x') { 
              // Reactance can be very small, but usually positive. 
              // Size, current ratings, and resistance must be positive.
              validationErrors.push(`${itemLabel}: Field '${field}' must be a positive number`);
            } else if (value < 0 && field === 'x') {
              validationErrors.push(`${itemLabel}: Field 'x' (reactance) cannot be negative`);
            }
          });

          if (typeof item.size === 'number') {
            if (seenSizes.has(item.size)) {
              validationErrors.push(`${itemLabel}: Duplicate cable size detected`);
            }
            seenSizes.add(item.size);
          }
        });

        if (validationErrors.length > 0) {
          // Show up to 5 errors for better clarity
          const maxErrorsToShow = 5;
          const errorSummary = validationErrors.slice(0, maxErrorsToShow).join(" | ");
          const remainingCount = validationErrors.length - maxErrorsToShow;
          setImportError(errorSummary + (remainingCount > 0 ? ` ...and ${remainingCount} more errors.` : ""));
          return;
        }

        setPendingCables(json);
      } catch (err) {
        setImportError(err instanceof Error ? `JSON Parse Error: ${err.message}` : "Error parsing JSON file.");
      }
    };
    reader.readAsText(file);
    // Reset input so same file can be uploaded again if needed
    event.target.value = '';
  };

  const confirmImport = () => {
    if (pendingCables) {
      setCustomCables(pendingCables);
      setPendingCables(null);
      setUseCustomData(true);
    }
  };

  const cancelImport = () => {
    setPendingCables(null);
    setImportError(null);
  };

  // Validation State
  const errors = useMemo(() => {
    const errs: Record<string, string> = {};
    if (loadAmps <= 0) errs.load = "Load must be greater than 0A";
    if (loadAmps > 5000) errs.load = "Load exceeds maximum (5000A)";
    
    if (length <= 0) {
      errs.length = `Length must be greater than 0${lengthUnit}`;
    } else {
      const maxLength = lengthUnit === 'km' ? 100 : lengthUnit === 'ft' ? 32808 : 10000;
      if (length > maxLength) {
        errs.length = `Length exceeds maximum (${maxLength}${lengthUnit})`;
      }
    }

    if (temp < 25 || temp > 50) errs.temp = "Temp must be between 25°C and 50°C";
    if (resistivity < 1.0 || resistivity > 3.0) errs.resistivity = "Resistivity must be between 1.0 and 3.0";
    return errs;
  }, [loadAmps, length, lengthUnit, temp, resistivity]);

  // Calculation Logic
  const results = useMemo(() => {
    if (Object.keys(errors).length > 0) {
      return { recommended: null, all: [], kTemp: 1, kSoil: 1, totalK: 1, hasErrors: true };
    }

    // Convert length to meters for calculation
    const lengthInMeters = lengthUnit === 'km' ? length * 1000 : lengthUnit === 'ft' ? length * 0.3048 : length;

    let dataSet: CableSpec[] = [];
    
    if (useCustomData && customCables) {
      dataSet = customCables;
    } else if (voltage === 'LV_1.1KV') {
      if (material === 'Cu') {
        if (insulation === 'XLPE') {
          dataSet = coreType === '1C' ? LV_COPPER_XLPE_1C : LV_COPPER_XLPE_3C;
        } else {
          dataSet = LV_CU_PVC_3C; // PVC usually 3C in catalogs, or add 1C if needed
        }
      } else {
        if (insulation === 'XLPE') {
          dataSet = coreType === '1C' ? LV_AL_XLPE_1C : LV_AL_XLPE_3C;
        } else {
          dataSet = LV_AL_PVC_3C;
        }
      }
    } else {
      // MV usually XLPE in the provided data for multi-core
      if (voltage === 'MV_3.6_6.6KV') {
        dataSet = material === 'Cu' ? MV_3_6_6KV_COPPER_XLPE_3C : MV_3_6_6KV_AL_XLPE_3C;
      } else if (voltage === 'MV_6.6_11KV') {
        dataSet = material === 'Cu' ? MV_6_10KV_COPPER_XLPE_3C : MV_6_10KV_AL_XLPE_3C;
      } else if (voltage === 'MV_8.7_15KV') {
        dataSet = material === 'Cu' ? MV_8_7_15KV_COPPER_XLPE_3C : MV_8_7_15KV_AL_XLPE_3C;
      } else if (voltage === 'MV_12_20KV') {
        dataSet = material === 'Cu' ? MV_12_20KV_COPPER_XLPE_3C : MV_12_20KV_AL_XLPE_3C;
      } else if (voltage === 'MV_18_30KV') {
        dataSet = material === 'Cu' ? MV_18_30KV_COPPER_XLPE_3C : MV_18_30KV_AL_XLPE_3C;
      }
    }
    
    // Get Rating Factors
    const kTemp = method === 'air' 
      ? (FACTORS.ambientAir[temp] || 1) 
      : (FACTORS.ambientGround[temp] || 1);
    
    const kSoil = method === 'air' ? 1 : (FACTORS.soilResistivity[resistivity] || 1);
    const totalK = kTemp * kSoil;

    // Process all cables in the dataset
    const processedCables = dataSet.map(cable => {
      const baseRating = method === 'ground' ? cable.currentGround : method === 'duct' ? cable.currentDuct : cable.currentAir;
      const siteRating = baseRating * totalK;
      
      // Voltage Drop Calculation: Vd = (mV/A/m * I * L) / 1000
      const calculatedVd = (cable.voltageDrop * loadAmps * lengthInMeters) / 1000;
      const sysVolt = getSystemVoltageValue(voltage);
      const vdPercentage = (calculatedVd / sysVolt) * 100;

      const isCurrentOk = siteRating >= loadAmps;
      const isVdOk = vdPercentage <= vdLimit;

      // Refactored Priority: Check Voltage Drop requirements first
      let failReason: string | null = null;
      if (!isVdOk) {
        failReason = 'Voltage Drop';
      } else if (!isCurrentOk) {
        failReason = 'Current Capacity';
      }

      return {
        ...cable,
        siteRating,
        calculatedVd,
        vdPercentage,
        isSuitable: isCurrentOk && isVdOk,
        isVdOk,
        isCurrentOk,
        failReason,
        totalMass: cable.mass ? cable.mass * lengthInMeters : null
      };
    });

    // Selection Logic:
    // 1. Filter for cables that meet BOTH requirements
    // 2. Prioritize Voltage Drop compliance as the primary gate
    // 3. Select the smallest size (dataSet is pre-sorted by size ascending)
    const recommended = processedCables
      .filter(c => c.isVdOk && c.isCurrentOk)
      .sort((a, b) => a.size - b.size)[0] || null;

    return {
      recommended,
      all: processedCables,
      kTemp,
      kSoil,
      totalK,
      isCustom: useCustomData && !!customCables
    };
  }, [voltage, material, insulation, coreType, loadAmps, length, method, temp, resistivity, vdLimit, useCustomData, customCables, errors]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-600 p-2 rounded-lg">
              <Zap className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-800">TLL Cable Sizing Pro</h1>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Transrail Lighting Technical Suite</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-500">
            <span className="flex items-center gap-2"><Database className="w-4 h-4" /> IEC 60502-1/2</span>
            <span className="flex items-center gap-2"><Info className="w-4 h-4" /> Technical Data v2.1</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar Inputs */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center gap-2">
              <Settings2 className="w-5 h-5 text-slate-600" />
              <h2 className="font-semibold text-slate-700">Design Parameters</h2>
            </div>
            
            <div className="p-6 space-y-5">
              {/* Custom Data Import */}
              <div className="pb-4 border-b border-slate-100">
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                    <Database className="w-3 h-3" /> Data Source
                  </label>
                  {customCables && (
                    <button 
                      onClick={() => {
                        setCustomCables(null);
                        setUseCustomData(false);
                      }}
                      className="text-[10px] font-bold text-red-500 hover:text-red-600 flex items-center gap-0.5"
                    >
                      <X className="w-3 h-3" /> Clear Custom
                    </button>
                  )}
                </div>
                
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileUpload} 
                  accept=".json" 
                  className="hidden" 
                />
                
                {!customCables && !pendingCables && !importError && (
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full flex items-center justify-center gap-2 py-2.5 border-2 border-dashed border-slate-200 rounded-xl text-slate-500 hover:border-emerald-500 hover:text-emerald-600 hover:bg-emerald-50 transition-all text-sm font-medium"
                  >
                    <Upload className="w-4 h-4" />
                    Import JSON Data
                  </button>
                )}

                <AnimatePresence>
                  {importError && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mb-3 p-3 bg-red-50 border border-red-200 rounded-xl"
                    >
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <p className="text-[11px] font-bold text-red-800 uppercase tracking-tight mb-1">Import Error</p>
                          <p className="text-[11px] text-red-600 leading-tight">{importError}</p>
                        </div>
                        <button onClick={() => setImportError(null)} className="text-red-400 hover:text-red-600">
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                      <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="mt-2 w-full py-1.5 text-[10px] font-bold text-red-700 bg-red-100 rounded-lg hover:bg-red-200 transition-colors"
                      >
                        Try Another File
                      </button>
                    </motion.div>
                  )}

                  {pendingCables && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mb-3 border border-emerald-200 rounded-xl overflow-hidden"
                    >
                      <div className="bg-emerald-50 px-3 py-2 border-b border-emerald-100 flex items-center justify-between">
                        <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-tight flex items-center gap-1">
                          <FileJson className="w-3 h-3" /> Data Preview ({pendingCables.length} items)
                        </span>
                      </div>
                      <div className="p-3 bg-white">
                        <div className="max-h-32 overflow-y-auto mb-3 border border-slate-100 rounded-lg">
                          <table className="w-full text-[10px] text-left">
                            <thead className="bg-slate-50 sticky top-0">
                              <tr>
                                <th className="px-2 py-1 font-bold text-slate-500">Size</th>
                                <th className="px-2 py-1 font-bold text-slate-500">Rating</th>
                                <th className="px-2 py-1 font-bold text-slate-500">V.Drop</th>
                                <th className="px-2 py-1 font-bold text-slate-500">R20</th>
                                <th className="px-2 py-1 font-bold text-slate-500">X</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                              {pendingCables.slice(0, 5).map((c, i) => (
                                <tr key={i}>
                                  <td className="px-2 py-1 font-mono">{c.size}</td>
                                  <td className="px-2 py-1 font-mono">{c.currentAir}</td>
                                  <td className="px-2 py-1 font-mono">{c.voltageDrop}</td>
                                  <td className="px-2 py-1 font-mono">{c.r20}</td>
                                  <td className="px-2 py-1 font-mono">{c.x}</td>
                                </tr>
                              ))}
                              {pendingCables.length > 5 && (
                                <tr>
                                  <td colSpan={5} className="px-2 py-1 text-center text-slate-400 italic">
                                    + {pendingCables.length - 5} more rows
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                        <div className="flex gap-2">
                          <button 
                            onClick={cancelImport}
                            className="flex-1 py-2 text-[11px] font-bold text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
                          >
                            Cancel
                          </button>
                          <button 
                            onClick={confirmImport}
                            className="flex-1 py-2 text-[11px] font-bold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 transition-colors shadow-sm"
                          >
                            Confirm Import
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                {customCables && !pendingCables && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setUseCustomData(false)}
                      className={`flex-1 py-2 text-xs font-bold rounded-lg border transition-all ${
                        !useCustomData 
                          ? 'bg-white border-slate-300 text-slate-700 shadow-sm' 
                          : 'bg-slate-50 border-transparent text-slate-400'
                      }`}
                    >
                      Standard
                    </button>
                    <button
                      onClick={() => setUseCustomData(true)}
                      className={`flex-1 py-2 text-xs font-bold rounded-lg border transition-all flex items-center justify-center gap-1 ${
                        useCustomData 
                          ? 'bg-emerald-600 border-emerald-600 text-white shadow-md' 
                          : 'bg-slate-50 border-transparent text-slate-400'
                      }`}
                    >
                      <FileJson className="w-3 h-3" />
                      Custom
                    </button>
                  </div>
                )}
              </div>

              {/* Voltage Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2 tracking-wider">System Voltage</label>
                <select 
                  value={voltage}
                  onChange={(e) => setVoltage(e.target.value as VoltageLevel)}
                  className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                >
                  <option value="LV_1.1KV">Low Voltage (1.1 kV)</option>
                  <option value="MV_3.6_6.6KV">Medium Voltage (3.6/6.6 kV)</option>
                  <option value="MV_6.6_11KV">Medium Voltage (6.6/11 kV)</option>
                  <option value="MV_8.7_15KV">Medium Voltage (8.7/15 kV)</option>
                  <option value="MV_12_20KV">Medium Voltage (12/20 kV)</option>
                  <option value="MV_18_30KV">Medium Voltage (18/30 kV)</option>
                </select>
              </div>

              {/* Material & Insulation */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2 tracking-wider">Material</label>
                  <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-xl">
                    {(['Cu', 'Al'] as const).map((m) => (
                      <button
                        key={m}
                        onClick={() => setMaterial(m)}
                        className={`py-1.5 text-xs font-bold rounded-lg transition-all ${
                          material === m 
                            ? 'bg-white text-emerald-600 shadow-sm' 
                            : 'text-slate-500 hover:text-slate-700'
                        }`}
                      >
                        {m === 'Cu' ? 'Copper' : 'Alum.'}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2 tracking-wider">Insulation</label>
                  <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-xl">
                    {(['XLPE', 'PVC'] as const).map((i) => (
                      <button
                        key={i}
                        disabled={voltage !== 'LV_1.1KV' && i === 'PVC'}
                        onClick={() => setInsulation(i)}
                        className={`py-1.5 text-xs font-bold rounded-lg transition-all ${
                          insulation === i 
                            ? 'bg-white text-emerald-600 shadow-sm' 
                            : 'text-slate-500 hover:text-slate-700 disabled:opacity-30'
                        }`}
                      >
                        {i}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Conductor Cross-section (Core Type) */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2 tracking-wider">Conductor Configuration</label>
                <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl">
                  {(['1C', '3C'] as const).map((c) => (
                    <button
                      key={c}
                      onClick={() => setCoreType(c)}
                      className={`py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${
                        coreType === c 
                          ? 'bg-white text-emerald-600 shadow-sm' 
                          : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      <Database className="w-3 h-3" />
                      {c === '1C' ? 'Single Core' : 'Multi Core (3C/4C)'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Load & Length */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Load Parameters</label>
                  <div className="flex bg-slate-100 p-0.5 rounded-lg">
                    <button 
                      onClick={() => setLoadMode('amps')}
                      className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${loadMode === 'amps' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500'}`}
                    >
                      Amps
                    </button>
                    <button 
                      onClick={() => setLoadMode('power')}
                      className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${loadMode === 'power' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500'}`}
                    >
                      Power
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {loadMode === 'amps' ? (
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5 ml-1">Current (Amps)</label>
                      <div className="relative">
                        <input 
                          type="number"
                          min="1"
                          max="5000"
                          value={loadAmps}
                          onChange={(e) => handleAmpsChange(Number(e.target.value))}
                          className={`w-full border rounded-xl pl-4 pr-10 py-2.5 text-sm outline-none transition-all ${
                            errors.load ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-emerald-500 focus:ring-2'
                          }`}
                        />
                        <Zap className={`absolute right-3 top-3 w-4 h-4 ${errors.load ? 'text-red-400' : 'text-slate-400'}`} />
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5 ml-1">Power (kW / Watts)</label>
                        <div className="relative">
                          <input 
                            type="number"
                            min="0.1"
                            value={powerKW}
                            onChange={(e) => handlePowerChange(Number(e.target.value))}
                            className="w-full border border-slate-300 rounded-xl pl-4 pr-10 py-2.5 text-sm outline-none focus:ring-emerald-500 focus:ring-2 transition-all"
                          />
                          <div className="absolute right-3 top-2.5 flex flex-col items-end">
                            <span className="text-[10px] font-bold text-slate-400 leading-none">kW</span>
                            <span className="text-[8px] text-slate-300 font-medium">{(powerKW * 1000).toLocaleString()} W</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-1.5 ml-1">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase">Length</label>
                      <select 
                        value={lengthUnit}
                        onChange={(e) => setLengthUnit(e.target.value as LengthUnit)}
                        className="bg-transparent text-[10px] font-bold text-emerald-500 uppercase outline-none cursor-pointer hover:text-emerald-600 transition-colors"
                      >
                        <option value="m">Meters</option>
                        <option value="km">Kilometers</option>
                        <option value="ft">Feet</option>
                      </select>
                    </div>
                    <div className="relative">
                      <input 
                        type="number"
                        min="1"
                        max={lengthUnit === 'km' ? 100 : lengthUnit === 'ft' ? 32808 : 10000}
                        value={length}
                        onChange={(e) => setLength(Number(e.target.value))}
                        className={`w-full border rounded-xl pl-4 pr-10 py-2.5 text-sm outline-none transition-all ${
                          errors.length ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 focus:ring-emerald-500 focus:ring-2'
                        }`}
                      />
                      <Ruler className={`absolute right-3 top-3 w-4 h-4 ${errors.length ? 'text-red-400' : 'text-slate-400'}`} />
                    </div>
                  </div>
                </div>

                {loadMode === 'power' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5 ml-1">Power Factor (PF)</label>
                      <input 
                        type="number"
                        min="0.1"
                        max="1"
                        step="0.01"
                        value={powerFactor}
                        onChange={(e) => handlePFChange(Number(e.target.value))}
                        className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-emerald-500 focus:ring-2 transition-all"
                      />
                    </div>
                    <div className="flex flex-col justify-end">
                      <div className="bg-slate-50 rounded-xl px-4 py-2.5 border border-slate-200">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Calculated Load</p>
                        <p className="text-sm font-mono font-bold text-emerald-600">{loadAmps} Amps</p>
                      </div>
                    </div>
                  </div>
                )}
                {errors.load && <p className="text-[10px] text-red-500 font-bold">{errors.load}</p>}
                {errors.length && <p className="text-[10px] text-red-500 font-bold">{errors.length}</p>}
              </div>

              {/* Installation Method */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2 tracking-wider">Installation Method</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['ground', 'duct', 'air'] as const).map((m) => (
                    <button
                      key={m}
                      onClick={() => setMethod(m)}
                      className={`py-2 px-1 text-xs font-semibold rounded-lg border transition-all ${
                        method === m 
                          ? 'bg-emerald-50 border-emerald-600 text-emerald-700 shadow-sm' 
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {m.charAt(0).toUpperCase() + m.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Environmental Factors */}
              <div className="space-y-4 pt-2 border-t border-slate-100">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                      <Thermometer className="w-3 h-3" /> Ambient Temp (°C)
                    </label>
                    <span className="text-xs font-bold text-emerald-600">{temp}°C</span>
                  </div>
                  <input 
                    type="range" min="25" max="50" step="5"
                    value={temp}
                    onChange={(e) => setTemp(Number(e.target.value))}
                    className="w-full accent-emerald-600 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {method !== 'air' && (
                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                        <Mountain className="w-3 h-3" /> Soil Resistivity (Km/W)
                      </label>
                      <span className="text-xs font-bold text-emerald-600">{resistivity}</span>
                    </div>
                    <select 
                      value={resistivity}
                      onChange={(e) => setResistivity(Number(e.target.value))}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2 text-sm outline-none"
                    >
                      {[1.0, 1.2, 1.5, 2.0, 2.5, 3.0].map(r => (
                        <option key={r} value={r}>{r} Km/W</option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" /> Max Voltage Drop (%)
                    </label>
                    <span className="text-xs font-bold text-emerald-600">{vdLimit}%</span>
                  </div>
                  <input 
                    type="range" min="1" max="10" step="0.5"
                    value={vdLimit}
                    onChange={(e) => setVdLimit(Number(e.target.value))}
                    className="w-full accent-emerald-600 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Derating Summary */}
          <div className="bg-slate-800 rounded-2xl p-6 text-white shadow-lg">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Correction Factors</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-300">Temperature Factor (K1)</span>
                <span className="font-mono font-bold text-emerald-400">{results.kTemp.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-300">Soil Resistivity (K2)</span>
                <span className="font-mono font-bold text-emerald-400">{results.kSoil.toFixed(2)}</span>
              </div>
              <div className="pt-3 border-t border-slate-700 flex justify-between items-center">
                <span className="text-sm font-bold">Total Derating (Kt)</span>
                <span className="text-xl font-mono font-bold text-emerald-400">{results.totalK.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Recommended Result */}
          <AnimatePresence mode="wait">
            {Object.keys(errors).length > 0 ? (
              <motion.div
                key="error"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-red-50 border-2 border-red-200 rounded-3xl p-8 text-center"
              >
                <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle className="w-8 h-8 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-red-800 mb-2">Invalid Input Parameters</h3>
                <p className="text-red-600 text-sm max-w-md mx-auto">
                  Please correct the highlighted errors in the design parameters to calculate the cable sizing.
                </p>
              </motion.div>
            ) : results.recommended ? (
              <motion.div 
                key="success"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-3xl shadow-xl border-2 border-emerald-500/20 overflow-hidden"
              >
                <div className="bg-emerald-600 px-8 py-6 text-white flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle2 className="w-5 h-5" />
                      <span className="text-xs font-bold uppercase tracking-widest opacity-80">
                        {results.isCustom ? 'Custom Data Selection' : 'Recommended Selection'}
                      </span>
                    </div>
                    <h2 className="text-4xl font-black tracking-tight">
                      {results.recommended.size} <span className="text-2xl font-normal opacity-80">sq.mm</span>
                    </h2>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold uppercase opacity-80 mb-1">Cable Type</p>
                    <p className="text-lg font-bold">
                      {results.isCustom ? 'User Imported' : `${material}/${insulation}/SWA/PVC`}
                    </p>
                  </div>
                </div>
                
                <div className="p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Site Capacity</p>
                    <p className="text-2xl font-mono font-bold text-slate-800">{results.recommended.siteRating.toFixed(1)} A</p>
                    <p className="text-xs text-slate-500">at {temp}°C {method}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Voltage Drop</p>
                    <p className="text-2xl font-mono font-bold text-slate-800">{results.recommended.vdPercentage.toFixed(2)}%</p>
                    <p className="text-xs text-slate-500">{(results.recommended.calculatedVd).toFixed(2)} Volts total</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Safety Margin</p>
                    <p className="text-2xl font-mono font-bold text-emerald-600">
                      {((results.recommended.siteRating / loadAmps - 1) * 100).toFixed(0)}%
                    </p>
                    <p className="text-xs text-slate-500">Above design load</p>
                  </div>
                  {results.recommended.totalMass !== null && (
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Mass</p>
                      <p className="text-2xl font-mono font-bold text-slate-800">
                        {results.recommended.totalMass >= 1000 
                          ? (results.recommended.totalMass / 1000).toFixed(2) 
                          : results.recommended.totalMass.toFixed(1)} 
                        <span className="text-sm ml-1">{results.recommended.totalMass >= 1000 ? 'Tons' : 'Kg'}</span>
                      </p>
                      <p className="text-xs text-slate-500">Approx. total weight</p>
                    </div>
                  )}
                </div>

                {/* Physical Dimensions Section */}
                {(results.recommended.diameter || results.recommended.overallDiameter) && (
                  <div className="px-8 py-6 bg-slate-50 border-t border-slate-100">
                    <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Technical Dimensions</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      {results.recommended.diameter && (
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center shadow-sm">
                            <CircleDot className="w-4 h-4 text-slate-400" />
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase leading-none mb-1">Cond. Dia.</p>
                            <p className="text-sm font-mono font-bold text-slate-700">{results.recommended.diameter} mm</p>
                          </div>
                        </div>
                      )}
                      {results.recommended.insulationThickness && (
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center shadow-sm">
                            <Maximize2 className="w-4 h-4 text-slate-400" />
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase leading-none mb-1">Insul. Thick.</p>
                            <p className="text-sm font-mono font-bold text-slate-700">{results.recommended.insulationThickness} mm</p>
                          </div>
                        </div>
                      )}
                      {results.recommended.overallDiameter && (
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center shadow-sm">
                            <Ruler className="w-4 h-4 text-slate-400" />
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase leading-none mb-1">Overall Dia.</p>
                            <p className="text-sm font-mono font-bold text-slate-700">{results.recommended.overallDiameter} mm</p>
                          </div>
                        </div>
                      )}
                      {results.recommended.mass && (
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center shadow-sm">
                            <Scale className="w-4 h-4 text-slate-400" />
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase leading-none mb-1">Approx. Mass</p>
                            <p className="text-sm font-mono font-bold text-slate-700">{results.recommended.mass} Kg/m</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div 
                key="fail"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-red-50 border-2 border-red-200 rounded-3xl p-8 flex flex-col items-center text-center space-y-4"
              >
                <AlertTriangle className="w-16 h-16 text-red-500" />
                <div>
                  <h2 className="text-xl font-bold text-red-800">No Suitable Cable Found</h2>
                  <p className="text-slate-600 max-w-md mx-auto mt-2">
                    The current design parameters exceed the capacity of available cable sizes in this range. Consider reducing the load or changing installation conditions.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {Object.keys(errors).length === 0 && (
            <>
              {/* Capacity Breakdown Section */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Wind className="w-5 h-5 text-slate-600" />
                <h3 className="font-semibold text-slate-700">Capacity Breakdown</h3>
              </div>
              <div className="flex gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <span className="flex items-center gap-1"><Thermometer className="w-3 h-3" /> {temp}°C</span>
                {method !== 'air' && <span className="flex items-center gap-1"><Mountain className="w-3 h-3" /> {resistivity} Km/W</span>}
                <span className="flex items-center gap-1"><Settings2 className="w-3 h-3" /> Kt: {results.totalK.toFixed(2)}</span>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-3">
                {results.all.map((cable) => {
                  const baseRating = method === 'ground' ? cable.currentGround : method === 'duct' ? cable.currentDuct : cable.currentAir;
                  return (
                    <div 
                      key={cable.size} 
                      className={`p-3 rounded-xl border transition-all ${
                        cable.isSuitable 
                          ? 'border-emerald-100 bg-emerald-50/20' 
                          : 'border-slate-100 bg-slate-50/50 opacity-70'
                      }`}
                    >
                      <p className="text-[10px] font-black text-slate-400 uppercase mb-2">{cable.size} sqmm</p>
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] text-slate-500 font-medium">Base</span>
                          <span className="text-xs font-mono font-bold text-slate-600">{baseRating}A</span>
                        </div>
                        <div className="flex justify-between items-center pt-1 border-t border-slate-100">
                          <span className="text-[10px] text-slate-500 font-medium">Site</span>
                          <span className={`text-xs font-mono font-bold ${cable.siteRating >= loadAmps ? 'text-emerald-600' : 'text-red-500'}`}>
                            {cable.siteRating.toFixed(0)}A
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sizing Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-slate-600" />
                <h3 className="font-semibold text-slate-700">Sizing Analysis Table</h3>
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                {results.isCustom ? 'Custom Data Source' : 'TLL Technical Data'}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50">
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Size (sqmm)</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Base Rating</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Site Rating</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">V. Drop (%)</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {results.all.map((cable) => (
                    <tr 
                      key={cable.size} 
                      onMouseEnter={() => setHoveredCable(cable.size)}
                      onMouseLeave={() => setHoveredCable(null)}
                      onClick={() => setSelectedCable(selectedCable === cable.size ? null : cable.size)}
                      className={`group cursor-pointer transition-colors ${
                        selectedCable === cable.size 
                          ? 'bg-emerald-50 ring-1 ring-inset ring-emerald-200' 
                          : cable.isSuitable 
                            ? 'hover:bg-slate-50' 
                            : 'bg-slate-50/30 opacity-60'
                      }`}
                    >
                      <td className="px-6 py-4 font-mono font-bold text-slate-700">
                        <div className="flex items-center gap-2">
                          {cable.size}
                          {selectedCable === cable.size && <CheckCircle2 className="w-3 h-3 text-emerald-500" />}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {method === 'ground' ? cable.currentGround : method === 'duct' ? cable.currentDuct : cable.currentAir} A
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-sm font-bold ${cable.siteRating >= loadAmps ? 'text-emerald-600' : 'text-red-500'}`}>
                          {cable.siteRating.toFixed(1)} A
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-sm font-bold ${cable.vdPercentage <= vdLimit ? 'text-emerald-600' : 'text-red-500'}`}>
                          {cable.vdPercentage.toFixed(2)}%
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        {cable.isSuitable ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase tracking-wider">
                            <CheckCircle2 className="w-3 h-3" /> Suitable
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-200 text-slate-600 text-[10px] font-black uppercase tracking-wider">
                            Fail: {cable.failReason}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Technical Details Panel */}
            <AnimatePresence>
              {(hoveredCable || selectedCable) && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-slate-900 text-white overflow-hidden border-t border-slate-800 relative"
                >
                  {(() => {
                    const activeSize = hoveredCable || selectedCable;
                    const cable = results.all.find(c => c.size === activeSize);
                    if (!cable) return null;
                    
                    return (
                      <div className="p-8">
                        <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center gap-3">
                            <div className="bg-emerald-500/20 p-2 rounded-lg">
                              <Database className="w-5 h-5 text-emerald-400" />
                            </div>
                            <div>
                              <h4 className="text-xl font-bold flex items-center gap-2">
                                {cable.size} sqmm {material} {coreType}
                                <span className="text-[10px] font-black bg-emerald-500 text-white px-1.5 py-0.5 rounded uppercase tracking-tighter">
                                  {insulation}
                                </span>
                              </h4>
                              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Full Technical Specifications</p>
                            </div>
                          </div>
                          {selectedCable && (
                            <button 
                              onClick={() => setSelectedCable(null)}
                              className="p-2 hover:bg-white/10 rounded-full transition-colors"
                            >
                              <X className="w-4 h-4 text-slate-400" />
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                          <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                            <div className="flex items-center gap-2 mb-2">
                              <Zap className="w-3 h-3 text-amber-400" />
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Resistance (R20)</p>
                            </div>
                            <p className="text-2xl font-mono font-bold text-emerald-400">
                              {cable.r20 ? cable.r20.toFixed(4) : 'N/A'} 
                              <span className="text-xs font-normal text-slate-500 ml-1">Ω/km</span>
                            </p>
                          </div>

                          <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                            <div className="flex items-center gap-2 mb-2">
                              <Activity className="w-3 h-3 text-blue-400" />
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Reactance (X)</p>
                            </div>
                            <p className="text-2xl font-mono font-bold text-emerald-400">
                              {cable.x ? cable.x.toFixed(4) : 'N/A'}
                              <span className="text-xs font-normal text-slate-500 ml-1">Ω/km</span>
                            </p>
                          </div>

                          <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                            <div className="flex items-center gap-2 mb-2">
                              <ArrowDownToLine className="w-3 h-3 text-red-400" />
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">V. Drop Factor</p>
                            </div>
                            <p className="text-2xl font-mono font-bold text-emerald-400">
                              {cable.voltageDrop.toFixed(4)}
                              <span className="text-xs font-normal text-slate-500 ml-1">mV/A/m</span>
                            </p>
                          </div>

                          <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                            <div className="flex items-center gap-2 mb-2">
                              <Scale className="w-3 h-3 text-purple-400" />
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Mass</p>
                            </div>
                            <p className="text-2xl font-mono font-bold text-emerald-400">
                              {cable.totalMass ? (cable.totalMass >= 1000 ? (cable.totalMass / 1000).toFixed(2) : cable.totalMass.toFixed(1)) : 'N/A'}
                              <span className="text-xs font-normal text-slate-500 ml-1">{cable.totalMass && cable.totalMass >= 1000 ? 'Tons' : 'Kg'}</span>
                            </p>
                          </div>
                        </div>
                        
                        <div className="mt-6 flex items-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest border-t border-white/5 pt-4">
                          <Info className="w-3 h-3" />
                          <span>Data based on {results.isCustom ? 'User Imported JSON' : 'IEC 60502 Standard Tables'}</span>
                        </div>
                      </div>
                    );
                  })()}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </>
      )}

          {/* Technical Notes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
              <h4 className="text-emerald-800 font-bold flex items-center gap-2 mb-3">
                <Info className="w-4 h-4" /> Calculation Basis
              </h4>
              <ul className="text-sm text-emerald-700 space-y-2 list-disc pl-4">
                <li>Current ratings as per IEC 60502-1 (LV) and 60502-2 (MV).</li>
                <li>Voltage drop calculated using TLL technical impedance factors.</li>
                <li>Supports Single Core (1C) and Multi Core (3C/4C) configurations.</li>
                <li>Assumes Cu/Al XLPE/PVC construction.</li>
                <li>Derating factors applied for ambient temperature and soil.</li>
              </ul>
            </div>
            <div className="bg-slate-100 rounded-2xl p-6 border border-slate-200">
              <h4 className="text-slate-800 font-bold flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4 text-amber-600" /> Important Notice
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                This tool provides preliminary sizing based on standard TLL Cables specifications. Final selection should be verified against specific project short-circuit requirements and manufacturer data sheets.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 grayscale opacity-60">
            <Zap className="w-5 h-5" />
            <span className="font-bold tracking-tighter">TRANSRAIL LIGHTING LTD.</span>
          </div>
          <p className="text-slate-400 text-xs font-medium">
            © 2026 Transrail Lighting Ltd. All technical data sourced from official TLL catalogs.
          </p>
        </div>
      </footer>
    </div>
  );
}
