'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import {
  BarChart3,
  Copy,
  Download,
  ExternalLink,
  LogOut,
  Mail,
  MessageCircle,
  Plus,
  RefreshCw,
  Shield,
  Ship,
  Trash2,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';
import { DIVISIONS } from '@/lib/i18n/content';
import {
  CARRIER_DB,
  PORT_MAP,
  PORTS,
  ROUTES,
  getCarriersForRoute,
} from '@/lib/tradeRoutes';
import {
  FIRESTORE_DATABASE_ID,
  FIREBASE_PROJECT_ID,
  getFirebaseAuth,
  getFirebaseDb,
  getGoogleProvider,
} from '@/lib/firebase';
import {
  CRM_SOURCES,
  INQUIRY_PRIORITIES,
  INQUIRY_STATUSES,
  buildBuyerReplyMailtoUrl,
  buildBuyerReplyWhatsAppUrl,
  buildInquiriesCsv,
  formatInquirySummary,
  generateInquiryRef,
  type CrmInquiryRecord,
  type InquiryPriority,
  type InquiryRole,
  type InquirySource,
  type InquiryStatus,
} from '@/lib/inquiry';
import styles from './AdminDashboard.module.css';

function formatDateTime(ms?: number, iso?: string): string {
  const val = ms ? new Date(ms) : iso ? new Date(iso) : null;
  if (!val || Number.isNaN(val.getTime())) return '—';
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(val);
  const get = (t: string) => parts.find((p) => p.type === t)?.value || '';
  return `${get('day')} ${get('month')} ${get('year')}, ${get('hour')}:${get('minute')}:${get('second')} WIB`;
}

function mapDoc(id: string, d: Record<string, unknown>): CrmInquiryRecord {
  const ts = d.serverCreatedAt as Timestamp | undefined;
  const upd = d.updatedAt as Timestamp | undefined;
  return {
    id,
    referenceId: String(d.referenceId || id),
    role: (d.role as InquiryRole) || 'buyer',
    fullName: String(d.fullName || ''),
    company: String(d.company || ''),
    email: String(d.email || ''),
    phone: String(d.phone || ''),
    country: String(d.country || ''),
    division: String(d.division || 'General Inquiry'),
    productSpec: String(d.productSpec || ''),
    volume: String(d.volume || ''),
    incoterms: String(d.incoterms || ''),
    destination: String(d.destination || ''),
    paymentTerm: String(d.paymentTerm || ''),
    message: String(d.message || ''),
    lang: d.lang === 'id' ? 'id' : 'en',
    createdAtIso: String(d.createdAtIso || ''),
    status: (d.status as InquiryStatus) || 'new',
    source: (d.source as InquirySource) || 'tradevanc.com',
    priority: (d.priority as InquiryPriority) || 'normal',
    internalNotes: String(d.internalNotes || ''),
    assignedOwner: String(d.assignedOwner || ''),
    serverCreatedAtMs: ts && typeof ts.toMillis === 'function' ? ts.toMillis() : undefined,
    updatedAtMs: upd && typeof upd.toMillis === 'function' ? upd.toMillis() : undefined,
  };
}

export function AdminDashboardView() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState('');

  const [tab, setTab] = useState<'pipeline' | 'carriers' | 'analytics'>('pipeline');
  const [carrierSearch, setCarrierSearch] = useState('');
  const [carrierPortFilter, setCarrierPortFilter] = useState('all');
  const [carrierModeFilter, setCarrierModeFilter] = useState('all');
  const [records, setRecords] = useState<CrmInquiryRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [dataError, setDataError] = useState('');
  const [notice, setNotice] = useState('');

  // Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [divisionFilter, setDivisionFilter] = useState<string>('all');

  // Detail Drawer
  const [selected, setSelected] = useState<CrmInquiryRecord | null>(null);
  const [editStatus, setEditStatus] = useState<InquiryStatus>('new');
  const [editPriority, setEditPriority] = useState<InquiryPriority>('normal');
  const [editOwner, setEditOwner] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  // Manual Entry Modal
  const [showNewModal, setShowNewModal] = useState(false);
  const [newRole, setNewRole] = useState<InquiryRole>('buyer');
  const [newSource, setNewSource] = useState<InquirySource>('whatsapp');
  const [newFullName, setNewFullName] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newCountry, setNewCountry] = useState('');
  const [newDivision, setNewDivision] = useState('Energy & Petroleum');
  const [newProductSpec, setNewProductSpec] = useState('');
  const [newVolume, setNewVolume] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [creating, setCreating] = useState(false);

  const isAuthorizedAdmin =
    Boolean(user) &&
    user?.email?.toLowerCase() === SITE_CONFIG.primaryAdminEmail.toLowerCase() &&
    user?.emailVerified === true;

  const flashNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 3200);
  };

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) {
      setAuthReady(true);
      setAuthError('Firebase Auth is not configured.');
      return;
    }
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  const loadInquiries = useCallback(async () => {
    const db = getFirebaseDb();
    if (!db) return;
    setLoading(true);
    setDataError('');
    try {
      const q = query(
        collection(db, 'inquiries'),
        orderBy('serverCreatedAt', 'desc')
      );
      const snap = await getDocs(q);
      const rows = snap.docs.map((d) => mapDoc(d.id, d.data() as Record<string, unknown>));
      setRecords(rows);
    } catch (err) {
      setDataError(
        err instanceof Error
          ? err.message
          : 'Unable to load inquiries from Firestore.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthorizedAdmin) {
      loadInquiries();
    }
  }, [isAuthorizedAdmin, loadInquiries]);

  const handleSignIn = async () => {
    setAuthError('');
    const auth = getFirebaseAuth();
    if (!auth) return;
    try {
      const res = await signInWithPopup(auth, getGoogleProvider());
      if (
        res.user.email?.toLowerCase() !==
        SITE_CONFIG.primaryAdminEmail.toLowerCase()
      ) {
        await signOut(auth);
        setAuthError(
          `Access denied for ${res.user.email}. Please sign in with the authorized Tradevance owner account (${SITE_CONFIG.primaryAdminEmail}).`
        );
      }
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Google Sign-In failed.'
      );
    }
  };

  const handleSignOut = async () => {
    const auth = getFirebaseAuth();
    if (!auth) return;
    await signOut(auth);
    setRecords([]);
    setSelected(null);
  };

  const openDrawer = (rec: CrmInquiryRecord) => {
    setSelected(rec);
    setEditStatus(rec.status);
    setEditPriority(rec.priority || 'normal');
    setEditOwner(rec.assignedOwner || '');
    setEditNotes(rec.internalNotes || '');
    setConfirmDelete(false);
  };

  const handleSaveChanges = async () => {
    if (!selected) return;
    const db = getFirebaseDb();
    if (!db) return;
    setSaving(true);
    setDataError('');
    try {
      const ref = doc(db, 'inquiries', selected.id);
      await updateDoc(ref, {
        status: editStatus,
        priority: editPriority,
        assignedOwner: editOwner.trim().slice(0, 120),
        internalNotes: editNotes.trim().slice(0, 4000),
        updatedAt: serverTimestamp(),
      });
      const updatedRec: CrmInquiryRecord = {
        ...selected,
        status: editStatus,
        priority: editPriority,
        assignedOwner: editOwner.trim(),
        internalNotes: editNotes.trim(),
        updatedAtMs: Date.now(),
      };
      setRecords((prev) => prev.map((r) => (r.id === updatedRec.id ? updatedRec : r)));
      setSelected(updatedRec);
      flashNotice(`Saved changes for ${selected.referenceId}`);
    } catch (err) {
      setDataError(
        err instanceof Error ? err.message : 'Failed to update record.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!selected) return;
    const db = getFirebaseDb();
    if (!db) return;
    setSaving(true);
    setDataError('');
    try {
      await deleteDoc(doc(db, 'inquiries', selected.id));
      const deletedRef = selected.referenceId;
      setRecords((prev) => prev.filter((r) => r.id !== selected.id));
      setSelected(null);
      flashNotice(`Deleted inquiry ${deletedRef}`);
    } catch (err) {
      setDataError(
        err instanceof Error ? err.message : 'Failed to delete inquiry.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleCreateManual = async (e: React.FormEvent) => {
    e.preventDefault();
    const db = getFirebaseDb();
    if (!db) return;
    setDataError('');
    if (
      newFullName.trim().length < 2 ||
      newCompany.trim().length < 2 ||
      newPhone.trim().length < 5 ||
      newCountry.trim().length < 2 ||
      newMessage.trim().length < 5
    ) {
      setDataError('Please complete all required fields with valid lengths.');
      return;
    }
    setCreating(true);
    try {
      const refId = generateInquiryRef();
      const createdAtIso = new Date().toISOString();
      const docData = {
        referenceId: refId,
        role: newRole,
        fullName: newFullName.trim().slice(0, 160),
        company: newCompany.trim().slice(0, 200),
        email: newEmail.trim().slice(0, 320),
        phone: newPhone.trim().slice(0, 50),
        country: newCountry.trim().slice(0, 100),
        division: newDivision.slice(0, 120),
        productSpec: newProductSpec.trim().slice(0, 400),
        volume: newVolume.trim().slice(0, 160),
        incoterms: 'To Be Discussed',
        destination: '',
        paymentTerm: 'Subject to Contract',
        message: newMessage.trim().slice(0, 5000),
        lang: 'en' as const,
        createdAtIso,
        status: 'new' as InquiryStatus,
        source: newSource,
        priority: 'normal' as InquiryPriority,
        internalNotes: '',
        assignedOwner: SITE_CONFIG.primaryAdminEmail,
        serverCreatedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      const added = await addDoc(collection(db, 'inquiries'), docData);
      const localRec: CrmInquiryRecord = {
        ...docData,
        id: added.id,
        serverCreatedAtMs: Date.now(),
        updatedAtMs: Date.now(),
      };
      setRecords((prev) => [localRec, ...prev]);
      setShowNewModal(false);
      setNewFullName('');
      setNewCompany('');
      setNewEmail('');
      setNewPhone('');
      setNewCountry('');
      setNewProductSpec('');
      setNewVolume('');
      setNewMessage('');
      flashNotice(`Created manual inquiry ${refId}`);
    } catch (err) {
      setDataError(
        err instanceof Error ? err.message : 'Failed to create inquiry.'
      );
    } finally {
      setCreating(false);
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return records.filter((r) => {
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (roleFilter !== 'all' && r.role !== roleFilter) return false;
      if (divisionFilter !== 'all' && r.division !== divisionFilter) return false;
      if (q) {
        const hay = `${r.referenceId} ${r.company} ${r.fullName} ${r.email} ${r.country} ${r.division} ${r.productSpec} ${r.message}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [records, search, statusFilter, roleFilter, divisionFilter]);

  const kpis = useMemo(() => {
    const total = records.length;
    const isNew = records.filter((r) => r.status === 'new').length;
    const active = records.filter((r) =>
      ['contacted', 'qualifying', 'quoted', 'negotiation'].includes(r.status)
    ).length;
    const won = records.filter((r) => r.status === 'won').length;
    return { total, isNew, active, won };
  }, [records]);

  const allCarriers = useMemo(() => Object.values(CARRIER_DB), []);

  const sortedPorts = useMemo(
    () =>
      [...PORTS].sort((a, b) =>
        `${a.name} (${a.country})`.localeCompare(`${b.name} (${b.country})`)
      ),
    []
  );

  const filteredCarriers = useMemo(() => {
    const q = carrierSearch.trim().toLowerCase();
    return allCarriers.filter((c) => {
      if (carrierModeFilter !== 'all' && c.mode !== carrierModeFilter) return false;
      if (!q) return true;
      return `${c.name} ${c.mode} ${c.noteEn} ${c.noteId}`.toLowerCase().includes(q);
    });
  }, [allCarriers, carrierSearch, carrierModeFilter]);

  const allRoutesWithCarriers = useMemo(
    () =>
      ROUTES.map((r) => {
        const from = PORT_MAP.get(r.fromId);
        const to = PORT_MAP.get(r.toId);
        if (!from || !to) return null;
        return {
          key: `${r.fromId}__${r.toId}`,
          route: r,
          from,
          to,
          carriers: getCarriersForRoute(from, to, r.divisions),
        };
      }).filter((x): x is NonNullable<typeof x> => x !== null),
    []
  );

  const filteredCarrierRoutes = useMemo(() => {
    const q = carrierSearch.trim().toLowerCase();
    return allRoutesWithCarriers.filter((item) => {
      if (
        carrierPortFilter !== 'all' &&
        item.from.id !== carrierPortFilter &&
        item.to.id !== carrierPortFilter
      ) {
        return false;
      }
      if (
        carrierModeFilter !== 'all' &&
        !item.carriers.some((c) => c.mode === carrierModeFilter)
      ) {
        return false;
      }
      if (!q) return true;
      const hay = [
        item.from.name,
        item.from.country,
        item.to.name,
        item.to.country,
        item.route.divisions.join(' '),
        item.route.incoterms,
        ...item.carriers.map((c) => `${c.name} ${c.mode}`),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [allRoutesWithCarriers, carrierSearch, carrierPortFilter, carrierModeFilter]);

  const handleExportCarriersCsv = () => {
    const esc = (v: string) => `"${String(v).replace(/"/g, '""')}"`;
    const header = [
      'POL',
      'POL Country',
      'POD',
      'POD Country',
      'Divisions',
      'Transit',
      'Ref Freight / MT',
      'Incoterms',
      'Matched Carriers',
      'Carrier Websites',
    ].join(',');
    const rows = filteredCarrierRoutes.map((item) =>
      [
        item.from.name,
        item.from.country,
        item.to.name,
        item.to.country,
        item.route.divisions.join(' / '),
        item.route.transitDays,
        item.route.freightUsdMt,
        item.route.incoterms,
        item.carriers.map((c) => `${c.name} (${c.mode})`).join(' | '),
        item.carriers.map((c) => c.url).join(' | '),
      ]
        .map(esc)
        .join(',')
    );
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tradevance-carrier-directory-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const breakdowns = useMemo(() => {
    const byStatus: Record<string, number> = {};
    const byDivision: Record<string, number> = {};
    const byRole: Record<string, number> = {};
    for (const r of records) {
      byStatus[r.status] = (byStatus[r.status] || 0) + 1;
      byDivision[r.division || 'Other'] = (byDivision[r.division || 'Other'] || 0) + 1;
      byRole[r.role] = (byRole[r.role] || 0) + 1;
    }
    const sortEntries = (obj: Record<string, number>) =>
      Object.entries(obj).sort((a, b) => b[1] - a[1]);
    return {
      status: sortEntries(byStatus),
      division: sortEntries(byDivision),
      role: sortEntries(byRole),
    };
  }, [records]);

  const handleExportCsv = () => {
    const csv = buildInquiriesCsv(filtered);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateTag = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `tradevance-crm-inquiries-${dateTag}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    flashNotice(`Exported ${filtered.length} records to CSV`);
  };

  if (!authReady) {
    return (
      <section className={styles.shell}>
        <div className="container">
          <div className={styles.authWrap}>
            <p className="section-lead">Verifying authentication session…</p>
          </div>
        </div>
      </section>
    );
  }

  if (!isAuthorizedAdmin) {
    return (
      <section className={styles.shell}>
        <div className="container">
          <div className={styles.authWrap}>
            <div className={styles.authCard}>
              <div className={styles.authBrand}>
                <img
                  src="/images/tradevance-emblem.png"
                  alt="Tradevance Emblem"
                  width={36}
                  height={36}
                />
                <span className="section-index" style={{ marginBottom: 0 }}>
                  Internal Access
                </span>
              </div>
              <h1 className={styles.authTitle}>Tradevance Inquiry CRM</h1>
              <p className={styles.authDesc}>
                Manage incoming B2B RFQs, supplier submissions, status pipelines, internal
                notes, CSV exports, and channel diagnostics for PT Tradevance Global Resources.
              </p>
              <div className={styles.authMeta}>
                Database: <strong>{FIREBASE_PROJECT_ID} / {FIRESTORE_DATABASE_ID}</strong>
                <br />
                Authorized owner: <strong>{SITE_CONFIG.primaryAdminEmail}</strong>
              </div>
              {authError && <div className={styles.alertErr} role="alert">{authError}</div>}
              {user && !isAuthorizedAdmin && (
                <div className={styles.alertErr} role="alert">
                  Signed in as <strong>{user.email}</strong>, which is not authorized for this CRM.
                </div>
              )}
              <button
                type="button"
                id="btn-admin-google-signin"
                onClick={handleSignIn}
                className="btn btn-primary"
              >
                <Shield size={16} />
                Sign In with Google
              </button>
              {user && (
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="btn btn-secondary"
                >
                  Sign Out ({user.email})
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.shell}>
      <div className="container">
        <div className={styles.topBar}>
          <div>
            <span className="section-index" style={{ marginBottom: '0.5rem' }}>
              Internal CRM · {FIRESTORE_DATABASE_ID}
            </span>
            <h1 className={styles.dashTitle}>Trade Inquiries &amp; RFQ Pipeline</h1>
            <p className={styles.dashSub}>
              Project: {FIREBASE_PROJECT_ID} · Signed in as {user?.email}
            </p>
          </div>
          <div className={styles.topActions}>
            <button
              type="button"
              id="btn-crm-refresh"
              onClick={loadInquiries}
              className={`btn btn-secondary ${styles.btnSm}`}
              disabled={loading}
            >
              <RefreshCw size={14} /> Refresh
            </button>
            <button
              type="button"
              id="btn-crm-new"
              onClick={() => setShowNewModal(true)}
              className={`btn btn-primary ${styles.btnSm}`}
            >
              <Plus size={14} /> Log Inquiry
            </button>
            <button
              type="button"
              id="btn-crm-export"
              onClick={handleExportCsv}
              className={`btn btn-secondary ${styles.btnSm}`}
              disabled={filtered.length === 0}
            >
              <Download size={14} /> Export CSV
            </button>
            <button
              type="button"
              id="btn-crm-signout"
              onClick={handleSignOut}
              className={`btn btn-secondary ${styles.btnSm}`}
            >
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        </div>

        {notice && <div className={styles.alertOk} style={{ marginBottom: '1rem' }}>{notice}</div>}
        {dataError && <div className={styles.alertErr} style={{ marginBottom: '1rem' }} role="alert">{dataError}</div>}

        {/* KPI Strip */}
        <div className={styles.kpiGrid}>
          <div className={styles.kpiCell}>
            <span className={styles.kpiLabel}>Total Inquiries</span>
            <span className={styles.kpiValue}>{kpis.total}</span>
            <span className={styles.kpiHint}>All recorded RFQs &amp; partners</span>
          </div>
          <div className={styles.kpiCell}>
            <span className={styles.kpiLabel}>New / Uncontacted</span>
            <span className={styles.kpiValue}>{kpis.isNew}</span>
            <span className={styles.kpiHint}>Requires initial desk response</span>
          </div>
          <div className={styles.kpiCell}>
            <span className={styles.kpiLabel}>Active Pipeline</span>
            <span className={styles.kpiValue}>{kpis.active}</span>
            <span className={styles.kpiHint}>Contacted, quoted &amp; negotiating</span>
          </div>
          <div className={styles.kpiCell}>
            <span className={styles.kpiLabel}>Won / Contracted</span>
            <span className={styles.kpiValue}>{kpis.won}</span>
            <span className={styles.kpiHint}>Proceeded to written contract</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className={styles.tabBar} role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'pipeline'}
            onClick={() => setTab('pipeline')}
            className={`${styles.tabBtn} ${tab === 'pipeline' ? styles.tabBtnActive : ''}`}
          >
            Pipeline &amp; Leads ({filtered.length})
          </button>
          <button
            type="button"
            role="tab"
            id="crm-tab-carriers"
            aria-selected={tab === 'carriers'}
            onClick={() => setTab('carriers')}
            className={`${styles.tabBtn} ${tab === 'carriers' ? styles.tabBtnActive : ''}`}
          >
            <Ship size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }} />
            Carrier Directory ({allCarriers.length} · {allRoutesWithCarriers.length} Routes)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'analytics'}
            onClick={() => setTab('analytics')}
            className={`${styles.tabBtn} ${tab === 'analytics' ? styles.tabBtnActive : ''}`}
          >
            <BarChart3 size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }} />
            Analytics &amp; Integrations
          </button>
        </div>

        {tab === 'pipeline' ? (
          <>
            <div className={styles.filterRow}>
              <input
                type="search"
                id="crm-search"
                placeholder="Search company, name, email, ref, product…"
                className={styles.controlInput}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select
                id="crm-filter-status"
                className={styles.controlSelect}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Statuses</option>
                {INQUIRY_STATUSES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.labelEn}
                  </option>
                ))}
              </select>
              <select
                id="crm-filter-role"
                className={styles.controlSelect}
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
              >
                <option value="all">All Roles</option>
                <option value="buyer">Buyer / Importer</option>
                <option value="supplier">Producer / Supplier</option>
                <option value="partner">Service Partner</option>
                <option value="os">Tradevance OS</option>
              </select>
              <select
                id="crm-filter-division"
                className={styles.controlSelect}
                value={divisionFilter}
                onChange={(e) => setDivisionFilter(e.target.value)}
              >
                <option value="all">All Divisions</option>
                {DIVISIONS.map((d) => (
                  <option key={d.id} value={d.shortTitle.en}>
                    {d.shortTitle.en}
                  </option>
                ))}
                <option value="Charcoal & Carbon Products">Charcoal &amp; Carbon Products</option>
                <option value="Tradevance OS Early Access">Tradevance OS Early Access</option>
                <option value="General Corporate Inquiry">General Corporate Inquiry</option>
              </select>
            </div>

            <div className={styles.tableCard}>
              {loading ? (
                <div className={styles.emptyState}>Loading inquiries from Firestore…</div>
              ) : filtered.length === 0 ? (
                <div className={styles.emptyState}>
                  No inquiries match the current filters. New submissions from{' '}
                  <span className="font-mono">{SITE_CONFIG.displayDomain}/contact/</span> appear here automatically.
                </div>
              ) : (
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Reference / Date</th>
                      <th>Company &amp; Contact</th>
                      <th>Role</th>
                      <th>Division / Volume</th>
                      <th>Status</th>
                      <th>Priority</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((rec) => (
                      <tr key={rec.id} onClick={() => openDrawer(rec)}>
                        <td>
                          <span className={styles.refCode}>{rec.referenceId}</span>
                          <span className={styles.subLine}>
                            {formatDateTime(rec.serverCreatedAtMs, rec.createdAtIso)}
                          </span>
                        </td>
                        <td>
                          <span className={styles.companyName}>{rec.company}</span>
                          <span className={styles.subLine}>
                            {rec.fullName} · {rec.country}
                          </span>
                        </td>
                        <td>
                          <span className={styles.badge}>{rec.role}</span>
                        </td>
                        <td>
                          <span style={{ color: 'var(--ink)' }}>{rec.division}</span>
                          <span className={styles.subLine}>
                            {rec.volume || rec.productSpec || '—'}
                          </span>
                        </td>
                        <td>
                          <span className={`${styles.badge} ${styles[`status_${rec.status}`] || ''}`}>
                            {INQUIRY_STATUSES.find((s) => s.id === rec.status)?.labelEn || rec.status}
                          </span>
                        </td>
                        <td>
                          <span
                            className={`${styles.badge} ${
                              rec.priority === 'urgent'
                                ? styles.priority_urgent
                                : rec.priority === 'high'
                                ? styles.priority_high
                                : ''
                            }`}
                          >
                            {rec.priority || 'normal'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        ) : tab === 'carriers' ? (
          <>
            <div className={styles.panelCard} style={{ marginBottom: '1rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.75rem',
                  marginBottom: '0.85rem',
                }}
              >
                <div>
                  <h2 className={styles.panelTitle} style={{ marginBottom: '0.2rem' }}>
                    Internal Carrier &amp; Route Directory
                  </h2>
                  <p className={styles.subLine}>
                    Confidential team reference — hidden &amp; blurred on the public 3D Earth. Non-endorsed industry references only.
                  </p>
                </div>
                <button
                  type="button"
                  id="btn-crm-export-carriers"
                  onClick={handleExportCarriersCsv}
                  className={`btn btn-secondary ${styles.btnSm}`}
                  disabled={filteredCarrierRoutes.length === 0}
                >
                  <Download size={14} /> Export Routes CSV
                </button>
              </div>

              <div className={styles.filterRow} style={{ marginBottom: 0 }}>
                <input
                  type="search"
                  id="crm-carrier-search"
                  placeholder="Search port, country, carrier name (e.g. Rotterdam, Maersk, UCO)…"
                  className={styles.controlInput}
                  value={carrierSearch}
                  onChange={(e) => setCarrierSearch(e.target.value)}
                />
                <select
                  id="crm-carrier-port"
                  className={styles.controlSelect}
                  value={carrierPortFilter}
                  onChange={(e) => setCarrierPortFilter(e.target.value)}
                >
                  <option value="all">All Ports ({sortedPorts.length} Hubs)</option>
                  {sortedPorts.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — {p.country}
                    </option>
                  ))}
                </select>
                <select
                  id="crm-carrier-mode"
                  className={styles.controlSelect}
                  value={carrierModeFilter}
                  onChange={(e) => setCarrierModeFilter(e.target.value)}
                >
                  <option value="all">All Fleet Modes</option>
                  <option value="Container">Container</option>
                  <option value="Regional Feeder">Regional Feeder</option>
                  <option value="Dry Bulk">Dry Bulk</option>
                  <option value="Liquid Tanker">Liquid Tanker</option>
                </select>
              </div>
            </div>

            <div className={styles.panelCard} style={{ marginBottom: '1.25rem' }}>
              <h2 className={styles.panelTitle}>
                Master Shipping Lines ({filteredCarriers.length} / {allCarriers.length})
              </h2>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Operator</th>
                      <th>Mode</th>
                      <th>Primary Coverage</th>
                      <th>Official Website</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCarriers.map((c) => (
                      <tr key={c.name}>
                        <td>
                          <span className={styles.companyName}>{c.name}</span>
                        </td>
                        <td>
                          <span className={styles.badge}>{c.mode}</span>
                        </td>
                        <td>
                          <span className={styles.subLine}>{c.noteId}</span>
                        </td>
                        <td>
                          <a
                            href={c.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`btn btn-secondary ${styles.btnSm}`}
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                          >
                            Website <ExternalLink size={12} />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className={styles.panelCard}>
              <h2 className={styles.panelTitle}>
                Route-by-Route Carrier Lookup ({filteredCarrierRoutes.length} / {allRoutesWithCarriers.length} Corridors)
              </h2>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Corridor (POL ↔ POD)</th>
                      <th>Transit &amp; Ref. Freight</th>
                      <th>Divisions</th>
                      <th>Matched Reference Operators</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCarrierRoutes.length === 0 ? (
                      <tr>
                        <td colSpan={4}>
                          <span className={styles.subLine}>No matching corridors found.</span>
                        </td>
                      </tr>
                    ) : (
                      filteredCarrierRoutes.map((item) => (
                        <tr key={item.key}>
                          <td>
                            <span className={styles.companyName}>
                              {item.from.name} ↔ {item.to.name}
                            </span>
                            <span className={styles.subLine}>
                              {item.from.country} ↔ {item.to.country}
                            </span>
                          </td>
                          <td>
                            <span className="font-mono" style={{ fontSize: '0.78rem' }}>
                              {item.route.freightUsdMt} / MT
                            </span>
                            <span className={styles.subLine}>
                              {item.route.transitDays} · {item.route.incoterms}
                            </span>
                          </td>
                          <td>
                            <span className={styles.subLine} style={{ textTransform: 'capitalize' }}>
                              {item.route.divisions.join(', ')}
                            </span>
                          </td>
                          <td>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                              {item.carriers.map((c) => (
                                <a
                                  key={c.name}
                                  href={c.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={styles.badge}
                                  style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.28rem',
                                    textDecoration: 'none',
                                  }}
                                  title={`${c.mode} — ${c.noteId}`}
                                >
                                  {c.name}
                                  <ExternalLink size={10} />
                                </a>
                              ))}
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className={styles.analyticsGrid}>
              <div className={styles.panelCard}>
                <h2 className={styles.panelTitle}>By Pipeline Status</h2>
                <div className={styles.barList}>
                  {breakdowns.status.length === 0 ? (
                    <span className={styles.subLine}>No data yet</span>
                  ) : (
                    breakdowns.status.map(([k, count]) => (
                      <div key={k} className={styles.barRow}>
                        <div className={styles.barMeta}>
                          <span style={{ textTransform: 'capitalize' }}>{k}</span>
                          <span className="font-mono">{count}</span>
                        </div>
                        <div className={styles.barTrack}>
                          <div
                            className={styles.barFill}
                            style={{ width: `${Math.max(6, (count / Math.max(1, kpis.total)) * 100)}%` }}
                          />
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className={styles.panelCard}>
                <h2 className={styles.panelTitle}>By Commodity Division</h2>
                <div className={styles.barList}>
                  {breakdowns.division.length === 0 ? (
                    <span className={styles.subLine}>No data yet</span>
                  ) : (
                    breakdowns.division.map(([k, count]) => (
                      <div key={k} className={styles.barRow}>
                        <div className={styles.barMeta}>
                          <span>{k}</span>
                          <span className="font-mono">{count}</span>
                        </div>
                        <div className={styles.barTrack}>
                          <div
                            className={styles.barFill}
                            style={{ width: `${Math.max(6, (count / Math.max(1, kpis.total)) * 100)}%` }}
                          />
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className={styles.panelCard}>
                <h2 className={styles.panelTitle}>By Counterparty Role</h2>
                <div className={styles.barList}>
                  {breakdowns.role.length === 0 ? (
                    <span className={styles.subLine}>No data yet</span>
                  ) : (
                    breakdowns.role.map(([k, count]) => (
                      <div key={k} className={styles.barRow}>
                        <div className={styles.barMeta}>
                          <span style={{ textTransform: 'capitalize' }}>{k}</span>
                          <span className="font-mono">{count}</span>
                        </div>
                        <div className={styles.barTrack}>
                          <div
                            className={styles.barFill}
                            style={{ width: `${Math.max(6, (count / Math.max(1, kpis.total)) * 100)}%` }}
                          />
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div className={styles.integrationGrid}>
              <div className={styles.panelCard}>
                <h2 className={styles.panelTitle}>Live Platform Connections</h2>
                <div className={styles.intRow}>
                  <div>
                    <span className={styles.companyName}>Firestore Database</span>
                    <span className={styles.subLine}>
                      {FIREBASE_PROJECT_ID} / {FIRESTORE_DATABASE_ID} (Jakarta)
                    </span>
                  </div>
                  <span className={`${styles.badge} ${styles.status_won}`}>Connected</span>
                </div>
                <div className={styles.intRow}>
                  <div>
                    <span className={styles.companyName}>Google Analytics 4</span>
                    <span className={styles.subLine}>
                      Measurement ID: {SITE_CONFIG.gaMeasurementId}
                    </span>
                  </div>
                  <span className={`${styles.badge} ${styles.status_won}`}>Active</span>
                </div>
                <div className={styles.intRow}>
                  <div>
                    <span className={styles.companyName}>Formspree Auto-Email</span>
                    <span className={styles.subLine}>
                      Target: {SITE_CONFIG.salesEmail} (NEXT_PUBLIC_FORMSPREE_ENDPOINT)
                    </span>
                  </div>
                  <span
                    className={`${styles.badge} ${
                      SITE_CONFIG.formspreeEndpoint ? styles.status_won : styles.status_quoted
                    }`}
                  >
                    {SITE_CONFIG.formspreeEndpoint ? 'Configured' : 'Optional / Pending'}
                  </span>
                </div>
                <div className={styles.intRow}>
                  <div>
                    <span className={styles.companyName}>Google Sheets + Email Webhook</span>
                    <span className={styles.subLine}>
                      Target: {SITE_CONFIG.salesEmail} (google-apps-script/Code.gs)
                    </span>
                  </div>
                  <span
                    className={`${styles.badge} ${
                      SITE_CONFIG.sheetsWebhookUrl ? styles.status_won : styles.status_quoted
                    }`}
                  >
                    {SITE_CONFIG.sheetsWebhookUrl ? 'Configured' : 'Optional / Pending'}
                  </span>
                </div>
              </div>

              <div className={styles.panelCard}>
                <h2 className={styles.panelTitle}>External Consoles &amp; Traffic</h2>
                <p className={styles.authDesc}>
                  View live visitor counts, countries, top pages, and lead conversion events
                  (filtered by <span className="font-mono">site_property = company_profile</span>)
                  directly in Google Analytics 4.
                </p>
                <div className={styles.actionRow}>
                  <a
                    href="https://analytics.google.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn btn-primary ${styles.btnSm}`}
                  >
                    Open GA4 <ExternalLink size={14} />
                  </a>
                  <a
                    href={`https://console.firebase.google.com/project/${FIREBASE_PROJECT_ID}/firestore/databases/${FIRESTORE_DATABASE_ID}/data`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn btn-secondary ${styles.btnSm}`}
                  >
                    Firestore Console <ExternalLink size={14} />
                  </a>
                  <a
                    href={`https://console.firebase.google.com/project/${FIREBASE_PROJECT_ID}/hosting/sites/tradevance`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn btn-secondary ${styles.btnSm}`}
                  >
                    Hosting Console <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Inquiry Detail Drawer */}
      {selected && (
        <div
          className={styles.backdrop}
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className={styles.drawer}>
            <div className={styles.drawerHead}>
              <div>
                <span className="section-index" style={{ marginBottom: '0.35rem' }}>
                  {selected.referenceId} · {selected.source}
                </span>
                <h2 className={styles.drawerTitle}>{selected.company}</h2>
                <p className={styles.subLine}>
                  {selected.fullName} · {selected.country} · Received{' '}
                  {formatDateTime(selected.serverCreatedAtMs, selected.createdAtIso)}
                  {selected.updatedAtMs
                    ? ` · Updated ${formatDateTime(selected.updatedAtMs)}`
                    : ''}
                </p>
              </div>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setSelected(null)}
                aria-label="Close drawer"
              >
                <X size={18} />
              </button>
            </div>

            <div className={styles.actionRow}>
              <a
                href={buildBuyerReplyWhatsAppUrl(selected)}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn-whatsapp ${styles.btnSm}`}
              >
                <MessageCircle size={14} /> Reply WhatsApp
              </a>
              <a
                href={buildBuyerReplyMailtoUrl(selected)}
                className={`btn btn-primary ${styles.btnSm}`}
              >
                <Mail size={14} /> Reply Email
              </a>
              <button
                type="button"
                className={`btn btn-secondary ${styles.btnSm}`}
                onClick={() => {
                  navigator.clipboard.writeText(formatInquirySummary(selected));
                  flashNotice('Copied formatted RFQ summary');
                }}
              >
                <Copy size={14} /> Copy
              </button>
            </div>

            <div className={styles.detailGrid}>
              <div>
                <span className={styles.detailLabel}>Email</span>
                <span className={styles.detailValue}>{selected.email}</span>
              </div>
              <div>
                <span className={styles.detailLabel}>Phone / WhatsApp</span>
                <span className={styles.detailValue}>{selected.phone}</span>
              </div>
              <div>
                <span className={styles.detailLabel}>Role</span>
                <span className={styles.detailValue} style={{ textTransform: 'capitalize' }}>
                  {selected.role}
                </span>
              </div>
              <div>
                <span className={styles.detailLabel}>Division</span>
                <span className={styles.detailValue}>{selected.division}</span>
              </div>
              <div>
                <span className={styles.detailLabel}>Product / Spec</span>
                <span className={styles.detailValue}>{selected.productSpec || '—'}</span>
              </div>
              <div>
                <span className={styles.detailLabel}>Est. Volume</span>
                <span className={styles.detailValue}>{selected.volume || '—'}</span>
              </div>
              <div>
                <span className={styles.detailLabel}>Incoterms</span>
                <span className={styles.detailValue}>{selected.incoterms || '—'}</span>
              </div>
              <div>
                <span className={styles.detailLabel}>Port / Destination</span>
                <span className={styles.detailValue}>{selected.destination || '—'}</span>
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <span className={styles.detailLabel}>Payment Expectation</span>
                <span className={styles.detailValue}>{selected.paymentTerm || '—'}</span>
              </div>
            </div>

            <div>
              <span className={styles.detailLabel} style={{ marginBottom: '0.45rem' }}>
                Inquiry Message
              </span>
              <div className={styles.messageBox}>{selected.message}</div>
            </div>

            <div className={styles.formGrid2}>
              <div className={styles.fieldGroup}>
                <label htmlFor="crm-edit-status" className={styles.detailLabel}>
                  Pipeline Status
                </label>
                <select
                  id="crm-edit-status"
                  className={styles.controlSelect}
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as InquiryStatus)}
                >
                  {INQUIRY_STATUSES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.labelEn}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.fieldGroup}>
                <label htmlFor="crm-edit-priority" className={styles.detailLabel}>
                  Priority
                </label>
                <select
                  id="crm-edit-priority"
                  className={styles.controlSelect}
                  value={editPriority}
                  onChange={(e) => setEditPriority(e.target.value as InquiryPriority)}
                >
                  {INQUIRY_PRIORITIES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="crm-edit-owner" className={styles.detailLabel}>
                Assigned Owner / PIC
              </label>
              <input
                id="crm-edit-owner"
                type="text"
                maxLength={120}
                className={styles.controlInput}
                value={editOwner}
                onChange={(e) => setEditOwner(e.target.value)}
                placeholder="e.g., Commercial Desk / Yusuf"
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="crm-edit-notes" className={styles.detailLabel}>
                Internal Follow-Up Notes
              </label>
              <textarea
                id="crm-edit-notes"
                maxLength={4000}
                className={styles.fieldTextarea}
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                placeholder="Supplier verification notes, quoted FOB/CIF figure, next call date…"
              />
            </div>

            <div className={styles.actionRow} style={{ justifyContent: 'space-between' }}>
              <button
                type="button"
                id="btn-crm-save"
                onClick={handleSaveChanges}
                className="btn btn-primary"
                disabled={saving}
              >
                {saving ? 'Saving…' : 'Save Updates'}
              </button>

              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className={`btn ${styles.dangerBtn} ${styles.btnSm}`}
                >
                  <Trash2 size={14} /> Delete
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleDelete}
                  className={`btn ${styles.dangerBtn} ${styles.btnSm}`}
                  disabled={saving}
                >
                  Confirm Delete?
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Manual Inquiry Modal */}
      {showNewModal && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowNewModal(false);
          }}
        >
          <form className={styles.modal} onSubmit={handleCreateManual}>
            <div className={styles.drawerHead}>
              <div>
                <span className="section-index" style={{ marginBottom: '0.25rem' }}>
                  Offline / Direct Entry
                </span>
                <h2 className={styles.drawerTitle}>Log New Trade Inquiry</h2>
              </div>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setShowNewModal(false)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className={styles.formGrid2}>
              <div className={styles.fieldGroup}>
                <label className={styles.detailLabel}>Role</label>
                <select
                  className={styles.controlSelect}
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value as InquiryRole)}
                >
                  <option value="buyer">Buyer / Importer</option>
                  <option value="supplier">Producer / Supplier</option>
                  <option value="partner">Service Partner</option>
                  <option value="os">Tradevance OS</option>
                </select>
              </div>
              <div className={styles.fieldGroup}>
                <label className={styles.detailLabel}>Source Channel</label>
                <select
                  className={styles.controlSelect}
                  value={newSource}
                  onChange={(e) => setNewSource(e.target.value as InquirySource)}
                >
                  {CRM_SOURCES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.fieldGroup}>
                <label className={styles.detailLabel}>Full Name *</label>
                <input
                  required
                  className={styles.controlInput}
                  value={newFullName}
                  onChange={(e) => setNewFullName(e.target.value)}
                />
              </div>
              <div className={styles.fieldGroup}>
                <label className={styles.detailLabel}>Company *</label>
                <input
                  required
                  className={styles.controlInput}
                  value={newCompany}
                  onChange={(e) => setNewCompany(e.target.value)}
                />
              </div>
              <div className={styles.fieldGroup}>
                <label className={styles.detailLabel}>Email *</label>
                <input
                  required
                  type="email"
                  className={styles.controlInput}
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                />
              </div>
              <div className={styles.fieldGroup}>
                <label className={styles.detailLabel}>Phone / WhatsApp *</label>
                <input
                  required
                  className={styles.controlInput}
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                />
              </div>
              <div className={styles.fieldGroup}>
                <label className={styles.detailLabel}>Country *</label>
                <input
                  required
                  className={styles.controlInput}
                  value={newCountry}
                  onChange={(e) => setNewCountry(e.target.value)}
                />
              </div>
              <div className={styles.fieldGroup}>
                <label className={styles.detailLabel}>Division</label>
                <select
                  className={styles.controlSelect}
                  value={newDivision}
                  onChange={(e) => setNewDivision(e.target.value)}
                >
                  {DIVISIONS.map((d) => (
                    <option key={d.id} value={d.shortTitle.en}>
                      {d.shortTitle.en}
                    </option>
                  ))}
                  <option value="Charcoal & Carbon Products">Charcoal &amp; Carbon Products</option>
                  <option value="General Corporate Inquiry">General Corporate Inquiry</option>
                </select>
              </div>
              <div className={styles.fieldGroup}>
                <label className={styles.detailLabel}>Product / Spec</label>
                <input
                  className={styles.controlInput}
                  value={newProductSpec}
                  onChange={(e) => setNewProductSpec(e.target.value)}
                />
              </div>
              <div className={styles.fieldGroup}>
                <label className={styles.detailLabel}>Est. Volume</label>
                <input
                  className={styles.controlInput}
                  value={newVolume}
                  onChange={(e) => setNewVolume(e.target.value)}
                />
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.detailLabel}>Inquiry Details *</label>
              <textarea
                required
                className={styles.fieldTextarea}
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
              />
            </div>

            <div className={styles.actionRow}>
              <button type="submit" className="btn btn-primary" disabled={creating}>
                {creating ? 'Creating…' : 'Create CRM Record'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowNewModal(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
