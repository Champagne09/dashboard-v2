const {
  useState,
  useEffect,
  useCallback,
  useRef,
  useReducer
} = React;
const COLORS = ['#2563EB', '#1D4ED8', '#7C3AED', '#059669', '#DC2626', '#D97706', '#0891B2', '#DB2777', '#4338CA', '#374151'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MSHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const STORAGE = 'cam_fdc_react_v1';
const PAY_SCHEDULE = {
  2026: [{
    m: 'Apr',
    pays: 4,
    idx: 3
  }, {
    m: 'May',
    pays: 4,
    idx: 4
  }, {
    m: 'Jun',
    pays: 5,
    idx: 5
  }, {
    m: 'Jul',
    pays: 4,
    idx: 6
  }, {
    m: 'Aug',
    pays: 5,
    idx: 7
  }, {
    m: 'Sep',
    pays: 4,
    idx: 8
  }, {
    m: 'Oct',
    pays: 4,
    idx: 9
  }, {
    m: 'Nov',
    pays: 5,
    idx: 10
  }, {
    m: 'Dec',
    pays: 4,
    idx: 11
  }],
  2027: [{
    m: 'Jan',
    pays: 4,
    idx: 0
  }, {
    m: 'Feb',
    pays: 4,
    idx: 1
  }, {
    m: 'Mar',
    pays: 5,
    idx: 2
  }, {
    m: 'Apr',
    pays: 4,
    idx: 3
  }, {
    m: 'May',
    pays: 4,
    idx: 4
  }, {
    m: 'Jun',
    pays: 5,
    idx: 5
  }, {
    m: 'Jul',
    pays: 4,
    idx: 6
  }, {
    m: 'Aug',
    pays: 4,
    idx: 7
  }, {
    m: 'Sep',
    pays: 5,
    idx: 8
  }, {
    m: 'Oct',
    pays: 4,
    idx: 9
  }, {
    m: 'Nov',
    pays: 4,
    idx: 10
  }, {
    m: 'Dec',
    pays: 5,
    idx: 11
  }],
  2028: [{
    m: 'Jan',
    pays: 4,
    idx: 0
  }, {
    m: 'Feb',
    pays: 5,
    idx: 1
  }, {
    m: 'Mar',
    pays: 4,
    idx: 2
  }, {
    m: 'Apr',
    pays: 4,
    idx: 3
  }, {
    m: 'May',
    pays: 5,
    idx: 4
  }, {
    m: 'Jun',
    pays: 4,
    idx: 5
  }, {
    m: 'Jul',
    pays: 4,
    idx: 6
  }, {
    m: 'Aug',
    pays: 5,
    idx: 7
  }, {
    m: 'Sep',
    pays: 4,
    idx: 8
  }, {
    m: 'Oct',
    pays: 4,
    idx: 9
  }, {
    m: 'Nov',
    pays: 5,
    idx: 10
  }, {
    m: 'Dec',
    pays: 4,
    idx: 11
  }],
  2029: [{
    m: 'Jan',
    pays: 4,
    idx: 0
  }, {
    m: 'Feb',
    pays: 4,
    idx: 1
  }, {
    m: 'Mar',
    pays: 5,
    idx: 2
  }, {
    m: 'Apr',
    pays: 4,
    idx: 3
  }, {
    m: 'May',
    pays: 4,
    idx: 4
  }, {
    m: 'Jun',
    pays: 5,
    idx: 5
  }, {
    m: 'Jul',
    pays: 4,
    idx: 6
  }, {
    m: 'Aug',
    pays: 4,
    idx: 7
  }, {
    m: 'Sep',
    pays: 4,
    idx: 8
  }, {
    m: 'Oct',
    pays: 5,
    idx: 9
  }, {
    m: 'Nov',
    pays: 4,
    idx: 10
  }, {
    m: 'Dec',
    pays: 4,
    idx: 11
  }],
  2030: [{
    m: 'Jan',
    pays: 5,
    idx: 0
  }, {
    m: 'Feb',
    pays: 4,
    idx: 1
  }, {
    m: 'Mar',
    pays: 4,
    idx: 2
  }, {
    m: 'Apr',
    pays: 5,
    idx: 3
  }, {
    m: 'May',
    pays: 4,
    idx: 4
  }, {
    m: 'Jun',
    pays: 4,
    idx: 5
  }, {
    m: 'Jul',
    pays: 5,
    idx: 6
  }, {
    m: 'Aug',
    pays: 4,
    idx: 7
  }, {
    m: 'Sep',
    pays: 4,
    idx: 8
  }, {
    m: 'Oct',
    pays: 5,
    idx: 9
  }, {
    m: 'Nov',
    pays: 4,
    idx: 10
  }, {
    m: 'Dec',
    pays: 4,
    idx: 11
  }]
};
const YEAR_INFO = {
  2026: {
    label: 'Citizens Bank',
    salary: '~$50K / yr',
    defaultPay: 700,
    defaultBal: 200,
    defaultLiving: 650
  },
  2027: {
    label: 'Entry Level IT',
    salary: '$75–85K / yr',
    defaultPay: 1100,
    defaultBal: 0,
    defaultLiving: 750
  },
  2028: {
    label: 'Network Engineer',
    salary: '$95–110K / yr',
    defaultPay: 1600,
    defaultBal: 0,
    defaultLiving: 800
  },
  2029: {
    label: 'Senior Engineer',
    salary: '$110–125K / yr',
    defaultPay: 1900,
    defaultBal: 0,
    defaultLiving: 850
  },
  2030: {
    label: 'Senior Engineer',
    salary: '$121–139K / yr',
    defaultPay: 2200,
    defaultBal: 0,
    defaultLiving: 900
  }
};
const DEFAULT_GOALS_2026 = [{
  id: 1,
  name: 'Cruise Payment',
  target: 1400,
  saved: 200,
  color: '#B02020',
  deadline: '2026-06-07',
  priority: 'urgent',
  note: 'Family cruise Jun 7-14. Locked deadline.',
  notes: ''
}, {
  id: 2,
  name: "Camera — Esther's Birthday",
  target: 700,
  saved: 200,
  color: '#C07018',
  deadline: '2026-04-15',
  priority: 'soon',
  note: 'eBay deal secured. On track.',
  notes: ''
}, {
  id: 3,
  name: 'Fall Tuition — Inst. 1',
  target: 1000,
  saved: 0,
  color: '#1A5FC4',
  deadline: '2026-08-01',
  priority: 'planned',
  note: '3 installments Aug-Oct. Total ~$3,000.',
  notes: ''
}, {
  id: 4,
  name: 'Fall Tuition — Inst. 2',
  target: 1000,
  saved: 0,
  color: '#1A5FC4',
  deadline: '2026-09-01',
  priority: 'planned',
  note: 'Installment 2 of 3.',
  notes: ''
}, {
  id: 5,
  name: 'Fall Tuition — Inst. 3',
  target: 1000,
  saved: 0,
  color: '#1A5FC4',
  deadline: '2026-10-15',
  priority: 'planned',
  note: 'Installment 3 of 3.',
  notes: ''
}, {
  id: 6,
  name: 'Anniversary Trip',
  target: 2500,
  saved: 0,
  color: '#0891B2',
  deadline: '2026-09-01',
  priority: 'planned',
  note: 'Tropical getaway with Esther.',
  notes: ''
}, {
  id: 7,
  name: 'Ring Fund — Lab 3ct',
  target: 5000,
  saved: 0,
  color: '#2563EB',
  deadline: '2026-12-01',
  priority: 'new',
  note: '3ct G-H VS2. Building toward the ring.',
  notes: ''
}, {
  id: 8,
  name: 'ChiQi Vet Fund',
  target: 1500,
  saved: 0,
  color: '#6B3318',
  deadline: '2026-07-01',
  priority: 'wildcard',
  note: 'Dental + spay. Pets Best active.',
  notes: ''
}, {
  id: 9,
  name: 'Network+ + CCNA Certs',
  target: 800,
  saved: 0,
  color: '#2A6030',
  deadline: '2026-09-01',
  priority: 'planned',
  note: 'Net+ $370 — CCNA $330 — Materials $100.',
  notes: ''
}, {
  id: 10,
  name: 'Lexus GS350 AWD 2014-18',
  target: 18000,
  saved: 0,
  color: '#555E68',
  deadline: '2027-12-01',
  priority: 'future',
  note: 'Deferred. Career first.',
  notes: ''
}];
const DEFAULT_GOALS_2027 = [{
  id: 1,
  name: 'Ring Upgrade (4ct)',
  target: 8000,
  saved: 0,
  color: '#A8822A',
  deadline: '2027-10-01',
  priority: 'planned',
  note: 'Anniversary upgrade plan.',
  notes: ''
}, {
  id: 2,
  name: 'Emergency Fund (6 months)',
  target: 8000,
  saved: 0,
  color: '#2A6030',
  deadline: '2027-12-01',
  priority: 'urgent',
  note: '6-month fully funded buffer.',
  notes: ''
}, {
  id: 3,
  name: 'CCNA Certification',
  target: 1200,
  saved: 0,
  color: '#1A5FC4',
  deadline: '2027-06-01',
  priority: 'urgent',
  note: 'Exam + study materials.',
  notes: ''
}, {
  id: 4,
  name: 'Investment Portfolio Start',
  target: 5000,
  saved: 0,
  color: '#2A6030',
  deadline: '2027-12-01',
  priority: 'planned',
  note: 'Index funds + Roth IRA.',
  notes: ''
}, {
  id: 5,
  name: 'New Car Fund',
  target: 3000,
  saved: 0,
  color: '#C07018',
  deadline: '2027-12-01',
  priority: 'planned',
  note: 'Down payment toward Lexus.',
  notes: ''
}];
const DEFAULT_BILLS = [{
  id: 1,
  name: 'GEICO Insurance',
  amount: 213.12,
  active: true,
  dueDay: 15
}, {
  id: 2,
  name: 'AT&T Phone',
  amount: 50.00,
  active: true,
  dueDay: 20
}, {
  id: 3,
  name: 'HBO Max',
  amount: 20.00,
  active: true,
  dueDay: 10
}, {
  id: 4,
  name: 'Spotify',
  amount: 20.20,
  active: true,
  dueDay: 28
}, {
  id: 5,
  name: 'Claude Pro',
  amount: 20.00,
  active: true,
  dueDay: 1
}, {
  id: 6,
  name: 'Apple Pay',
  amount: 20.00,
  active: true,
  dueDay: 5
}, {
  id: 7,
  name: 'AppleCare+',
  amount: 15.00,
  active: true,
  dueDay: 5
}, {
  id: 8,
  name: 'iCloud',
  amount: 10.00,
  active: true,
  dueDay: 5
}, {
  id: 9,
  name: 'Pets Best',
  amount: 11.00,
  active: true,
  dueDay: 22
}, {
  id: 10,
  name: 'YouTube Premium',
  amount: 11.00,
  active: true,
  dueDay: 12
}, {
  id: 11,
  name: 'Crunchyroll',
  amount: 12.75,
  active: true,
  dueDay: 8
}, {
  id: 12,
  name: 'Rocket Money',
  amount: 12.76,
  active: true,
  dueDay: 1
}, {
  id: 13,
  name: 'Amazon Prime',
  amount: 7.49,
  active: true,
  dueDay: 18
}, {
  id: 14,
  name: 'Kikoff Credit',
  amount: 5.00,
  active: true,
  dueDay: 1
}, {
  id: 15,
  name: 'Google Ads',
  amount: 2.99,
  active: true,
  dueDay: 15
}];
const DEFAULT_MISSION = 'Anniversary · Ring · CCNA';
const INITIAL_STATE = {
  currentYear: 2026,
  ringTarget: 5000,
  ringSaved: 0,
  creditScores: [],
  paydayDayOfWeek: 5,
  buyNotes: '',
  mission: DEFAULT_MISSION,
  years: {
    2026: {
      weeklyPay: 700,
      startBal: 200,
      livingCost: 650,
      goals: [...DEFAULT_GOALS_2026],
      bills: [...DEFAULT_BILLS]
    },
    2027: {
      weeklyPay: 1100,
      startBal: 0,
      livingCost: 750,
      goals: [...DEFAULT_GOALS_2027],
      bills: [...DEFAULT_BILLS]
    },
    2028: {
      weeklyPay: 1600,
      startBal: 0,
      livingCost: 800,
      goals: [],
      bills: [...DEFAULT_BILLS]
    },
    2029: {
      weeklyPay: 1900,
      startBal: 0,
      livingCost: 850,
      goals: [],
      bills: [...DEFAULT_BILLS]
    },
    2030: {
      weeklyPay: 2200,
      startBal: 0,
      livingCost: 900,
      goals: [],
      bills: [...DEFAULT_BILLS]
    }
  }
};
function reducer(state, action) {
  const Y = state.currentYear;
  const withYear = updates => ({
    ...state,
    years: {
      ...state.years,
      [Y]: {
        ...state.years[Y],
        ...updates
      }
    }
  });
  switch (action.type) {
    case 'SET_YEAR':
      return {
        ...state,
        currentYear: action.year
      };
    case 'SET_PAY':
      return withYear({
        weeklyPay: action.val
      });
    case 'SET_BAL':
      return withYear({
        startBal: action.val
      });
    case 'SET_LIVING':
      return withYear({
        livingCost: action.val
      });
    case 'SET_VIEW':
      return withYear(action.vals);
    case 'ADD_GOAL':
      return withYear({
        goals: [...state.years[Y].goals, action.goal]
      });
    case 'UPDATE_GOAL':
      return withYear({
        goals: state.years[Y].goals.map(g => g.id === action.id ? {
          ...g,
          ...action.updates
        } : g)
      });
    case 'DELETE_GOAL':
      return withYear({
        goals: state.years[Y].goals.filter(g => g.id !== action.id)
      });
    case 'TOGGLE_BILL':
      return withYear({
        bills: state.years[Y].bills.map(b => b.id === action.id ? {
          ...b,
          active: !b.active
        } : b)
      });
    case 'ADD_BILL':
      return withYear({
        bills: [...state.years[Y].bills, action.bill]
      });
    case 'DELETE_BILL':
      return withYear({
        bills: state.years[Y].bills.filter(b => b.id !== action.id)
      });
    case 'SET_RING_TARGET':
      return {
        ...state,
        ringTarget: action.val
      };
    case 'SET_RING_SAVED':
      return {
        ...state,
        ringSaved: action.val
      };
    case 'UPDATE_BILL_DUEDAY':
      return withYear({
        bills: state.years[Y].bills.map(b => b.id === action.id ? {
          ...b,
          dueDay: action.dueDay
        } : b)
      });
    case 'SET_PAYDAY_DOW':
      return {
        ...state,
        paydayDayOfWeek: action.val
      };
    case 'ADD_CREDIT_SCORE':
      return {
        ...state,
        creditScores: [...(state.creditScores || []).filter(e => e.month !== action.entry.month), action.entry]
      };
    case 'DELETE_CREDIT_SCORE':
      return {
        ...state,
        creditScores: (state.creditScores || []).filter(e => e.id !== action.id)
      };
    case 'SET_BUY_NOTES':
      return {
        ...state,
        buyNotes: action.val
      };
    case 'SET_MISSION':
      return {
        ...state,
        mission: action.val
      };
    default:
      return state;
  }
}
const fmt = n => '$' + Math.abs(Math.round(n)).toLocaleString();
const fmtDate = s => {
  if (!s) return '';
  const [y, m, d] = s.split('-');
  return `${MSHORT[+m - 1]} ${+d}, ${y}`;
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const getDaySuffix = d => {
  if (d >= 11 && d <= 13) return 'th';
  switch (d % 10) {
    case 1:
      return 'st';
    case 2:
      return 'nd';
    case 3:
      return 'rd';
    default:
      return 'th';
  }
};
const scoreColor = s => s >= 800 ? '#2A6030' : s >= 740 ? '#5C9E6A' : s >= 670 ? '#C8891A' : s >= 580 ? '#C07018' : '#B02020';
const scoreBand = s => s >= 800 ? 'Exceptional' : s >= 740 ? 'Very Good' : s >= 670 ? 'Good' : s >= 580 ? 'Fair' : 'Poor';
const scorePct = s => Math.min(100, Math.max(0, (s - 300) / 550 * 100));
function useClock() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const tick = () => {
      const n = new Date();
      const h = n.getHours() % 12 || 12;
      const m = String(n.getMinutes()).padStart(2, '0');
      const s = String(n.getSeconds()).padStart(2, '0');
      setTime(`${DAYS[n.getDay()]} ${MSHORT[n.getMonth()]} ${n.getDate()}, ${n.getFullYear()} — ${h}:${m}:${s} ${n.getHours() >= 12 ? 'PM' : 'AM'}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}
function usePersist(state, dispatch) {
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE, JSON.stringify(state));
    } catch (e) {}
  }, [state]);
}
function calcTotals(yearData, payMonths) {
  const {
    weeklyPay: wp,
    startBal: sb,
    livingCost: lc,
    goals,
    bills
  } = yearData;
  const billsMonthly = bills.filter(b => b.active).reduce((s, b) => s + b.amount, 0);
  const goalSpend = goals.reduce((s, g) => s + g.target, 0);
  const fivePay = payMonths.filter(m => m.pays === 5).length;
  const fourPay = payMonths.filter(m => m.pays === 4).length;
  const totalIncome = fourPay * wp * 4 + fivePay * wp * 5;
  const totalBills = billsMonthly * payMonths.length;
  const totalLiving = lc * payMonths.length;
  const netRemaining = sb + totalIncome - goalSpend - totalBills - totalLiving;
  return {
    wp,
    sb,
    lc,
    billsMonthly,
    goalSpend,
    totalIncome,
    totalBills,
    totalLiving,
    netRemaining,
    fivePay,
    fourPay
  };
}
function HeroMission({
  state,
  dispatch
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const val = state.mission || 'Anniversary · Ring · CCNA';
  const startEdit = () => {
    setDraft(val);
    setEditing(true);
  };
  const save = () => {
    dispatch({
      type: 'SET_MISSION',
      val: draft.trim() || val
    });
    setEditing(false);
  };
  return React.createElement("div", {
    className: "hero-stat hero-mission-stat"
  }, React.createElement("div", {
    className: "hero-stat-lbl"
  }, "The Mission"), editing ? React.createElement("input", {
    className: "hero-mission-input",
    value: draft,
    onChange: e => setDraft(e.target.value),
    onBlur: save,
    onKeyDown: e => {
      if (e.key === 'Enter') save();
      if (e.key === 'Escape') setEditing(false);
    },
    autoFocus: true,
    maxLength: 60
  }) : React.createElement("div", {
    className: "hero-stat-val hero-mission-val",
    onClick: startEdit,
    title: "Click to edit"
  }, val));
}
function Hero({
  state,
  dispatch
}) {
  const Y = state.currentYear;
  const yd = state.years[Y];
  return React.createElement("section", {
    className: "hero"
  }, React.createElement("div", {
    className: "hero-bg"
  }), React.createElement("div", {
    className: "hero-overlay"
  }), React.createElement("div", {
    className: "hero-content"
  }, React.createElement("div", {
    className: "hero-eyebrow"
  }, "Financial Command Center"), React.createElement("div", {
    className: "hero-name"
  }, "Cam'ron", React.createElement("br", null), "Montaque"), React.createElement("div", {
    className: "hero-sub"
  }, "Citizens Bank \u2192 Network Engineer \xB7 Building the life, one paycheck at a time."), React.createElement("div", {
    className: "hero-stat-row"
  }, React.createElement("div", {
    className: "hero-stat"
  }, React.createElement("div", {
    className: "hero-stat-lbl"
  }, "Weekly Pay"), React.createElement("div", {
    className: "hero-stat-val accent"
  }, fmt(yd.weeklyPay))), React.createElement("div", {
    className: "hero-stat"
  }, React.createElement("div", {
    className: "hero-stat-lbl"
  }, "Starting Balance"), React.createElement("div", {
    className: "hero-stat-val"
  }, fmt(yd.startBal))), React.createElement("div", {
    className: "hero-stat"
  }, React.createElement("div", {
    className: "hero-stat-lbl"
  }, "Active Goals"), React.createElement("div", {
    className: "hero-stat-val"
  }, yd.goals.length)), React.createElement(HeroMission, {
    state: state,
    dispatch: dispatch
  }))), React.createElement("div", {
    className: "hero-scroll",
    onClick: () => document.getElementById('dashboard')?.scrollIntoView({
      behavior: 'smooth'
    })
  }, "Scroll"));
}
function Nav({
  state,
  dispatch,
  clock
}) {
  return React.createElement("nav", {
    className: "nav"
  }, React.createElement("div", {
    className: "nav-brand"
  }, "Cam'ron ", React.createElement("span", null, "Montaque"), " ", React.createElement("span", {
    className: "react-badge"
  }, "\u269B React")), React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center'
    }
  }, React.createElement("div", {
    className: "nav-links"
  }, [['overview', 'Overview'], ['goals', 'Goals'], ['ring', 'Ring'], ['buylist', 'Buy List'], ['calendar', 'Calendar'], ['credit', 'Credit'], ['career', 'Career']].map(([id, lbl]) => React.createElement("button", {
    key: id,
    className: "nav-btn",
    onClick: () => document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth'
    })
  }, lbl))), React.createElement("div", {
    className: "nav-year-tabs",
    role: "tablist"
  }, [2026, 2027, 2028, 2029, 2030].map(y => React.createElement("button", {
    key: y,
    className: `year-tab${state.currentYear === y ? ' active' : ''}`,
    role: "tab",
    "aria-selected": state.currentYear === y,
    onClick: () => dispatch({
      type: 'SET_YEAR',
      year: y
    })
  }, y)))), React.createElement("div", {
    className: "nav-clock"
  }, clock));
}
function AlertBar({
  net
}) {
  const type = net > 5000 ? 'good' : net > 0 ? 'warn' : 'bad';
  const msgs = {
    good: 'Strong buffer — all goals are on track. Keep front-loading savings early in Q2.',
    warn: 'October is your most pressured month — Hawaii, Ring, and Tuition converge. Plan now.',
    bad: 'Spending exceeds income at current settings. Adjust sliders to find your balance.'
  };
  const tags = {
    good: 'ON TRACK',
    warn: 'HEADS UP',
    bad: 'ALERT'
  };
  return React.createElement("div", {
    className: `alert ${type}`
  }, React.createElement("span", {
    className: "alert-tag"
  }, tags[type]), React.createElement("span", null, msgs[type]));
}
function ControlsBar({
  yearData,
  dispatch,
  currentYear
}) {
  const {
    weeklyPay,
    startBal,
    livingCost
  } = yearData;
  const info = YEAR_INFO[currentYear];
  const setView = mode => {
    const presets = {
      realistic: {
        weeklyPay: info.defaultPay,
        startBal: info.defaultBal,
        livingCost: info.defaultLiving
      },
      stretch: {
        weeklyPay: info.defaultPay + 60,
        startBal: info.defaultBal + 300,
        livingCost: info.defaultLiving - 100
      },
      conservative: {
        weeklyPay: info.defaultPay - 50,
        startBal: Math.max(0, info.defaultBal - 100),
        livingCost: info.defaultLiving + 150
      }
    };
    dispatch({
      type: 'SET_VIEW',
      vals: presets[mode]
    });
  };
  return React.createElement("div", {
    className: "controls"
  }, React.createElement("div", {
    className: "ctrl-grp"
  }, React.createElement("div", {
    className: "ctrl-lbl"
  }, "Weekly Pay"), React.createElement("div", {
    className: "ctrl-row"
  }, React.createElement("input", {
    type: "number",
    className: "ctrl-input",
    min: "300",
    max: "5000",
    step: "25",
    value: weeklyPay,
    onChange: e => {
      const v = Math.max(300, +e.target.value || 300);
      dispatch({
        type: 'SET_PAY',
        val: v
      });
    },
    onBlur: e => {
      if (!e.target.value) dispatch({
        type: 'SET_PAY',
        val: info.defaultPay
      });
    }
  }))), React.createElement("div", {
    className: "ctrl-grp"
  }, React.createElement("div", {
    className: "ctrl-lbl"
  }, "Starting Balance"), React.createElement("div", {
    className: "ctrl-row"
  }, React.createElement("input", {
    type: "number",
    className: "ctrl-input",
    min: "0",
    max: "100000",
    step: "50",
    value: startBal,
    onChange: e => {
      const v = Math.max(0, +e.target.value || 0);
      dispatch({
        type: 'SET_BAL',
        val: v
      });
    }
  }))), React.createElement("div", {
    className: "ctrl-grp"
  }, React.createElement("div", {
    className: "ctrl-lbl"
  }, "Monthly Living"), React.createElement("div", {
    className: "ctrl-row"
  }, React.createElement("input", {
    type: "number",
    className: "ctrl-input",
    min: "0",
    max: "10000",
    step: "50",
    value: livingCost,
    onChange: e => {
      const v = Math.max(0, +e.target.value || 0);
      dispatch({
        type: 'SET_LIVING',
        val: v
      });
    }
  }))), React.createElement("div", {
    className: "ctrl-grp"
  }, React.createElement("div", {
    className: "ctrl-lbl"
  }, "View Mode"), React.createElement("div", {
    className: "toggle-row"
  }, ['realistic', 'stretch', 'conservative'].map(m => React.createElement("button", {
    key: m,
    className: "tog",
    onClick: () => setView(m)
  }, m === 'conservative' ? 'Safe' : m.charAt(0).toUpperCase() + m.slice(1))))));
}
function OverviewCards({
  totals,
  currentYear
}) {
  const payMonths = PAY_SCHEDULE[currentYear] || PAY_SCHEDULE[2026];
  const net = totals.netRemaining;
  const netColor = net > 5000 ? 'var(--success)' : net > 0 ? 'var(--warn)' : 'var(--danger)';
  const verdictType = net > 5000 ? 'good' : net > 0 ? '' : 'bad';
  const verdictTitle = net > 5000 ? 'Solid — You Are In Control' : net > 0 ? 'Tight But Doable' : 'Overextended — Adjust Goals';
  const verdictText = net > 5000 ? 'Strong buffer. Front-load savings and you finish well ahead.' : net > 0 ? 'Every dollar counts. Prep for your biggest months early.' : 'Spending exceeds income. Reduce goals or raise pay.';
  return React.createElement("div", {
    className: "grid-3 fade",
    id: "overview"
  }, React.createElement("div", {
    className: "card"
  }, React.createElement("div", {
    className: "card-eye"
  }, currentYear === 2026 ? 'Apr → Dec 2026' : `Full Year ${currentYear}`), React.createElement("div", {
    className: "card-title"
  }, "Projected Income"), React.createElement("div", {
    className: "big-num",
    style: {
      color: 'var(--orange)'
    }
  }, fmt(totals.totalIncome)), React.createElement("div", {
    className: "num-sub"
  }, payMonths.reduce((s, m) => s + m.pays, 0), " paychecks \u2014 ", fmt(totals.wp), " avg"), React.createElement("div", {
    className: "mini-grid"
  }, React.createElement("div", {
    className: "mini-stat"
  }, React.createElement("div", {
    className: "mini-lbl"
  }, "4-Pay Months"), React.createElement("div", {
    className: "mini-val",
    style: {
      color: 'var(--orange)'
    }
  }, fmt(totals.fourPay * totals.wp * 4))), React.createElement("div", {
    className: "mini-stat"
  }, React.createElement("div", {
    className: "mini-lbl"
  }, "5-Pay Months"), React.createElement("div", {
    className: "mini-val",
    style: {
      color: 'var(--success)'
    }
  }, fmt(totals.fivePay * totals.wp * 5))))), React.createElement("div", {
    className: "card"
  }, React.createElement("div", {
    className: "card-eye"
  }, "Goals + Bills + Living"), React.createElement("div", {
    className: "card-title"
  }, "Total Committed"), React.createElement("div", {
    className: "big-num",
    style: {
      color: 'var(--danger)'
    }
  }, fmt(totals.goalSpend + totals.totalBills + totals.totalLiving)), React.createElement("div", {
    className: "num-sub"
  }, "combined across all obligations"), React.createElement("div", {
    className: "mini-grid"
  }, React.createElement("div", {
    className: "mini-stat"
  }, React.createElement("div", {
    className: "mini-lbl"
  }, "Bills (Annual)"), React.createElement("div", {
    className: "mini-val",
    style: {
      color: 'var(--warn)'
    }
  }, fmt(totals.totalBills))), React.createElement("div", {
    className: "mini-stat"
  }, React.createElement("div", {
    className: "mini-lbl"
  }, "Goal Spend"), React.createElement("div", {
    className: "mini-val",
    style: {
      color: 'var(--danger)'
    }
  }, fmt(totals.goalSpend))))), React.createElement("div", {
    className: "card"
  }, React.createElement("div", {
    className: "card-eye"
  }, "After Everything"), React.createElement("div", {
    className: "card-title"
  }, "Net Remaining"), React.createElement("div", {
    className: "big-num",
    style: {
      color: netColor
    }
  }, (net < 0 ? '-' : '') + fmt(Math.abs(net))), React.createElement("div", {
    className: "num-sub"
  }, "buffer after all goals and bills"), React.createElement("div", {
    className: `verdict ${verdictType}`
  }, React.createElement("div", {
    className: "verdict-title"
  }, verdictTitle), React.createElement("div", {
    className: "verdict-text"
  }, verdictText))));
}
function AllocationSection({
  totals
}) {
  const total = totals.totalIncome + totals.sb;
  const items = [{
    label: 'Goals',
    val: totals.goalSpend,
    color: 'var(--orange)'
  }, {
    label: 'Bills',
    val: totals.totalBills,
    color: 'var(--brown)'
  }, {
    label: 'Living',
    val: totals.totalLiving,
    color: 'var(--warn)'
  }, {
    label: 'Buffer',
    val: Math.max(0, totals.netRemaining),
    color: 'var(--success)'
  }].filter(i => i.val > 0);
  return React.createElement(React.Fragment, null, React.createElement("div", {
    className: "sec-hdr"
  }, React.createElement("div", {
    className: "sec-lbl"
  }, "Budget Allocation"), React.createElement("div", {
    className: "sec-line"
  })), React.createElement("div", {
    className: "card"
  }, React.createElement("div", {
    className: "card-title"
  }, "How Your Income Breaks Down"), React.createElement("div", {
    className: "alloc-grid"
  }, items.map(item => {
    const pct = Math.min(100, Math.round(item.val / total * 100));
    return React.createElement("div", {
      className: "alloc-item",
      key: item.label
    }, React.createElement("div", {
      className: "alloc-pct",
      style: {
        color: item.color
      }
    }, pct, "%"), React.createElement("div", {
      className: "alloc-lbl"
    }, item.label), React.createElement("div", {
      className: "alloc-bar"
    }, React.createElement("div", {
      className: "alloc-bar-fill",
      style: {
        width: `${pct}%`,
        background: item.color
      }
    })), React.createElement("div", {
      className: "alloc-sub"
    }, fmt(item.val)));
  }))));
}
function GoalNotes({
  goal,
  dispatch
}) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState(goal.notes || '');
  const [saved, setSaved] = useState(true);
  const timerRef = useRef(null);
  const handleChange = val => {
    setText(val);
    setSaved(false);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      dispatch({
        type: 'UPDATE_GOAL',
        id: goal.id,
        updates: {
          notes: val
        }
      });
      setSaved(true);
    }, 800);
  };
  const preview = text.trim().slice(0, 70) + (text.trim().length > 70 ? '…' : '');
  return React.createElement("div", {
    className: "notes-section"
  }, React.createElement("button", {
    className: "notes-toggle",
    onClick: () => setOpen(o => !o)
  }, "\uD83D\uDCDD Notes ", open ? '▲' : '▼'), !open && text.trim() && React.createElement("div", {
    className: "notes-preview"
  }, preview), open && React.createElement("div", {
    className: "notes-body"
  }, React.createElement("textarea", {
    className: "notes-ta",
    value: text,
    placeholder: "Write your thoughts, strategy, or reminders for this goal\u2026",
    onChange: e => handleChange(e.target.value)
  }), React.createElement("div", {
    className: "notes-meta"
  }, React.createElement("span", null, text.length, " chars"), React.createElement("span", {
    className: "notes-saved"
  }, saved ? '✓ Saved' : '⏳ Saving…'))));
}
function GoalItem({
  goal,
  dispatch
}) {
  const pct = Math.min(100, goal.target > 0 ? Math.round(goal.saved / goal.target * 100) : 0);
  const needed = Math.max(0, goal.target - goal.saved);
  const pctColor = pct >= 100 ? 'var(--success)' : pct >= 60 ? 'var(--orange)' : 'var(--danger)';
  const [confirming, setConfirming] = useState(false);
  const handleDelete = () => {
    if (confirming) {
      dispatch({
        type: 'DELETE_GOAL',
        id: goal.id
      });
    } else {
      setConfirming(true);
      setTimeout(() => setConfirming(false), 3000);
    }
  };
  return React.createElement("div", {
    className: "goal-item"
  }, React.createElement("div", {
    className: "goal-top"
  }, React.createElement("div", {
    className: "goal-name-wrap"
  }, React.createElement("div", {
    className: "goal-name"
  }, React.createElement("span", {
    className: `badge badge-${goal.priority}`
  }, goal.priority.toUpperCase()), goal.name), goal.deadline && React.createElement("div", {
    className: "goal-dl"
  }, "Target: ", fmtDate(goal.deadline))), React.createElement("div", {
    className: "goal-actions"
  }, confirming && React.createElement("span", {
    style: {
      fontSize: 10,
      fontFamily: "'JetBrains Mono',monospace",
      color: 'var(--danger)',
      marginRight: 4
    }
  }, "Sure?"), React.createElement("button", {
    className: "icon-btn del",
    onClick: handleDelete,
    title: confirming ? 'Click again to confirm' : 'Delete goal',
    style: confirming ? {
      borderColor: 'var(--danger)',
      color: 'var(--danger)',
      background: 'var(--danger-light)'
    } : {}
  }, "\u2715"))), React.createElement("div", {
    className: "goal-stats"
  }, React.createElement("span", {
    className: "goal-stat-txt"
  }, "Saved: ", React.createElement("strong", {
    style: {
      color: 'var(--success)'
    }
  }, fmt(goal.saved))), React.createElement("span", {
    className: "goal-stat-txt"
  }, "Target: ", React.createElement("strong", null, fmt(goal.target))), React.createElement("span", {
    className: "goal-pct",
    style: {
      color: pctColor
    }
  }, pct, "%")), React.createElement("div", {
    className: "bar-track",
    style: {
      marginBottom: 9
    }
  }, React.createElement("div", {
    className: "bar-fill",
    style: {
      width: `${pct}%`,
      background: goal.color
    }
  })), React.createElement("div", {
    className: "goal-slider-row"
  }, React.createElement("span", {
    className: "goal-slider-lbl"
  }, "SAVED"), React.createElement("input", {
    type: "number",
    className: "goal-input",
    min: "0",
    step: "25",
    value: goal.saved,
    onChange: e => dispatch({
      type: 'UPDATE_GOAL',
      id: goal.id,
      updates: {
        saved: Math.max(0, +e.target.value || 0)
      }
    })
  }), React.createElement("span", {
    className: "goal-amt",
    style: {
      color: 'var(--success)'
    }
  }, fmt(goal.saved))), React.createElement("div", {
    className: "goal-slider-row"
  }, React.createElement("span", {
    className: "goal-slider-lbl"
  }, "TARGET"), React.createElement("input", {
    type: "number",
    className: "goal-input",
    min: "1",
    step: "50",
    value: goal.target,
    onChange: e => dispatch({
      type: 'UPDATE_GOAL',
      id: goal.id,
      updates: {
        target: Math.max(1, +e.target.value || 1)
      }
    })
  }), React.createElement("span", {
    className: "goal-amt",
    style: {
      color: 'var(--orange)'
    }
  }, fmt(goal.target))), (goal.note || needed > 0) && React.createElement("div", {
    className: "goal-note-line"
  }, goal.note, goal.note && needed > 0 ? ' — ' : '', needed > 0 && pct < 100 ? React.createElement("span", {
    style: {
      color: 'var(--danger)',
      fontStyle: 'normal'
    }
  }, "Still needed: ", fmt(needed)) : pct >= 100 ? React.createElement("span", {
    style: {
      color: 'var(--success)',
      fontStyle: 'normal'
    }
  }, "\u2713 Goal reached!") : null), React.createElement(GoalNotes, {
    goal: goal,
    dispatch: dispatch
  }));
}
function GoalModal({
  onSave,
  onClose
}) {
  const [form, setForm] = useState({
    name: '',
    target: '',
    saved: '0',
    deadline: '',
    priority: 'planned',
    note: '',
    color: COLORS[0]
  });
  const set = (k, v) => setForm(f => ({
    ...f,
    [k]: v
  }));
  const [err, setErr] = useState('');
  const handleSave = () => {
    if (!form.name.trim()) {
      setErr('Goal name is required.');
      return;
    }
    if (!form.target || +form.target <= 0) {
      setErr('Target amount must be greater than 0.');
      return;
    }
    setErr('');
    onSave({
      id: Date.now(),
      name: form.name.trim(),
      target: +form.target,
      saved: +form.saved || 0,
      deadline: form.deadline,
      priority: form.priority,
      note: form.note,
      color: form.color,
      notes: ''
    });
  };
  return React.createElement("div", {
    className: "modal-bg",
    onClick: e => e.target === e.currentTarget && onClose()
  }, React.createElement("div", {
    className: "modal-box"
  }, React.createElement("div", {
    className: "modal-title"
  }, "Add New Goal"), React.createElement("div", {
    className: "form-grp"
  }, React.createElement("label", {
    className: "form-lbl"
  }, "Goal Name"), React.createElement("input", {
    className: "form-in",
    value: form.name,
    onChange: e => set('name', e.target.value),
    placeholder: "e.g. Emergency Fund"
  })), React.createElement("div", {
    className: "form-row2"
  }, React.createElement("div", {
    className: "form-grp"
  }, React.createElement("label", {
    className: "form-lbl"
  }, "Target ($)"), React.createElement("input", {
    type: "number",
    className: "form-in",
    value: form.target,
    onChange: e => set('target', e.target.value),
    placeholder: "5000"
  })), React.createElement("div", {
    className: "form-grp"
  }, React.createElement("label", {
    className: "form-lbl"
  }, "Already Saved ($)"), React.createElement("input", {
    type: "number",
    className: "form-in",
    value: form.saved,
    onChange: e => set('saved', e.target.value),
    placeholder: "0"
  }))), React.createElement("div", {
    className: "form-row2"
  }, React.createElement("div", {
    className: "form-grp"
  }, React.createElement("label", {
    className: "form-lbl"
  }, "Deadline"), React.createElement("input", {
    type: "date",
    className: "form-in",
    value: form.deadline,
    onChange: e => set('deadline', e.target.value)
  })), React.createElement("div", {
    className: "form-grp"
  }, React.createElement("label", {
    className: "form-lbl"
  }, "Priority"), React.createElement("select", {
    className: "form-sel",
    value: form.priority,
    onChange: e => set('priority', e.target.value)
  }, ['urgent', 'soon', 'planned', 'wildcard', 'new', 'future'].map(p => React.createElement("option", {
    key: p,
    value: p
  }, p.charAt(0).toUpperCase() + p.slice(1)))))), React.createElement("div", {
    className: "form-grp"
  }, React.createElement("label", {
    className: "form-lbl"
  }, "Quick Note"), React.createElement("input", {
    className: "form-in",
    value: form.note,
    onChange: e => set('note', e.target.value),
    placeholder: "Any details\u2026"
  })), React.createElement("div", {
    className: "form-grp"
  }, React.createElement("label", {
    className: "form-lbl"
  }, "Color"), React.createElement("div", {
    className: "color-row"
  }, COLORS.map(c => React.createElement("div", {
    key: c,
    className: `swatch${c === form.color ? ' sel' : ''}`,
    style: {
      background: c
    },
    onClick: () => set('color', c)
  })))), err && React.createElement("div", {
    style: {
      fontFamily: "'JetBrains Mono',monospace",
      fontSize: 11,
      color: 'var(--danger)',
      marginBottom: 10,
      padding: '8px 12px',
      background: 'var(--danger-light)',
      borderRadius: 7
    }
  }, err), React.createElement("button", {
    className: "btn-pri",
    onClick: handleSave
  }, "Save Goal"), React.createElement("button", {
    className: "btn-sec",
    onClick: onClose
  }, "Cancel")));
}
function GoalSection({
  goals,
  dispatch
}) {
  const [showModal, setShowModal] = useState(false);
  const order = {
    urgent: 0,
    soon: 1,
    planned: 2,
    new: 3,
    wildcard: 4,
    future: 5
  };
  const sorted = [...goals].sort((a, b) => (order[a.priority] || 5) - (order[b.priority] || 5));
  return React.createElement(React.Fragment, null, React.createElement("div", {
    className: "sec-hdr",
    id: "goals"
  }, React.createElement("div", {
    className: "sec-lbl"
  }, "Goal Tracker"), React.createElement("div", {
    className: "sec-line"
  }), React.createElement("button", {
    className: "sec-btn",
    onClick: () => setShowModal(true)
  }, "+ Add Goal")), React.createElement("div", {
    className: "card"
  }, sorted.length === 0 ? React.createElement("div", {
    style: {
      textAlign: 'center',
      color: 'var(--muted)',
      padding: 24,
      fontFamily: "'JetBrains Mono',monospace",
      fontSize: 13
    }
  }, "No goals yet. Add one above.") : sorted.map(g => React.createElement(GoalItem, {
    key: g.id,
    goal: g,
    dispatch: dispatch
  }))), showModal && React.createElement(GoalModal, {
    onSave: g => {
      dispatch({
        type: 'ADD_GOAL',
        goal: g
      });
      setShowModal(false);
    },
    onClose: () => setShowModal(false)
  }));
}
function BigOnes({
  goals,
  currentYear
}) {
  if (currentYear === 2026) {
    const cruise = goals.find(g => g.name.toLowerCase().includes('cruise'));
    const camera = goals.find(g => g.name.toLowerCase().includes('camera'));
    const tuition = goals.filter(g => g.name.toLowerCase().includes('tuition'));
    const anniversary = goals.find(g => g.name.toLowerCase().includes('anniversary'));
    const schoolTotal = tuition.reduce((s, g) => s + g.target, 0);
    const BIG = [{
      img: '/cruise.jpg',
      eye: 'Jun 2026 — Royal Caribbean',
      title: 'The Cruise',
      sub: 'Family cruise Jun 7–14. Locked deadline.',
      amt: cruise ? fmt(cruise.target) : '$1,400',
      meta: 'Track via Goal Tracker above'
    }, {
      img: '/camera.jpg',
      eye: "Apr 2026 — Esther's Birthday",
      title: "Canon G7X Mark III",
      sub: "eBay deal. On track for her birthday.",
      amt: camera ? fmt(camera.target) : '$700',
      meta: 'Track via Goal Tracker above'
    }, {
      img: '/school.jpg',
      eye: 'Aug → Oct 2026 — SCSU',
      title: 'School Payments',
      sub: '3 installments. Fall semester tuition.',
      amt: schoolTotal > 0 ? fmt(schoolTotal) : '$3,000',
      meta: '3 separate goals in tracker'
    }, {
      img: '/anniversary.jpg',
      eye: '2026 — Esther',
      title: 'Anniversary Trip',
      sub: 'Tropical getaway. Making it unforgettable.',
      amt: anniversary ? fmt(anniversary.target) : '$2,500',
      meta: 'Track via Goal Tracker above'
    }];
    return React.createElement(React.Fragment, null, React.createElement("div", {
      className: "sec-hdr"
    }, React.createElement("div", {
      className: "sec-lbl"
    }, "The Big Ones"), React.createElement("div", {
      className: "sec-line"
    })), React.createElement("div", {
      className: "grid-2"
    }, BIG.map(c => React.createElement("div", {
      className: "photo-card",
      key: c.title,
      style: { backgroundImage: `url('${c.img}')`, backgroundSize: 'cover', backgroundPosition: 'center' }
    }, React.createElement("div", {
      className: "photo-grad"
    }), React.createElement("div", {
      className: "photo-content"
    }, React.createElement("div", {
      className: "photo-eye"
    }, c.eye), React.createElement("div", {
      className: "photo-title"
    }, c.title), React.createElement("div", {
      className: "photo-sub"
    }, c.sub), React.createElement("div", {
      className: "photo-amt"
    }, c.amt), React.createElement("div", {
      className: "photo-meta"
    }, c.meta))))));
  }
  if (currentYear === 2027) {
    const hawaii = goals.find(g => g.name.toLowerCase().includes('hawaii'));
    return React.createElement(React.Fragment, null, React.createElement("div", {
      className: "sec-hdr"
    }, React.createElement("div", {
      className: "sec-lbl"
    }, "The Big Ones"), React.createElement("div", {
      className: "sec-line"
    })), React.createElement("div", {
      className: "grid-2"
    }, React.createElement("div", {
      className: "photo-card",
      style: { backgroundImage: "url(/anniversary.jpg)", backgroundSize: "cover", backgroundPosition: "center" }
    }, React.createElement("div", {
      className: "photo-grad"
    }), React.createElement("div", {
      className: "photo-content"
    }, React.createElement("div", {
      className: "photo-eye"
    }, "Oct 2027 \u2014 The Proposal"), React.createElement("div", {
      className: "photo-title"
    }, "Hawaii Trip"), React.createElement("div", {
      className: "photo-sub"
    }, "BnB, car rental, your flight. Esther covers her ticket."), React.createElement("div", {
      className: "photo-amt"
    }, hawaii ? fmt(hawaii.target) : '$3,500'), React.createElement("div", {
      className: "photo-meta"
    }, "Adjust via Goal Tracker above"))), React.createElement("div", {
      className: "photo-card",
      style: { backgroundImage: "url(/ring.jpg)", backgroundSize: "cover", backgroundPosition: "center" }
    }, React.createElement("div", {
      className: "photo-grad"
    }), React.createElement("div", {
      className: "photo-content"
    }, React.createElement("div", {
      className: "photo-eye"
    }, "Ring Fund \u2014 Lab Grown Oval"), React.createElement("div", {
      className: "photo-title"
    }, "Esther's Ring"), React.createElement("div", {
      className: "photo-sub"
    }, "Lab Grown. G-H VS2. Propose in Hawaii. Built to last forever."), React.createElement("div", {
      className: "photo-amt"
    }, "$5,000"), React.createElement("div", {
      className: "photo-meta"
    }, "Adjust via Ring Fund section below")))));
  }
  return null;
}
function RingFund({
  ringTarget,
  ringSaved,
  dispatch
}) {
  const pct = Math.min(100, ringTarget > 0 ? Math.round(ringSaved / ringTarget * 100) : 0);
  const needed = Math.max(0, ringTarget - ringSaved);
  const canvasRef = useRef(null);
  const chartRef = useRef(null);
  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    if (chartRef.current) chartRef.current.destroy();
    chartRef.current = new Chart(ctx, {
      type: 'doughnut',
      data: {
        datasets: [{
          data: [ringSaved, Math.max(0, needed)],
          backgroundColor: ['#2563EB', '#E2EAF6'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: false,
        cutout: '72%',
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            enabled: false
          }
        },
        animation: {
          duration: 500
        }
      }
    });
    return () => chartRef.current?.destroy();
  }, [ringSaved, ringTarget]);
  return React.createElement(React.Fragment, null, React.createElement("div", {
    className: "sec-hdr",
    id: "ring"
  }, React.createElement("div", {
    className: "sec-lbl"
  }, "Ring Fund"), React.createElement("div", {
    className: "sec-line"
  })), React.createElement("div", {
    className: "ring-card"
  }, React.createElement("div", {
    className: "card-eye"
  }, "Engagement Fund \u2014 Lab Grown Diamond"), React.createElement("div", {
    className: "card-title"
  }, "Ring Savings Progress"), React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '140px 1fr',
      gap: 28,
      alignItems: 'center'
    }
  }, React.createElement("div", null, React.createElement("div", {
    className: "ring-wrap"
  }, React.createElement("canvas", {
    ref: canvasRef,
    width: "120",
    height: "120"
  }), React.createElement("div", {
    className: "ring-center"
  }, React.createElement("div", {
    className: "ring-pct"
  }, pct, "%"), React.createElement("div", {
    className: "ring-sub"
  }, "SAVED")))), React.createElement("div", null, React.createElement("div", {
    className: "mini-grid",
    style: {
      marginBottom: 16
    }
  }, React.createElement("div", {
    className: "mini-stat"
  }, React.createElement("div", {
    className: "mini-lbl"
  }, "Saved So Far"), React.createElement("div", {
    className: "mini-val",
    style: {
      color: 'var(--success)'
    }
  }, fmt(ringSaved))), React.createElement("div", {
    className: "mini-stat"
  }, React.createElement("div", {
    className: "mini-lbl"
  }, "Target"), React.createElement("div", {
    className: "mini-val",
    style: {
      color: 'var(--orange)'
    }
  }, fmt(ringTarget))), React.createElement("div", {
    className: "mini-stat"
  }, React.createElement("div", {
    className: "mini-lbl"
  }, "Still Needed"), React.createElement("div", {
    className: "mini-val",
    style: {
      color: 'var(--danger)'
    }
  }, fmt(needed))), React.createElement("div", {
    className: "mini-stat"
  }, React.createElement("div", {
    className: "mini-lbl"
  }, "Deadline"), React.createElement("div", {
    className: "mini-val",
    style: {
      color: 'var(--brown)',
      fontSize: 14
    }
  }, "Oct 2026"))), React.createElement("div", {
    className: "goal-slider-row"
  }, React.createElement("span", {
    className: "goal-slider-lbl"
  }, "Target"), React.createElement("input", {
    type: "number",
    className: "ctrl-input",
    style: {
      flex: 1,
      width: 'auto'
    },
    min: "500",
    step: "250",
    value: ringTarget,
    onChange: e => dispatch({
      type: 'SET_RING_TARGET',
      val: Math.max(500, +e.target.value || 500)
    })
  })), React.createElement("div", {
    className: "goal-slider-row",
    style: {
      marginTop: 9
    }
  }, React.createElement("span", {
    className: "goal-slider-lbl"
  }, "Saved"), React.createElement("input", {
    type: "number",
    className: "ctrl-input",
    style: {
      flex: 1,
      width: 'auto'
    },
    min: "0",
    step: "50",
    value: ringSaved,
    onChange: e => dispatch({
      type: 'SET_RING_SAVED',
      val: Math.max(0, +e.target.value || 0)
    })
  })), React.createElement("div", {
    className: "verdict",
    style: {
      marginTop: 14,
      borderColor: 'var(--orange)'
    }
  }, React.createElement("div", {
    className: "verdict-title"
  }, "Smart Strategy"), React.createElement("div", {
    className: "verdict-text"
  }, "Propose in Hawaii with a 3ct this year. Upgrade to 4\u20134.5ct for the anniversary. Best of both worlds \u2014 the moment AND the ring."))))));
}
function BillsSection({
  bills,
  dispatch
}) {
  const monthly = bills.filter(b => b.active).reduce((s, b) => s + b.amount, 0);
  return React.createElement(React.Fragment, null, React.createElement("div", {
    className: "sec-hdr"
  }, React.createElement("div", {
    className: "sec-lbl"
  }, "Monthly Bills"), React.createElement("div", {
    className: "sec-line"
  })), React.createElement("div", {
    className: "card"
  }, React.createElement("div", {
    className: "card-eye"
  }, "Fixed Recurring"), React.createElement("div", {
    className: "card-title"
  }, "Monthly Bills"), bills.map(b => React.createElement("div", {
    key: b.id,
    className: `bill-row${b.active ? '' : ' off'}`
  }, React.createElement("button", {
    className: `bill-dot${b.active ? ' on' : ''}`,
    onClick: () => dispatch({
      type: 'TOGGLE_BILL',
      id: b.id
    })
  }), React.createElement("span", {
    className: "bill-name"
  }, b.name), React.createElement("span", {
    className: "bill-amt"
  }, "$", b.amount.toFixed(2)), React.createElement("button", {
    className: "icon-btn del",
    onClick: () => {
      if (confirm('Remove this bill?')) dispatch({
        type: 'DELETE_BILL',
        id: b.id
      });
    },
    style: {
      marginLeft: 4
    }
  }, "\u2715"))), React.createElement("div", {
    style: {
      marginTop: 14,
      paddingTop: 12,
      borderTop: '1px solid var(--border)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, React.createElement("span", {
    style: {
      fontFamily: "'JetBrains Mono',monospace",
      fontSize: 13,
      color: 'var(--text2)',
      fontWeight: 600
    }
  }, "Total / Month"), React.createElement("span", {
    style: {
      fontFamily: "'Times New Roman',Times,serif",
      fontSize: 24,
      fontWeight: 700,
      color: 'var(--danger)'
    }
  }, "$", monthly.toFixed(2)))));
}
function BalanceChart({
  totals,
  currentYear
}) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);
  const payMonths = PAY_SCHEDULE[currentYear] || PAY_SCHEDULE[2026];
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (chartRef.current) {
      chartRef.current.destroy();
      chartRef.current = null;
    }
    let bal = totals.sb;
    const labels = [],
      balances = [];
    payMonths.forEach(m => {
      bal += m.pays * totals.wp - totals.billsMonthly - totals.lc;
      labels.push(m.m);
      balances.push(Math.round(bal));
    });
    chartRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'Running Balance',
          data: balances,
          borderColor: '#2563EB',
          backgroundColor: 'rgba(37,99,235,.07)',
          borderWidth: 2.5,
          fill: true,
          tension: .4,
          pointBackgroundColor: balances.map(b => b < 0 ? '#DC2626' : b < 1000 ? '#D97706' : '#059669'),
          pointRadius: 5,
          pointHoverRadius: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false
        },
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            backgroundColor: '#FDFAF3',
            borderColor: '#E2D8C0',
            borderWidth: 1,
            titleColor: '#1A2540',
            bodyColor: '#6278A0',
            callbacks: {
              label: c => ` Balance: $${c.raw.toLocaleString()}`
            }
          }
        },
        scales: {
          x: {
            ticks: {
              color: '#6278A0',
              font: {
                family: 'JetBrains Mono',
                size: 11
              }
            },
            grid: {
              color: 'rgba(37,99,235,.05)'
            }
          },
          y: {
            ticks: {
              color: '#6278A0',
              font: {
                family: 'JetBrains Mono',
                size: 11
              },
              callback: v => '$' + v.toLocaleString()
            },
            grid: {
              color: 'rgba(37,99,235,.05)'
            }
          }
        }
      }
    });
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [totals.wp, totals.sb, totals.lc, totals.billsMonthly, currentYear]);
  return React.createElement(React.Fragment, null, React.createElement("div", {
    className: "sec-hdr"
  }, React.createElement("div", {
    className: "sec-lbl"
  }, "Balance Projection"), React.createElement("div", {
    className: "sec-line"
  })), React.createElement("div", {
    className: "card"
  }, React.createElement("div", {
    className: "card-eye"
  }, "Running Balance \u2014 Month by Month"), React.createElement("div", {
    className: "card-title"
  }, currentYear === 2026 ? 'Apr → Dec 2026' : `Full Year ${currentYear}`), React.createElement("div", {
    className: "chart-wrap"
  }, React.createElement("canvas", {
    ref: canvasRef
  }))));
}
function FeasibilitySection({
  goals,
  totals
}) {
  const moIncome = totals.wp * 4.33;
  const today = new Date();
  return React.createElement(React.Fragment, null, React.createElement("div", {
    className: "sec-hdr"
  }, React.createElement("div", {
    className: "sec-lbl"
  }, "Feasibility Analysis"), React.createElement("div", {
    className: "sec-line"
  })), React.createElement("div", {
    className: "grid-2"
  }, React.createElement("div", {
    className: "card"
  }, React.createElement("div", {
    className: "card-eye"
  }, "Reality Check"), React.createElement("div", {
    className: "card-title"
  }, "Goal Feasibility Score"), goals.map(g => {
    let months = 6;
    if (g.deadline) {
      const dd = new Date(g.deadline);
      months = Math.max(1, Math.ceil((dd - today) / (86400000 * 30)));
    }
    const needed = Math.max(0, g.target - g.saved);
    const moNeeded = needed / months;
    const pct = Math.min(100, Math.max(0, Math.round(100 - moNeeded / moIncome * 100)));
    const color = pct >= 75 ? 'var(--success)' : pct >= 40 ? 'var(--warn)' : 'var(--danger)';
    return React.createElement("div", {
      className: "feas-row",
      key: g.id
    }, React.createElement("div", {
      className: "feas-lbl"
    }, g.name.length > 26 ? g.name.slice(0, 26) + '…' : g.name), React.createElement("div", {
      className: "feas-track"
    }, React.createElement("div", {
      className: "feas-fill",
      style: {
        width: `${pct}%`,
        background: color
      }
    })), React.createElement("div", {
      className: "feas-pct",
      style: {
        color
      }
    }, pct, "%"));
  })), React.createElement("div", {
    className: "card"
  }, React.createElement("div", {
    className: "card-eye"
  }, "Of Total Projected Income"), React.createElement("div", {
    className: "card-title"
  }, "Spending Breakdown"), React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 12,
      marginTop: 16
    }
  }, [{
    label: 'To Goals',
    val: totals.goalSpend,
    color: 'var(--orange)'
  }, {
    label: 'To Bills',
    val: totals.totalBills,
    color: 'var(--brown)'
  }, {
    label: 'To Living',
    val: totals.totalLiving,
    color: 'var(--warn)'
  }, {
    label: 'Buffer',
    val: Math.max(0, totals.netRemaining),
    color: 'var(--success)'
  }, {
    label: 'Bills/Mo',
    val: totals.billsMonthly,
    color: 'var(--brown)',
    raw: true
  }, {
    label: 'Pay/Wk',
    val: totals.wp,
    color: 'var(--orange)',
    raw: true
  }].map(item => {
    const pct = !item.raw ? Math.min(100, Math.round(item.val / totals.totalIncome * 100)) : null;
    return React.createElement("div", {
      className: "alloc-item",
      key: item.label
    }, React.createElement("div", {
      className: "alloc-pct",
      style: {
        color: item.color,
        fontSize: pct === null ? 17 : 24
      }
    }, pct !== null ? `${pct}%` : fmt(item.val)), React.createElement("div", {
      className: "alloc-lbl"
    }, item.label), pct !== null && React.createElement(React.Fragment, null, React.createElement("div", {
      className: "alloc-bar"
    }, React.createElement("div", {
      className: "alloc-bar-fill",
      style: {
        width: `${pct}%`,
        background: item.color
      }
    })), React.createElement("div", {
      className: "alloc-sub"
    }, fmt(item.val))));
  })))));
}
function CareerSection() {
  return React.createElement(React.Fragment, null, React.createElement("div", {
    className: "sec-hdr",
    id: "career"
  }, React.createElement("div", {
    className: "sec-lbl"
  }, "Career Trajectory"), React.createElement("div", {
    className: "sec-line"
  })), React.createElement("div", {
    className: "grid-2"
  }, React.createElement("div", {
    className: "card"
  }, React.createElement("div", {
    className: "card-eye"
  }, "Certification ROI"), React.createElement("div", {
    className: "card-title"
  }, "Income Growth Path"), [{
    label: 'Citizens Bank — Current',
    val: '~$50K / yr',
    color: 'var(--warn)'
  }, {
    label: 'Entry IT — Post Network+',
    val: '$75–85K / yr',
    color: 'var(--orange)'
  }, {
    label: 'Mid Level — CCNA + 2yr Exp',
    val: '$95–110K / yr',
    color: 'var(--brown)'
  }, {
    label: 'Senior Network Engineer',
    val: '$121–139K / yr',
    color: 'var(--success)'
  }, {
    label: '+ Esther — RN to CRNA Path',
    val: '+$93K → +$200K+',
    color: 'var(--orange2)'
  }].map(row => React.createElement("div", {
    className: "career-row",
    key: row.label
  }, React.createElement("span", {
    className: "career-lbl"
  }, row.label), React.createElement("span", {
    className: "career-val",
    style: {
      color: row.color
    }
  }, row.val))), React.createElement("div", {
    className: "verdict",
    style: {
      marginTop: 16
    }
  }, React.createElement("div", {
    className: "verdict-title"
  }, "Combined Ceiling \u2014 2032 to 2035"), React.createElement("div", {
    className: "verdict-text"
  }, "Tracking toward $300K\u2013$340K household income. The Lexus, the home, the ring upgrade \u2014 all trivial at that point. Stay the course."))), React.createElement("div", {
    className: "card"
  }, React.createElement("div", {
    className: "card-eye"
  }, "Investment Breakdown"), React.createElement("div", {
    className: "card-title"
  }, "Certification Costs"), [{
    label: 'CompTIA Network+',
    val: '~$370'
  }, {
    label: 'Cisco CCNA',
    val: '~$330'
  }, {
    label: 'Study Materials',
    val: '~$100'
  }].map(row => React.createElement("div", {
    className: "career-row",
    key: row.label
  }, React.createElement("span", {
    className: "career-lbl"
  }, row.label), React.createElement("span", {
    className: "career-val",
    style: {
      color: 'var(--orange)'
    }
  }, row.val))), React.createElement("div", {
    className: "career-row",
    style: {
      borderTop: '2px solid var(--border)',
      marginTop: 4,
      paddingTop: 10,
      border: 'none'
    }
  }, React.createElement("span", {
    className: "career-lbl",
    style: {
      fontWeight: 700,
      color: 'var(--text)'
    }
  }, "Total Investment"), React.createElement("span", {
    className: "career-val",
    style: {
      color: 'var(--success)',
      fontSize: 20
    }
  }, "$800")), React.createElement("div", {
    className: "verdict good",
    style: {
      marginTop: 14
    }
  }, React.createElement("div", {
    className: "verdict-title"
  }, "Best Money You Can Spend in 2026"), React.createElement("div", {
    className: "verdict-text"
  }, "$800 that unlocks a $25K\u2013$35K raise. Certs before car. Always.")))), React.createElement("div", {
    className: "grid-2",
    style: {
      marginTop: 18
    }
  }, React.createElement("div", {
    className: "photo-card",
    style: {
      minHeight: 220,
      backgroundImage: "url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80')", backgroundSize: "cover", backgroundPosition: "center"
    }
  }, React.createElement("div", {
    className: "photo-grad"
  }), React.createElement("div", {
    className: "photo-content"
  }, React.createElement("div", {
    className: "photo-eye"
  }, "The Path"), React.createElement("div", {
    className: "photo-title"
  }, "Network Engineer"), React.createElement("div", {
    className: "photo-sub"
  }, "Network+ this summer. CCNA by fall. Entry IT by 2027. Senior Eng by 2030."), React.createElement("div", {
    className: "photo-amt",
    style: {
      fontSize: 22
    }
  }, "$800 investment"), React.createElement("div", {
    className: "photo-meta"
  }, "Unlocks $25K\u2013$35K annual raise"))), React.createElement("div", {
    className: "photo-card",
    style: {
      minHeight: 220,
      backgroundImage: "url('https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80')", backgroundSize: "cover", backgroundPosition: "center"
    }
  }, React.createElement("div", {
    className: "photo-grad"
  }), React.createElement("div", {
    className: "photo-content"
  }, React.createElement("div", {
    className: "photo-eye"
  }, "Late 2027"), React.createElement("div", {
    className: "photo-title"
  }, "Lexus GS350 AWD"), React.createElement("div", {
    className: "photo-sub"
  }, "2014\u201318 model. Deferred intentionally. Career first, car second."), React.createElement("div", {
    className: "photo-amt",
    style: {
      fontSize: 22
    }
  }, "$14K\u2013$22K"), React.createElement("div", {
    className: "photo-meta"
  }, "Goal #10 in the tracker above")))));
}
function BuyListSection({
  state,
  dispatch
}) {
  const notes = state.buyNotes || '';
  const [saved, setSaved] = useState(false);
  const timerRef = React.useRef(null);
  const handleChange = val => {
    dispatch({ type: 'SET_BUY_NOTES', val });
    setSaved(false);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setSaved(true), 800);
  };
  return React.createElement(React.Fragment, null,
    React.createElement("div", { className: "sec-hdr", id: "buylist" },
      React.createElement("div", { className: "sec-lbl" }, "Buy List"),
      React.createElement("div", { className: "sec-line" }),
      React.createElement("span", { style: { fontFamily: "'JetBrains Mono',monospace", fontSize: 9, color: 'var(--muted)', whiteSpace: 'nowrap' } }, "NOTES ONLY \xB7 NO FINANCIAL IMPACT")
    ),
    React.createElement("div", { className: "card" },
      React.createElement("div", { className: "card-eye" }, "Wishlist & Things to Get"),
      React.createElement("div", { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 } },
        React.createElement("div", { className: "card-title", style: { marginBottom: 0 } }, "Buy List"),
        saved && React.createElement("span", { style: { fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: 'var(--success)' } }, "Saved")
      ),
      React.createElement("textarea", {
        style: {
          width: '100%',
          minHeight: 280,
          padding: '16px 18px',
          background: 'var(--bg2)',
          border: '1.5px solid var(--border)',
          borderRadius: 10,
          fontFamily: "'Times New Roman',Times,serif",
          fontSize: 15,
          lineHeight: 1.75,
          color: 'var(--text)',
          resize: 'vertical',
          outline: 'none',
          transition: 'border-color .2s, box-shadow .2s',
          boxSizing: 'border-box'
        },
        placeholder: 'Jot down anything to buy, wish list items, things to grab...\n\nExamples:\n- New gym shoes\n- Protein powder\n- HDMI cable',
        value: notes,
        onChange: e => handleChange(e.target.value),
        onFocus: e => { e.target.style.borderColor = 'var(--orange)'; e.target.style.boxShadow = '0 0 0 3px var(--orange-light)'; },
        onBlur: e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none'; }
      }),
      React.createElement("div", { style: { marginTop: 8, fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: 'var(--dim)', textAlign: 'right' } },
        notes.length, " chars \u00b7 auto-saves as you type"
      )
    )
  );
}
function CalendarSection({
  state,
  dispatch
}) {
  const Y = state.currentYear;
  const bills = state.years[Y].bills;
  const [viewDate, setViewDate] = useState(() => new Date());
  const [showModal, setShowModal] = useState(false);
  const [newSub, setNewSub] = useState({
    name: '',
    amount: '',
    dueDay: ''
  });
  const paydayDOW = state.paydayDayOfWeek ?? 5;
  const today = new Date();
  const vm = viewDate.getMonth();
  const vy = viewDate.getFullYear();
  const firstDOW = new Date(vy, vm, 1).getDay();
  const daysInMonth = new Date(vy, vm + 1, 0).getDate();
  const activeBills = bills.filter(b => b.active && b.dueDay);
  const isToday = d => d === today.getDate() && vm === today.getMonth() && vy === today.getFullYear();
  const isPayday = d => new Date(vy, vm, d).getDay() === paydayDOW;
  const billsOnDay = d => activeBills.filter(b => b.dueDay === d);
  const cells = [];
  for (let i = 0; i < firstDOW; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  let nextPayDays = 0;
  for (let i = 1; i <= 7; i++) {
    const t = new Date();
    t.setDate(t.getDate() + i);
    if (t.getDay() === paydayDOW) {
      nextPayDays = i;
      break;
    }
  }
  const totalSubsAmt = bills.filter(b => b.active).reduce((s, b) => s + b.amount, 0);
  const addSub = () => {
    if (!newSub.name.trim() || !newSub.amount) return;
    dispatch({
      type: 'ADD_BILL',
      bill: {
        id: Date.now(),
        name: newSub.name.trim(),
        amount: +newSub.amount,
        active: true,
        dueDay: newSub.dueDay ? +newSub.dueDay : null
      }
    });
    setNewSub({
      name: '',
      amount: '',
      dueDay: ''
    });
    setShowModal(false);
  };
  const DOW_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return React.createElement(React.Fragment, null, React.createElement("div", {
    className: "sec-hdr",
    id: "calendar"
  }, React.createElement("div", {
    className: "sec-lbl"
  }, "Financial Calendar"), React.createElement("div", {
    className: "sec-line"
  }), React.createElement("button", {
    className: "sec-btn",
    onClick: () => setShowModal(true)
  }, "+ Add Subscription")), React.createElement("div", {
    className: "grid-3",
    style: {
      marginBottom: 18
    }
  }, React.createElement("div", {
    className: "card",
    style: {
      padding: '18px 22px'
    }
  }, React.createElement("div", {
    className: "card-eye"
  }, "Next Payday"), React.createElement("div", {
    className: "big-num",
    style: {
      color: 'var(--success)',
      fontSize: 36
    }
  }, nextPayDays === 0 ? 'Today' : `${nextPayDays}d`), React.createElement("div", {
    className: "num-sub"
  }, nextPayDays === 0 ? 'Payday is today' : `${nextPayDays} day${nextPayDays === 1 ? '' : 's'} until payday`)), React.createElement("div", {
    className: "card",
    style: {
      padding: '18px 22px'
    }
  }, React.createElement("div", {
    className: "card-eye"
  }, "Active Subscriptions"), React.createElement("div", {
    className: "big-num",
    style: {
      color: 'var(--orange)',
      fontSize: 36
    }
  }, bills.filter(b => b.active).length), React.createElement("div", {
    className: "num-sub"
  }, fmt(totalSubsAmt), " per month")), React.createElement("div", {
    className: "card",
    style: {
      padding: '18px 22px'
    }
  }, React.createElement("div", {
    className: "card-eye"
  }, "Bills Mapped to Calendar"), React.createElement("div", {
    className: "big-num",
    style: {
      color: 'var(--brown)',
      fontSize: 36
    }
  }, activeBills.length), React.createElement("div", {
    className: "num-sub"
  }, "of ", bills.length, " total subscriptions"))), React.createElement("div", {
    className: "card"
  }, React.createElement("div", {
    className: "cal-nav"
  }, React.createElement("button", {
    className: "icon-btn",
    style: {
      width: 34,
      height: 34
    },
    onClick: () => setViewDate(new Date(vy, vm - 1, 1))
  }, React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 12 12",
    fill: "none"
  }, React.createElement("path", {
    d: "M8 2L4 6l4 4",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), React.createElement("div", {
    className: "cal-month-title"
  }, MONTHS[vm], " ", vy), React.createElement("button", {
    className: "icon-btn",
    style: {
      width: 34,
      height: 34
    },
    onClick: () => setViewDate(new Date(vy, vm + 1, 1))
  }, React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 12 12",
    fill: "none"
  }, React.createElement("path", {
    d: "M4 2l4 4-4 4",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })))), React.createElement("div", {
    style: {
      marginBottom: 14
    }
  }, React.createElement("div", {
    style: {
      fontFamily: "'JetBrains Mono',monospace",
      fontSize: 9,
      letterSpacing: 2,
      color: 'var(--muted)',
      textTransform: 'uppercase',
      marginBottom: 7
    }
  }, "Payday Day of Week"), React.createElement("div", {
    className: "payday-sel"
  }, DOW_LABELS.map((lbl, i) => React.createElement("button", {
    key: i,
    className: `tog${paydayDOW === i ? ' active' : ''}`,
    style: {
      padding: '4px 10px',
      fontSize: 10
    },
    onClick: () => dispatch({
      type: 'SET_PAYDAY_DOW',
      val: i
    })
  }, lbl)))), React.createElement("div", {
    className: "cal-legend"
  }, React.createElement("div", {
    className: "cal-legend-item"
  }, React.createElement("div", {
    className: "cal-legend-dot",
    style: {
      background: 'var(--success)'
    }
  }), React.createElement("span", null, "Payday")), React.createElement("div", {
    className: "cal-legend-item"
  }, React.createElement("div", {
    className: "cal-legend-dot",
    style: {
      background: 'var(--danger)'
    }
  }), React.createElement("span", null, "Bill Due")), React.createElement("div", {
    className: "cal-legend-item"
  }, React.createElement("div", {
    className: "cal-legend-dot",
    style: {
      background: 'var(--orange)'
    }
  }), React.createElement("span", null, "Today"))), React.createElement("div", {
    className: "cal-grid"
  }, DOW_LABELS.map(d => React.createElement("div", {
    className: "cal-day-hdr",
    key: d
  }, d)), cells.map((day, i) => {
    if (!day) return React.createElement("div", {
      key: `e${i}`,
      className: "cal-empty"
    });
    const dayBills = billsOnDay(day);
    const pay = isPayday(day);
    const tod = isToday(day);
    let cls = 'cal-cell';
    if (tod) cls += ' is-today';else if (pay) cls += ' is-payday';
    if (dayBills.length > 0) cls += ' has-bill';
    return React.createElement("div", {
      key: day,
      className: cls
    }, React.createElement("div", {
      className: "cal-day-num"
    }, day), React.createElement("div", {
      className: "cal-badges"
    }, pay && React.createElement("div", {
      className: "cal-badge cal-badge-pay"
    }, "PAY"), dayBills.slice(0, 2).map(b => React.createElement("div", {
      key: b.id,
      className: "cal-badge cal-badge-sub",
      title: `${b.name} — ${fmt(b.amount)}/mo`
    }, b.name.length > 9 ? b.name.slice(0, 9) + '…' : b.name)), dayBills.length > 2 && React.createElement("div", {
      className: "cal-badge",
      style: {
        color: 'var(--muted)'
      }
    }, "+", dayBills.length - 2, " more")));
  })), React.createElement("div", {
    className: "cal-sub-list"
  }, React.createElement("div", {
    className: "sec-hdr",
    style: {
      margin: '0 0 12px'
    }
  }, React.createElement("div", {
    className: "sec-lbl"
  }, "Subscriptions \u2014 Set Due Dates"), React.createElement("div", {
    className: "sec-line"
  })), bills.map(b => React.createElement("div", {
    key: b.id,
    className: `cal-sub-row${b.active ? '' : ' inactive'}`
  }, React.createElement("button", {
    className: `bill-dot${b.active ? ' on' : ''}`,
    onClick: () => dispatch({
      type: 'TOGGLE_BILL',
      id: b.id
    })
  }), React.createElement("span", {
    className: "bill-name",
    style: {
      flex: 1
    }
  }, b.name), React.createElement("span", {
    style: {
      fontFamily: "'JetBrains Mono',monospace",
      fontSize: 10,
      color: 'var(--muted)',
      marginRight: 4,
      whiteSpace: 'nowrap'
    }
  }, "Due:"), React.createElement("input", {
    type: "number",
    className: "cal-day-input",
    min: "1",
    max: "31",
    value: b.dueDay || '',
    placeholder: "--",
    onChange: e => {
      const v = parseInt(e.target.value);
      dispatch({
        type: 'UPDATE_BILL_DUEDAY',
        id: b.id,
        dueDay: v >= 1 && v <= 31 ? v : null
      });
    }
  }), React.createElement("span", {
    style: {
      fontFamily: "'JetBrains Mono',monospace",
      fontSize: 10,
      color: 'var(--muted)',
      marginLeft: 4,
      minWidth: 22
    }
  }, b.dueDay ? `${getDaySuffix(b.dueDay)}` : ''), React.createElement("span", {
    className: "bill-amt",
    style: {
      minWidth: 72,
      textAlign: 'right'
    }
  }, fmt(b.amount), "/mo"), React.createElement("button", {
    className: "icon-btn del",
    onClick: () => dispatch({
      type: 'DELETE_BILL',
      id: b.id
    })
  }, React.createElement("svg", {
    width: "11",
    height: "11",
    viewBox: "0 0 12 12",
    fill: "none"
  }, React.createElement("path", {
    d: "M1 1l10 10M11 1L1 11",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round"
  }))))), React.createElement("button", {
    className: "add-btn",
    onClick: () => setShowModal(true)
  }, "+ Add New Subscription"))), showModal && React.createElement("div", {
    className: "modal-bg",
    onClick: e => e.target === e.currentTarget && setShowModal(false)
  }, React.createElement("div", {
    className: "modal-box"
  }, React.createElement("div", {
    className: "modal-title"
  }, "Add Subscription"), React.createElement("div", {
    className: "form-grp"
  }, React.createElement("label", {
    className: "form-lbl"
  }, "Subscription / Bill Name"), React.createElement("input", {
    className: "form-in",
    placeholder: "e.g. Netflix, Gym, Insurance",
    value: newSub.name,
    autoFocus: true,
    onChange: e => setNewSub(s => ({
      ...s,
      name: e.target.value
    }))
  })), React.createElement("div", {
    className: "form-row2"
  }, React.createElement("div", {
    className: "form-grp"
  }, React.createElement("label", {
    className: "form-lbl"
  }, "Monthly Amount ($)"), React.createElement("input", {
    type: "number",
    className: "form-in",
    placeholder: "0.00",
    min: "0",
    step: "0.01",
    value: newSub.amount,
    onChange: e => setNewSub(s => ({
      ...s,
      amount: e.target.value
    }))
  })), React.createElement("div", {
    className: "form-grp"
  }, React.createElement("label", {
    className: "form-lbl"
  }, "Due Day of Month"), React.createElement("input", {
    type: "number",
    className: "form-in",
    placeholder: "e.g. 15",
    min: "1",
    max: "31",
    value: newSub.dueDay,
    onChange: e => setNewSub(s => ({
      ...s,
      dueDay: e.target.value
    }))
  }))), React.createElement("button", {
    className: "btn-pri",
    onClick: addSub
  }, "Add Subscription"), React.createElement("button", {
    className: "btn-sec",
    onClick: () => setShowModal(false)
  }, "Cancel"))));
}
function CreditScoreChart({
  scores
}) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);
  useEffect(() => {
    if (!canvasRef.current || scores.length < 2) return;
    const ctx = canvasRef.current.getContext('2d');
    if (chartRef.current) {
      chartRef.current.destroy();
      chartRef.current = null;
    }
    const sorted = [...scores].sort((a, b) => a.month.localeCompare(b.month));
    const labels = sorted.map(s => {
      const [y, m] = s.month.split('-');
      return `${MSHORT[+m - 1]} ${y}`;
    });
    const data = sorted.map(s => s.score);
    chartRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'Credit Score',
          data,
          borderColor: '#BF521A',
          backgroundColor: 'rgba(191,82,26,.07)',
          borderWidth: 2.5,
          fill: true,
          tension: .4,
          pointBackgroundColor: data.map(s => scoreColor(s)),
          pointRadius: 6,
          pointHoverRadius: 9
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            backgroundColor: '#FDFAF3',
            borderColor: '#E2D8C0',
            borderWidth: 1,
            titleColor: '#1A2540',
            bodyColor: '#6278A0',
            callbacks: {
              label: c => ` Score: ${c.raw} — ${scoreBand(c.raw)}`
            }
          }
        },
        scales: {
          x: {
            ticks: {
              color: '#6278A0',
              font: {
                family: 'JetBrains Mono',
                size: 11
              }
            },
            grid: {
              color: 'rgba(37,99,235,.05)'
            }
          },
          y: {
            min: 300,
            max: 850,
            ticks: {
              color: '#6278A0',
              font: {
                family: 'JetBrains Mono',
                size: 11
              },
              stepSize: 50,
              callback: v => String(v)
            },
            grid: {
              color: 'rgba(37,99,235,.05)'
            }
          }
        }
      }
    });
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [scores.length, scores.map(s => s.month + s.score).join(',')]);
  return React.createElement("div", {
    className: "chart-wrap"
  }, React.createElement("canvas", {
    ref: canvasRef
  }));
}
function CreditScoreSection({
  state,
  dispatch
}) {
  const scores = state.creditScores || [];
  const sorted = [...scores].sort((a, b) => b.month.localeCompare(a.month));
  const current = sorted[0];
  const currentScore = current?.score ?? null;
  const now = new Date();
  const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const [formMonth, setFormMonth] = useState(thisMonth);
  const [formScore, setFormScore] = useState('');
  const [formNote, setFormNote] = useState('');
  const logScore = () => {
    const s = +formScore;
    if (!formScore || s < 300 || s > 850) return;
    dispatch({
      type: 'ADD_CREDIT_SCORE',
      entry: {
        id: Date.now(),
        month: formMonth,
        score: s,
        note: formNote.trim()
      }
    });
    setFormScore('');
    setFormNote('');
  };
  return React.createElement(React.Fragment, null, React.createElement("div", {
    className: "sec-hdr",
    id: "credit"
  }, React.createElement("div", {
    className: "sec-lbl"
  }, "Credit Score Tracker"), React.createElement("div", {
    className: "sec-line"
  })), React.createElement("div", {
    className: "grid-2"
  }, React.createElement("div", {
    className: "card"
  }, React.createElement("div", {
    className: "card-eye"
  }, "Current Standing"), React.createElement("div", {
    className: "card-title"
  }, "Credit Score"), currentScore !== null ? React.createElement("div", {
    className: "cs-display"
  }, React.createElement("div", {
    className: "cs-num",
    style: {
      color: scoreColor(currentScore)
    }
  }, currentScore), React.createElement("div", {
    className: "cs-band-label",
    style: {
      color: scoreColor(currentScore)
    }
  }, scoreBand(currentScore)), React.createElement("div", {
    className: "cs-bar-wrap"
  }, React.createElement("div", {
    className: "cs-bar-gradient"
  }), React.createElement("div", {
    className: "cs-marker",
    style: {
      left: `${scorePct(currentScore)}%`
    }
  }), React.createElement("div", {
    className: "cs-bar-labels"
  }, React.createElement("span", null, "300"), React.createElement("span", null, "580"), React.createElement("span", null, "670"), React.createElement("span", null, "740"), React.createElement("span", null, "800"), React.createElement("span", null, "850"))), React.createElement("div", {
    style: {
      fontFamily: "'JetBrains Mono',monospace",
      fontSize: 10,
      color: 'var(--muted)',
      marginTop: 4
    }
  }, "Last updated ", MSHORT[+current.month.split('-')[1] - 1], " ", current.month.split('-')[0])) : React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '32px 0',
      color: 'var(--muted)',
      fontFamily: "'Times New Roman',Times,serif",
      fontStyle: 'italic'
    }
  }, "Log your first score below to get started."), React.createElement("div", {
    className: "cs-log-form"
  }, React.createElement("div", {
    style: {
      fontFamily: "'JetBrains Mono',monospace",
      fontSize: 9,
      letterSpacing: 2,
      color: 'var(--muted)',
      textTransform: 'uppercase',
      marginBottom: 12
    }
  }, "Log a Score"), React.createElement("div", {
    className: "form-row2",
    style: {
      marginBottom: 11
    }
  }, React.createElement("div", null, React.createElement("label", {
    className: "form-lbl"
  }, "Month"), React.createElement("input", {
    type: "month",
    className: "form-in",
    value: formMonth,
    onChange: e => setFormMonth(e.target.value)
  })), React.createElement("div", null, React.createElement("label", {
    className: "form-lbl"
  }, "Score (300\u2013850)"), React.createElement("input", {
    type: "number",
    className: "form-in",
    min: "300",
    max: "850",
    placeholder: "e.g. 685",
    value: formScore,
    onChange: e => setFormScore(e.target.value),
    onKeyDown: e => e.key === 'Enter' && logScore()
  }))), React.createElement("div", {
    className: "form-grp"
  }, React.createElement("label", {
    className: "form-lbl"
  }, "Note (optional)"), React.createElement("input", {
    className: "form-in",
    placeholder: "e.g. Paid off card balance",
    value: formNote,
    onChange: e => setFormNote(e.target.value),
    onKeyDown: e => e.key === 'Enter' && logScore()
  })), React.createElement("button", {
    className: "btn-pri",
    onClick: logScore
  }, "Log Score"))), React.createElement("div", {
    className: "card"
  }, React.createElement("div", {
    className: "card-eye"
  }, "Month-over-Month"), React.createElement("div", {
    className: "card-title"
  }, "Score History"), scores.length >= 2 ? React.createElement(CreditScoreChart, {
    scores: scores
  }) : React.createElement("div", {
    style: {
      height: 200,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--muted)',
      fontFamily: "'Times New Roman',Times,serif",
      fontStyle: 'italic',
      fontSize: 13,
      textAlign: 'center',
      padding: '0 24px'
    }
  }, "Log at least 2 months to see your trend chart here."), sorted.length > 0 && React.createElement("div", {
    style: {
      marginTop: 20
    }
  }, sorted.map((entry, i) => {
    const prev = sorted[i + 1];
    const delta = prev ? entry.score - prev.score : null;
    const dColor = delta === null ? 'var(--muted)' : delta > 0 ? 'var(--success)' : delta < 0 ? 'var(--danger)' : 'var(--muted)';
    return React.createElement("div", {
      key: entry.id,
      className: "cs-hist-row"
    }, React.createElement("span", {
      className: "cs-hist-month"
    }, MSHORT[+entry.month.split('-')[1] - 1], " ", entry.month.split('-')[0]), React.createElement("span", {
      className: "cs-hist-score",
      style: {
        color: scoreColor(entry.score)
      }
    }, entry.score), delta !== null && React.createElement("span", {
      className: "cs-hist-delta",
      style: {
        color: dColor
      }
    }, delta > 0 ? `+${delta}` : delta === 0 ? '—' : delta), delta === null && React.createElement("span", {
      className: "cs-hist-delta",
      style: {
        color: 'var(--muted)'
      }
    }, "\u2014"), React.createElement("span", {
      className: "cs-hist-note"
    }, entry.note), React.createElement("button", {
      className: "icon-btn del",
      onClick: () => dispatch({
        type: 'DELETE_CREDIT_SCORE',
        id: entry.id
      })
    }, React.createElement("svg", {
      width: "10",
      height: "10",
      viewBox: "0 0 12 12",
      fill: "none"
    }, React.createElement("path", {
      d: "M1 1l10 10M11 1L1 11",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round"
    }))));
  })), sorted.length === 0 && React.createElement("div", {
    style: {
      padding: '28px 0',
      textAlign: 'center',
      color: 'var(--muted)',
      fontFamily: "'Times New Roman',Times,serif",
      fontStyle: 'italic',
      fontSize: 13
    }
  }, "No scores logged yet. Start tracking on the left."))));
}
function Footer() {
  const exportData = () => {
    if (window.webkit?.messageHandlers?.exportRequest) {
      window.webkit.messageHandlers.exportRequest.postMessage({});
    } else {
      const obj = {};
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        obj[k] = localStorage.getItem(k);
      }
      const blob = new Blob([JSON.stringify(obj, null, 2)], {
        type: 'application/json'
      });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `CamsDashboard_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
    }
  };
  const importData = () => {
    if (window.webkit?.messageHandlers?.importRequest) {
      window.webkit.messageHandlers.importRequest.postMessage({});
    } else {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.json';
      input.onchange = e => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = ev => {
          try {
            const data = JSON.parse(ev.target.result);
            Object.entries(data).forEach(([k, v]) => localStorage.setItem(k, v));
            location.reload();
          } catch (err) {
            console.error('Import failed', err);
          }
        };
        reader.readAsText(file);
      };
      input.click();
    }
  };
  return React.createElement("footer", {
    className: "footer"
  }, React.createElement("div", {
    className: "footer-brand"
  }, "Cam'ron ", React.createElement("span", null, "Montaque")), React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center'
    }
  }, React.createElement("button", {
    onClick: exportData,
    style: {
      fontFamily: "'JetBrains Mono',monospace",
      fontSize: 9,
      letterSpacing: 1,
      textTransform: 'uppercase',
      padding: '5px 12px',
      borderRadius: 7,
      border: '1px solid var(--border)',
      background: 'transparent',
      color: 'var(--muted)',
      cursor: 'pointer',
      transition: 'all .14s'
    },
    onMouseEnter: e => {
      e.target.style.borderColor = 'var(--orange)';
      e.target.style.color = 'var(--orange)';
    },
    onMouseLeave: e => {
      e.target.style.borderColor = 'var(--border)';
      e.target.style.color = 'var(--muted)';
    }
  }, "Export Data"), React.createElement("button", {
    onClick: importData,
    style: {
      fontFamily: "'JetBrains Mono',monospace",
      fontSize: 9,
      letterSpacing: 1,
      textTransform: 'uppercase',
      padding: '5px 12px',
      borderRadius: 7,
      border: '1px solid var(--border)',
      background: 'transparent',
      color: 'var(--muted)',
      cursor: 'pointer',
      transition: 'all .14s'
    },
    onMouseEnter: e => {
      e.target.style.borderColor = 'var(--orange)';
      e.target.style.color = 'var(--orange)';
    },
    onMouseLeave: e => {
      e.target.style.borderColor = 'var(--border)';
      e.target.style.color = 'var(--muted)';
    }
  }, "Import Data")), React.createElement("div", {
    className: "footer-copy"
  }, "\u269B React 18 + Chart.js"));
}
function MobileNav({
  state,
  dispatch
}) {
  const tabs = [{
    id: 'overview',
    lbl: 'Overview',
    icon: React.createElement("svg", {
      width: "22",
      height: "22",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, React.createElement("rect", {
      x: "3",
      y: "3",
      width: "7",
      height: "7",
      rx: "1"
    }), React.createElement("rect", {
      x: "14",
      y: "3",
      width: "7",
      height: "7",
      rx: "1"
    }), React.createElement("rect", {
      x: "3",
      y: "14",
      width: "7",
      height: "7",
      rx: "1"
    }), React.createElement("rect", {
      x: "14",
      y: "14",
      width: "7",
      height: "7",
      rx: "1"
    }))
  }, {
    id: 'goals',
    lbl: 'Goals',
    icon: React.createElement("svg", {
      width: "22",
      height: "22",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "9"
    }), React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "4"
    }), React.createElement("line", {
      x1: "12",
      y1: "2",
      x2: "12",
      y2: "4"
    }), React.createElement("line", {
      x1: "12",
      y1: "20",
      x2: "12",
      y2: "22"
    }))
  }, {
    id: 'calendar',
    lbl: 'Calendar',
    icon: React.createElement("svg", {
      width: "22",
      height: "22",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, React.createElement("rect", {
      x: "3",
      y: "4",
      width: "18",
      height: "18",
      rx: "2"
    }), React.createElement("line", {
      x1: "16",
      y1: "2",
      x2: "16",
      y2: "6"
    }), React.createElement("line", {
      x1: "8",
      y1: "2",
      x2: "8",
      y2: "6"
    }), React.createElement("line", {
      x1: "3",
      y1: "10",
      x2: "21",
      y2: "10"
    }))
  }, {
    id: 'credit',
    lbl: 'Credit',
    icon: React.createElement("svg", {
      width: "22",
      height: "22",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, React.createElement("polyline", {
      points: "22 7 13.5 15.5 8.5 10.5 2 17"
    }), React.createElement("polyline", {
      points: "16 7 22 7 22 13"
    }))
  }, {
    id: 'career',
    lbl: 'Career',
    icon: React.createElement("svg", {
      width: "22",
      height: "22",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, React.createElement("path", {
      d: "M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"
    }), React.createElement("path", {
      d: "M16 3H8a2 2 0 0 0-2 2v2h12V5a2 2 0 0 0-2-2z"
    }))
  }];
  const [active, setActive] = useState('overview');
  const scrollTo = id => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  };
  return React.createElement("div", {
    className: "mob-nav",
    role: "navigation",
    "aria-label": "Mobile navigation"
  }, React.createElement("div", {
    className: "mob-nav-items"
  }, tabs.map(t => React.createElement("button", {
    key: t.id,
    className: `mob-tab${active === t.id ? ' active' : ''}`,
    onClick: () => scrollTo(t.id),
    "aria-label": t.lbl
  }, t.icon, React.createElement("span", {
    className: "mob-tab-lbl"
  }, t.lbl)))));
}
function PullToRefresh() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let startY = 0,
      pulling = false;
    const onStart = e => {
      if (window.scrollY === 0) {
        startY = e.touches[0].clientY;
        pulling = true;
      }
    };
    const onMove = e => {
      if (!pulling) return;
      const delta = e.touches[0].clientY - startY;
      if (delta > 60) setVisible(true);
    };
    const onEnd = () => {
      if (visible) {
        setTimeout(() => location.reload(), 300);
      }
      pulling = false;
      setVisible(false);
    };
    document.addEventListener('touchstart', onStart, {
      passive: true
    });
    document.addEventListener('touchmove', onMove, {
      passive: true
    });
    document.addEventListener('touchend', onEnd);
    return () => {
      document.removeEventListener('touchstart', onStart);
      document.removeEventListener('touchmove', onMove);
      document.removeEventListener('touchend', onEnd);
    };
  }, [visible]);
  return React.createElement("div", {
    className: `ptr-indicator${visible ? ' visible' : ''}`
  }, React.createElement("div", {
    className: "ptr-spinner"
  }), React.createElement("span", null, "Release to refresh"));
}
function App() {
  const stored = (() => {
    try {
      const d = localStorage.getItem(STORAGE);
      if (d) {
        const p = JSON.parse(d);
        const migratedYears = {
          ...p.years
        };
        [2028, 2029, 2030].forEach(y => {
          if (!migratedYears[y]) {
            const info = YEAR_INFO[y];
            migratedYears[y] = {
              weeklyPay: info.defaultPay,
              startBal: 0,
              livingCost: info.defaultLiving,
              goals: [],
              bills: [...DEFAULT_BILLS]
            };
          }
        });
        if (migratedYears[2026]?.goals) {
          const hasHawaii = migratedYears[2026].goals.some(g => g.name.toLowerCase().includes('hawaii'));
          const hasAnniversary = migratedYears[2026].goals.some(g => g.name.toLowerCase().includes('anniversary'));
          if (hasHawaii && !hasAnniversary) {
            migratedYears[2026] = {
              ...migratedYears[2026],
              goals: migratedYears[2026].goals.map(g => g.name.toLowerCase().includes('hawaii') ? {
                ...g,
                name: 'Anniversary Trip',
                target: 2500,
                color: '#0891B2',
                deadline: '2026-09-01',
                note: 'Tropical getaway with Esther.'
              } : g)
            };
          }
        }
        return {
          ...p,
          creditScores: p.creditScores || [],
          paydayDayOfWeek: p.paydayDayOfWeek ?? 5,
          buyNotes: p.buyNotes ?? (p.buyList ? p.buyList.map(i => i.text).join('\n') : ''),
          mission: p.mission ?? DEFAULT_MISSION,
          years: migratedYears
        };
      }
    } catch (e) {}
    return null;
  })();
  const [state, dispatch] = useReducer(reducer, stored || INITIAL_STATE);
  usePersist(state, dispatch);
  const clock = useClock();
  const Y = state.currentYear;
  const yearData = state.years[Y];
  const payMonths = PAY_SCHEDULE[Y] || PAY_SCHEDULE[2026];
  const totals = calcTotals(yearData, payMonths);
  return React.createElement(React.Fragment, null, React.createElement(PullToRefresh, null), React.createElement(Hero, {
    state: state,
    dispatch: dispatch
  }), React.createElement(Nav, {
    state: state,
    dispatch: dispatch,
    clock: clock
  }), React.createElement(AlertBar, {
    net: totals.netRemaining
  }), React.createElement("div", {
    className: "content",
    id: "dashboard"
  }, React.createElement(ControlsBar, {
    yearData: yearData,
    dispatch: dispatch,
    currentYear: Y
  }), React.createElement(OverviewCards, {
    totals: totals,
    currentYear: Y
  }), React.createElement(AllocationSection, {
    totals: totals
  }), React.createElement(GoalSection, {
    goals: yearData.goals,
    dispatch: dispatch
  }), React.createElement(BigOnes, {
    goals: yearData.goals,
    currentYear: Y
  }), React.createElement(RingFund, {
    ringTarget: state.ringTarget,
    ringSaved: state.ringSaved,
    dispatch: dispatch
  }), React.createElement(BuyListSection, {
    state: state,
    dispatch: dispatch
  }), React.createElement(BillsSection, {
    bills: yearData.bills,
    dispatch: dispatch
  }), React.createElement(CalendarSection, {
    state: state,
    dispatch: dispatch
  }), React.createElement(BalanceChart, {
    totals: totals,
    currentYear: Y
  }), React.createElement(FeasibilitySection, {
    goals: yearData.goals,
    totals: totals
  }), React.createElement(CreditScoreSection, {
    state: state,
    dispatch: dispatch
  }), React.createElement(CareerSection, null)), React.createElement(Footer, null), React.createElement(MobileNav, {
    state: state,
    dispatch: dispatch
  }), React.createElement("button", {
    className: "fab-refresh",
    onClick: () => location.reload(),
    "aria-label": "Refresh"
  }, React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, React.createElement("path", {
    d: "M23 4v6h-6"
  }), React.createElement("path", {
    d: "M1 20v-6h6"
  }), React.createElement("path", {
    d: "M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"
  }))));
}
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App, null));
// Hide loading screen once React is mounted
if (typeof window.__hideLoader === 'function') window.__hideLoader();
