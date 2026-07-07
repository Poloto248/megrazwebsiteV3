// admin-support.jsx — Support FAQ editor, ticket inbox, contact-message inbox

// ---------------------------------------------------------------------
// SUPPORT / FAQ editor
// ---------------------------------------------------------------------
const AdminSupport = () => {
  const { isMobile, isTablet } = window.useAdminViewport();
  const [faqs, setFaqs] = React.useState(SEED.faqs);
  const [openIdx, setOpenIdx] = React.useState(0);

  const handleSave = () => {
    fetch('/api/faqs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(faqs),
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          window.SEED.faqs = faqs;
          alert('تغییرات با موفقیت ذخیره شدند.');
        } else {
          alert('خطا در ذخیره سوالات متداول: ' + (data.error || 'خطای ناشناخته'));
        }
      })
      .catch(err => {
        console.error("Error saving FAQs:", err);
        alert('خطای برقراری ارتباط با سرور.');
      });
  };

  return (
    <div style={{ display:'grid', gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 340px', gap: 18, alignItems:'start' }}>
      <div style={{ display:'flex', flexDirection:'column', gap: 14 }}>
        <Card header="هیرو صفحهٔ پشتیبانی">
          <Field label="تیتر صفحه" required>
            <Input value="چطور می‌توانیم کمک کنیم؟" />
          </Field>
          <Field label="توضیح کوتاه">
            <Input value="پاسخ سوالات متداول، مرکز کمک و راه‌های ارتباط مستقیم" />
          </Field>
          <Field label="جستجوی پیش‌فرض">
            <Input value="چطور پشتیبان بگیرم؟" />
          </Field>
        </Card>

        <Card
          header="سوالات متداول"
          headerExtra={<Btn size="sm" kind="primary" icon="plus" onClick={() => setFaqs([...faqs, { q: 'سوال جدید', a: 'پاسخ سوال…' }])}>سوال جدید</Btn>}
          padding={6}
        >
          {faqs.map((f, i) => (
            <div key={i} style={{ borderTop: i === 0 ? 'none' : `1px solid ${A.line2}` }}>
              <button onClick={() => setOpenIdx(openIdx === i ? -1 : i)} style={{
                display:'flex', alignItems:'center', gap: 12, width:'100%',
                padding: '14px 16px', border:'none', background:'transparent',
                cursor:'pointer', fontFamily:'inherit', textAlign:'start',
              }}>
                <AI n="drag" color={A.faint} size={16} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: A.ink, letterSpacing:'-0.01em' }}>{f.q}</div>
                  {openIdx !== i && (
                    <div style={{ fontSize: 11.5, color: A.muted, marginTop: 3, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{f.a}</div>
                  )}
                </div>
                <span style={{ transform: openIdx === i ? 'rotate(180deg)' : 'none', transition: 'transform .14s', color: A.muted }}>
                  <AI n="chev-d" size={16} />
                </span>
              </button>
              {openIdx === i && (
                <div style={{ padding: '0 16px 16px 16px' }}>
                  <Field label="سوال">
                    <Input value={f.q} onChange={(v) => setFaqs(faqs.map((x, j) => j === i ? { ...x, q: v } : x))} />
                  </Field>
                  <Field label="پاسخ">
                    <Textarea rows={4} value={f.a} onChange={(v) => setFaqs(faqs.map((x, j) => j === i ? { ...x, a: v } : x))} />
                  </Field>
                  <div style={{ display:'flex', gap: 8 }}>
                    <Btn size="sm" kind="primary" icon="check" onClick={handleSave}>ذخیره</Btn>
                    <Btn size="sm" kind="ghost" danger icon="trash" onClick={() => setFaqs(faqs.filter((_, j) => j !== i))}>حذف</Btn>
                  </div>
                </div>
              )}
            </div>
          ))}
        </Card>

        <Card header="دسته‌بندی‌های مرکز کمک">
          <div style={{ display:'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(3, 1fr)', gap: 12 }}>
            {[
              { ic: 'cube',     t: 'شروع به کار',          n: 12 },
              { ic: 'page',     t: 'مدیریت مشتری',        n: 8 },
              { ic: 'box',      t: 'فروشگاه پارچه',         n: 14 },
              { ic: 'box',      t: 'حسابداری',              n: 9 },
              { ic: 'globe',    t: 'وب‌سایت اختصاصی',     n: 6 },
              { ic: 'gear',     t: 'تنظیمات و پشتیبانی',  n: 11 },
            ].map(c => (
              <div key={c.t} style={{
                padding: 14, borderRadius: 12,
                background: A.blueTnt, border: `1px solid ${A.line}`,
              }}>
                <div style={{ display:'flex', alignItems:'center', gap: 10, marginBottom: 8 }}>
                  <span style={{ width: 30, height: 30, borderRadius: 8, background: A.blue, color: '#fff', display:'flex', alignItems:'center', justifyContent:'center' }}>
                    <AI n={c.ic} size={16} />
                  </span>
                  <span className="num" style={{ fontSize: 11, color: A.muted, fontWeight: 700 }}>{c.n} مقاله</span>
                </div>
                <div style={{ fontSize: 13, fontWeight: 800, color: A.ink }}>{c.t}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div style={{ display:'flex', flexDirection:'column', gap: 14 }}>
        <Card padding={18}>
          <Btn kind="primary" full icon="check" onClick={handleSave}>ذخیرهٔ تغییرات</Btn>
          <div style={{ height: 10 }} />
          <Btn kind="outline" full icon="eye">پیش‌نمایش صفحه</Btn>
        </Card>
        <Card header="آمار جستجوهای اخیر" padding={6}>
          {[
            { t: 'فاکتور چاپی', n: 142 },
            { t: 'پشتیبان‌گیری', n: 89 },
            { t: 'ثبت سفارش جدید', n: 76 },
            { t: 'ارسال پیامک گروهی', n: 64 },
            { t: 'تمدید اشتراک', n: 41 },
          ].map((r, i, arr) => (
            <div key={r.t} style={{
              display:'flex', alignItems:'center', justifyContent:'space-between',
              padding: '11px 16px', borderTop: i === 0 ? 'none' : `1px solid ${A.line2}`,
            }}>
              <span style={{ fontSize: 12.5, color: A.ink2, fontWeight: 600 }}>{r.t}</span>
              <span className="num" style={{ fontSize: 12, color: A.muted, fontWeight: 700 }}>{r.n}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------
// TICKETS
// ---------------------------------------------------------------------
const AdminTickets = () => {
  const { isMobile, isTablet } = window.useAdminViewport();
  const [tickets, setTickets] = React.useState(window.SEED.tickets || []);
  const [activeId, setActiveId] = React.useState(null);
  const [reply, setReply] = React.useState('');
  const [sf, setSf] = React.useState('همه');
  const [search, setSearch] = React.useState('');

  const tStatus = { 'باز': 'red', 'در حال بررسی': 'amber', 'پاسخ داده شد': 'blue', 'بسته شده': 'gray' };
  const tPrio = { 'بالا': 'red', 'متوسط': 'amber', 'پایین': 'gray' };
  const STATUSES = ['همه', 'باز', 'در حال بررسی', 'پاسخ داده شد', 'بسته شده'];

  // Sync tickets with global seed
  React.useEffect(() => {
    setTickets(window.SEED.tickets || []);
  }, [window.SEED.tickets]);

  // Filter tickets
  const filtered = tickets.filter(t => {
    const matchStatus = sf === 'همه' || t.status === sf;
    const matchSearch = !search || 
      (t.subject && t.subject.toLowerCase().includes(search.toLowerCase())) ||
      (t.user && t.user.toLowerCase().includes(search.toLowerCase())) ||
      (t.id && t.id.toLowerCase().includes(search.toLowerCase()));
    return matchStatus && matchSearch;
  });

  const cur = tickets.find(t => t.id === activeId);

  // Send reply handler
  const handleSendReply = async () => {
    if (!reply.trim() || !activeId) return;
    try {
      const response = await fetch(`/api/tickets/${encodeURIComponent(activeId)}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender_name: 'حسین قاسمی', // active admin user
          sender_role: 'admin',
          message: reply
        })
      });
      if (response.ok) {
        const newMsg = await response.json();
        const updated = tickets.map(t => {
          if (t.id === activeId) {
            return {
              ...t,
              status: 'پاسخ داده شد',
              messages: [...(t.messages || []), newMsg]
            };
          }
          return t;
        });
        setTickets(updated);
        window.SEED.tickets = updated;
        setReply('');
      } else {
        alert('خطا در ارسال پاسخ');
      }
    } catch (e) {
      console.error(e);
      alert('خطا در ارتباط با سرور');
    }
  };

  // Update metadata
  const handleMetadataChange = async (newStatus, newPriority) => {
    if (!activeId || !cur) return;
    try {
      const response = await fetch(`/api/tickets/${encodeURIComponent(activeId)}/metadata`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: newStatus || cur.status,
          priority: newPriority || cur.priority
        })
      });
      if (response.ok) {
        const updatedTicket = await response.json();
        const updated = tickets.map(t => {
          if (t.id === activeId) {
            return {
              ...t,
              status: updatedTicket.status,
              priority: updatedTicket.priority
            };
          }
          return t;
        });
        setTickets(updated);
        window.SEED.tickets = updated;
      }
    } catch (e) {
      console.error(e);
    }
  };

  const [showDetailMobile, setShowDetailMobile] = React.useState(false);

  return (
    <Card padding={0} style={{ height: isMobile ? 'auto' : 'calc(100vh - 140px)', display:'flex', flexDirection:'column' }}>
      <div style={{ display:'grid', gridTemplateColumns: isMobile ? '1fr' : isTablet ? '320px 1fr' : '380px 1fr', flex: 1, minHeight: 0 }}>
        
        {/* Ticket List Panel */}
        {(!isMobile || !showDetailMobile) && (
          <aside style={{
            borderInlineEnd: isMobile ? 'none' : `1px solid ${A.line2}`,
            display:'flex', flexDirection:'column', minHeight: 0,
            background: '#FAFBFD'
          }}>
            <div style={{ padding: '14px 16px', borderBottom: `1px solid ${A.line2}`, display:'flex', flexDirection:'column', gap: 10 }}>
              <div style={{ display:'flex', gap: 6, flexWrap:'wrap' }}>
                {STATUSES.map(s => (
                  <button key={s} onClick={() => setSf(s)} style={{
                    padding: '4px 10px', borderRadius: 999,
                    border: sf === s ? `1px solid ${A.blue}` : `1px solid ${A.line}`,
                    background: sf === s ? A.blueSft : '#fff',
                    color: sf === s ? A.blue : A.body,
                    fontSize: 11.5, fontWeight: 700, cursor:'pointer',
                  }}>{s}</button>
                ))}
              </div>
              <Input placeholder="جستجو در تیکت‌ها…" value={search} onChange={(val) => setSearch(val)} />
            </div>

            <div style={{ overflowY: 'auto', flex: 1 }}>
              {filtered.length === 0 ? (
                <div style={{ padding: 32, textAlign:'center', color: A.muted, fontSize: 13 }}>تیکتی یافت نشد.</div>
              ) : (
                filtered.map(t => {
                  const isActive = t.id === activeId;
                  return (
                    <button key={t.id} onClick={() => { setActiveId(t.id); setShowDetailMobile(true); }} style={{
                      display:'flex', flexDirection:'column', gap: 6,
                      width:'100%', padding: '14px 16px', border:'none', background:'transparent',
                      cursor:'pointer', fontFamily:'inherit', textAlign:'start',
                      borderBottom: `1px solid ${A.line2}`,
                      borderInlineStart: isActive ? `3px solid ${A.blue}` : '3px solid transparent',
                      backgroundColor: isActive ? A.blueTnt : 'transparent',
                      transition: 'background-color .1s'
                    }}>
                      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', width:'100%' }}>
                        <span className="num" style={{
                          fontFamily:'"JetBrains Mono", monospace',
                          fontSize: 11, color: A.muted, fontWeight: 700,
                          background: A.bg, padding: '3px 6px', borderRadius: 4
                        }}>{t.id}</span>
                        <div style={{ display:'flex', gap: 6 }}>
                          <Pill tone={tStatus[t.status]}>{t.status}</Pill>
                          <Pill tone={tPrio[t.priority]}>{t.priority}</Pill>
                        </div>
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: A.ink, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', width:'100%' }}>{t.subject}</div>
                      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', width:'100%', fontSize: 11, color: A.muted }}>
                        <div style={{ display:'flex', alignItems:'center', gap: 6 }}>
                          <Avatar name={t.user} size={20} />
                          <span style={{ fontWeight: 600 }}>{t.user}</span>
                        </div>
                        <span>{t.ago}</span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </aside>
        )}

        {/* Ticket Chat Details Panel */}
        {(!isMobile || showDetailMobile) && (
          <div style={{ display:'flex', flexDirection:'column', minHeight: 0, background: '#fff' }}>
            {cur ? (
              <React.Fragment>
                {/* Header */}
                <div style={{
                  display:'flex', alignItems:'center', justifyContent:'space-between', gap: 12,
                  padding: '16px 20px', borderBottom: `1px solid ${A.line2}`, flexWrap: 'wrap',
                }}>
                  <div style={{ display:'flex', alignItems:'center', gap: 12, minWidth: 0 }}>
                    {isMobile && (
                      <button onClick={() => setShowDetailMobile(false)} style={window.AdminIconRowBtn()}>
                        <AI n="chev-r" size={14} />
                      </button>
                    )}
                    <Avatar name={cur.user} size={36} />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ display:'flex', alignItems:'center', gap: 8 }}>
                        <span style={{ fontSize: 14, fontWeight: 800, color: A.ink }}>{cur.user}</span>
                        <span className="num" style={{ fontFamily:'"JetBrains Mono", monospace', fontSize: 11, color: A.muted }}>{cur.id}</span>
                      </div>
                      <div style={{ fontSize: 11.5, color: A.muted, marginTop: 2 }}>موضوع: {cur.subject}</div>
                    </div>
                  </div>

                  {/* Metadata Controls */}
                  <div style={{ display:'flex', alignItems:'center', gap: 10 }}>
                    <div style={{ display:'flex', flexDirection:'column', gap: 3 }}>
                      <label style={{ fontSize: 9.5, color: A.muted, fontWeight: 700 }}>وضعیت</label>
                      <select
                        value={cur.status}
                        onChange={(e) => handleMetadataChange(e.target.value, null)}
                        style={{ padding: '4px 8px', borderRadius: 8, border: `1px solid ${A.line}`, fontSize: 11.5, fontWeight: 700, outline:'none', cursor:'pointer' }}
                      >
                        <option value="باز">🔴 باز</option>
                        <option value="در حال بررسی">🟡 در حال بررسی</option>
                        <option value="پاسخ داده شد">🔵 پاسخ داده شد</option>
                        <option value="بسته شده">⚫ بسته شده</option>
                      </select>
                    </div>
                    <div style={{ display:'flex', flexDirection:'column', gap: 3 }}>
                      <label style={{ fontSize: 9.5, color: A.muted, fontWeight: 700 }}>اولویت</label>
                      <select
                        value={cur.priority}
                        onChange={(e) => handleMetadataChange(null, e.target.value)}
                        style={{ padding: '4px 8px', borderRadius: 8, border: `1px solid ${A.line}`, fontSize: 11.5, fontWeight: 700, outline:'none', cursor:'pointer' }}
                      >
                        <option value="بالا">🔴 بالا</option>
                        <option value="متوسط">🟡 متوسط</option>
                        <option value="پایین">🟢 پایین</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Messages Chat Area */}
                <div style={{ padding: '20px', overflowY: 'auto', flex: 1, display:'flex', flexDirection:'column', gap: 14, background: '#F8F9FC' }}>
                  {(!cur.messages || cur.messages.length === 0) ? (
                    <div style={{ padding: 48, textAlign:'center', color: A.muted, fontSize: 13 }}>پیامی در این تیکت وجود ندارد.</div>
                  ) : (
                    cur.messages.map((m, idx) => {
                      const isAdmin = m.sender_role === 'admin';
                      return (
                        <div key={m.id || idx} style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: isAdmin ? 'flex-start' : 'flex-end',
                          maxWidth: '75%',
                          alignSelf: isAdmin ? 'flex-start' : 'flex-end'
                        }}>
                          <div style={{
                            padding: '12px 16px',
                            borderRadius: 16,
                            borderTopRightRadius: isAdmin ? 16 : 4,
                            borderTopLeftRadius: isAdmin ? 4 : 16,
                            background: isAdmin ? A.blue : '#fff',
                            color: isAdmin ? '#fff' : A.ink,
                            boxShadow: '0 2px 8px -2px rgba(11,16,32,.08)',
                            border: isAdmin ? 'none' : `1px solid ${A.line}`,
                            fontSize: 13,
                            lineHeight: 1.85,
                            whiteSpace: 'pre-wrap'
                          }}>
                            {m.message}
                          </div>
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                            marginTop: 4,
                            fontSize: 10.5,
                            color: A.muted
                          }}>
                            <span style={{ fontWeight: 700 }}>{m.sender_name}</span>
                            <span>•</span>
                            <span className="num">{m.created_at ? new Date(m.created_at).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }) : 'همین الان'}</span>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Reply Form Footer */}
                <div style={{ padding: 18, borderTop: `1px solid ${A.line2}`, background: A.bg }}>
                  <div style={{ background: '#fff', border: `1px solid ${A.line}`, borderRadius: 12, padding: 12 }}>
                    <textarea
                      value={reply}
                      onChange={(e) => setReply(e.target.value)}
                      rows={3}
                      placeholder={`پاسخ سریع به ${cur.user}…`}
                      style={{
                        width:'100%', border:'none', outline:'none', resize:'vertical',
                        fontFamily:'inherit', fontSize: 13.5, lineHeight: 1.8, color: A.ink,
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendReply();
                        }
                      }}
                    />
                    <div style={{ display:'flex', alignItems:'center', justifyContent:'flex-end', gap: 8, marginTop: 6 }}>
                      <Btn kind="primary" icon="send" onClick={handleSendReply}>ارسال پاسخ</Btn>
                    </div>
                  </div>
                </div>
              </React.Fragment>
            ) : (
              <div style={{ display:'flex', flex: 1, flexDirection:'column', alignItems:'center', justifyContent:'center', padding: 48, color: A.muted, gap: 12 }}>
                <span style={{ width: 64, height: 64, borderRadius: '50%', background: A.blueTnt, color: A.blue, display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <AI n="help" size={28} />
                </span>
                <div style={{ fontSize: 14, fontWeight: 700, color: A.ink }}>مشاهده جزئیات تیکت پشتیبانی</div>
                <div style={{ fontSize: 12 }}>برای شروع گفتگو و پاسخ به تیکت، یکی از موارد لیست سمت راست را انتخاب کنید.</div>
              </div>
            )}
          </div>
        )}

      </div>
    </Card>
  );
};

// ---------------------------------------------------------------------
// MESSAGES (contact form submissions) — inbox view
// ---------------------------------------------------------------------
const AdminMessages = () => {
  const { isMobile, isTablet } = window.useAdminViewport();
  const messages = window.SEED?.messages || [];
  const [active, setActive] = React.useState(messages[0]?.id);
  const cur = messages.find(m => m.id === active);
  const [reply, setReply] = React.useState('');

  // On mobile we show either list OR detail; on desktop both side-by-side.
  const [showDetailMobile, setShowDetailMobile] = React.useState(false);

  React.useEffect(() => {
    if (cur && cur.unread) {
      fetch(`/api/messages/${cur.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ unread: false })
      })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          cur.unread = false;
          window.dispatchEvent(new Event('seed-updated'));
        }
      })
      .catch(err => console.error("Error marking message as read:", err));
    }
  }, [active, cur]);

  return (
    <Card padding={0} style={{ height: isMobile ? 'auto' : 'calc(100vh - 140px)', display:'flex', flexDirection:'column' }}>
      <div style={{ display:'grid', gridTemplateColumns: isMobile ? '1fr' : isTablet ? '300px 1fr' : '340px 1fr', flex: 1, minHeight: 0 }}>
        {/* Inbox list */}
        {(!isMobile || !showDetailMobile) && (
          <aside style={{
            borderInlineEnd: isMobile ? 'none' : `1px solid ${A.line2}`,
            display:'flex', flexDirection:'column', minHeight: 0,
          }}>
            <div style={{ padding: '14px 16px', borderBottom: `1px solid ${A.line2}`, display:'flex', alignItems:'center', gap: 8 }}>
              <Input placeholder="جستجو در پیام‌ها…" />
            </div>
            <div style={{ overflowY: 'auto', flex: 1 }}>
              {messages.map(m => {
                const isActive = m.id === active;
                return (
                  <button key={m.id} onClick={() => { setActive(m.id); setShowDetailMobile(true); }} style={{
                    display:'flex', flexDirection:'column', gap: 6,
                    width:'100%', padding: '14px 16px', border:'none', background:'transparent',
                    cursor:'pointer', fontFamily:'inherit', textAlign:'start',
                    borderBottom: `1px solid ${A.line2}`,
                    borderInlineStart: isActive ? `3px solid ${A.blue}` : '3px solid transparent',
                    backgroundColor: isActive ? A.blueTnt : 'transparent',
                  }}>
                    <div style={{ display:'flex', alignItems:'center', gap: 10, width:'100%' }}>
                      <Avatar name={m.name} size={32} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display:'flex', alignItems:'center', gap: 6 }}>
                          {m.unread && <span style={{ width: 7, height: 7, borderRadius: '50%', background: A.blue, flexShrink: 0 }} />}
                          <span style={{ fontSize: 13, fontWeight: m.unread ? 800 : 700, color: A.ink, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{m.name}</span>
                        </div>
                        <div style={{ fontSize: 11, color: A.muted, marginTop: 1 }}>{m.ago}</div>
                      </div>
                    </div>
                    <div style={{ fontSize: 12.5, fontWeight: m.unread ? 700 : 600, color: A.ink2, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', width:'100%' }}>{m.subject}</div>
                    <div style={{ fontSize: 11.5, color: A.muted, lineHeight: 1.6, overflow:'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{m.preview}</div>
                  </button>
                );
              })}
            </div>
          </aside>
        )}

        {/* Detail */}
        {(!isMobile || showDetailMobile) && cur && (
          <div style={{ display:'flex', flexDirection:'column', minHeight: 0, background: '#fff' }}>
            {/* Top */}
            <div style={{
              display:'flex', alignItems:'center', justifyContent:'space-between', gap: 12,
              padding: '16px 20px', borderBottom: `1px solid ${A.line2}`, flexWrap: 'wrap',
            }}>
              <div style={{ display:'flex', alignItems:'center', gap: 12, minWidth: 0 }}>
                {isMobile && (
                  <button onClick={() => setShowDetailMobile(false)} style={window.AdminIconRowBtn()}>
                    <AI n="chev-r" size={14} />
                  </button>
                )}
                <Avatar name={cur.name} size={40} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 800, color: A.ink }}>{cur.name}</div>
                  <div dir="ltr" style={{ fontSize: 11, color: A.muted, fontFamily:'"JetBrains Mono", ui-monospace, monospace', marginTop: 2 }}>{cur.email}</div>
                </div>
              </div>
              <div style={{ display:'flex', gap: 6 }}>
                <button title="بایگانی" style={window.AdminIconRowBtn()}><AI n="inbox" size={14} /></button>
                <button title="ستاره" style={window.AdminIconRowBtn()}><AI n="star" size={14} /></button>
                <button title="حذف" style={window.AdminIconRowBtn(A.red)}><AI n="trash" size={14} /></button>
              </div>
            </div>

            {/* Body */}
            <div style={{ padding: '20px 20px 0', overflowY: 'auto', flex: 1 }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap: 12, flexWrap:'wrap', marginBottom: 14 }}>
                <div style={{ fontSize: 17, fontWeight: 800, color: A.ink, letterSpacing:'-0.02em' }}>{cur.subject}</div>
                <div style={{ display:'flex', alignItems:'center', gap: 8 }}>
                  <Pill tone="blue">پیام تماس</Pill>
                  <span style={{ fontSize: 11.5, color: A.muted }}>{cur.ago}</span>
                </div>
              </div>
              <div style={{
                padding: 16, borderRadius: 12, background: A.bg, border: `1px solid ${A.line}`,
                fontSize: 13.5, color: A.ink2, lineHeight: 1.9,
              }}>
                <p style={{ margin: 0 }}>{cur.preview} متن کامل پیام در این بخش نمایش داده می‌شود؛ شامل سوالات، اطلاعات تماس و درخواست‌های دقیق کاربر. می‌توانید مستقیماً از همین صفحه به کاربر پاسخ بدهید.</p>
              </div>

              <div style={{ marginTop: 18, display:'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)', gap: 10 }}>
                <InfoKV k="نام" v={cur.name} />
                <InfoKV k="ایمیل" v={cur.email} mono />
                <InfoKV k="تلفن" v={cur.phone} mono />
                <InfoKV k="موضوع" v={cur.subject} />
              </div>
            </div>

            {/* Reply */}
            <div style={{ padding: 18, borderTop: `1px solid ${A.line2}`, background: A.bg }}>
              <div style={{ background: '#fff', border: `1px solid ${A.line}`, borderRadius: 12, padding: 12 }}>
                <textarea
                  value={reply} onChange={(e) => setReply(e.target.value)}
                  rows={3} placeholder={`پاسخ سریع به ${cur.name}…`}
                  style={{
                    width:'100%', border:'none', outline:'none', resize:'vertical',
                    fontFamily:'inherit', fontSize: 13.5, lineHeight: 1.8, color: A.ink,
                  }}
                />
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap: 8, marginTop: 6 }}>
                  <div style={{ display:'flex', gap: 4 }}>
                    {['image','link','doc'].map(i => (
                      <button key={i} style={window.AdminIconRowBtn()}><AI n={i} size={14} /></button>
                    ))}
                  </div>
                  <Btn kind="primary" icon="send">ارسال پاسخ</Btn>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

const InfoKV = ({ k, v, mono }) => (
  <div style={{ padding: 10, borderRadius: 10, background: A.bg, border: `1px solid ${A.line}` }}>
    <div style={{ fontSize: 10.5, color: A.muted, fontWeight: 700, marginBottom: 4 }}>{k}</div>
    <div dir={mono ? 'ltr' : 'rtl'} style={{ fontSize: 12.5, color: A.ink, fontWeight: 700, fontFamily: mono ? '"JetBrains Mono", ui-monospace, monospace' : 'inherit', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{v}</div>
  </div>
);

window.AdminSupport = AdminSupport;
window.AdminTickets = AdminTickets;
window.AdminMessages = AdminMessages;
