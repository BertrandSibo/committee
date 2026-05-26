import React, { useState, useMemo } from 'react';
import { AlertCircle, CheckCircle2, AlertTriangle, Users, Calendar, ArrowRightLeft, Clock, UserPlus, Trash2, Trophy, Crown, X } from 'lucide-react';

// --- MOCK DATA ---
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

// Real Roster from 2026 Committees, updated with District numbers for image mapping
const mockSenators = [
  { id: 'Andersen', name: 'Andersen', caucus: 2, district: 49 },
  { id: 'Arch', name: 'Arch', caucus: 2, district: 14 },
  { id: 'Armendariz', name: 'Armendariz', caucus: 2, district: 18 },
  { id: 'Ballard', name: 'Ballard', caucus: 1, district: 21 },
  { id: 'Bosn', name: 'Bosn', caucus: 1, district: 25 },
  { id: 'Bostar', name: 'Bostar', caucus: 1, district: 29 },
  { id: 'Brandt', name: 'Brandt', caucus: 3, district: 32 },
  { id: 'Cavanaugh, J.', name: 'Cavanaugh, J.', caucus: 2, district: 9 },
  { id: 'Cavanaugh, M.', name: 'Cavanaugh, M.', caucus: 2, district: 6 },
  { id: 'Clements', name: 'Clements', caucus: 1, district: 2 },
  { id: 'Clouse', name: 'Clouse', caucus: 3, district: 37 },
  { id: 'Conrad', name: 'Conrad', caucus: 1, district: 46 },
  { id: 'DeBoer', name: 'DeBoer', caucus: 2, district: 10 },
  { id: 'DeKay', name: 'DeKay', caucus: 3, district: 40 },
  { id: 'Dorn', name: 'Dorn', caucus: 3, district: 30 },
  { id: 'Dover', name: 'Dover', caucus: 1, district: 19 },
  { id: 'Dungan', name: 'Dungan', caucus: 1, district: 26 },
  { id: 'Fredrickson', name: 'Fredrickson', caucus: 2, district: 20 },
  { id: 'Guereca', name: 'Guereca', caucus: 2, district: 7 },
  { id: 'Hallstrom', name: 'Hallstrom', caucus: 3, district: 1 },
  { id: 'Hansen', name: 'Hansen', caucus: 1, district: 16 },
  { id: 'Hardin', name: 'Hardin', caucus: 3, district: 48 },
  { id: 'Holdcroft', name: 'Holdcroft', caucus: 2, district: 36 },
  { id: 'Hughes', name: 'Hughes', caucus: 1, district: 24 },
  { id: 'Hunt', name: 'Hunt', caucus: 2, district: 8 },
  { id: 'Ibach', name: 'Ibach', caucus: 3, district: 44 },
  { id: 'Jacobson', name: 'Jacobson', caucus: 3, district: 42 },
  { id: 'Juarez', name: 'Juarez', caucus: 2, district: 5 },
  { id: 'Kauth', name: 'Kauth', caucus: 2, district: 31 },
  { id: 'Lippincott', name: 'Lippincott', caucus: 3, district: 34 },
  { id: 'Lonowski', name: 'Lonowski', caucus: 3, district: 33 },
  { id: 'McKinney', name: 'McKinney', caucus: 2, district: 11 },
  { id: 'Meyer, F.', name: 'Meyer, F.', caucus: 3, district: 41 },
  { id: 'Meyer, G.', name: 'Meyer, G.', caucus: 3, district: 17 },
  { id: 'Moser', name: 'Moser', caucus: 1, district: 22 },
  { id: 'Murman', name: 'Murman', caucus: 3, district: 38 },
  { id: 'Prokop', name: 'Prokop', caucus: 1, district: 27 },
  { id: 'Quick', name: 'Quick', caucus: 3, district: 35 },
  { id: 'Raybould', name: 'Raybould', caucus: 1, district: 28 },
  { id: 'Riepe', name: 'Riepe', caucus: 2, district: 12 },
  { id: 'Rountree', name: 'Rountree', caucus: 1, district: 3 },
  { id: 'Sanders', name: 'Sanders', caucus: 1, district: 45 },
  { id: 'Sorrentino', name: 'Sorrentino', caucus: 2, district: 39 },
  { id: 'Spivey', name: 'Spivey', caucus: 2, district: 13 },
  { id: 'Storer', name: 'Storer', caucus: 3, district: 43 },
  { id: 'Storm', name: 'Storm', caucus: 1, district: 23 },
  { id: 'Strommen', name: 'Strommen', caucus: 3, district: 47 },
  { id: 'von Gillern', name: 'von Gillern', caucus: 2, district: 4 },
  { id: 'Wordekemper', name: 'Wordekemper', caucus: 1, district: 15 }
];

const mockCommittees = [
  { id: 'agri', name: 'Agriculture', size: 8, schedule: ['Tuesday'] },
  { id: 'appr', name: 'Appropriations', size: 9, schedule: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] },
  { id: 'bank', name: 'Banking, Commerce & Ins.', size: 8, schedule: ['Monday', 'Tuesday'] },
  { id: 'busi', name: 'Business and Labor', size: 7, schedule: ['Monday'] },
  { id: 'educ', name: 'Education', size: 8, schedule: ['Monday', 'Tuesday'] },
  { id: 'gen', name: 'General Affairs', size: 8, schedule: ['Monday'] },
  { id: 'gov', name: 'Government, Military & Vet. Affairs', size: 8, schedule: ['Wednesday', 'Thursday', 'Friday'] },
  { id: 'hlth', name: 'Health and Human Services', size: 7, schedule: ['Wednesday', 'Thursday', 'Friday'] },
  { id: 'judi', name: 'Judiciary', size: 8, schedule: ['Wednesday', 'Thursday', 'Friday'] },
  { id: 'nat', name: 'Natural Resources', size: 8, schedule: ['Wednesday', 'Thursday', 'Friday'] },
  { id: 'ret', name: 'Nebraska Retirement Systems', size: 6, schedule: [] },
  { id: 'rev', name: 'Revenue', size: 8, schedule: ['Wednesday', 'Thursday', 'Friday'] },
  { id: 'tran', name: 'Transportation & Telecomm', size: 8, schedule: ['Monday', 'Tuesday'] },
  { id: 'urb', name: 'Urban Affairs', size: 7, schedule: ['Tuesday'] }
];

export default function App() {
  const [speakerId, setSpeakerId] = useState('Arch');
  const [selectedCommitteeId, setSelectedCommitteeId] = useState(mockCommittees[0].id);
  const [isLeadershipModalOpen, setIsLeadershipModalOpen] = useState(false);
  
  // State to hold standard assignments
  const [assignments, setAssignments] = useState(() => {
    const initial = {};
    mockCommittees.forEach(c => {
      initial[c.id] = { chair: '', viceChair: '', members: Array(c.size - 1).fill('') };
    });
    return initial;
  });

  // Global state to track trades
  const [trades, setTrades] = useState([]);
  const [pendingTrade, setPendingTrade] = useState(null);

  // --- COMPUTED STATE ---
  
  // Calculate every senator's daily schedule
  const senatorSchedules = useMemo(() => {
    const schedules = {};
    mockSenators.forEach(s => {
      schedules[s.id] = { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [] };
    });

    Object.entries(assignments).forEach(([commId, data]) => {
      const comm = mockCommittees.find(c => c.id === commId);
      if (!comm) return;

      const allMembers = [data.chair, ...data.members].filter(Boolean);
      
      allMembers.forEach(senId => {
        if (schedules[senId]) {
          comm.schedule.forEach(day => {
            schedules[senId][day].push(comm.name);
          });
        }
      });
    });

    return schedules;
  }, [assignments]);

  const activeCommittee = mockCommittees.find(c => c.id === selectedCommitteeId);
  const activeAssignments = assignments[selectedCommitteeId];
  const chairSenator = mockSenators.find(s => s.id === activeAssignments.chair);

  // Derive all active overrides based on the global trades list
  const effectiveOverrides = useMemo(() => {
    const overrides = {};
    trades.forEach(t => {
      if (t.sourceComm === selectedCommitteeId) {
        overrides[t.sourceSlot] = t.targetCaucus;
      }
      if (t.targetComm === selectedCommitteeId && t.targetSlot !== null) {
        overrides[t.targetSlot] = t.sourceCaucus;
      }
    });
    return overrides;
  }, [trades, selectedCommitteeId]);

  // Expected base caucuses (1 -> 2 -> 3 rotation)
  const getNextCaucus = (currentCaucus) => (currentCaucus % 3) + 1;
  const expectedCaucuses = useMemo(() => {
    if (!chairSenator) return Array(activeCommittee.size - 1).fill(null);
    const expectations = [];
    let currentCaucus = chairSenator.caucus;
    for (let i = 0; i < activeCommittee.size - 1; i++) {
      currentCaucus = getNextCaucus(currentCaucus);
      expectations.push(currentCaucus);
    }
    return expectations;
  }, [chairSenator, activeCommittee.size]);

  // Find the first empty slot for the "On The Clock" focus
  const activeSlotIndex = activeAssignments.members.findIndex(m => m === '');
  const isDraftComplete = activeSlotIndex === -1 && chairSenator;
  const draftProgress = chairSenator 
    ? ((activeAssignments.members.filter(m => m !== '').length + 1) / activeCommittee.size) * 100 
    : 0;

  // Trades waiting to be fulfilled on this specific committee
  const pendingInboundTrades = trades.filter(t => t.targetComm === selectedCommitteeId && t.targetSlot === null);

  // --- HELPERS ---

  const handleAssignmentChange = (committeeId, role, value, index = null) => {
    setAssignments(prev => {
      const next = { ...prev };
      next[committeeId] = { ...next[committeeId] };
      
      if (role === 'chair') {
        next[committeeId].chair = value;
      } else if (role === 'viceChair') {
        next[committeeId].viceChair = value;
      } else if (role === 'member') {
        const newMembers = [...next[committeeId].members];
        
        // If a member is removed and they were the vice chair, automatically clear the vice chair status
        if (value === '' && prev[committeeId].viceChair === newMembers[index]) {
          next[committeeId].viceChair = '';
        }
        
        newMembers[index] = value;
        next[committeeId].members = newMembers;
      }
      return next;
    });
  };

  const handleCaucusDropdownChange = (idx, baseCaucus, newCaucusVal) => {
    if (newCaucusVal === String(baseCaucus) || newCaucusVal === '') {
      // User is clearing an override/trade
      const sourceTrade = trades.find(t => t.sourceComm === selectedCommitteeId && t.sourceSlot === idx);
      if (sourceTrade) {
        setTrades(prev => prev.filter(t => t.id !== sourceTrade.id));
      }
      const targetTrade = trades.find(t => t.targetComm === selectedCommitteeId && t.targetSlot === idx);
      if (targetTrade) {
        setTrades(prev => prev.map(t => t.id === targetTrade.id ? { ...t, targetSlot: null } : t));
      }
      handleAssignmentChange(selectedCommitteeId, 'member', '', idx);
    } else {
      // User is initiating a NEW trade
      setPendingTrade({
        sourceComm: selectedCommitteeId,
        sourceSlot: idx,
        sourceCaucus: baseCaucus,
        targetCaucus: parseInt(newCaucusVal, 10),
        targetComm: '' 
      });
    }
  };

  const fulfillTrade = (tradeId, slotIndex) => {
    setTrades(prev => prev.map(t => t.id === tradeId ? { ...t, targetSlot: slotIndex } : t));
    handleAssignmentChange(selectedCommitteeId, 'member', '', slotIndex);
  };

  const checkSenatorConflicts = (senatorId) => {
    const schedules = senatorSchedules[senatorId];
    const conflicts = [];
    activeCommittee.schedule.forEach(day => {
      if (schedules[day].length > 0) {
        conflicts.push(...schedules[day]);
      }
    });
    // Remove duplicates
    return [...new Set(conflicts)];
  };

  // --- RENDERERS ---

  const renderSenatorCell = (senator, day) => {
    if (senator.id === speakerId) {
      return <td className="p-2 border text-center text-slate-400 bg-slate-50 text-[10px] uppercase">Speaker</td>;
    }
    
    const dayCommittees = senatorSchedules[senator.id][day];
    
    if (dayCommittees.length === 0) {
      return (
        <td className="p-2 border text-center bg-yellow-50/50 text-yellow-700 text-xs font-medium">
          Open
        </td>
      );
    }
    if (dayCommittees.length > 1) {
      return (
        <td className="p-2 border text-center bg-red-100 text-red-700 text-xs font-bold" title={dayCommittees.join(', ')}>
          <AlertCircle className="inline w-3 h-3 mr-1" /> Conflict
        </td>
      );
    }
    
    return (
      <td className="p-2 border text-center bg-green-50 text-green-700 text-xs" title={dayCommittees[0]}>
        <CheckCircle2 className="inline w-3 h-3 mr-1" /> {dayCommittees[0].slice(0, 8)}..
      </td>
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8 font-sans relative">
      
      {/* LEADERSHIP & CHAIRS MODAL */}
      {isLeadershipModalOpen && (
        <div className="fixed inset-0 bg-slate-900/80 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col transform transition-all">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-200 p-6">
              <div className="flex items-center gap-3">
                <div className="bg-indigo-100 p-2 rounded-full text-indigo-600">
                  <Crown className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">Leadership & Committee Chairs</h3>
                  <p className="text-sm text-slate-500 font-medium">Assign the Speaker and all committee chairs in one place.</p>
                </div>
              </div>
              <button 
                onClick={() => setIsLeadershipModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="p-6 overflow-y-auto custom-scrollbar flex-1 bg-slate-50">
              <div className="mb-8 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <label className="block text-sm font-extrabold text-slate-800 mb-2 uppercase tracking-wider flex items-center gap-2">
                  <Crown className="w-4 h-4 text-yellow-500"/> Speaker of the Legislature
                </label>
                <p className="text-xs text-slate-500 mb-3">The Speaker is exempt from committee scheduling rules.</p>
                <select 
                  className="w-full max-w-md border-2 border-slate-200 rounded-lg p-3 text-sm font-bold text-slate-700 focus:border-indigo-500 focus:ring-0 transition-colors cursor-pointer"
                  value={speakerId}
                  onChange={(e) => setSpeakerId(e.target.value)}
                >
                  <option value="">-- Select Speaker --</option>
                  {mockSenators.map(s => (
                    <option key={s.id} value={s.id}>{s.name} (C{s.caucus})</option>
                  ))}
                </select>
              </div>

              <h4 className="text-sm font-extrabold text-slate-800 mb-4 uppercase tracking-wider">Standing Committee Chairs & Vice Chairs</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockCommittees.map(comm => {
                  const commAssignments = assignments[comm.id];
                  const isFullyAssigned = commAssignments.chair && !commAssignments.members.includes('');
                  const committeeDraftedMembers = commAssignments.members.filter(m => m !== '').map(id => mockSenators.find(s => s.id === id));

                  return (
                    <div key={comm.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between gap-3">
                      <div>
                        <h5 className="font-bold text-slate-800 text-sm">{comm.name}</h5>
                        <div className="text-[10px] text-slate-500 font-medium flex items-center gap-1 mt-1">
                          <Calendar className="w-3 h-3"/> Meets: {comm.schedule.join(', ')}
                        </div>
                      </div>
                      
                      <div>
                        <select 
                          className={`w-full border-2 rounded-lg p-2 text-sm font-medium transition-colors cursor-pointer ${commAssignments.chair ? 'border-indigo-200 bg-indigo-50/30' : 'border-slate-200 bg-slate-50'}`}
                          value={commAssignments.chair}
                          onChange={(e) => handleAssignmentChange(comm.id, 'chair', e.target.value)}
                        >
                          <option value="">-- Select Chair --</option>
                          {mockSenators.filter(s => s.id !== speakerId).map(s => (
                            <option key={s.id} value={s.id}>{s.name} (C{s.caucus})</option>
                          ))}
                        </select>
                      </div>

                      {isFullyAssigned && (
                        <div className="pt-3 border-t border-slate-100 animate-in fade-in slide-in-from-top-2 duration-300">
                          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                            Vice Chair <span className="text-slate-400 font-normal normal-case">(Must be drafted to committee)</span>
                          </label>
                          <select 
                            className={`w-full border-2 rounded-lg p-2 text-sm font-medium transition-colors cursor-pointer ${commAssignments.viceChair ? 'border-emerald-200 bg-emerald-50/30' : 'border-slate-200 bg-slate-50'}`}
                            value={commAssignments.viceChair}
                            onChange={(e) => handleAssignmentChange(comm.id, 'viceChair', e.target.value)}
                          >
                            <option value="">-- Select Vice Chair --</option>
                            {committeeDraftedMembers.map(s => s && (
                              <option key={s.id} value={s.id}>{s.name} (C{s.caucus})</option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* Modal Footer */}
            <div className="border-t border-slate-200 p-4 bg-white rounded-b-2xl flex justify-end">
              <button 
                onClick={() => setIsLeadershipModalOpen(false)}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition-colors shadow-sm"
              >
                Done & Return to Draft
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TRADE DEFINITION MODAL */}
      {pendingTrade && (
        <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 max-w-lg w-full transform transition-all">
            <div className="flex items-center gap-3 border-b pb-4 mb-4">
              <div className="bg-orange-100 p-2 rounded-full text-orange-600">
                <ArrowRightLeft className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-800">Define Draft Trade</h3>
            </div>
            
            <p className="text-slate-700 mb-6 leading-relaxed">
              Caucus <strong className="text-indigo-600 font-bold">{pendingTrade.sourceCaucus}</strong> is trading their slot on <strong>{activeCommittee.name}</strong> to Caucus <strong className="text-indigo-600 font-bold">{pendingTrade.targetCaucus}</strong>.
            </p>
            
            <div className="mb-8">
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Which committee will Caucus {pendingTrade.targetCaucus} trade back to Caucus {pendingTrade.sourceCaucus} in return?
              </label>
              <select
                className="w-full border-2 border-indigo-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 rounded-lg p-3 text-base outline-none transition-all"
                value={pendingTrade.targetComm}
                onChange={e => setPendingTrade({...pendingTrade, targetComm: e.target.value})}
              >
                <option value="">-- Select Reciprocal Committee --</option>
                <option value="NONE" className="italic text-slate-500">Future Considerations (One-way give)</option>
                {mockCommittees.filter(c => c.id !== activeCommittee.id).map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            
            <div className="flex justify-end gap-3">
              <button 
                onClick={() => setPendingTrade(null)} 
                className="px-5 py-2.5 text-slate-600 font-medium hover:bg-slate-100 rounded-lg transition-colors"
              >
                Cancel Trade
              </button>
              <button
                onClick={() => {
                  if (!pendingTrade.targetComm) return alert("Please select a reciprocal committee to complete the trade.");
                  setTrades(prev => [...prev, { ...pendingTrade, id: Date.now().toString(), targetSlot: null }]);
                  handleAssignmentChange(pendingTrade.sourceComm, 'member', '', pendingTrade.sourceSlot);
                  setPendingTrade(null);
                }}
                className="px-5 py-2.5 bg-indigo-600 font-medium text-white rounded-lg shadow-sm hover:bg-indigo-700 hover:shadow transition-all"
              >
                Confirm Blockbuster Trade
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header - Draft Room Vibe */}
        <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-lg border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight flex items-center gap-3">
              <Trophy className="w-8 h-8 text-yellow-400"/>
              Live Committee Draft
            </h1>
            <p className="text-sm text-slate-400 mt-1 font-medium">Nebraska Legislature • Committee on Committees</p>
          </div>
          
          <div className="w-full md:w-auto flex flex-col sm:flex-row items-center gap-4 bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
            <div className="flex flex-col text-center sm:text-right">
              <span className="text-xs text-slate-400 font-medium">Speaker Exemption</span>
              <span className="text-sm font-bold text-white">
                {speakerId ? mockSenators.find(s => s.id === speakerId)?.name : 'None Selected'}
              </span>
            </div>
            <button 
              onClick={() => setIsLeadershipModalOpen(true)}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold rounded-lg transition-all shadow-sm shadow-indigo-900/50 w-full sm:w-auto"
            >
              <Crown className="w-4 h-4"/> Leadership & Chairs
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          
          {/* LEFT COLUMN: The Draft Board */}
          <div className="xl:col-span-5 space-y-6">
            
            {/* Committee Selection & Progress */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <div className="flex justify-between items-end mb-4">
                <div className="flex-1">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Drafting Committee</label>
                  <select 
                    className="w-full border-2 border-slate-200 rounded-xl p-3 text-lg font-bold text-slate-800 bg-slate-50 focus:border-indigo-500 focus:ring-0 transition-colors"
                    value={selectedCommitteeId}
                    onChange={(e) => setSelectedCommitteeId(e.target.value)}
                  >
                    {mockCommittees.map(c => (
                      <option key={c.id} value={c.id}>{c.name} ({c.size} members)</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-100 p-3 rounded-lg font-medium mb-4">
                <Calendar className="w-4 h-4 text-indigo-600"/> 
                Meets: {activeCommittee.schedule.join(', ')}
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-500">
                  <span>Roster Fill Progress</span>
                  <span>{chairSenator ? activeAssignments.members.filter(m => m !== '').length + 1 : 0} / {activeCommittee.size} Drafted</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500 ease-out" style={{ width: `${draftProgress}%` }}></div>
                </div>
              </div>
            </div>

            {/* Pending Trades Alert Banner */}
            {pendingInboundTrades.length > 0 && (
              <div className="bg-orange-500 text-white rounded-2xl shadow-sm p-4 animate-pulse shadow-orange-500/20">
                <h4 className="font-bold flex items-center gap-2 mb-2">
                  <ArrowRightLeft className="w-5 h-5"/>
                  Action Required: Pending Trades
                </h4>
                <ul className="text-sm space-y-1 ml-6 list-disc font-medium">
                  {pendingInboundTrades.map(t => (
                    <li key={t.id}>
                      Caucus <strong>{t.targetCaucus}</strong> owes Caucus <strong>{t.sourceCaucus}</strong> a spot 
                      (Trade from {mockCommittees.find(c=>c.id===t.sourceComm)?.name}).
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* The Draft Queue */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="bg-slate-50 border-b border-slate-200 p-4">
                <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <Users className="w-5 h-5 text-indigo-600"/>
                  Draft Order
                </h2>
              </div>
              
              <div className="p-4 space-y-3">
                {/* 1. Chair Selection (Always first) */}
                <div className={`p-4 rounded-xl border-2 transition-all ${!chairSenator ? 'border-indigo-400 bg-indigo-50/50 ring-4 ring-indigo-50' : 'border-slate-200 bg-slate-50'}`}>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Pick 1 (Chair)</span>
                    {!chairSenator && <span className="text-xs font-bold text-indigo-600 bg-indigo-100 px-2 py-1 rounded animate-pulse">ACTION REQUIRED</span>}
                  </div>
                  
                  {chairSenator ? (
                    <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center text-xs font-bold text-yellow-600 border border-yellow-200">
                          <Crown className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-slate-800">{chairSenator.name}</div>
                          <div className="text-xs text-slate-500 font-medium">Caucus {chairSenator.caucus} (Assigned in Leadership)</div>
                        </div>
                      </div>
                      <button 
                        onClick={() => setIsLeadershipModalOpen(true)}
                        className="text-xs font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
                      >
                        Change
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => setIsLeadershipModalOpen(true)}
                      className="w-full flex justify-center items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl shadow-sm transition-all"
                    >
                      <Crown className="w-5 h-5"/>
                      Assign Chair in Leadership Menu
                    </button>
                  )}
                </div>

                {/* 2. Sequential Draft Slots */}
                {chairSenator && activeAssignments.members.map((memberId, idx) => {
                  const baseCaucus = expectedCaucuses[idx];
                  const reqCaucus = effectiveOverrides[idx] || baseCaucus;
                  const hasOverride = !!effectiveOverrides[idx];
                  const applicableInboundTrade = pendingInboundTrades.find(t => t.targetCaucus === baseCaucus);
                  
                  const isOnTheClock = idx === activeSlotIndex;
                  const isDrafted = memberId !== '';
                  const draftedSenator = isDrafted ? mockSenators.find(s => s.id === memberId) : null;
                  const isViceChair = isDrafted && memberId === activeAssignments.viceChair;

                  // RENDER DRAFTED (COMPLETED) SLOTS
                  if (isDrafted) {
                    return (
                      <div key={idx} className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-500">
                            P{idx + 2}
                          </div>
                          <div>
                            <div className="text-sm font-bold text-slate-800 flex items-center gap-2">
                              {draftedSenator?.name}
                              {isViceChair && (
                                <span className="text-[9px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded uppercase tracking-wider border border-emerald-200">
                                  Vice Chair
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-slate-500 font-medium">Caucus {reqCaucus} {hasOverride && '(via Trade)'}</div>
                          </div>
                        </div>
                        <button 
                          onClick={() => handleAssignmentChange(selectedCommitteeId, 'member', '', idx)}
                          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="Undo Pick"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  }

                  // RENDER "ON THE CLOCK" SLOT
                  if (isOnTheClock) {
                    const availableForCaucus = mockSenators.filter(s => s.caucus === reqCaucus && s.id !== speakerId && s.id !== activeAssignments.chair && !activeAssignments.members.includes(s.id));
                    
                    return (
                      <div key={idx} className={`p-5 rounded-2xl border-2 shadow-lg ${hasOverride ? 'border-orange-400 bg-orange-50/30' : 'border-indigo-500 bg-indigo-50/30'} ring-4 ${hasOverride ? 'ring-orange-50' : 'ring-indigo-50'} relative overflow-hidden`}>
                        <div className={`absolute top-0 left-0 w-full h-1 ${hasOverride ? 'bg-orange-400' : 'bg-indigo-500'}`}></div>
                        
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <Clock className={`w-4 h-4 ${hasOverride ? 'text-orange-600' : 'text-indigo-600'} animate-pulse`} />
                              <span className={`text-xs font-black tracking-widest uppercase ${hasOverride ? 'text-orange-600' : 'text-indigo-600'}`}>Current Selection</span>
                            </div>
                            <h3 className="text-lg font-extrabold text-slate-800">Pick {idx + 2}</h3>
                          </div>
                          
                          <div className="flex flex-col items-end gap-2">
                            {/* Trade Fulfill Button */}
                            {!hasOverride && applicableInboundTrade && (
                              <button 
                                onClick={() => fulfillTrade(applicableInboundTrade.id, idx)}
                                className="text-xs font-bold bg-orange-500 text-white px-3 py-1.5 rounded-lg shadow-sm hover:bg-orange-600 transition-all flex items-center gap-1.5"
                              >
                                <ArrowRightLeft className="w-3 h-3"/> Fulfill C{applicableInboundTrade.sourceCaucus} Trade
                              </button>
                            )}
                            
                            {/* Trade Initiation Dropdown */}
                            <select 
                              className={`font-bold px-3 py-1.5 rounded-lg border text-xs cursor-pointer transition-all shadow-sm ${hasOverride ? 'text-orange-700 bg-orange-100 border-orange-300' : 'text-slate-700 bg-white border-slate-300 hover:border-indigo-400'}`}
                              value={reqCaucus}
                              onChange={(e) => handleCaucusDropdownChange(idx, baseCaucus, e.target.value)}
                            >
                              {[1, 2, 3].map(cnum => (
                                <option key={cnum} value={cnum}>
                                  {cnum === baseCaucus ? `Caucus ${cnum} Pick (Base)` : `Trade to Caucus ${cnum}`}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* Player Pool Grid for Active Pick - Redesigned to match portrait cards */}
                        <div className="mt-4">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 block">
                            Caucus {reqCaucus} Senators
                          </label>
                          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar pb-2">
                            {availableForCaucus.map(s => {
                              const conflicts = checkSenatorConflicts(s.id);
                              const hasConflict = conflicts.length > 0;
                              
                              // Create the precise zero-padded district number for the URL format
                              const paddedDist = String(s.district).padStart(2, '0');
                              const imgUrl = `https://leg.ne.gov/UniwebDocs/media/images/senators/dist${paddedDist}/dist${paddedDist}.jpg`;
                              
                              return (
                                <button
                                  key={s.id}
                                  onClick={() => handleAssignmentChange(selectedCommitteeId, 'member', s.id, idx)}
                                  className={`relative w-full aspect-[3/4] rounded-lg overflow-hidden transition-all text-left ${
                                    hasConflict 
                                    ? 'ring-2 ring-red-500' 
                                    : 'shadow-sm hover:shadow-md hover:ring-2 hover:ring-indigo-400 hover:-translate-y-0.5'
                                  }`}
                                >
                                  {/* Background Image */}
                                  <img 
                                    src={imgUrl} 
                                    alt={s.name}
                                    onError={(e) => { 
                                      e.target.onerror = null; 
                                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(s.name)}&background=eef2ff&color=4f46e5&bold=true`; 
                                    }}
                                    className="w-full h-full object-cover bg-slate-200"
                                  />
                                  
                                  {/* Red Conflict Filter Overlay */}
                                  {hasConflict && (
                                    <div className="absolute inset-0 bg-red-600/60 backdrop-blur-[1px] flex flex-col items-center justify-center z-10 transition-opacity hover:bg-red-600/50">
                                      <AlertTriangle className="w-6 h-6 text-white mb-1 drop-shadow-md" />
                                      <span className="text-white font-black uppercase tracking-widest text-[10px] drop-shadow-md">Conflict</span>
                                    </div>
                                  )}

                                  {/* Gradient Overlay mirroring the uploaded design */}
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent z-0"></div>
                                  
                                  {/* Text Content */}
                                  <div className="absolute bottom-0 left-0 w-full p-2 text-center flex flex-col items-center z-20">
                                    <span className="font-bold text-xs text-white drop-shadow-md leading-tight">{s.name}</span>
                                    <div className="relative mt-0.5">
                                      <span className="text-[9px] text-slate-300 font-medium tracking-wide drop-shadow-sm">District {s.district}</span>
                                      <div className="h-[2px] w-4 bg-blue-500 mx-auto mt-0.5 rounded-full shadow-sm"></div>
                                    </div>
                                  </div>
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      </div>
                    );
                  }

                  // RENDER UPCOMING SLOTS
                  return (
                    <div key={idx} className="flex items-center gap-3 p-3 rounded-xl border border-dashed border-slate-200 opacity-50 grayscale">
                      <div className="w-8 h-8 rounded-full border-2 border-slate-300 flex items-center justify-center text-xs font-bold text-slate-400">
                        P{idx + 2}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-500">Upcoming Pick</div>
                        <div className="text-xs text-slate-400 font-medium">Caucus {reqCaucus} {hasOverride && '(via Trade)'}</div>
                      </div>
                    </div>
                  );
                })}

                {isDraftComplete && (
                  <div className="p-6 text-center bg-emerald-50 border border-emerald-200 rounded-xl mt-4">
                    <Trophy className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                    <h3 className="font-bold text-emerald-800">Assignments Complete</h3>
                    <p className="text-sm text-emerald-600 mt-1">All slots filled for {activeCommittee.name}.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: The War Room / Schedule Matrix */}
          <div className="xl:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-1 flex flex-col h-full overflow-hidden">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50 rounded-t-xl">
                <span className="flex items-center gap-2 font-bold text-slate-800">
                  <Calendar className="w-5 h-5 text-indigo-600"/>
                  War Room Schedule Matrix
                </span>
                <div className="flex gap-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-yellow-400"></span> Open</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"></span> Conflict</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Booked</span>
                </div>
              </div>
              
              <div className="overflow-x-auto overflow-y-auto flex-1 max-h-[800px] p-2">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr>
                      <th className="p-3 border-b-2 bg-white text-xs font-black text-slate-400 uppercase tracking-wider sticky top-0 z-10">Senator</th>
                      <th className="p-3 border-b-2 bg-white text-xs font-black text-slate-400 uppercase tracking-wider sticky top-0 z-10 text-center">Cauc</th>
                      {DAYS.map(day => (
                        <th key={day} className="p-3 border-b-2 bg-white text-xs font-black text-slate-400 uppercase tracking-wider sticky top-0 z-10 text-center">
                          {day.substring(0, 3)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {mockSenators.map(senator => (
                      <tr key={senator.id} className="hover:bg-slate-50 border-b border-slate-100 last:border-0 transition-colors">
                        <td className="p-3 text-sm font-bold text-slate-700 whitespace-nowrap">
                          {senator.name}
                        </td>
                        <td className="p-3 text-sm text-center font-bold text-indigo-600 bg-indigo-50/30">
                          {senator.caucus}
                        </td>
                        {DAYS.map(day => (
                          <React.Fragment key={`${senator.id}-${day}`}>
                            {renderSenatorCell(senator, day)}
                          </React.Fragment>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}