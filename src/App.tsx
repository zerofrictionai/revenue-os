import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  RefreshCcw, 
  PhoneMissed, 
  CalendarCheck, 
  DollarSign, 
  Activity, 
  Bell,
  Cpu,
  Workflow,
  ArrowUpRight,
  Sparkles,
  Command,
  MessageSquare,
  User,
  Settings,
  Clock,
  CheckCircle2,
  Zap,
  Database,
  Filter,
  Send,
  Target,
  Play,
  Pause,
  BarChart,
  Plus,
  Calendar,
  MapPin,
  Video,
  AlertCircle,
  CalendarClock,
  CalendarRange
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const squads = [
    { name: 'Squad Resurrection', tasks: 14, recovered: '$12.4k', status: 'scaling' },
    { name: 'Squad Reception', tasks: 8, recovered: '$5.2k', status: 'active' },
    { name: 'Squad Retention', tasks: 11, recovered: '$9.1k', status: 'optimization' }
  ];

  const recentReactivations = [
    { id: 'L-902', name: 'Mike (Solar)', status: 'Rebooked', value: '$4,500', agent: 'Gemini 1.5' },
    { id: 'L-903', name: 'Sarah (HVAC)', status: 'Messaging', value: '$1,200', agent: 'Claude 3.5' },
    { id: 'L-904', name: 'David (Roofing)', status: 'Hot Lead', value: '$8,000', agent: 'Gemini 1.5' },
  ];

  return (
    <div className="flex h-screen bg-black text-white font-sans overflow-hidden selection:bg-white/20">
      {/* Atmospheric Background Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-white/5 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/5 blur-[120px]" />
      </div>

      {/* Sidebar */}
      <aside className="w-72 border-r border-white/5 bg-black/40 backdrop-blur-2xl flex flex-col z-20 relative">
        <div className="p-8 flex items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.2)]">
            <Command className="text-black" size={24} strokeWidth={1.5} />
          </div>
          <div>
            <span className="font-medium text-xl tracking-tight text-white block">Revenue OS</span>
            <span className="text-[10px] text-white/40 font-mono tracking-[0.2em] uppercase">Enterprise</span>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <SidebarItem icon={<LayoutDashboard size={20} strokeWidth={1.5}/>} label="The Machine" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
          <SidebarItem icon={<RefreshCcw size={20} strokeWidth={1.5}/>} label="Lead Resurrection" active={activeTab === 'resurrection'} onClick={() => setActiveTab('resurrection')} />
          <SidebarItem icon={<PhoneMissed size={20} strokeWidth={1.5}/>} label="Missed Call AI" active={activeTab === 'missedcall'} onClick={() => setActiveTab('missedcall')} />
          <SidebarItem icon={<CalendarCheck size={20} strokeWidth={1.5}/>} label="Bookings Hub" active={activeTab === 'bookings'} onClick={() => setActiveTab('bookings')} />
          <SidebarItem icon={<Workflow size={20} strokeWidth={1.5}/>} label="Automations" active={activeTab === 'auto'} onClick={() => setActiveTab('auto')} />
        </nav>

        <div className="p-6 mt-auto border-t border-white/5">
          <div className="bg-white/[0.02] rounded-2xl p-4 flex items-center gap-4 border border-white/5 hover:bg-white/[0.04] transition-colors cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-white/20 to-white/5 flex items-center justify-center text-xs font-medium text-white border border-white/10">
              CK
            </div>
            <div>
              <p className="text-sm font-medium text-white/90 leading-none mb-1.5">Chris Keele</p>
              <p className="text-[10px] text-white/40 uppercase tracking-[0.15em]">Lead Architect</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative z-10 overflow-hidden">
        {/* Header */}
        <header className="h-24 border-b border-white/5 bg-black/40 backdrop-blur-2xl flex items-center justify-between px-10 z-30 sticky top-0">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/5">
              <span className="text-white/40 text-[11px] uppercase tracking-wider font-medium">System Status</span>
              <div className="w-px h-3 bg-white/10 mx-2"></div>
              <span className="text-emerald-400 text-[11px] font-mono flex items-center gap-2 tracking-wider">
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.6)]"></div>
                OPENCLAW ACTIVE
              </span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button className="relative text-white/50 hover:text-white transition-colors cursor-pointer p-2">
              <Bell size={20} strokeWidth={1.5} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-black shadow-[0_0_8px_rgba(244,63,94,0.8)]"></span>
            </button>
            <button className="bg-white text-black hover:bg-white/90 px-6 py-3 rounded-full text-sm font-medium flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(255,255,255,0.15)] cursor-pointer">
              <Sparkles size={16} /> Reactivate Dead CRM
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-10 space-y-10 custom-scrollbar relative z-10">
          
          {activeTab === 'overview' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-10"
            >
              {/* Top Level ROI Stats */}
              <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard delay={0.0} label="Total Revenue Recovered" value="$26.7k" trend="+12% today" icon={<DollarSign size={20} className="text-emerald-400" />} />
                <StatCard delay={0.1} label="Leads Resurrected" value="142" trend="3.2% Conv Rate" icon={<RefreshCcw size={20} className="text-indigo-400" />} />
                <StatCard delay={0.2} label="Missed Calls Saved" value="58" trend="Zero Leakage" icon={<PhoneMissed size={20} className="text-rose-400" />} />
                <StatCard delay={0.3} label="AI Work Hours" value="1,240" trend="Saved $3.5k in Staff" icon={<Cpu size={20} className="text-amber-400" />} />
              </section>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Squad & Machine Monitoring */}
                <div className="lg:col-span-2 space-y-10">
                  <div className="bg-white/[0.02] border border-white/5 rounded-3xl overflow-hidden backdrop-blur-xl">
                    <div className="p-6 border-b border-white/5 flex justify-between items-center">
                      <h3 className="font-medium text-white text-sm tracking-wide">Machine Performance by Squad</h3>
                      <span className="text-[11px] text-white/40 font-mono tracking-wider">"ZERO FRICTION" ARCHITECTURE</span>
                    </div>
                    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                      {squads.map((s, i) => (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.2 + (i * 0.1) }}
                          key={s.name} 
                          className="bg-white/[0.02] p-5 rounded-2xl border border-white/5 hover:border-white/20 transition-all duration-500 group relative overflow-hidden"
                        >
                          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                          <p className="text-[10px] uppercase text-white/40 font-medium mb-2 tracking-[0.2em]">{s.status}</p>
                          <h4 className="font-medium text-white/90 mb-6 tracking-wide">{s.name}</h4>
                          <div className="flex items-end justify-between relative z-10">
                            <div>
                              <p className="text-[10px] text-white/40 uppercase tracking-wider mb-1">Recovered</p>
                              <p className="text-xl font-light text-emerald-400 leading-none">{s.recovered}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-[10px] text-white/40 uppercase tracking-wider mb-1">Active Tasks</p>
                              <p className="text-lg font-light text-white/80">{s.tasks}</p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Reactivation Pipeline */}
                  <div className="bg-white/[0.02] border border-white/5 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-xl">
                    <div className="p-6 border-b border-white/5 flex justify-between items-center">
                      <h3 className="font-medium text-white text-sm tracking-wide">Resurrection Pipeline</h3>
                      <button className="text-[11px] text-indigo-400/80 hover:text-indigo-300 uppercase tracking-wider font-medium transition-colors cursor-pointer">View CRM Logs</button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead className="text-[10px] uppercase font-medium text-white/40 border-b border-white/5 tracking-[0.15em]">
                          <tr>
                            <th className="px-6 py-5 font-medium">Lead Source</th>
                            <th className="px-6 py-5 font-medium">Current Status</th>
                            <th className="px-6 py-5 font-medium">Potential ROI</th>
                            <th className="px-6 py-5 font-medium">AI Agent</th>
                            <th className="px-6 py-5 font-medium text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="text-sm divide-y divide-white/5">
                          {recentReactivations.map((lead, i) => (
                            <motion.tr 
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.3 + (i * 0.1) }}
                              key={lead.id} 
                              className="hover:bg-white/[0.02] transition-colors group"
                            >
                              <td className="px-6 py-5">
                                <div className="font-medium text-white/90">{lead.name}</div>
                                <div className="text-[11px] text-white/40 font-mono mt-1">ID: {lead.id}</div>
                              </td>
                              <td className="px-6 py-5">
                                <span className={`px-3 py-1.5 rounded-full text-[10px] font-medium uppercase tracking-wider border ${
                                  lead.status === 'Rebooked' 
                                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                                    : 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                                }`}>
                                  {lead.status}
                                </span>
                              </td>
                              <td className="px-6 py-5 font-mono text-emerald-400/90 font-medium">{lead.value}</td>
                              <td className="px-6 py-5 text-white/50 text-xs">{lead.agent}</td>
                              <td className="px-6 py-5 text-right">
                                <button className="p-2.5 hover:bg-white/10 rounded-xl transition-colors cursor-pointer inline-flex items-center justify-center border border-transparent hover:border-white/10">
                                  <ArrowUpRight size={16} className="text-white/50 group-hover:text-white transition-colors" />
                                </button>
                              </td>
                            </motion.tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* Right Column: Openclaw Agent Terminal */}
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="space-y-10"
                >
                  <div className="bg-[#050505] border border-white/10 rounded-3xl h-[500px] flex flex-col shadow-2xl overflow-hidden relative">
                    {/* Terminal Header */}
                    <div className="p-5 bg-white/[0.02] border-b border-white/5 flex justify-between items-center backdrop-blur-md">
                      <div className="flex items-center gap-3">
                        <div className="relative flex items-center justify-center">
                          <div className="absolute inset-0 bg-rose-500/20 blur-md rounded-full"></div>
                          <Cpu size={16} className="text-rose-400 relative z-10" />
                        </div>
                        <span className="text-[10px] font-mono text-white/70 uppercase tracking-[0.2em]">Openclaw_Agent_01</span>
                      </div>
                      <div className="flex gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-white/20"></div>
                        <div className="w-2 h-2 rounded-full bg-white/20"></div>
                        <div className="w-2 h-2 rounded-full bg-white/20"></div>
                      </div>
                    </div>
                    {/* Terminal Body */}
                    <div className="flex-1 p-6 font-mono text-[12px] leading-relaxed text-white/60 space-y-4 overflow-y-auto custom-scrollbar">
                      <p className="text-white/40 tracking-tight">// Initializing Lead Resurrection Protocol</p>
                      <p className="text-indigo-400/80">➜ Searching GHL for leads older than 90 days...</p>
                      <p className="text-emerald-400/80">➜ Found 4,281 "Dead" Leads in 'Solar Australia' CRM.</p>
                      <p className="text-white/40 italic">➜ Prompting Gemini 1.5 Flash: Personalized Resurrection Message [Context: Government Rebate Update]</p>
                      <div className="p-4 bg-white/[0.03] rounded-2xl border border-white/5 text-white/70 backdrop-blur-sm">
                        "Hey Mike, you asked about solar a while back. New program just dropped—30% cost cut. Details?"
                      </div>
                      <p className="text-rose-400/80">➜ SMS Dispatching via Twilio Gateway...</p>
                      <p className="text-emerald-400">➜ SUCCESS: Lead ID L-902 Replied: "Yes, send info."</p>
                      <p className="text-indigo-400/80">➜ AI Booking Agent Hand-off: Checking GHL Calendar...</p>
                      <p className="text-white font-medium drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">➜ APPOINTMENT BOOKED: Tomorrow 10:00 AM.</p>
                      <div className="h-4 w-2 bg-rose-500/80 animate-pulse mt-4 rounded-sm shadow-[0_0_10px_rgba(244,63,94,0.5)]"></div>
                    </div>
                  </div>

                  {/* Quick Config */}
                  <div className="bg-white/[0.02] border border-white/5 p-8 rounded-3xl backdrop-blur-xl">
                    <h3 className="font-medium text-white text-sm tracking-wide mb-6">OS Health Summary</h3>
                    <div className="space-y-6">
                      <HealthBar label="Twilio API Sync" percent={98} color="bg-indigo-500" shadowColor="shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
                      <HealthBar label="GHL Connection" percent={100} color="bg-emerald-500" shadowColor="shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                      <HealthBar label="Agent Latency" percent={45} color="bg-rose-500" shadowColor="shadow-[0_0_10px_rgba(244,63,94,0.5)]" />
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {activeTab === 'missedcall' && (
            <MissedCallPage />
          )}

          {activeTab === 'resurrection' && (
            <LeadResurrectionPage />
          )}

          {activeTab === 'bookings' && (
            <BookingsHubPage />
          )}
        </div>
      </main>
    </div>
  );
};

const BookingsHubPage = () => {
  const upcomingBookings = [
    { time: '10:00 AM', date: 'Today', name: 'Mike Johnson', service: 'Solar Consultation', type: 'Virtual', status: 'Confirmed', source: 'Missed Call AI', agent: 'Gemini 1.5' },
    { time: '01:30 PM', date: 'Today', name: 'Sarah Williams', service: 'HVAC Maintenance', type: 'On-Site', status: 'Pending', source: 'Lead Resurrection', agent: 'Claude 3.5' },
    { time: '09:00 AM', date: 'Tomorrow', name: 'David Chen', service: 'Roof Inspection', type: 'On-Site', status: 'Rescheduled', source: 'Web Chat', agent: 'Gemini 1.5' },
    { time: '11:15 AM', date: 'Tomorrow', name: 'Emma Davis', service: 'Solar Quote', type: 'Virtual', status: 'Confirmed', source: 'Inbound SMS', agent: 'Claude 3.5' }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10"
    >
      {/* Header Area */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-light tracking-tight text-white mb-2">Bookings Hub</h2>
          <p className="text-white/50 text-sm tracking-wide">AI-managed calendar scheduling, reminders, and show-rate optimization.</p>
        </div>
        <div className="flex gap-4">
           <button className="px-5 py-2.5 rounded-full bg-white/[0.03] border border-white/10 text-white/70 text-xs font-medium uppercase tracking-wider hover:bg-white/10 transition-colors flex items-center gap-2 cursor-pointer">
             <CalendarClock size={14} /> Sync Calendar
           </button>
           <button className="px-5 py-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium uppercase tracking-wider hover:bg-emerald-500/20 transition-colors flex items-center gap-2 cursor-pointer">
             <Plus size={14} /> Manual Booking
           </button>
        </div>
      </div>

      {/* Stats */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard delay={0.0} label="Total Bookings" value="284" trend="+24 this week" icon={<CalendarCheck size={20} className="text-indigo-400" />} />
        <StatCard delay={0.1} label="Show Rate" value="86.5%" trend="+4.2% vs last mo" icon={<CheckCircle2 size={20} className="text-emerald-400" />} />
        <StatCard delay={0.2} label="Rescheduled" value="18" trend="Handled by AI" icon={<RefreshCcw size={20} className="text-amber-400" />} />
        <StatCard delay={0.3} label="Cancellations" value="3" trend="-2 vs last week" icon={<AlertCircle size={20} className="text-rose-400" />} />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Schedule */}
        <div className="lg:col-span-2 space-y-10">
          <div className="bg-white/[0.02] border border-white/5 rounded-3xl overflow-hidden backdrop-blur-xl">
            <div className="p-6 border-b border-white/5 flex justify-between items-center">
              <h3 className="font-medium text-white text-sm tracking-wide">Upcoming Appointments</h3>
              <div className="flex gap-2">
                <span className="px-3 py-1 rounded-full bg-white/10 text-white text-[10px] uppercase tracking-wider font-medium cursor-pointer">All</span>
                <span className="px-3 py-1 rounded-full bg-transparent text-white/40 hover:text-white text-[10px] uppercase tracking-wider font-medium cursor-pointer">Virtual</span>
                <span className="px-3 py-1 rounded-full bg-transparent text-white/40 hover:text-white text-[10px] uppercase tracking-wider font-medium cursor-pointer">On-Site</span>
              </div>
            </div>
            <div className="divide-y divide-white/5">
              {upcomingBookings.map((booking, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                  key={i} 
                  className="p-6 hover:bg-white/[0.02] transition-colors group flex items-center justify-between"
                >
                  <div className="flex items-center gap-6">
                    <div className="text-center w-16">
                      <p className="text-white/40 text-[10px] uppercase tracking-wider mb-1">{booking.date}</p>
                      <p className="text-white/90 font-mono text-sm">{booking.time}</p>
                    </div>
                    <div className="w-px h-10 bg-white/10"></div>
                    <div>
                      <h4 className="text-white/90 font-medium text-base tracking-wide flex items-center gap-3 mb-1.5">
                        {booking.name}
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-medium uppercase tracking-wider border ${
                          booking.status === 'Confirmed' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                          booking.status === 'Pending' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                          'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                        }`}>{booking.status}</span>
                      </h4>
                      <p className="text-white/40 text-[11px] font-mono flex items-center gap-3">
                        <span className="flex items-center gap-1.5">
                          {booking.type === 'Virtual' ? <Video size={12}/> : <MapPin size={12}/>} 
                          {booking.service}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1.5">
                          <Cpu size={12}/> {booking.source} ({booking.agent})
                        </span>
                      </p>
                    </div>
                  </div>
                  <button className="p-2.5 hover:bg-white/10 rounded-xl transition-colors cursor-pointer inline-flex items-center justify-center border border-transparent hover:border-white/10">
                    <ArrowUpRight size={16} className="text-white/50 group-hover:text-white transition-colors" />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: AI Logic */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="space-y-10"
        >
          <div className="bg-white/[0.02] border border-white/5 p-8 rounded-3xl backdrop-blur-xl">
            <h3 className="font-medium text-white text-sm tracking-wide mb-6 flex items-center gap-2">
              <Cpu size={16} className="text-white/50" /> AI Booking Protocols
            </h3>
            
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-[11px] text-white/50 uppercase tracking-[0.15em] font-medium block">Show-Rate Optimization</label>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
                    <div className="flex items-center gap-3 text-xs text-white/70">
                      <CheckCircle2 size={14} className="text-emerald-400" /> 24h SMS Reminder
                    </div>
                    <span className="text-[10px] text-emerald-400 font-mono">Active</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
                    <div className="flex items-center gap-3 text-xs text-white/70">
                      <CheckCircle2 size={14} className="text-emerald-400" /> 1h WhatsApp Nudge
                    </div>
                    <span className="text-[10px] text-emerald-400 font-mono">Active</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 space-y-3">
                <label className="text-[11px] text-white/50 uppercase tracking-[0.15em] font-medium block">Rescheduling Logic</label>
                <div className="bg-black/50 border border-white/10 rounded-xl p-4 text-xs text-white/60 font-mono leading-relaxed">
                  If user replies "cancel" or "reschedule", AI immediately offers 3 alternative slots based on real-time GHL calendar availability.
                </div>
              </div>
              
              <div className="pt-4 border-t border-white/5 space-y-3">
                <label className="text-[11px] text-white/50 uppercase tracking-[0.15em] font-medium block">Timezone Handling</label>
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                    <CalendarRange size={14} className="text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-white/90">Auto-Detect</p>
                    <p className="text-[10px] text-white/40 font-mono">Matches lead area code</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

const LeadResurrectionPage = () => {
  const campaigns = [
    { name: 'Q3 Solar Rebate Push', audience: 'Lost > 90d', sent: 1240, replied: 312, booked: 45, status: 'Active', progress: 65 },
    { name: 'HVAC Winter Prep', audience: 'No Contact > 180d', sent: 850, replied: 120, booked: 18, status: 'Paused', progress: 100 },
    { name: 'Roofing Inspection Offer', audience: 'Quote Rejected', sent: 420, replied: 85, booked: 12, status: 'Active', progress: 30 }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10"
    >
      {/* Header Area */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-light tracking-tight text-white mb-2">Lead Resurrection</h2>
          <p className="text-white/50 text-sm tracking-wide">Autonomous outreach to dead CRM contacts. Turning cold data into booked meetings.</p>
        </div>
        <div className="flex gap-4">
           <button className="px-5 py-2.5 rounded-full bg-white/[0.03] border border-white/10 text-white/70 text-xs font-medium uppercase tracking-wider hover:bg-white/10 transition-colors flex items-center gap-2 cursor-pointer">
             <Database size={14} /> Sync CRM
           </button>
           <button className="px-5 py-2.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium uppercase tracking-wider hover:bg-indigo-500/20 transition-colors flex items-center gap-2 cursor-pointer">
             <Plus size={14} /> New Campaign
           </button>
        </div>
      </div>

      {/* Stats */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard delay={0.0} label="Total Dead Leads" value="14.2k" trend="Synced 1h ago" icon={<Database size={20} className="text-slate-400" />} />
        <StatCard delay={0.1} label="Active Outreach" value="2,510" trend="3 Campaigns" icon={<Send size={20} className="text-indigo-400" />} />
        <StatCard delay={0.2} label="Reactivation Rate" value="18.4%" trend="+2.1% this month" icon={<Target size={20} className="text-emerald-400" />} />
        <StatCard delay={0.3} label="Pipeline Generated" value="$142k" trend="Based on avg ticket" icon={<BarChart size={20} className="text-amber-400" />} />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Active Campaigns */}
        <div className="lg:col-span-2 space-y-10">
          <div className="bg-white/[0.02] border border-white/5 rounded-3xl overflow-hidden backdrop-blur-xl">
            <div className="p-6 border-b border-white/5 flex justify-between items-center">
              <h3 className="font-medium text-white text-sm tracking-wide">Active Campaigns</h3>
              <span className="text-[11px] text-white/40 font-mono tracking-wider">AUTOPILOT</span>
            </div>
            <div className="divide-y divide-white/5">
              {campaigns.map((camp, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                  key={i} 
                  className="p-6 hover:bg-white/[0.02] transition-colors group"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h4 className="text-white/90 font-medium text-base tracking-wide">{camp.name}</h4>
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-medium uppercase tracking-wider border ${
                          camp.status === 'Active' 
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                            : 'bg-white/5 text-white/40 border-white/10'
                        }`}>
                          {camp.status}
                        </span>
                      </div>
                      <p className="text-white/40 text-[11px] font-mono flex items-center gap-1.5">
                        <Filter size={10} /> Audience: {camp.audience}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 rounded-xl bg-white/5 text-white/50 hover:text-white hover:bg-white/10 transition-colors cursor-pointer">
                        {camp.status === 'Active' ? <Pause size={14} /> : <Play size={14} />}
                      </button>
                      <button className="p-2 rounded-xl bg-white/5 text-white/50 hover:text-white hover:bg-white/10 transition-colors cursor-pointer">
                        <Settings size={14} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="bg-white/[0.02] rounded-xl p-3 border border-white/5">
                      <p className="text-[10px] text-white/40 uppercase tracking-wider mb-1">Sent</p>
                      <p className="text-lg font-light text-white/80">{camp.sent}</p>
                    </div>
                    <div className="bg-white/[0.02] rounded-xl p-3 border border-white/5">
                      <p className="text-[10px] text-white/40 uppercase tracking-wider mb-1">Replied</p>
                      <p className="text-lg font-light text-indigo-400">{camp.replied}</p>
                    </div>
                    <div className="bg-white/[0.02] rounded-xl p-3 border border-white/5">
                      <p className="text-[10px] text-white/40 uppercase tracking-wider mb-1">Booked</p>
                      <p className="text-lg font-light text-emerald-400">{camp.booked}</p>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[9px] font-medium uppercase tracking-[0.15em] text-white/40">
                      <span>Campaign Progress</span>
                      <span className="font-mono">{camp.progress}%</span>
                    </div>
                    <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${camp.progress}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className={`h-full rounded-full ${camp.status === 'Active' ? 'bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]' : 'bg-white/20'}`} 
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: AI Targeting & Logic */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="space-y-10"
        >
          <div className="bg-white/[0.02] border border-white/5 p-8 rounded-3xl backdrop-blur-xl">
            <h3 className="font-medium text-white text-sm tracking-wide mb-6 flex items-center gap-2">
              <Target size={16} className="text-white/50" /> Audience Builder
            </h3>
            
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-[11px] text-white/50 uppercase tracking-[0.15em] font-medium block">Data Source</label>
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                  <div className="w-8 h-8 rounded-lg bg-[#0052CC]/20 flex items-center justify-center border border-[#0052CC]/30">
                    <Database size={14} className="text-[#0052CC]" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-white/90">GoHighLevel CRM</p>
                    <p className="text-[10px] text-white/40 font-mono">Last sync: 2 mins ago</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 space-y-3">
                <label className="text-[11px] text-white/50 uppercase tracking-[0.15em] font-medium block">Active Filters</label>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2.5 bg-black/50 border border-white/5 rounded-lg text-xs text-white/70 font-mono">
                    <span>Status == "Lost"</span>
                    <button className="text-white/30 hover:text-white/70 cursor-pointer"><Settings size={12}/></button>
                  </div>
                  <div className="flex items-center justify-between p-2.5 bg-black/50 border border-white/5 rounded-lg text-xs text-white/70 font-mono">
                    <span>Last_Contact &gt; 90d</span>
                    <button className="text-white/30 hover:text-white/70 cursor-pointer"><Settings size={12}/></button>
                  </div>
                  <div className="flex items-center justify-between p-2.5 bg-black/50 border border-white/5 rounded-lg text-xs text-white/70 font-mono">
                    <span>Has_Phone == True</span>
                    <button className="text-white/30 hover:text-white/70 cursor-pointer"><Settings size={12}/></button>
                  </div>
                </div>
                <button className="w-full py-2 mt-2 border border-dashed border-white/10 rounded-lg text-[10px] uppercase tracking-wider text-white/40 hover:text-white/70 hover:border-white/20 transition-colors flex items-center justify-center gap-2 cursor-pointer">
                  <Plus size={12} /> Add Filter
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

const MissedCallPage = () => {
  const activeInterceptions = [
    {
      phone: '+1 (555) 019-2834',
      time: '2 mins ago',
      status: 'Booking In Progress',
      statusColor: 'emerald',
      messages: [
        { role: 'ai', text: "Hey, sorry we missed your call! This is the AI assistant at Solar Australia. How can we help you today?" },
        { role: 'user', text: "Hi, I was wondering if you guys do roof inspections before installing solar?" },
        { role: 'ai', text: "Yes, absolutely! We include a full structural roof inspection with every consultation. Would you like to schedule a free inspection for this week?" }
      ]
    },
    {
      phone: '+1 (555) 847-3321',
      time: '14 mins ago',
      status: 'Meeting Booked',
      statusColor: 'indigo',
      messages: [
        { role: 'ai', text: "Hi there! We just missed your call. How can we assist you?" },
        { role: 'user', text: "Need a quote for a 5kW system." },
        { role: 'ai', text: "Great! I can help you get a quote. What's the best email to send that to, and would you like to hop on a quick 5-min call tomorrow to discuss?" },
        { role: 'user', text: "john@example.com. Tomorrow at 10am works." },
        { role: 'ai', text: "Perfect, John. I've booked you in for 10:00 AM tomorrow and sent a calendar invite. Speak soon!" }
      ]
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10"
    >
      {/* Header Area */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-light tracking-tight text-white mb-2">Missed Call AI</h2>
          <p className="text-white/50 text-sm tracking-wide">Instant SMS text-back for unanswered calls. Zero lead leakage.</p>
        </div>
        <div className="flex gap-4">
           <button className="px-5 py-2.5 rounded-full bg-white/[0.03] border border-white/10 text-white/70 text-xs font-medium uppercase tracking-wider hover:bg-white/10 transition-colors flex items-center gap-2 cursor-pointer">
             <Settings size={14} /> Configure
           </button>
           <button className="px-5 py-2.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium uppercase tracking-wider hover:bg-rose-500/20 transition-colors flex items-center gap-2 cursor-pointer">
             <div className="w-1.5 h-1.5 bg-rose-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(244,63,94,0.8)]"></div>
             System Active
           </button>
        </div>
      </div>

      {/* Stats */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard delay={0.0} label="Calls Intercepted" value="84" trend="+12 this week" icon={<PhoneMissed size={20} className="text-rose-400" />} />
        <StatCard delay={0.1} label="Conversations" value="62" trend="73% Engagement" icon={<MessageSquare size={20} className="text-indigo-400" />} />
        <StatCard delay={0.2} label="Meetings Booked" value="18" trend="29% Conv Rate" icon={<CalendarCheck size={20} className="text-emerald-400" />} />
        <StatCard delay={0.3} label="Avg Response" value="< 1m" trend="Instant Text-Back" icon={<Zap size={20} className="text-amber-400" />} />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Active Conversations */}
        <div className="lg:col-span-2 space-y-10">
          <div className="bg-white/[0.02] border border-white/5 rounded-3xl overflow-hidden backdrop-blur-xl">
            <div className="p-6 border-b border-white/5 flex justify-between items-center">
              <h3 className="font-medium text-white text-sm tracking-wide">Active Interceptions</h3>
              <span className="text-[11px] text-white/40 font-mono tracking-wider">LIVE FEED</span>
            </div>
            <div className="divide-y divide-white/5">
              {activeInterceptions.map((interception, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                  key={i} 
                  className="p-6 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/50 border border-white/10">
                        <User size={20} />
                      </div>
                      <div>
                        <p className="text-white/90 font-medium text-base tracking-wide">{interception.phone}</p>
                        <p className="text-white/40 text-[11px] font-mono mt-1 flex items-center gap-1.5">
                          <Clock size={10} /> {interception.time} • Inbound Call
                        </p>
                      </div>
                    </div>
                    <span className={`px-3 py-1.5 rounded-full text-[10px] font-medium uppercase tracking-wider border ${
                      interception.statusColor === 'emerald' 
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                        : 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                    }`}>
                      {interception.status}
                    </span>
                  </div>
                  <div className="space-y-4 pl-16">
                    {interception.messages.map((msg, j) => (
                      <div key={j} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`p-4 text-sm w-fit max-w-[85%] leading-relaxed ${
                          msg.role === 'user' 
                            ? 'bg-white/10 border border-white/10 rounded-2xl rounded-tr-none text-white/90' 
                            : 'bg-white/[0.03] border border-white/5 rounded-2xl rounded-tl-none text-white/70'
                        }`}>
                          {msg.text}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Settings & Logic */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="space-y-10"
        >
          <div className="bg-white/[0.02] border border-white/5 p-8 rounded-3xl backdrop-blur-xl">
            <h3 className="font-medium text-white text-sm tracking-wide mb-6 flex items-center gap-2">
              <Settings size={16} className="text-white/50" /> System Configuration
            </h3>
            
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-[11px] text-white/50 uppercase tracking-[0.15em] font-medium">Text-Back Delay</label>
                  <span className="text-xs font-mono text-white/80">60s</span>
                </div>
                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-white/40 h-full rounded-full w-[20%]"></div>
                </div>
                <p className="text-[10px] text-white/40 font-mono">Wait 60 seconds before sending initial SMS to seem human.</p>
              </div>

              <div className="pt-4 border-t border-white/5 space-y-3">
                <label className="text-[11px] text-white/50 uppercase tracking-[0.15em] font-medium block">Initial Message Template</label>
                <div className="bg-black/50 border border-white/10 rounded-xl p-4 text-xs text-white/60 font-mono leading-relaxed">
                  "Hey, sorry we missed your call! This is the AI assistant at [Company Name]. How can we help you today?"
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 space-y-4">
                <label className="text-[11px] text-white/50 uppercase tracking-[0.15em] font-medium block">Active Guardrails</label>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-xs text-white/70">
                    <CheckCircle2 size={14} className="text-emerald-400" /> Only text mobile numbers
                  </div>
                  <div className="flex items-center gap-3 text-xs text-white/70">
                    <CheckCircle2 size={14} className="text-emerald-400" /> Do not text existing customers
                  </div>
                  <div className="flex items-center gap-3 text-xs text-white/70">
                    <CheckCircle2 size={14} className="text-emerald-400" /> Hand-off to human if angry
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

const SidebarItem = ({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 group cursor-pointer relative overflow-hidden ${
      active 
      ? 'text-white bg-white/10' 
      : 'text-white/50 hover:text-white hover:bg-white/5'
    }`}
  >
    {active && (
      <motion.div 
        layoutId="sidebar-active" 
        className="absolute inset-0 bg-white/5" 
        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
      />
    )}
    <span className={`relative z-10 ${active ? 'text-white' : 'group-hover:text-white/80'}`}>
      {icon}
    </span>
    <span className="relative z-10 text-sm font-medium tracking-wide">{label}</span>
  </button>
);

const StatCard = ({ label, value, trend, icon, delay }: { label: string, value: string, trend: string, icon: React.ReactNode, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5, ease: "easeOut" }}
    className="bg-white/[0.02] border border-white/5 rounded-3xl p-6 relative overflow-hidden group hover:bg-white/[0.04] transition-all duration-500"
  >
    <div className="flex justify-between items-start mb-8">
      <div className="p-3 bg-white/5 rounded-2xl text-white/70 group-hover:text-white transition-colors">
        {icon}
      </div>
      <span className="text-[10px] font-medium text-white/40 uppercase tracking-[0.2em]">Live ROI</span>
    </div>
    <p className="text-[11px] text-white/50 font-medium uppercase tracking-[0.15em] mb-2">{label}</p>
    <h4 className="text-4xl font-light tracking-tighter text-white">{value}</h4>
    <p className="text-[11px] text-emerald-400/80 font-mono mt-4 flex items-center gap-1.5 uppercase tracking-wider">
      <Activity size={12} /> {trend}
    </p>
  </motion.div>
);

const HealthBar = ({ label, percent, color, shadowColor }: { label: string, percent: number, color: string, shadowColor: string }) => (
  <div className="space-y-2">
    <div className="flex justify-between text-[10px] font-medium uppercase tracking-[0.15em] text-white/50">
      <span>{label}</span>
      <span className="font-mono">{percent}%</span>
    </div>
    <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${percent}%` }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
        className={`${color} h-full rounded-full ${shadowColor}`} 
      />
    </div>
  </div>
);

export default App;
