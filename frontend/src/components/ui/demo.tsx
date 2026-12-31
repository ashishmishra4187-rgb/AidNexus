import GlassWorkspace, { type GlassSettings, type WorkspaceCashFlowPeriod, type WorkspaceTransaction } from '@/components/ui/adjustable-glass-dashboard'

function period(label: string, labels: string[], income: number[], expenses: number[]): WorkspaceCashFlowPeriod {
  return { id: label.toLowerCase(), label, description: 'Sample totals for the selected period.',
    points: labels.map((name,i) => ({ label: name, income: income[i], expenses: expenses[i] })) }
}
const periods = [
  period('Week','Mon Tue Wed Thu Fri Sat Sun'.split(' '),[680,940,720,1120,760,340,240],[112,188,84,245,98,174,65]),
  period('Month','01 03 06 08 11 13 16 18 21 23 26 30'.split(' ').map(d => 'Nov '+d),
    [560,660,575,840,785,995,940,1120,1010,1205,1135,1225],[124,168,149,174,144,223,193,238,213,258,223,292.3]),
  period('Year','Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '),
    [7300,8100,7600,9200,8500,10200,9800,11700,10800,12300,11050,13900],[4200,3850,4540,3900,4720,4350,5600,4800,6200,5400,2399.3,6100])
]
const transactions: WorkspaceTransaction[] = [
  { id:'1', name:'Studio retainer',category:'Income',date:'Today',amount:4800,status:'Completed' },
  { id:'2', name:'Sunday Coffee',category:'Dining',date:'Today',amount:-18.5,status:'Completed' },
  { id:'3', name:'Aesop',category:'Shopping',date:'Yesterday',amount:-86,status:'Completed' },
  { id:'4', name:'Weekend in Sedona',category:'Travel',date:'Nov 03',amount:-320,status:'Pending' },
  { id:'5', name:'November rent',category:'Home',date:'Nov 01',amount:-1850,status:'Completed' },
  { id:'6', name:'Website project',category:'Income',date:'Nov 01',amount:6250,status:'Completed' },
  { id:'7', name:'Whole Foods Market',category:'Shopping',date:'Oct 31',amount:-124.8,status:'Completed' }
]
export default function GlassWorkspaceDemo(props: Partial<GlassSettings> & { useHostTheme?: boolean } = {}) {
  return <GlassWorkspace brand="Automate Flows" userName="Troy" balance={28430.6}
    balanceChange={{percent:8.2,label:'compared with last month'}} account={{name:'Everyday account',lastFour:'4829'}}
    periodLabel="November 2026" cashFlowPeriods={periods} initialPeriodId="month"
    footerNote="All figures are sample data" savingsNote="Your progress is shown from the sample goals supplied to this demo."
    useHostTheme={props.useHostTheme ?? false} glass={{tint:'#eadbc7',...props}} transactions={transactions}
    goals={[{id:'reserve', name:'Emergency fund',saved:8400,target:12000,color:'#69876c'},
      {id:'travel',name:'Travel fund',saved:2350,target:5000,color:'#ab8b68'}]}
    backgroundImage="/relief-landscape.jpg" />
}
