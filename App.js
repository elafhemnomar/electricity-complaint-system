import React, { useState } from 'react';

export default function ElectricityComplaintSystem(){
  const [currentPage, setCurrentPage] = useState('home');
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('en'); // en = English , ar = عربي
  const [complaints, setComplaints] = useState([]);
  const [searchRef, setSearchRef] = useState('');
  const [foundComplaint, setFoundComplaint] = useState(null);
const [formData, setFormData] = useState({
  name: '',
  phone: '',
  address: '',
  type: '',
  description: '',
  lat: null,
  lng: null
});


// 👇 الصقها هنا مباشرة
const handleGetLocation = () => {
  if (!navigator.geolocation) {
    alert('GPS غير مدعوم');
    return;
  }

  navigator.geolocation.getCurrentPosition((position) => {
    const lat = position.coords.latitude;
    const lng = position.coords.longitude;

    setFormData(prev => ({
      ...prev,
      address: `${lat}, ${lng}`,
      lat,
      lng
    }));
  });
};

  const [submissionResult, setSubmissionResult] = useState(null);
const translations = {
  en: {
    title: 'Smart Electricity Complaint System',
    description: 'Report electricity problems easily and track their resolution.',
    submit: 'Submit Complaint',
    submitPageTitle: 'Submit Complaint',
fullName: 'Full Name',
phone: 'Phone Number',
address: 'Address / Location',
gpsBtn: 'Get location from GPS',
  complaintTypes: ['Power Outage','Low Voltage', 'Billing Issue','Meter Problem'],
selectType: 'Select type',
typeOutage: 'Power outage',
typeBilling: 'Billing problem',
typeOther: 'Other',
descriptionLabel: 'Problem Description',
submitBtn: 'Submit Complaint',
successTitle: 'Complaint Submitted Successfully!',
refNumber: 'Your Reference Number',
    track: 'Track Status',
    
trackPageTitle: 'Track Complaint',
enterRef: 'Enter Reference Number',
search: 'Search',
notFound: 'Complaint Not Found',
notFoundDesc: 'Please check the reference number and try again.',
status: 'Status',
category: 'Category',
priority: 'Priority',
department: 'Department',
submitted: 'Submitted',
descriptionLabel: 'Description',
location: 'Location',
adminTitle: 'Admin Panel',
total: 'Total',
pending: 'Pending',
inProgress: 'In Progress',
resolved: 'Resolved',
noComplaints: 'No Complaints Yet',
noComplaintsDesc: 'Complaints will appear here when submitted.',
ref: 'Ref #',
name: 'Name',
category: 'Category',
department: 'Department',
status: 'Status',
actions: 'Actions',
    fastResponse: 'Fast Response',
    fastResponseDesc: 'Priority-based handling',
    realTime: 'Real-time Tracking',
    realTimeDesc: 'Monitor your complaint',
    autoRouting: 'Auto Routing',
    autoRoutingDesc: 'Sends to right department',
    smartClassification: 'Smart Classification',
    smartClassificationDesc: 'Auto-categorizes complaints'
  },
  ar: {
    title: 'نظام إدارة شكاوى الكهرباء الذكي',
    description: 'قم بالإبلاغ عن مشاكل الكهرباء بسهولة وتتبع حلها.',
    submit: 'تقديم شكوى',
    submitPageTitle: 'تقديم شكوى',
fullName: 'الاسم الكامل',
phone: 'رقم الهاتف',
address: 'العنوان / الموقع',
gpsBtn: '📍 جلب العنوان من الموقع',
  complaintTypes: ['انقطاع كهرباء','ضعف فولتية','مشكلة فواتير','مشكلة عداد'],
selectType: 'اختر النوع',
typeOutage: 'انقطاع كهرباء',
typeBilling: 'مشكلة فاتورة',
typeOther: 'أخرى',
descriptionLabel: 'وصف المشكلة',
submitBtn: 'إرسال الشكوى',
successTitle: 'تم إرسال الشكوى بنجاح!',
refNumber: 'رقم الشكوى',
    track: 'تتبع الشكوى',
trackPageTitle: 'تتبع الشكوى',
enterRef: 'أدخل رقم الشكوى',
search: 'بحث',
notFound: 'الشكوى غير موجودة',
notFoundDesc: 'يرجى التأكد من رقم الشكوى والمحاولة مرة أخرى.',
status: 'الحالة',
category: 'التصنيف',
priority: 'الأولوية',
department: 'القسم',
submitted: 'تاريخ التقديم',
descriptionLabel: 'وصف المشكلة',
location: 'الموقع',
adminTitle: 'لوحة التحكم',
total: 'الكل',
pending: 'قيد الانتظار',
inProgress: 'قيد المعالجة',
resolved: 'تم الحل',
noComplaints: 'لا توجد شكاوى',
noComplaintsDesc: 'ستظهر الشكاوى هنا بعد تقديمها.',
ref: 'رقم الشكوى',
name: 'الاسم',
category: 'التصنيف',
department: 'القسم',
status: 'الحالة',
actions: 'إجراءات',
    fastResponse: 'استجابة سريعة',
    fastResponseDesc: 'معالجة حسب الأولوية',
    realTime: 'تتبع فوري',
    realTimeDesc: 'مراقبة الشكوى',
    autoRouting: 'توجيه تلقائي',
    autoRoutingDesc: 'إرسال للقسم المختص',
    smartClassification: 'تصنيف ذكي',
    smartClassificationDesc: 'تصنيف الشكاوى تلقائياً'
  }
};

  const t = translations[language]; 


  // Smart Classification Function
  const classifyComplaint = (description, type) => {
    const text = description.toLowerCase();
    
    if (text.includes('outage') || text.includes('blackout') || text.includes('no power') || text.includes('no electricity') || type === 'outage') {
      return { category: 'Power Outage', department: 'Emergency Response Team', priority: 'High', color: '#ef4444' };
    }
    if (text.includes('voltage') || text.includes('fluctuation') || text.includes('high voltage') || text.includes('low voltage') || type === 'voltage') {
      return { category: 'Voltage Issues', department: 'Technical Department', priority: 'Medium', color: '#f59e0b' };
    }
    if (text.includes('bill') || text.includes('payment') || text.includes('meter') || text.includes('invoice') || text.includes('charge') || type === 'billing') {
      return { category: 'Billing Problems', department: 'Billing Department', priority: 'Low', color: '#3b82f6' };
    }
    if (text.includes('pole') || text.includes('wire') || text.includes('transformer') || text.includes('cable') || text.includes('damage') || type === 'infrastructure') {
      return { category: 'Infrastructure', department: 'Maintenance Team', priority: 'High', color: '#8b5cf6' };
    }
    return { category: 'General Inquiry', department: 'Customer Service', priority: 'Low', color: '#6b7280' };
  };

  // Generate Reference Number
  const generateRefNumber = () => {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `EC-${timestamp}-${random}`;
  };

const handleInputChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};

  const submitComplaint =async () => {
    const { name, phone, address, description } = formData;
    
    if (!name || !phone || !address || !description) {
      alert('Please fill all required fields!');

      return;
      
    
      // ارسال البيانات
  await fetch("http://localhost:3001/complaints", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData)
  });

  // 👇👇 هنا تحطها
  alert("Complaint sent successfully");

};

    const classification = classifyComplaint(description, formData.type);
    const refNumber = generateRefNumber();
    const date = new Date().toLocaleDateString('en-US', { 
      year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
    });

    const newComplaint = {
      ...formData,
      ...classification,
      refNumber,
      date,
      status: 'Pending'
    };

    setComplaints(prev => [newComplaint, ...prev]);
    setSubmissionResult(newComplaint);
    setFormData({ name: '', phone: '', address: '', type: '', description: '' });
  };

  const trackComplaint = () => {
    const found = complaints.find(c => c.refNumber.toLowerCase() === searchRef.toLowerCase());
    setFoundComplaint(found || 'not_found');
  };

  const updateStatus = (refNumber, newStatus) => {
    setComplaints(prev => prev.map(c => 
      c.refNumber === refNumber ? { ...c, status: newStatus } : c
    ));
  };

  // Theme colors
const theme = darkMode ? {
  bg: '#0f172a',
  card: '#1e293b',
  text: '#f1f5f9',
  textMuted: '#94a3b8',
  primary: '#f59e0b',
  primaryHover: '#fbbf24',

  input: '#0b1220',      // ✅ غامق بدل أبيض
  border: '#334155',

  tableHeader: '#334155',
  tableRow: '#1e293b',
  tableRowAlt: '#0f172a'
}
: {
  bg: '#f8fafc',
  card: '#ffffff',
  text: '#0f172a',
  textMuted: '#64748b',
  primary: '#f59e0b',
  primaryHover: '#fbbf24',

  input: '#ffffff',     // ✅ أبيض بالنهاري
  border: '#e2e8f0',

  tableHeader: '#f59e0b',
  tableRow: '#ffffff',
  tableRowAlt: '#fffbeb'
};

  const inputStyle = {
    width: '100%',
    padding: '12px',
    borderRadius: '8px',
    border: `1px solid ${theme.border}`,
    backgroundColor: theme.input,
    color: theme.text,
    fontSize: '16px',
    boxSizing: 'border-box'
  };
 
const gpsBtn = {
  width: '100%',
  padding: 10,
  background: '#2563eb',
  color: 'white',
  border: 'none',
  borderRadius: 8,
  marginBottom: 10,
  cursor: 'pointer'
};

const submitBtn = {
  width: '100%',
  padding: 12,
  background: '#facc15',
  border: 'none',
  borderRadius: 10,
  fontWeight: 'bold',
  cursor: 'pointer'
};

  // Navigation
  const Navigation = () => (
    <nav style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
      {[
        { id: 'home', icon: '🏠', label: t.home },
        { id: 'submit', icon: '📝', label: t.submit },
        { id: 'track', icon: '🔍', label: t.track },
        { id: 'admin', icon: '⚙️', label: t.admin }
      ].map(page => (
        <button
          key={page.id}
          onClick={() => { setCurrentPage(page.id); setSubmissionResult(null); setFoundComplaint(null); }}
          style={{
            padding: '10px 16px',
            backgroundColor: currentPage === page.id ? theme.primary : 'transparent',
            color: currentPage === page.id ? theme.text : theme.text,
            border: `2px solid ${theme.primary}`,
            borderRadius: '25px',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '14px'
          }}
        >
          {page.icon} {page.label}
        </button>
      ))}
    </nav>
  );

  // بعد هذا تبدي الصفحات



// HomePage

const HomePage = () => (
  <div style={{ textAlign: 'center', padding: '20px' }}>
    <div style={{ fontSize: '70px', marginBottom: '15px' }}>⚡️</div>

    <h1 style={{ fontSize: '26px', marginBottom: '10px', color: theme.primary }}>
      {t.title}
    </h1>
    <p style={{ color: theme.textMuted, maxWidth: '500px', margin: '0 auto 30px' }}>
      {t.description}
    </p>

    <div
      style={{
        display: 'flex',
        gap: '15px',
        justifyContent: 'center',
        flexWrap: 'wrap',
        marginBottom: '30px'
      }}
    >
      <button
        onClick={() => setCurrentPage('submit')}
        style={{
          padding: '15px 30px',
          backgroundColor: theme.primary,
          color: theme.text,
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          fontWeight: '600',
          fontSize: '16px'
        }}
      >
        📝 {t.submit}
      </button>

      <button
        onClick={() => setCurrentPage('track')}
        style={{
          padding: '15px 30px',
          backgroundColor: 'transparent',
          color: theme.primary,
          border: `2px solid ${theme.primary}`,
          borderRadius: '8px',
          cursor: 'pointer',
          fontWeight: '600',
          fontSize: '16px'
        }}
      >
        🔍 {t.track}
      </button>
    </div>

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '15px',
        marginTop: '30px'
      }}
    >
      {[
        { icon: '⚡️', title: t.fastResponse, desc: t.fastResponseDesc },
        { icon: '📊', title: t.realTime, desc: t.realTimeDesc },
        { icon: '📍', title: t.autoRouting, desc: t.autoRoutingDesc },
        { icon: '🎯', title: t.smartClassification, desc: t.smartClassificationDesc }
      ].map((feature, i) => (
        <div
          key={i}
          style={{
            padding: '20px',
            backgroundColor: theme.card,
            borderRadius: '12px',
            border: `1px solid ${theme.border}`,
            textAlign: 'center'
          }}
        >
          <div style={{ fontSize: '35px', marginBottom: '10px' }}>
            {feature.icon}
          </div>

          <h3 style={{ color: theme.text, marginBottom: '5px', fontSize: '16px' }}>
            {feature.title}
          </h3>

          <p style={{ color: theme.textMuted, fontSize: '14px', margin: 0 }}>
            {feature.desc}
          </p>
        </div>
      ))}
    </div>
  </div>
);

//Submit Page
const SubmitPage = ({
  t,
  formData,
  handleInputChange,
  submitComplaint,
  handleGetLocation
}) =>  {
  return(
     
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px', color: theme.text }}>
        📝 {t.submitPageTitle}
      </h2>

      <div
        style={{
          backgroundColor: theme.card,
          padding: '25px',
          borderRadius: '15px',
          border: `1px solid ${theme.border}`
        }}
      >
        {/* Full Name */}
        <label style={{ display: 'block', marginBottom: '5px' }}>
          {t.fullName}
        </label>
        <input
          type="text"
          name="name"
          defaultValue={formData.name}
          onBlur={handleInputChange}
          style={inputStyle}
        />

        {/* Phone */}
        <label style={{ display: 'block', margin: '15px 0 5px' }}>
          {t.phone}
        </label>
             <input
          type="tel"
          name="phone"
          defaultValue={formData.phone}
          onBlur={handleInputChange}
          style={inputStyle}
        />

        {/* Address */}
        <label style={{ display: 'block', margin: '15px 0 5px' }}>
          {t.address}
        </label>
        <input
          type="text"
          name="address"
          defaultValue={formData.address}
          onBlur={handleInputChange}
          style={inputStyle}
        />

<button onClick={handleGetLocation}>
  {t.gpsBtn}
</button>

{formData.lat && formData.lng && (
  <iframe
    width="100%"
    height="250"
    style={{
      border: 0,
      borderRadius: 12,
      marginTop: 15
    }}
    loading="lazy"
    src={`https://maps.google.com/maps?q=${formData.lat},${formData.lng}&z=15&output=embed`}
  />
)}



        {/* Type */}
        <label style={{ display: 'block', margin: '15px 0 5px' }}>
          {t.type}
        </label>
        <select
          name="type"
         defaultValue={formData.type}
          onBlur={handleInputChange}
          style={inputStyle}
        >
           <option value="">-- {t.selectType} --</option>
  <option value="outage">{language === 'en' ? 'Power outage' : 'انقطاع كهرباء'}</option>
  <option value="billing">{language === 'en' ? 'Billing problem' : 'مشكلة فاتورة'}</option>
  <option value="other">{language === 'en' ? 'Other' : 'أخرى'}</option>
</select>

        {/* Description */}
        <label style={{ display: 'block', margin: '15px 0 5px' }}>
          {t.descriptionLabel}
        </label>
        <textarea
          name="description"
          rows={4}
         defaultValue={formData.description}
          onBlur={handleInputChange}
          style={{ ...inputStyle, resize: 'vertical' }}
        />

        {/* Submit Button */}
        <button
          onClick={submitComplaint}
          style={{
            width: '100%',
            marginTop: '20px',
            padding: '15px',
            backgroundColor: theme.primary,
            color: theme.text,
            border: 'none',
            borderRadius: '8px',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          {t.submitBtn}
        </button>
      </div>
    </div>
  );
};

  // Track Page
const TrackPage = () => (
  <div style={{ maxWidth: '600px', margin: '0 auto' }}>
    <h2 style={{ textAlign: 'center', color: theme.text, marginBottom: '20px' }}>
      🔍 {t.trackPageTitle}
    </h2>

    <div
      style={{
        backgroundColor: theme.card,
        padding: '25px',
        borderRadius: '15px',
        border: `1px solid ${theme.border}`,
        marginBottom: '20px'
      }}
    >
      <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600' }}>
        {t.enterRef}
      </label>

      <div style={{ display: 'flex', gap: '10px' }}>
        <input
          type="text"
          defaultValue={searchRef}
          onBlur={(e) => setSearchRef(e.target.value)}
          placeholder="EC-XXXXXX-XXX"
          style={{ ...inputStyle, flex: 1 }}
        />
        <button
          onClick={trackComplaint}
          style={{
            padding: '12px 25px',
            backgroundColor: theme.primary,
            color: theme.text,
            border: 'none',
            borderRadius: '8px',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          {t.search}
        </button>
      </div>
    </div>

    {foundComplaint === 'not_found' && (
      <div
        style={{
          backgroundColor: theme.card,
          padding: '30px',
          borderRadius: '15px',
          border: '1px solid #ef4444',
          textAlign: 'center'
        }}
      >
        <h3 style={{ color: '#ef4444' }}>{t.notFound}</h3>
        <p style={{ color: theme.textMuted }}>{t.notFoundDesc}</p>
      </div>
    )}

    {foundComplaint && foundComplaint !== 'not_found' && (
      <div
        style={{
          backgroundColor: theme.card,
          padding: '25px',
          borderRadius: '15px',
          border: `2px solid ${foundComplaint.color}`
        }}
      >
        <div style={{ marginBottom: '15px' }}>
          <strong>{t.status}:</strong> {foundComplaint.status}
        </div>

        <div style={{ marginBottom: '10px' }}>
          <strong>{t.category}:</strong> {foundComplaint.category}
        </div>

        <div style={{ marginBottom: '10px' }}>
          <strong>{t.priority}:</strong> {foundComplaint.priority}
        </div>

        <div style={{ marginBottom: '10px' }}>
          <strong>{t.department}:</strong> {foundComplaint.department}
        </div>

        <div style={{ marginBottom: '10px' }}>
          <strong>{t.submitted}:</strong> {foundComplaint.date}
        </div>

        <div style={{ marginBottom: '10px' }}>
          <strong>{t.descriptionLabel}:</strong>
          <div>{foundComplaint.description}</div>
        </div>

        <div>
          <strong>{t.location}:</strong>
          <div>{foundComplaint.address}</div>
        </div>
      </div>
    )}
  </div>
);

  // Admin Page
    const AdminPage = () => {
  const stats = {
    total: complaints.length,
    pending: complaints.filter(c => c.status === 'Pending').length,
    inProgress: complaints.filter(c => c.status === 'In Progress').length,
    resolved: complaints.filter(c => c.status === 'Resolved').length
  };

  return (
    <div>
      <h2 style={{ textAlign: 'center', color: theme.text, marginBottom: '20px' }}>
        ⚙️ {t.adminTitle}
      </h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
          gap: '15px',
          marginBottom: '25px'
        }}
      >
        {[
          { label: t.total, value: stats.total },
          { label: t.pending, value: stats.pending },
          { label: t.inProgress, value: stats.inProgress },
          { label: t.resolved, value: stats.resolved }
        ].map((stat, i) => (
          <div
            key={i}
            style={{
              backgroundColor: theme.card,
              padding: '20px',
              borderRadius: '12px',
              border: `1px solid ${theme.border}`,
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '28px', fontWeight: 'bold', color: theme.primary }}>
              {stat.value}
            </div>
            <div style={{ color: theme.textMuted }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {complaints.length === 0 ? (
        <div
          style={{
            backgroundColor: theme.card,
            padding: '40px',
            borderRadius: '15px',
            border: `1px solid ${theme.border}`,
            textAlign: 'center'
          }}
        >
          <h3>{t.noComplaints}</h3>
          <p style={{ color: theme.textMuted }}>{t.noComplaintsDesc}</p>
        </div>
      ) : (
        <div
          style={{
            backgroundColor: theme.card,
            borderRadius: '15px',
            overflow: 'hidden',
            border: `1px solid ${theme.border}`
          }}
        >
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: theme.tableHeader }}>
                <th>{t.ref}</th>
                <th>{t.name}</th>
                <th>{t.category}</th>
                <th>{t.department}</th>
                <th>{t.status}</th>
                <th>{t.actions}</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map((c, i) => (
                <tr key={i}>
                  <td>{c.refNumber}</td>
                  <td>{c.name}</td>
                  <td>{c.category}</td>
                  <td>{c.department}</td>
                  <td>{c.status}</td>
                  <td>
                    <select
                      value={c.status}
                      onChange={(e) => updateStatus(c.refNumber, e.target.value)}
                    >
                      <option value="Pending">{t.pending}</option>
                      <option value="In Progress">{t.inProgress}</option>
                      <option value="Resolved">{t.resolved}</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

 return (
  <div
    dir={language === 'ar' ? 'rtl' : 'ltr'}
    style={{
      minHeight: '100vh',
      backgroundColor: theme.bg,
      color: theme.text,   // ⭐⭐⭐ هذا أهم سطر
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}
  >
      <div style={{ maxWidth: '950px', margin: '0 auto' }}>
        <header style={{
          textAlign: 'center', marginBottom: '20px', padding: '20px',
          backgroundColor: theme.card, borderRadius: '15px', border: `1px solid ${theme.border}`
        }}>
          <h1 style={{ color: theme.primary, margin: '0 0 5px 0', fontSize: '22px' }}>
            ⚡️ {t.title}
          </h1>
          <p style={{ color: theme.textMuted, margin: 0, fontSize: '13px' }}>
            Built with Node.js + Express.js Framework
          </p>
          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              marginTop: '12px', padding: '8px 18px',
              backgroundColor: darkMode ? '#fbbf24' : '#1e293b',
              color: darkMode ? theme.text : '#fff',
              border: 'none', borderRadius: '20px', cursor: 'pointer', fontWeight: '600'
            }}
          >
            {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>

          <button

 onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
  style={{
    marginTop: '10px',
    marginLeft: '10px',
    padding: '8px 18px',
    backgroundColor: theme.primary,
    color: theme.text,
    border: 'none',
    borderRadius: '20px',
    cursor: 'pointer',
    fontWeight: '600'
  }}
>
  🌐 {language === 'en' ? 'العربية' : 'English'}
</button>
        </header>

        <Navigation />

        <main style={{
          backgroundColor: theme.card, padding: '25px', borderRadius: '15px',
          border: `1px solid ${theme.border}`
        }}>
          {currentPage === 'home' && <HomePage />}
          {currentPage === 'submit' && <SubmitPage
          t={t}
  formData={formData}
  handleInputChange={handleInputChange}
  submitComplaint={submitComplaint}
  handleGetLocation={handleGetLocation}
/>
      }
          {currentPage === 'track' && <TrackPage />}
          {currentPage === 'admin' && <AdminPage />}
        </main>

        <footer style={{ textAlign: 'center', marginTop: '20px', padding: '15px', color: theme.textMuted, fontSize: '13px' }}>
          <p>Student: Lania Yousif & Elaf hemn | University of Kirkuk | 2025-2026</p>
        </footer>
      </div>
    </div>
  );
}
