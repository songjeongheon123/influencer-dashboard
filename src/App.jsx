import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Calendar, Users, Plus, Trash2, Download, Upload, ChevronLeft, ChevronRight, X, AlertTriangle, Search, Copy, Home } from 'lucide-react';

// ============ 상수 ============
const PRODUCT_OPTIONS = ['욕망 29금', '퀴어', '커리어', '결혼 사주', '집착', '별해', '구미호', '재물', '1% 사주', '무당', '재회','속궁합', '미정'];
const FORMAT_OPTIONS = ['툰', '인플'];
const PROGRESS_OPTIONS = ['가격 협상', '계약서 작성', '초안', '업로드 대기', '업로드 완료'];
const POSTED_OPTIONS = [
  { value: 'not_yet', label: '미게재', color: '#c0392b' },
  { value: 'done', label: '게재 완료', color: '#27ae60' },
];

const PROGRESS_COLORS = {
  '가격 협상': '#b8860b',
  '계약서 작성': '#3498db',
  '초안': '#9b59b6',
  '업로드 대기': '#e67e22',
  '업로드 완료': '#27ae60',
};

const PRODUCT_COLORS = {
  '29금': '#c2185b', '퀴어': '#d32f2f', '커리어': '#7b1fa2',
  '결혼 사주': '#388e3c', '집착': '#558b2f', '별해': '#0288d1',
  '구미호': '#5d4037', '재물': '#f57c00', '1% 사주': '#689f38',
};

const makeEmptyRow = (id) => ({
  id,
  uploadDate: '',
  name: '',
  product: '',
  price: '',
  format: '인플',
  progress: '가격 협상',
  posted: 'not_yet',
  dmLink: '',
  adCode: '',
  memo: '',
  tags: [],
});

// ============ 메인 ============
export default function InfluencerDashboard() {
  const [collabs, setCollabs] = useState(() => {
    try {
      const saved = localStorage.getItem('collabs_v3');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    localStorage.setItem('collabs_v3', JSON.stringify(collabs));
  }, [collabs]);

  useEffect(() => {
    localStorage.removeItem('payments_v3');
  }, []);

  const tabs = [
    { id: 'home', label: '오늘 현황', icon: Home },
    { id: 'register', label: '등록 / 관리', icon: Users },
    { id: 'calendar', label: '게재 달력', icon: Calendar },
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: '#fafaf7',
      color: '#1a1a1d',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", sans-serif',
    }}>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; }
        ::-webkit-scrollbar { width: 10px; height: 10px; }
        ::-webkit-scrollbar-track { background: #f0f0ec; }
        ::-webkit-scrollbar-thumb { background: #c8c8c0; border-radius: 5px; }
        ::-webkit-scrollbar-thumb:hover { background: #a8a8a0; }
        input, select, textarea {
          font-family: inherit;
          background: #ffffff;
          color: #1a1a1d;
          border: 1px solid #d8d8d2;
          border-radius: 4px;
          padding: 7px 10px;
          font-size: 13px;
          outline: none;
          transition: all 0.12s;
        }
        input:focus, select:focus, textarea:focus {
          border-color: #b89a5e;
          box-shadow: 0 0 0 3px rgba(184, 154, 94, 0.12);
        }
        button { font-family: inherit; cursor: pointer; }
        .grid-input {
          background: transparent;
          border: 1px solid transparent;
          padding: 9px 10px;
          font-size: 13px;
          width: 100%;
          color: inherit;
          border-radius: 0;
          box-shadow: none;
        }
        .grid-input:focus {
          background: #fff8e7;
          border-color: #b89a5e;
          box-shadow: inset 0 0 0 1px #b89a5e;
        }
        .grid-input:hover:not(:focus) { background: #f5f5f0; }
        .grid-row:hover { background: #faf8f3; }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        .pulse { animation: pulse 1.8s ease-in-out infinite; }
      `}</style>

      <header style={{
        borderBottom: '1px solid #e8e6df',
        padding: '18px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: '#ffffff',
      }}>
        <div>
          <div style={{ fontSize: '10px', letterSpacing: '2.5px', color: '#9a9a90', textTransform: 'uppercase' }}>
            Influencer Operations · {new Date().getFullYear()}.{String(new Date().getMonth() + 1).padStart(2, '0')}
          </div>
          <h1 style={{
            margin: '4px 0 0 0',
            fontSize: '24px',
            fontWeight: 500,
            letterSpacing: '-0.3px',
            color: '#1a1a1d',
            fontFamily: '"Fraunces", "Noto Serif KR", Georgia, serif',
          }}>
            협업 관리 대시보드
          </h1>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={() => exportJSON(collabs)} style={btnSecondary}>
            <Download size={13} /> 내보내기
          </button>
          <label style={{ ...btnSecondary, cursor: 'pointer' }}>
            <Upload size={13} /> 가져오기
            <input type="file" accept=".json" style={{ display: 'none' }} onChange={(e) => importFile(e, setCollabs)} />
          </label>
        </div>
      </header>

      <nav style={{
        borderBottom: '1px solid #e8e6df',
        padding: '0 32px',
        display: 'flex',
        gap: '4px',
        background: '#ffffff',
      }}>
        {tabs.map(t => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          return (
            <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
              background: 'transparent', border: 'none',
              color: isActive ? '#1a1a1d' : '#8a8a80',
              padding: '14px 16px', fontSize: '13px',
              fontWeight: isActive ? 600 : 400,
              display: 'flex', alignItems: 'center', gap: '6px',
              borderBottom: isActive ? '2px solid #b89a5e' : '2px solid transparent',
              transition: 'all 0.12s',
            }}>
              <Icon size={14} /> {t.label}
            </button>
          );
        })}
      </nav>

      <main style={{ padding: '24px 32px' }}>
        {activeTab === 'home' && <HomeView collabs={collabs} setActiveTab={setActiveTab} />}
        {activeTab === 'register' && <RegisterView collabs={collabs} setCollabs={setCollabs} />}
        {activeTab === 'calendar' && <CalendarView collabs={collabs} />}
      </main>
    </div>
  );
}

// ============ 홈 ============
function HomeView({ collabs, setActiveTab }) {
  const today = new Date().toISOString().slice(0, 10);
  const thisMonth = today.slice(0, 7);

  const monthCollabs = useMemo(() => collabs.filter(c => c.uploadDate?.startsWith(thisMonth)), [collabs, thisMonth]);

  const overdue = useMemo(() => {
    return collabs.filter(c => c.uploadDate && c.uploadDate < today && c.posted === 'not_yet');
  }, [collabs, today]);

  const todayList = useMemo(() => {
    return collabs.filter(c => c.uploadDate === today);
  }, [collabs, today]);

  const weekDates = useMemo(() => {
    const dates = [];
    for (let i = 1; i <= 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      dates.push(d.toISOString().slice(0, 10));
    }
    return dates;
  }, []);
  const upcoming = useMemo(() => collabs.filter(c => weekDates.includes(c.uploadDate) && c.posted === 'not_yet'), [collabs, weekDates]);

  const progressCounts = useMemo(() => {
    const map = {};
    PROGRESS_OPTIONS.forEach(p => map[p] = 0);
    monthCollabs.forEach(c => {
      if (map[c.progress] !== undefined) map[c.progress]++;
    });
    return map;
  }, [monthCollabs]);

  const total = monthCollabs.length;
  const posted = monthCollabs.filter(c => c.posted === 'done').length;
  const totalPrice = monthCollabs.reduce((s, c) => s + (Number(c.price) || 0), 0);
  const postedRate = total > 0 ? Math.round((posted / total) * 100) : 0;

  return (
    <div>
      {overdue.length > 0 && (
        <div style={{
          background: '#fdf2f2',
          border: '1px solid #f5c6c6',
          borderLeft: '4px solid #c0392b',
          padding: '14px 18px',
          borderRadius: '6px',
          marginBottom: '16px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <AlertTriangle size={16} color="#c0392b" />
            <strong style={{ color: '#7a1f1f', fontSize: '13px' }}>
              누락자 {overdue.length}명 · 약속한 날짜가 지났는데 미게재
            </strong>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {overdue.map(c => {
              const daysOver = Math.floor((new Date(today) - new Date(c.uploadDate)) / (86400000));
              return (
                <div key={c.id} style={{
                  background: '#ffffff',
                  border: '1px solid #f0c8c8',
                  padding: '6px 10px',
                  borderRadius: '4px',
                  fontSize: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}>
                  <span style={{ fontWeight: 500 }}>{c.name}</span>
                  <span style={{ color: '#9a9a90' }}>·</span>
                  <span style={{ color: '#6a6a60', fontSize: '11px' }}>{c.product}</span>
                  <span style={{
                    color: '#c0392b',
                    fontSize: '11px',
                    fontWeight: 600,
                    background: '#fbe9e9',
                    padding: '1px 6px',
                    borderRadius: '8px',
                  }}>D+{daysOver}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '20px' }}>
        <BigStat label="이번 달 등록" value={`${total}명`} sub="목표 50명" progress={Math.min(100, (total / 50) * 100)} />
        <BigStat label="게재 완료" value={`${posted}명`} sub={`${postedRate}% 진행률`} progress={postedRate} accent="#27ae60" />
        <BigStat label="누락자" value={`${overdue.length}명`} sub="조치 필요" accent={overdue.length > 0 ? "#c0392b" : "#c8c8c0"} />
        <BigStat label="이번 달 광고비" value={`₩${totalPrice.toLocaleString()}`} sub={total > 0 ? `평균 ₩${Math.round(totalPrice / total).toLocaleString()}` : '—'} accent="#b89a5e" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '16px' }}>
        <Card title="진행 단계별 현황">
          {PROGRESS_OPTIONS.map(stage => {
            const count = progressCounts[stage];
            const pct = total > 0 ? (count / total) * 100 : 0;
            return (
              <div key={stage} style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontSize: '12px' }}>
                  <span style={{ color: '#1a1a1d' }}>{stage}</span>
                  <span style={{ color: '#8a8a80', fontVariantNumeric: 'tabular-nums' }}>{count}명</span>
                </div>
                <div style={{ height: '6px', background: '#f0f0ec', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%',
                    width: `${pct}%`,
                    background: PROGRESS_COLORS[stage],
                    transition: 'width 0.3s',
                  }} />
                </div>
              </div>
            );
          })}
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Card title={`오늘 게재 예정 · ${todayList.length}건`}>
            {todayList.length === 0 ? (
              <div style={{ color: '#a8a8a0', fontSize: '13px', padding: '12px 0', textAlign: 'center' }}>
                오늘 일정 없음
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {todayList.map(c => (
                  <div key={c.id} style={{
                    display: 'flex', alignItems: 'center', gap: '10px',
                    padding: '8px 10px',
                    background: c.posted === 'done' ? '#e8f5ec' : '#fdf2f2',
                    borderLeft: `3px solid ${c.posted === 'done' ? '#27ae60' : '#c0392b'}`,
                    borderRadius: '3px',
                    fontSize: '12px',
                  }}>
                    <span style={{ fontWeight: 500, flex: 1 }}>{c.name}</span>
                    <span style={{ color: '#8a8a80' }}>{c.product}</span>
                    {c.posted !== 'done' && <span className="pulse" style={{ color: '#c0392b', fontSize: '11px', fontWeight: 600 }}>● 미게재</span>}
                  </div>
                ))}
              </div>
            )}
          </Card>

          <Card title={`이번 주 예정 · ${upcoming.length}건`}>
            {upcoming.length === 0 ? (
              <div style={{ color: '#a8a8a0', fontSize: '13px', padding: '12px 0', textAlign: 'center' }}>
                예정된 일정 없음
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', maxHeight: '180px', overflow: 'auto' }}>
                {upcoming.sort((a, b) => a.uploadDate.localeCompare(b.uploadDate)).map(c => {
                  const days = Math.ceil((new Date(c.uploadDate) - new Date(today)) / 86400000);
                  return (
                    <div key={c.id} style={{
                      display: 'flex', alignItems: 'center', gap: '10px',
                      padding: '6px 10px', borderBottom: '1px solid #f0f0ec',
                      fontSize: '12px',
                    }}>
                      <span style={{ width: '40px', color: '#b89a5e', fontWeight: 600, fontSize: '11px' }}>D-{days}</span>
                      <span style={{ flex: 1 }}>{c.name}</span>
                      <span style={{ color: '#8a8a80', fontSize: '11px' }}>{c.uploadDate.slice(5)}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>
        </div>
      </div>

      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <button onClick={() => setActiveTab('register')} style={btnPrimary}>
          <Plus size={14} /> 새 협업 등록하러 가기
        </button>
      </div>
    </div>
  );
}

// ============ 등록/관리 ============
function RegisterView({ collabs, setCollabs }) {
  const [filterMonth, setFilterMonth] = useState(() => new Date().toISOString().slice(0, 7));
  const [filterProgress, setFilterProgress] = useState('all');
  const [filterPosted, setFilterPosted] = useState('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(new Set());

  const filtered = useMemo(() => {
    return collabs.filter(c => {
      // 날짜 비어있는 행은 모든 월 필터에서 표시 (방금 추가한 행이 안 보이는 문제 해결)
      if (filterMonth !== 'all' && c.uploadDate && !c.uploadDate.startsWith(filterMonth)) return false;
      if (filterProgress !== 'all' && c.progress !== filterProgress) return false;
      if (filterPosted !== 'all' && c.posted !== filterPosted) return false;
      if (search && !c.name?.toLowerCase().includes(search.toLowerCase())
        && !c.product?.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    }).sort((a, b) => {
      // 빈 날짜는 맨 위로
      if (!a.uploadDate && b.uploadDate) return -1;
      if (a.uploadDate && !b.uploadDate) return 1;
      return (b.uploadDate || '').localeCompare(a.uploadDate || '');
    });
  }, [collabs, filterMonth, filterProgress, filterPosted, search]);

  const monthOptions = useMemo(() => {
    const months = new Set([new Date().toISOString().slice(0, 7)]);
    collabs.forEach(c => { if (c.uploadDate) months.add(c.uploadDate.slice(0, 7)); });
    return Array.from(months).sort().reverse();
  }, [collabs]);

  const updateField = useCallback((id, field, value) => {
    setCollabs(prev => prev.map(c => c.id === id ? { ...c, [field]: value } : c));
  }, [setCollabs]);

  // 행 추가 시 필터도 자동으로 풀어줌
  const addRow = useCallback(() => {
    const newId = Date.now() + Math.random();
    const newRow = makeEmptyRow(newId);
    setCollabs(prev => [newRow, ...prev]);
    // 필터 초기화 (방금 추가한 행이 안 보이는 문제 해결)
    setFilterProgress('all');
    setFilterPosted('all');
    setSearch('');
    setTimeout(() => {
      const el = document.querySelector(`[data-row-id="${newId}"][data-field="name"]`);
      if (el) el.focus();
    }, 50);
  }, [setCollabs]);

  const addBulkRows = (n) => {
    const rows = [];
    for (let i = 0; i < n; i++) {
      rows.push(makeEmptyRow(Date.now() + Math.random() + i));
    }
    setCollabs(prev => [...rows, ...prev]);
    setFilterProgress('all');
    setFilterPosted('all');
    setSearch('');
  };

  const duplicateRow = (id) => {
    const row = collabs.find(c => c.id === id);
    if (!row) return;
    const newRow = { ...row, id: Date.now() + Math.random(), name: '', uploadDate: '' };
    setCollabs(prev => [newRow, ...prev]);
  };

  const deleteRow = (id) => {
    setCollabs(prev => prev.filter(c => c.id !== id));
    setSelected(prev => { const n = new Set(prev); n.delete(id); return n; });
  };

  const deleteSelected = () => {
    if (selected.size === 0) return;
    if (!window.confirm(`선택한 ${selected.size}건을 삭제하시겠습니까?`)) return;
    setCollabs(prev => prev.filter(c => !selected.has(c.id)));
    setSelected(new Set());
  };

  const bulkSetField = (field, value) => {
    if (selected.size === 0) return;
    setCollabs(prev => prev.map(c => selected.has(c.id) ? { ...c, [field]: value } : c));
  };

  const handleKeyDown = (e, rowIdx, field) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      const nextRow = filtered[rowIdx + 1];
      if (nextRow) {
        const next = document.querySelector(`[data-row-id="${nextRow.id}"][data-field="${field}"]`);
        if (next) next.focus();
      } else if (rowIdx === filtered.length - 1) {
        addRow();
      }
    }
  };

  const totalPrice = filtered.reduce((s, c) => s + (Number(c.price) || 0), 0);
  const emptyDateCount = filtered.filter(c => !c.uploadDate).length;

  return (
    <div>
      <div style={{
        display: 'flex',
        gap: '8px',
        marginBottom: '14px',
        alignItems: 'center',
        flexWrap: 'wrap',
      }}>
        <button onClick={addRow} style={btnPrimary}>
          <Plus size={13} /> 행 추가
        </button>
        <select onChange={(e) => { if (e.target.value) { addBulkRows(Number(e.target.value)); e.target.value = ''; } }} style={{ padding: '7px 10px' }}>
          <option value="">대량 추가...</option>
          <option value="5">5행 추가</option>
          <option value="10">10행 추가</option>
          <option value="20">20행 추가</option>
        </select>

        <div style={{ width: '1px', height: '24px', background: '#e0e0d8', margin: '0 4px' }} />

        <div style={{ position: 'relative', flex: 1, minWidth: '180px' }}>
          <Search size={13} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#a8a8a0' }} />
          <input
            placeholder="이름 / 제품 검색"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', paddingLeft: '30px' }}
          />
        </div>

        <select value={filterMonth} onChange={(e) => setFilterMonth(e.target.value)}>
          <option value="all">전체 월</option>
          {monthOptions.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
        <select value={filterProgress} onChange={(e) => setFilterProgress(e.target.value)}>
          <option value="all">전체 단계</option>
          {PROGRESS_OPTIONS.map(p => <option key={p}>{p}</option>)}
        </select>
        <select value={filterPosted} onChange={(e) => setFilterPosted(e.target.value)}>
          <option value="all">전체 게재</option>
          {POSTED_OPTIONS.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
        </select>
      </div>

      {selected.size > 0 && (
        <div style={{
          display: 'flex',
          gap: '8px',
          alignItems: 'center',
          padding: '10px 14px',
          background: '#fff8e7',
          border: '1px solid #e8d29a',
          borderRadius: '4px',
          marginBottom: '12px',
          fontSize: '12px',
        }}>
          <span style={{ color: '#8a6d2e', fontWeight: 600 }}>{selected.size}건 선택됨</span>
          <div style={{ width: '1px', height: '16px', background: '#e8d29a', margin: '0 4px' }} />
          <select onChange={(e) => { if (e.target.value) { bulkSetField('progress', e.target.value); e.target.value = ''; } }}>
            <option value="">진행 단계 변경</option>
            {PROGRESS_OPTIONS.map(p => <option key={p}>{p}</option>)}
          </select>
          <select onChange={(e) => { if (e.target.value) { bulkSetField('posted', e.target.value); e.target.value = ''; } }}>
            <option value="">게재 상태 변경</option>
            {POSTED_OPTIONS.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
          </select>
          <button onClick={deleteSelected} style={{ ...iconBtn, color: '#c0392b', borderColor: '#f0c8c8' }}>
            <Trash2 size={13} /> 삭제
          </button>
          <button onClick={() => setSelected(new Set())} style={{ ...iconBtn, marginLeft: 'auto' }}>
            <X size={13} /> 선택 해제
          </button>
        </div>
      )}

      <div style={{ marginBottom: '8px', fontSize: '12px', color: '#8a8a80', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>
          {filtered.length}건 표시 중 · 총 {collabs.length}건
          {emptyDateCount > 0 && <span style={{ color: '#b89a5e', marginLeft: '8px' }}>📝 날짜 미입력 {emptyDateCount}건</span>}
        </span>
        <span style={{ color: '#1a1a1d', fontWeight: 500 }}>합계 ₩{totalPrice.toLocaleString()}</span>
      </div>

      <div style={{
        background: '#ffffff',
        border: '1px solid #e8e6df',
        borderRadius: '6px',
        overflow: 'auto',
        maxHeight: 'calc(100vh - 320px)',
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', minWidth: '1100px' }}>
          <thead style={{ position: 'sticky', top: 0, zIndex: 2 }}>
            <tr style={{ background: '#f7f6f1', borderBottom: '1px solid #e0ddd2' }}>
              <th style={{ ...thStyle, width: '32px', padding: '10px' }}>
                <input
                  type="checkbox"
                  checked={filtered.length > 0 && selected.size === filtered.length}
                  onChange={(e) => {
                    if (e.target.checked) setSelected(new Set(filtered.map(c => c.id)));
                    else setSelected(new Set());
                  }}
                />
              </th>
              <th style={{ ...thStyle, width: '120px' }}>업로드 날짜</th>
              <th style={{ ...thStyle, width: '180px' }}>이름 / 아이디 *</th>
              <th style={{ ...thStyle, width: '110px' }}>제품</th>
              <th style={{ ...thStyle, width: '110px' }}>단가</th>
              <th style={{ ...thStyle, width: '70px' }}>형식</th>
              <th style={{ ...thStyle, width: '120px' }}>진행 단계</th>
              <th style={{ ...thStyle, width: '100px' }}>게재 여부</th>
              <th style={{ ...thStyle, width: '160px' }}>DM / 메모</th>
              <th style={{ ...thStyle, width: '140px' }}>파트너십 코드</th>
              <th style={{ ...thStyle, width: '70px' }}></th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={11} style={{ textAlign: 'center', padding: '60px 20px', color: '#a8a8a0' }}>
                  등록된 협업이 없습니다 · 좌측 상단 <strong style={{ color: '#b89a5e' }}>"행 추가"</strong> 버튼을 눌러 시작하세요
                </td>
              </tr>
            ) : (
              filtered.map((c, idx) => (
                <tr key={c.id} className="grid-row" style={{
                  borderBottom: '1px solid #f0eee5',
                  background: !c.uploadDate ? '#fffdf5' : 'transparent',
                }}>
                  <td style={{ padding: '0 10px', textAlign: 'center' }}>
                    <input
                      type="checkbox"
                      checked={selected.has(c.id)}
                      onChange={(e) => {
                        const n = new Set(selected);
                        if (e.target.checked) n.add(c.id); else n.delete(c.id);
                        setSelected(n);
                      }}
                    />
                  </td>
                  <td style={cellStyle}>
                    <input
                      className="grid-input"
                      type="date"
                      value={c.uploadDate}
                      onChange={(e) => updateField(c.id, 'uploadDate', e.target.value)}
                      onKeyDown={(e) => handleKeyDown(e, idx, 'uploadDate')}
                      data-row-id={c.id}
                      data-field="uploadDate"
                    />
                  </td>
                  <td style={cellStyle}>
                    <input
                      className="grid-input"
                      value={c.name}
                      onChange={(e) => updateField(c.id, 'name', e.target.value)}
                      onKeyDown={(e) => handleKeyDown(e, idx, 'name')}
                      placeholder="아이디 또는 이름"
                      data-row-id={c.id}
                      data-field="name"
                      style={{ fontWeight: 500 }}
                    />
                  </td>
                  <td style={cellStyle}>
                    <select
                      className="grid-input"
                      value={c.product}
                      onChange={(e) => updateField(c.id, 'product', e.target.value)}
                      data-row-id={c.id}
                      data-field="product"
                      style={{
                        color: c.product ? PRODUCT_COLORS[c.product] || '#1a1a1d' : '#a8a8a0',
                        fontWeight: c.product ? 500 : 400,
                      }}
                    >
                      <option value="">선택</option>
                      {PRODUCT_OPTIONS.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </td>
                  <td style={cellStyle}>
                    <input
                      className="grid-input"
                      type="number"
                      value={c.price}
                      onChange={(e) => updateField(c.id, 'price', e.target.value)}
                      onKeyDown={(e) => handleKeyDown(e, idx, 'price')}
                      data-row-id={c.id}
                      data-field="price"
                      style={{ fontVariantNumeric: 'tabular-nums', textAlign: 'right' }}
                      placeholder="0"
                    />
                  </td>
                  <td style={cellStyle}>
                    <select
                      className="grid-input"
                      value={c.format}
                      onChange={(e) => updateField(c.id, 'format', e.target.value)}
                    >
                      {FORMAT_OPTIONS.map(f => <option key={f}>{f}</option>)}
                    </select>
                  </td>
                  <td style={cellStyle}>
                    <select
                      className="grid-input"
                      value={c.progress}
                      onChange={(e) => updateField(c.id, 'progress', e.target.value)}
                      style={{ color: PROGRESS_COLORS[c.progress] || '#1a1a1d', fontWeight: 600 }}
                    >
                      {PROGRESS_OPTIONS.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </td>
                  <td style={cellStyle}>
                    <select
                      className="grid-input"
                      value={c.posted}
                      onChange={(e) => updateField(c.id, 'posted', e.target.value)}
                      style={{
                        color: POSTED_OPTIONS.find(p => p.value === c.posted)?.color,
                        fontWeight: 600,
                      }}
                    >
                      {POSTED_OPTIONS.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
                    </select>
                  </td>
                  <td style={cellStyle}>
                    <input
                      className="grid-input"
                      value={c.memo}
                      onChange={(e) => updateField(c.id, 'memo', e.target.value)}
                      placeholder="메모"
                    />
                  </td>
                  <td style={cellStyle}>
                    <input
                      className="grid-input"
                      value={c.adCode}
                      onChange={(e) => updateField(c.id, 'adCode', e.target.value)}
                      placeholder="adcode-..."
                      style={{ fontFamily: 'monospace', fontSize: '12px' }}
                    />
                  </td>
                  <td style={{ ...cellStyle, textAlign: 'center' }}>
                    <div style={{ display: 'flex', gap: '2px', justifyContent: 'center' }}>
                      <button onClick={() => duplicateRow(c.id)} style={iconBtn} title="복제"><Copy size={11} /></button>
                      <button onClick={() => deleteRow(c.id)} style={{ ...iconBtn, color: '#c0392b' }} title="삭제"><Trash2 size={11} /></button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '10px', fontSize: '11px', color: '#8a8a80', display: 'flex', justifyContent: 'space-between' }}>
        <span>💡 Enter: 다음 행 이동 · 마지막 행에서 Enter: 새 행 자동 추가 · 변경사항 자동 저장</span>
        <span style={{ color: '#b89a5e' }}>📝 날짜 미입력 행은 항상 표시됩니다 (노란 배경)</span>
      </div>
    </div>
  );
}

// ============ 달력 ============
function CalItem({ item }) {
  const [hovered, setHovered] = useState(false);
  const statusInfo = POSTED_OPTIONS.find(s => s.value === item.posted);
  const hasDmLink = !!item.dmLink;

  return (
    <div
      style={{ position: 'relative' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => hasDmLink && window.open(item.dmLink, '_blank', 'noopener,noreferrer')}
    >
      <div style={{
        fontSize: '10px',
        padding: '3px 5px',
        background: `${statusInfo.color}15`,
        borderLeft: `2px solid ${statusInfo.color}`,
        color: '#1a1a1d',
        borderRadius: '2px',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        fontWeight: 500,
        cursor: hasDmLink ? 'pointer' : 'default',
      }}>
        {item.name}{item.product ? ` (${item.product})` : ''}
      </div>
      {hovered && (
        <div style={{
          position: 'absolute',
          bottom: 'calc(100% + 4px)',
          left: '0',
          zIndex: 100,
          background: '#1a1a1d',
          color: '#ffffff',
          padding: '8px 10px',
          borderRadius: '5px',
          fontSize: '11px',
          whiteSpace: 'nowrap',
          boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
          pointerEvents: 'none',
          lineHeight: '1.6',
        }}>
          <div style={{ fontWeight: 600, marginBottom: '3px' }}>{item.name}</div>
          <div style={{ color: '#c8c8c0' }}>{item.product || '—'} · ₩{Number(item.price || 0).toLocaleString()}</div>
          <div style={{ color: PROGRESS_COLORS[item.progress] || '#c8c8c0', marginTop: '1px' }}>{item.progress}</div>
          {hasDmLink && (
            <div style={{ color: '#74b9ff', marginTop: '5px', fontSize: '10px', borderTop: '1px solid #2e2e2e', paddingTop: '5px' }}>
              클릭하여 DM 열기 →
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function CalendarView({ collabs }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const groupedByDay = useMemo(() => {
    const map = {};
    collabs.forEach(c => {
      if (!c.uploadDate) return;
      const d = new Date(c.uploadDate);
      if (d.getFullYear() === year && d.getMonth() === month) {
        const day = d.getDate();
        if (!map[day]) map[day] = [];
        map[day].push(c);
      }
    });
    return map;
  }, [collabs, year, month]);

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const todayDate = new Date();
  const isToday = (d) => year === todayDate.getFullYear() && month === todayDate.getMonth() && d === todayDate.getDate();

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button onClick={() => setCurrentMonth(new Date(year, month - 1, 1))} style={iconBtn}><ChevronLeft size={16} /></button>
          <h2 style={{ margin: 0, fontFamily: '"Fraunces", serif', fontSize: '22px', fontWeight: 500 }}>
            {year}.{String(month + 1).padStart(2, '0')}
          </h2>
          <button onClick={() => setCurrentMonth(new Date(year, month + 1, 1))} style={iconBtn}><ChevronRight size={16} /></button>
          <button onClick={() => setCurrentMonth(new Date())} style={{ ...btnSecondary, padding: '6px 12px', fontSize: '12px' }}>오늘</button>
        </div>
        <div style={{ display: 'flex', gap: '16px', fontSize: '12px' }}>
          {POSTED_OPTIONS.map(s => (
            <div key={s.value} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '10px', height: '10px', background: s.color, borderRadius: '2px' }}></span>
              <span style={{ color: '#8a8a80' }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: '#ffffff', border: '1px solid #e8e6df', borderRadius: '6px', overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', borderBottom: '1px solid #e8e6df', background: '#f7f6f1' }}>
          {['일', '월', '화', '수', '목', '금', '토'].map((d, i) => (
            <div key={d} style={{
              padding: '12px', textAlign: 'center', fontSize: '11px',
              color: i === 0 ? '#c0392b' : i === 6 ? '#3498db' : '#8a8a80',
              letterSpacing: '1px',
              borderRight: i < 6 ? '1px solid #e8e6df' : 'none',
              fontWeight: 600,
            }}>{d}</div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)' }}>
          {cells.map((day, idx) => {
            const items = day ? groupedByDay[day] || [] : [];
            const today = day && isToday(day);
            return (
              <div key={idx} style={{
                minHeight: '60px',
                padding: '8px',
                borderRight: idx % 7 < 6 ? '1px solid #f0eee5' : 'none',
                borderBottom: '1px solid #f0eee5',
                background: today ? '#fff8e7' : day ? '#ffffff' : '#fafaf7',
                position: 'relative',
              }}>
                {day && (
                  <>
                    <div style={{
                      fontSize: '12px',
                      color: today ? '#b89a5e' : idx % 7 === 0 ? '#c0392b' : idx % 7 === 6 ? '#3498db' : '#1a1a1d',
                      marginBottom: '6px',
                      fontWeight: today ? 700 : 500,
                      fontVariantNumeric: 'tabular-nums',
                    }}>{day}{today && ' · 오늘'}</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                      {items.map(item => <CalItem key={item.id} item={item} />)}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}


// ============ 작은 컴포넌트 ============
function Card({ title, children }) {
  return (
    <div style={{
      background: '#ffffff',
      border: '1px solid #e8e6df',
      borderRadius: '6px',
      padding: '18px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.03)',
    }}>
      <div style={{ fontSize: '11px', color: '#8a8a80', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '14px', fontWeight: 600 }}>
        {title}
      </div>
      {children}
    </div>
  );
}

function BigStat({ label, value, sub, accent = '#b89a5e', progress }) {
  return (
    <div style={{
      background: '#ffffff',
      border: '1px solid #e8e6df',
      borderLeft: `3px solid ${accent}`,
      borderRadius: '4px',
      padding: '14px 18px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.03)',
    }}>
      <div style={{ fontSize: '11px', color: '#8a8a80', letterSpacing: '1.2px', textTransform: 'uppercase', fontWeight: 600 }}>{label}</div>
      <div style={{ fontSize: '24px', marginTop: '6px', fontFamily: '"Fraunces", serif', fontWeight: 500, color: '#1a1a1d' }}>{value}</div>
      <div style={{ fontSize: '11px', color: '#8a8a80', marginTop: '4px' }}>{sub}</div>
      {progress !== undefined && (
        <div style={{ height: '3px', background: '#f0f0ec', borderRadius: '2px', marginTop: '10px', overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${progress}%`, background: accent, transition: 'width 0.4s' }} />
        </div>
      )}
    </div>
  );
}

const thStyle = { padding: '12px 14px', textAlign: 'left', fontSize: '10px', color: '#6a6a60', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase' };
const cellStyle = { padding: '0', verticalAlign: 'middle' };
const btnPrimary = {
  display: 'inline-flex', alignItems: 'center', gap: '6px',
  background: '#b89a5e', color: '#ffffff', border: 'none',
  padding: '8px 14px', borderRadius: '4px', fontSize: '12px', fontWeight: 600,
  boxShadow: '0 1px 2px rgba(184, 154, 94, 0.3)',
};
const btnSecondary = {
  display: 'inline-flex', alignItems: 'center', gap: '6px',
  background: '#ffffff', color: '#1a1a1d', border: '1px solid #d8d8d2',
  padding: '8px 12px', borderRadius: '4px', fontSize: '12px',
};
const iconBtn = {
  background: '#ffffff', border: '1px solid #e0ddd2',
  color: '#6a6a60', padding: '5px 8px', borderRadius: '3px',
  display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11px',
};

// ============ 유틸 ============
function exportJSON(collabs) {
  const blob = new Blob([JSON.stringify({ collabs, exportedAt: new Date().toISOString() }, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `influencer_data_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importFile(e, setCollabs) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (evt) => {
    try {
      const data = JSON.parse(evt.target.result);
      if (data.collabs) setCollabs(data.collabs);
      alert('가져오기 완료');
    } catch {
      alert('JSON 파일만 지원됩니다');
    }
  };
  reader.readAsText(file);
}
