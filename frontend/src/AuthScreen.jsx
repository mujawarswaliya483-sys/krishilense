import React, { useState } from 'react'
import { ArrowRight, CalendarDays, Check, Globe2, Leaf, LockKeyhole, Mail, MapPin, Phone, ShieldCheck, Sparkles, Sprout, TrendingUp } from 'lucide-react'
import heroCropImg from './assets/farmer_in_field.jpg'

const words = {
  en: {
    signIn: 'Sign in',
    signUp: 'Sign up',
    welcome: 'Welcome to KrishiLens',
    signinIntro: 'Enter your details to access personalized crop, harvest, and mandi intelligence.',
    signupTitle: 'Create your farmer profile',
    signupIntro: 'Add your farm details to get tailored soybean yield and market advisories.',
    name: 'Farmer name',
    namePh: 'Enter your full name',
    email: 'Email address',
    emailPh: 'Enter your email address',
    mobile: 'Mobile number',
    mobilePh: 'Enter your mobile number',
    password: 'Password',
    passwordPh: 'Enter your password',
    farmerId: 'Farmer ID (optional)',
    farmerIdPh: 'e.g. MH-SAN-001',
    location: 'Farm location',
    locationPh: 'e.g. Miraj, Sangli',
    signInAction: 'Continue to KrishiLens',
    signUpAction: 'Create profile & continue',
    demoAction: 'Try Instant Demo',
    noAccount: 'New to KrishiLens?',
    hasAccount: 'Already have a profile?',
    create: 'Create profile',
    return: 'Sign in instead',
    demoNote: 'Your details stay private in this browser session.',
    workspaceNote: 'Your profile details stay in this session to personalize taluka and language settings.',
    identity: 'Crop-to-Market Decision Support',
    insight: 'See your crop through a different lens.',
    summary: 'Plan sowing, track crop health, predict your harvest window, and decide when to sell across Sangli APMC markets — all in one place.',
    featureLabel: 'WHAT KRISHILENS BRINGS TOGETHER',
    featureCrop: 'Crop condition',
    featureCropNote: 'Satellite NDVI & live Sangli weather context',
    featureHarvest: 'Expected harvest',
    featureHarvestNote: 'Calibrated harvest window & yield estimate',
    featureMarket: 'Market intelligence',
    featureMarketNote: 'Hold vs. sell signals with storage cost math',
    stat1Label: 'Coverage',
    stat1Val: '10 Talukas',
    stat2Label: 'Historical Data',
    stat2Val: '2017–2026',
    stat3Label: 'Languages',
    stat3Val: 'EN · मर · हिं'
  },
  mr: {
    signIn: 'साइन इन',
    signUp: 'नोंदणी',
    welcome: 'KrishiLens मध्ये स्वागत आहे',
    signinIntro: 'तुमच्या पिकाचा, कापणीचा आणि बाजारभावाचा अंदाज पाहण्यासाठी माहिती भरा.',
    signupTitle: 'शेतकरी प्रोफाइल तयार करा',
    signupIntro: 'सोयाबीन उत्पादन आणि बाजार सल्ल्यासाठी तुमची माहिती भरा.',
    name: 'शेतकऱ्याचे नाव',
    namePh: 'तुमचे पूर्ण नाव लिहा',
    email: 'ईमेल पत्ता',
    emailPh: 'तुमचा ईमेल पत्ता लिहा',
    mobile: 'मोबाईल क्रमांक',
    mobilePh: 'तुमचा मोबाईल क्रमांक लिहा',
    password: 'पासवर्ड',
    passwordPh: 'तुमचा पासवर्ड लिहा',
    farmerId: 'शेतकरी आयडी (ऐच्छिक)',
    farmerIdPh: 'उदा. MH-SAN-001',
    location: 'शेताचे ठिकाण',
    locationPh: 'उदा. मिरज, सांगली',
    signInAction: 'KrishiLens सुरू करा',
    signUpAction: 'प्रोफाइल तयार करा',
    demoAction: 'त्वरित डेमो पहा',
    noAccount: 'KrishiLens वर नवीन आहात?',
    hasAccount: 'आधीच प्रोफाइल आहे?',
    create: 'प्रोफाइल तयार करा',
    return: 'साइन इन करा',
    demoNote: 'तुमची माहिती या ब्राउझर सत्रात सुरक्षित राहते.',
    workspaceNote: 'तुमची माहिती तालुका आणि भाषा निवडण्यासाठी या सत्रात वापरली जाते.',
    identity: 'पीक ते बाजार निर्णय सहाय्य',
    insight: 'तुमच्या पिकाकडे नव्या नजरेने पाहा.',
    summary: 'पिकाची स्थिती, अपेक्षित कापणीची तारीख आणि सांगली बाजार समितीचे दर एकाच ठिकाणी मिळवा.',
    featureLabel: 'KRISHILENS काय जोडते',
    featureCrop: 'पीक स्थिती',
    featureCropNote: 'उपग्रह NDVI आणि सांगली हवामान संदर्भ',
    featureHarvest: 'अपेक्षित कापणी',
    featureHarvestNote: 'अचूक कापणी कालावधी व उत्पादन अंदाज',
    featureMarket: 'बाजार माहिती',
    featureMarketNote: 'साठवणूक खर्चानुसार विक्री व साठवणूक सल्ला',
    stat1Label: 'क्षेत्र',
    stat1Val: '१० तालुके',
    stat2Label: 'ऐतिहासिक डेटा',
    stat2Val: '२०१७–२०२६',
    stat3Label: 'भाषा',
    stat3Val: 'EN · मर · हिं'
  },
  hi: {
    signIn: 'साइन इन',
    signUp: 'साइन अप',
    welcome: 'KrishiLens में आपका स्वागत है',
    signinIntro: 'अपनी फसल, कटाई और मंडी सलाह देखने के लिए विवरण दर्ज करें।',
    signupTitle: 'किसान प्रोफ़ाइल बनाएँ',
    signupIntro: 'सोयाबीन उपज और बाज़ार सलाह के लिए अपने खेत की जानकारी भरें।',
    name: 'किसान का नाम',
    namePh: 'अपना पूरा नाम लिखें',
    email: 'ईमेल पता',
    emailPh: 'अपना ईमेल पता लिखें',
    mobile: 'मोबाइल नंबर',
    mobilePh: 'अपना मोबाइल नंबर लिखें',
    password: 'पासवर्ड',
    passwordPh: 'अपना पासवर्ड लिखें',
    farmerId: 'किसान आईडी (वैकल्पिक)',
    farmerIdPh: 'जैसे MH-SAN-001',
    location: 'खेत का स्थान',
    locationPh: 'जैसे मिरज, सांगली',
    signInAction: 'KrishiLens में आगे बढ़ें',
    signUpAction: 'प्रोफ़ाइल बनाएँ और आगे बढ़ें',
    demoAction: 'त्वरित डेमो देखें',
    noAccount: 'KrishiLens पर नए हैं?',
    hasAccount: 'पहले से प्रोफ़ाइल है?',
    create: 'प्रोफ़ाइल बनाएँ',
    return: 'साइन इन करें',
    demoNote: 'आपकी जानकारी आपके ब्राउज़र सत्र में सुरक्षित रहती है।',
    workspaceNote: 'आपकी जानकारी तहसील और भाषा सेटिंग्स के लिए इस सत्र में रहती है।',
    identity: 'फसल से बाज़ार तक निर्णय सहायता',
    insight: 'अपनी फसल को एक नए नज़रिए से देखें।',
    summary: 'फसल की स्थिति, संभावित कटाई और सांगली मंडी की कीमतों की तुलना एक ही स्थान पर करें।',
    featureLabel: 'KRISHILENS क्या जोड़ता है',
    featureCrop: 'फसल की स्थिति',
    featureCropNote: 'उपग्रह NDVI और सांगली मौसम संदर्भ',
    featureHarvest: 'संभावित कटाई',
    featureHarvestNote: 'अनुमानित कटाई अवधि और उपज',
    featureMarket: 'बाज़ार की जानकारी',
    featureMarketNote: 'भंडारण लागत के साथ बेचने या रोकने की सलाह',
    stat1Label: 'कवरेज',
    stat1Val: '10 तहसील',
    stat2Label: 'डेटा अवधि',
    stat2Val: '2017–2026',
    stat3Label: 'भाषाएँ',
    stat3Val: 'EN · मर · हिं'
  }
}

const languages = [
  { value: 'en', label: 'English' },
  { value: 'mr', label: 'मराठी' },
  { value: 'hi', label: 'हिन्दी' }
]

function Field({ label, icon: Icon, type = 'text', placeholder, autoComplete, name, required = false }) {
  return (
    <label className="auth-field">
      <span>{label}</span>
      <div className="auth-input-wrap">
        <Icon size={17} />
        <input
          name={name}
          type={type}
          placeholder={placeholder || label}
          autoComplete={autoComplete}
          required={required}
        />
      </div>
    </label>
  )
}

export default function AuthScreen({ onComplete, language, setLanguage }) {
  const [mode, setMode] = useState('signin')
  const copy = words[language] || words.en

  const submit = e => {
    e.preventDefault()
    const values = Object.fromEntries(new FormData(e.currentTarget).entries())
    onComplete({
      name: values.name?.trim() || 'Farmer',
      email: values.email?.trim() || '',
      mobile: values.mobile?.trim() || '',
      farmerId: values.farmerId?.trim() || '',
      location: values.location?.trim() || 'Miraj, Sangli'
    }, language)
  }

  const quickDemo = () => {
    onComplete({
      name: 'Demo Farmer',
      email: 'demo@krishilens.in',
      mobile: '9876543210',
      farmerId: 'MH-SAN-001',
      location: 'Miraj, Sangli'
    }, language)
  }

  return (
    <main className="auth-page" lang={language}>
      <section className="auth-story">
        <div className="auth-brand">
          <span className="auth-brand-icon"><Sprout size={21} /></span>
          <span>Krishi<span>Lens</span></span>
          <i>{copy.identity}</i>
        </div>

        <div className="auth-story-inner">
          <div className="auth-story-copy">
            <span className="auth-tag"><Leaf size={13} />Sangli District · Kharif 2026</span>
            <h1>{copy.insight}</h1>
            <p>{copy.summary}</p>
          </div>

          <div className="auth-hero-visual">
            <img src={heroCropImg} alt="Soybean farmer in Sangli field" />
            <div className="auth-hero-overlay">
              <div className="auth-stat-pill">
                <small>{copy.stat1Label}</small>
                <strong>{copy.stat1Val}</strong>
              </div>
              <div className="auth-stat-pill">
                <small>{copy.stat2Label}</small>
                <strong>{copy.stat2Val}</strong>
              </div>
              <div className="auth-stat-pill">
                <small>{copy.stat3Label}</small>
                <strong>{copy.stat3Val}</strong>
              </div>
            </div>
          </div>

          <div className="auth-sample">
            <span className="eyebrow">{copy.featureLabel}</span>
            <div className="auth-features">
              <div>
                <span className="auth-feature-icon"><Leaf size={16} /></span>
                <span><b>{copy.featureCrop}</b><small>{copy.featureCropNote}</small></span>
              </div>
              <div>
                <span className="auth-feature-icon"><CalendarDays size={16} /></span>
                <span><b>{copy.featureHarvest}</b><small>{copy.featureHarvestNote}</small></span>
              </div>
              <div>
                <span className="auth-feature-icon"><TrendingUp size={16} /></span>
                <span><b>{copy.featureMarket}</b><small>{copy.featureMarketNote}</small></span>
              </div>
            </div>
          </div>
        </div>

        <footer className="auth-story-footer">
          <span>© 2026 KrishiLens</span>
          <span>{copy.identity}</span>
        </footer>
      </section>

      <section className="auth-main">
        <div className="auth-main-top">
          <span className="auth-mobile-brand"><Sprout size={20} /> Krishi<span>Lens</span></span>
          <label className="language-select">
            <Globe2 size={16} />
            <select aria-label="Select language" value={language} onChange={e => setLanguage(e.target.value)}>
              {languages.map(l => <option value={l.value} key={l.value}>{l.label}</option>)}
            </select>
          </label>
        </div>

        <div className="auth-card">
          <div className="auth-card-head">
            <span className="eyebrow">{copy.identity.toUpperCase()}</span>
            <h2>{mode === 'signin' ? copy.welcome : copy.signupTitle}</h2>
            <p>{mode === 'signin' ? copy.signinIntro : copy.signupIntro}</p>
          </div>

          <div className="auth-tabs">
            <button type="button" className={mode === 'signin' ? 'selected' : ''} onClick={() => setMode('signin')}>{copy.signIn}</button>
            <button type="button" className={mode === 'signup' ? 'selected' : ''} onClick={() => setMode('signup')}>{copy.signUp}</button>
          </div>

          <form className="auth-form" onSubmit={submit}>
            {mode === 'signup' && (
              <Field name="farmerId" label={copy.farmerId} icon={ShieldCheck} placeholder={copy.farmerIdPh} autoComplete="off" />
            )}
            <Field name="name" label={copy.name} icon={Leaf} placeholder={copy.namePh} autoComplete="name" required />
            <Field name="mobile" label={copy.mobile} icon={Phone} type="tel" placeholder={copy.mobilePh} autoComplete="tel" required />
            <Field name="email" label={copy.email} icon={Mail} type="email" placeholder={copy.emailPh} autoComplete="email" />
            {mode === 'signin' && (
              <Field name="password" label={copy.password} icon={LockKeyhole} type="password" placeholder={copy.passwordPh} autoComplete="current-password" />
            )}
            {mode === 'signup' && (
              <>
                <Field name="location" label={copy.location} icon={MapPin} placeholder={copy.locationPh} autoComplete="address-level2" />
                <div className="auth-demo-note"><span className="note-mark">i</span>{copy.workspaceNote}</div>
              </>
            )}

            <button className="auth-submit" type="submit">
              {mode === 'signin' ? copy.signInAction : copy.signUpAction}
              <ArrowRight size={17} />
            </button>

            <button type="button" className="auth-demo-btn" onClick={quickDemo}>
              <Sparkles size={15} />
              {copy.demoAction}
            </button>
          </form>

          <div className="auth-switch">
            {mode === 'signin'
              ? <>{copy.noAccount} <button type="button" onClick={() => setMode('signup')}>{copy.create}</button></>
              : <>{copy.hasAccount} <button type="button" onClick={() => setMode('signin')}>{copy.return}</button></>}
          </div>

          <div className="auth-privacy"><Check size={15} />{copy.demoNote}</div>
        </div>

        <div className="auth-foot-mobile">KrishiLens · {copy.identity}</div>
      </section>
    </main>
  )
}


