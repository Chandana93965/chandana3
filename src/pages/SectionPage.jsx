import React from 'react';
import { FiSearch, FiFilter, FiDownload, FiMoreHorizontal, FiTrendingUp, FiUsers, FiShoppingCart, FiBox, FiMessageSquare, FiBarChart2, FiArrowUpRight, FiClock, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell } from 'recharts';

const configs = {
  analytics: {
    title: 'Analytics', subtitle: 'Understand performance with clear business insights.', icon: FiBarChart2,
    accent: 'violet', metricLabels: ['Revenue', 'Visitors', 'Conversion', 'Sessions'], metricValues: ['$45.2K','18.4K','6.84%','32.5K'],
    trend: ['+8.2%','+12.5%','+2.1%','+5.7%'], chart: 'area',
    headers: ['Channel','Visitors','Share','Growth'],
    rows: [['Organic Search','8,420','42.4%','+12.4%'],['Direct','5,280','26.6%','+8.1%'],['Social','3,640','18.3%','+5.4%'],['Referral','2,520','12.7%','+3.2%']]
  },
  users: {
    title: 'Users', subtitle: 'Manage accounts, engagement and customer activity.', icon: FiUsers,
    accent: 'rose', metricLabels: ['Total Users','Active','New This Month','Verified'], metricValues: ['24,593','18,241','1,842','22,106'],
    trend: ['+12.5%','+8.4%','+14.2%','+6.8%'], chart: 'donut',
    headers: ['User','Email','Status','Joined'],
    rows: [['Emma Watson','emma@example.com','Active','Aug 08, 2026'],['James Smith','james@example.com','Active','Aug 08, 2026'],['Sophia Lee','sophia@example.com','Pending','Aug 07, 2026'],['Oliver Twist','oliver@example.com','Active','Aug 06, 2026']]
  },
  orders: {
    title: 'Orders', subtitle: 'Track fulfillment, revenue and recent purchases.', icon: FiShoppingCart,
    accent: 'amber', metricLabels: ['Total Orders','Completed','Processing','Pending'], metricValues: ['12,849','10,842','1,249','758'],
    trend: ['+9.3%','+11.2%','+2.4%','-3.1%'], chart: 'bars',
    headers: ['Order ID','Customer','Product','Amount','Status'],
    rows: [['#ORD-001','Emma Watson','MacBook Pro','$2,399','Completed'],['#ORD-002','James Smith','iPhone 15 Pro','$999','Processing'],['#ORD-003','Sophia Lee','AirPods Pro','$249','Completed'],['#ORD-004','Oliver Twist','iPad Air','$599','Pending']]
  },
  products: {
    title: 'Products', subtitle: 'Monitor your catalogue, pricing and inventory.', icon: FiBox,
    accent: 'cyan', metricLabels: ['Products','In Stock','Low Stock','Out of Stock'], metricValues: ['1,284','1,106','92','86'],
    trend: ['+4.2%','+3.8%','-1.4%','-4.1%'], chart: 'inventory',
    headers: ['Product','Category','Price','Stock','Status'],
    rows: [['MacBook Pro 16"','Electronics','$2,399','124','In Stock'],['iPhone 15 Pro','Electronics','$999','248','In Stock'],['AirPods Pro','Accessories','$249','18','Low Stock'],['iPad Air','Electronics','$599','0','Out of Stock']]
  },
  messages: {
    title: 'Messages', subtitle: 'Stay on top of customer conversations and support.', icon: FiMessageSquare,
    accent: 'orange', metricLabels: ['Total Messages','Unread','Replied','Priority'], metricValues: ['1,248','24','1,184','18'],
    trend: ['+7.8%','-12.4%','+9.1%','-4.2%'], chart: 'messages',
    headers: ['Customer','Subject','Received','Status'],
    rows: [['Emma Watson','Question about order #ORD-001','Today, 09:12','Unread'],['James Smith','Payment confirmation','Today, 08:48','Replied'],['Sophia Lee','Product availability','Yesterday','Unread'],['Oliver Twist','Return request','Yesterday','Priority']]
  }
};

const styles = {
  violet: { icon:'bg-violet-100 text-violet-700', soft:'bg-violet-50', text:'text-violet-700', border:'border-violet-100', bar:'#7c3aed' },
  rose: { icon:'bg-rose-100 text-rose-700', soft:'bg-rose-50', text:'text-rose-700', border:'border-rose-100', bar:'#e11d48' },
  amber: { icon:'bg-amber-100 text-amber-700', soft:'bg-amber-50', text:'text-amber-700', border:'border-amber-100', bar:'#d97706' },
  cyan: { icon:'bg-cyan-100 text-cyan-700', soft:'bg-cyan-50', text:'text-cyan-700', border:'border-cyan-100', bar:'#0891b2' },
  orange: { icon:'bg-orange-100 text-orange-700', soft:'bg-orange-50', text:'text-orange-700', border:'border-orange-100', bar:'#ea580c' }
};

const chartData = [
  {name:'Mon',value:420},{name:'Tue',value:580},{name:'Wed',value:490},{name:'Thu',value:720},{name:'Fri',value:640},{name:'Sat',value:810},{name:'Sun',value:760}
];

const SectionPage = ({type}) => {
  const c = configs[type], s = styles[c.accent], Icon = c.icon;
  const pieData = [{name:'Active',value:72},{name:'Inactive',value:28}];
  const invData = [{name:'Available',value:78},{name:'Low',value:14},{name:'Out',value:8}];
  const pieColors = type === 'users' ? ['#e11d48','#fecdd3'] : ['#0891b2','#67e8f9','#cffafe'];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="relative overflow-hidden rounded-2xl bg-slate-950 p-6 text-white shadow-soft">
        <div className={`absolute -right-16 -top-20 w-56 h-56 rounded-full ${s.soft} opacity-20 blur-2xl`}/>
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl ${s.icon} flex items-center justify-center`}><Icon size={22}/></div>
            <div><h2 className="text-2xl font-bold">{c.title}</h2><p className="text-slate-300 text-sm mt-1">{c.subtitle}</p></div>
          </div>
          <button className={`px-4 py-2.5 rounded-xl font-semibold ${s.icon} flex items-center gap-2`}><FiDownload/> Export Report</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {c.metricLabels.map((label,i)=>(
          <div key={label} className={`bg-slate-900/75 border ${s.border} rounded-2xl p-5 shadow-soft`}>
            <div className="flex items-center justify-between"><p className="text-sm text-slate-400">{label}</p><span className={`w-2.5 h-2.5 rounded-full ${s.icon.split(' ')[0]}`}/></div>
            <div className="flex items-end justify-between mt-3"><h3 className="text-2xl font-bold text-slate-100">{c.metricValues[i]}</h3><span className={`text-xs font-bold ${c.trend[i].startsWith('-')?'text-rose-600':'text-emerald-600'}`}>{c.trend[i]}</span></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-slate-900/75 border border-slate-700/60 rounded-2xl p-6 shadow-soft h-[330px]">
          <div className="flex justify-between items-start mb-3"><div><h3 className="font-bold text-slate-100">Performance Overview</h3><p className="text-sm text-slate-400 mt-1">Recent activity and trends</p></div><span className={`px-3 py-1 rounded-full text-xs font-semibold ${s.soft} ${s.text}`}>Live</span></div>
          {c.chart === 'area' && <ResponsiveContainer width="100%" height="78%"><AreaChart data={chartData}><defs><linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={s.bar} stopOpacity={0.35}/><stop offset="100%" stopColor={s.bar} stopOpacity={0.02}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0"/><XAxis dataKey="name" axisLine={false} tickLine={false}/><YAxis axisLine={false} tickLine={false}/><Tooltip/><Area type="monotone" dataKey="value" stroke={s.bar} fill="url(#areaFill)" strokeWidth={3}/></AreaChart></ResponsiveContainer>}
          {c.chart === 'bars' && <ResponsiveContainer width="100%" height="78%"><BarChart data={chartData}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0"/><XAxis dataKey="name" axisLine={false} tickLine={false}/><YAxis axisLine={false} tickLine={false}/><Tooltip/><Bar dataKey="value" fill={s.bar} radius={[7,7,0,0]}/></BarChart></ResponsiveContainer>}
          {c.chart === 'messages' && <div className="grid grid-cols-7 gap-2 h-[230px] items-end">{chartData.map((d,i)=><div key={d.name} className="flex flex-col items-center gap-2 h-full justify-end"><div className="w-full rounded-t-lg bg-orange-100 relative" style={{height:`${d.value/8}px`}}><div className="absolute inset-0 rounded-t-lg bg-orange-500 opacity-80"/></div><span className="text-xs text-slate-400">{d.name}</span></div>)}</div>}
          {(c.chart === 'donut' || c.chart === 'inventory') && <div className="h-[235px] flex items-center justify-center"><ResponsiveContainer width="55%" height="100%"><PieChart><Pie data={c.chart==='donut'?pieData:invData} innerRadius={65} outerRadius={90} paddingAngle={4} dataKey="value">{(c.chart==='donut'?pieData:invData).map((_,i)=><Cell key={i} fill={pieColors[i]}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer><div className="space-y-3 text-sm">{(c.chart==='donut'?pieData:invData).map((x,i)=><div key={x.name} className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full" style={{background:pieColors[i]}}/><span className="text-slate-400">{x.name}</span><b className="text-slate-100">{x.value}%</b></div>)}</div></div>}
        </div>
        <div className={`rounded-2xl p-6 ${s.soft} border ${s.border}`}>
          <h3 className="font-bold text-slate-100">Quick Summary</h3><p className="text-sm text-slate-400 mt-1">Key updates for this section.</p>
          <div className="mt-6 space-y-4">
            <div className="flex gap-3"><div className={`p-2 rounded-lg ${s.icon}`}><FiArrowUpRight/></div><div><p className="text-sm font-semibold text-slate-100">Positive trend</p><p className="text-xs text-slate-400 mt-1">Performance improved this week.</p></div></div>
            <div className="flex gap-3"><div className="p-2 rounded-lg bg-emerald-100 text-emerald-700"><FiCheckCircle/></div><div><p className="text-sm font-semibold text-slate-100">Healthy activity</p><p className="text-xs text-slate-400 mt-1">No major issues detected.</p></div></div>
            <div className="flex gap-3"><div className="p-2 rounded-lg bg-amber-100 text-amber-700"><FiClock/></div><div><p className="text-sm font-semibold text-slate-100">Recent updates</p><p className="text-xs text-slate-400 mt-1">Data refreshed moments ago.</p></div></div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/75 border border-slate-700/60 rounded-2xl shadow-soft overflow-hidden">
        <div className="p-5 border-b border-slate-700/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div><h3 className="font-bold text-slate-100">Recent {c.title}</h3><p className="text-sm text-slate-400 mt-1">Latest records and activity</p></div>
          <div className="flex gap-2"><div className="flex items-center gap-2 border border-slate-700/60 rounded-lg px-3 py-2 text-sm text-slate-400"><FiSearch/> Search</div><button className="border border-slate-700/60 rounded-lg p-2 text-slate-400"><FiFilter/></button></div>
        </div>
        <div className="overflow-x-auto"><table className="w-full text-sm"><thead className="bg-slate-900/45 text-slate-400"><tr>{c.headers.map(h=><th key={h} className="px-5 py-3 text-left font-semibold whitespace-nowrap">{h}</th>)}<th/></tr></thead><tbody>{c.rows.map((row,i)=><tr key={i} className="border-t border-slate-700/40 hover:bg-slate-900/45">{row.map((cell,j)=><td key={j} className={`px-5 py-4 whitespace-nowrap ${j===0?'font-semibold text-slate-100':'text-slate-400'}`}>{(cell==='Active'||cell==='Completed'||cell==='In Stock'||cell==='Replied')?<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold"><FiCheckCircle size={12}/>{cell}</span>:cell}</td>)}<td className="px-5 py-4 text-right"><button className="text-slate-400 hover:text-slate-100"><FiMoreHorizontal/></button></td></tr>)}</tbody></table></div>
      </div>
    </div>
  );
};
export default SectionPage;
