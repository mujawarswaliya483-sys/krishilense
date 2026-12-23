import React, { useState } from 'react'
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  Compass,
  Crosshair,
  Leaf,
  LogOut,
  MapPin,
  RefreshCw,
  ShieldCheck,
  Sprout,
  TrendingUp
} from 'lucide-react'
import farmerInspecting from './assets/farmer_inspecting_crop.jpg'
import soybeanCloseup from './assets/soybean_crop_closeup.jpg'
import { useApp } from './context/AppContext'

const copy = {
  en: {
    logo: 'Crop-to-Market Decision Support',
    signout: 'Sign out',
    welcomeKicker: 'AI-POWERED CROP INTELLIGENCE',
    welcomeTitle: 'Analyze your crop. Plan your harvest. Sell smarter.',
    welcomeBody: 'KrishiLens delivers tailored agronomic intelligence, yield forecasts, and Sangli mandi timing for Maharashtra soybean farmers.',
    analyze: 'Analyze Your Crop',
    time: 'Takes ~2 minutes • Calibrated for Sangli district',
    step1: 'Understand Crop Condition',
    step1d: 'Real-time vegetative vigor and growth stage intelligence.',
    step2: 'Plan Around Harvest',
    step2d: 'Calibrated harvest dates, yield ranges, and production quintals.',
    step3: 'Compare Market Options',
    step3d: 'APMC prices, storage costs vs holding gains, and selling signals.',
    trust: 'Trained on 2017–2026 Sangli Kharif observations & APMC Mandi trends',
    back: 'Back',
    formKicker: 'FARM PROFILE & ML INTAKE',
    formTitle: 'Enter your farm details',
    formBody: 'Provide your crop and soil parameters to run the Soybean ML model for your taluka.',
    farmLocation: 'Farm location',
    farmPlaceholder: 'e.g. Miraj, Sangli',
    taluka: 'Taluka in Sangli',
    talukaPlaceholder: 'Select taluka',
    crop: 'Selected crop',
    soil: 'Soil type',
    variety: 'Soybean variety',
    acres: 'Farm size (Acres)',
    sowingDate: 'Sowing date',
    storageCost: 'Storage cost (₹/q/mo)',
    interestRate: 'Interest rate (%/mo)',
    chooseCrop: 'Select a crop',
    soybean: 'Soybean',
    liveLocation: 'GPS Coordinates',
    liveHelp: 'Detect farm latitude & longitude',
    locate: 'Detect Location',
    locating: 'Locating...',
    located: 'GPS locked',
    denied: 'Location access denied. Using district center.',
    unavailable: 'GPS unavailable. Using default coordinates.',
    formNote: 'Your farm parameters run directly on our calibrated Soybean ML model.',
    submit: 'Run Crop Analysis',
    analyzing: 'Running Soybean ML Model...',
    readyKicker: 'AI ADVISORY GENERATED',
    readyTitle: 'Your crop intelligence is ready',
    readyBody: 'We have processed your farm inputs with Sangli district agro-climatic curves and APMC mandi forecasts.',
    readyCrop: 'Crop Health Status',
    readyYield: 'Expected Yield',
    readyHarvest: 'Harvest Window',
    readyDecision: 'Selling Strategy',
    edit: 'Edit farm details',
    workspace: 'Open Farm Workspace',
    readyDisclaimer: 'Calibrated for Sangli district talukas using 2017–2026 APMC and weather data.'
  },
  mr: {
    logo: 'पिकापासून बाजारापर्यंत निर्णय साहाय्य',
    signout: 'बाहेर पडा',
    welcomeKicker: 'कृषी बुद्धिमत्ता (AI)',
    welcomeTitle: 'पिकाचे विश्लेषण करा. कापणीचे नियोजन करा. नफा वाढवा.',
    welcomeBody: 'सांगली जिल्ह्यातील सोयाबीन शेतकऱ्यांसाठी कापणीची तारीख, उत्पादन अंदाज आणि बाजारभाव मार्गदर्शन.',
    analyze: 'पिकाचे विश्लेषण करा',
    time: 'फक्त २ मिनिटे • सांगली जिल्ह्यासाठी विशेष तयार',
    step1: 'पिकाची स्थिती समजून घ्या',
    step1d: 'उपग्रह निरीक्षण व वाढीचा अचूक टप्पा.',
    step2: 'कापणीचे नियोजन',
    step2d: 'अपेक्षित कापणीची तारीख व क्विंटलमध्ये उत्पादनाचा अंदाज.',
    step3: 'बाजार पर्याय तपासा',
    step3d: 'सांगली बाजार समितीचे दर आणि साठवणुकीचा नफा-तोटा.',
    trust: 'सांगली कृषी उत्पन्न बाजार समिती व २०१७-२०२६ हवामान नोंदींवर आधारित',
    back: 'मागे',
    formKicker: 'शेत माहिती व इनपुट',
    formTitle: 'तुमच्या शेताचा तपशील भरा',
    formBody: 'तुमच्या तालुक्यासाठी सोयाबीन मॉडेल चालवण्यासाठी खालील माहिती द्या.',
    farmLocation: 'शेताचे ठिकाण',
    farmPlaceholder: 'उदा. मिरज, सांगली',
    taluka: 'तालुका',
    talukaPlaceholder: 'तालुका निवडा',
    crop: 'पीक',
    soil: 'मातीचा प्रकार',
    variety: 'सोयाबीन वाण',
    acres: 'क्षेत्र (एकरात)',
    sowingDate: 'पेरणीची तारीख',
    storageCost: 'साठवणूक खर्च (₹/क्विंटल/महिना)',
    interestRate: 'व्याज दर (%/महिना)',
    chooseCrop: 'पीक निवडा',
    soybean: 'सोयाबीन',
    liveLocation: 'जीपीएस स्थान',
    liveHelp: 'अचूक अक्षांश व रेखांश मिळवा',
    locate: 'स्थान शोधा',
    locating: 'शोधत आहे...',
    located: 'जीपीएस नोंदवले',
    denied: 'परवानगी नाकारली.',
    unavailable: 'जीपीएस अनुपलब्ध.',
    formNote: 'तुमची माहिती थेट आमच्या सोयाबीन एमएल मॉडेलवर प्रक्रिया केली जाते.',
    submit: 'विश्लेषण सुरू करा',
    analyzing: 'मॉडेल चालवत आहे...',
    readyKicker: 'सल्ला तयार आहे',
    readyTitle: 'तुमचा शेती सल्ला तयार झाला आहे',
    readyBody: 'आम्ही तुमच्या शेताच्या माहितीवर सांगली हवामान व बाजारभावाच्या आधारे विश्लेषण पूर्ण केले आहे.',
    readyCrop: 'पिकाची स्थिती',
    readyYield: 'अपेक्षित उत्पादन',
    readyHarvest: 'कापणीची वेळ',
    readyDecision: 'विक्री सल्ला',
    edit: 'माहिती बदला',
    workspace: 'डॅशबोर्ड उघडा',
    readyDisclaimer: 'सांगली जिल्ह्यातील तालुक्यांसाठी तयार केलेले मॉडेल.',
    varieties: {
      'early': 'लवकर (९० दिवस, उदा. JS 93-05)',
      'medium': 'मध्यम (१०० दिवस, उदा. JS 335)',
      'late': 'उशिरा (११० दिवस, उदा. KDS 726)'
    },
    soils: {
      'Medium black': 'मध्यम काळी',
      'Deep black (heavy)': 'खोल काळी (जड)',
      'Alluvial / sandy loam': 'गाळाची / वाळू मिश्रित',
      'Shallow / murum': 'हलकी / मुरमाड',
      'Red / laterite': 'लाल / जांभी'
    },
    talukas: {
      'Miraj': 'मिरज',
      'Tasgaon': 'तासगाव',
      'Atpadi': 'आटपाडी',
      'Jath': 'जत',
      'Kadegaon': 'कडेगाव',
      'Kavathe Mahankal': 'कवठे महांकाळ',
      'Khanapur': 'खानापूर',
      'Palus': 'पलूस',
      'Shirala': 'शिराळा',
      'Walwa': 'वाळवा'
    }
  },
  hi: {
    logo: 'फसल-से-बाज़ार निर्णय सहायता',
    signout: 'साइन आउट',
    welcomeKicker: 'AI-आधारित कृषि बुद्धिमत्ता',
    welcomeTitle: 'अपनी फसल का विश्लेषण करें। कटाई की योजना बनाएं। होशियारी से बेचें।',
    welcomeBody: 'KrishiLens महाराष्ट्र के सोयाबीन किसानों के लिए अनुकूलित कृषि बुद्धिमत्ता, उपज पूर्वानुमान और सांगली मंडी के समय की जानकारी देता है।',
    analyze: 'अपनी फसल का विश्लेषण करें',
    time: 'लगभग 2 मिनट • सांगली जिले के लिए कैलिब्रेटेड',
    step1: 'फसल की स्थिति समझें',
    step1d: 'रीयल-टाइम वानस्पतिक शक्ति और विकास चरण की जानकारी।',
    step2: 'कटाई की योजना बनाएं',
    step2d: 'कैलिब्रेटेड कटाई की तिथियां, उपज सीमाएं और उत्पादन (क्विंटल में)।',
    step3: 'बाज़ार विकल्पों की तुलना करें',
    step3d: 'APMC कीमतें, भंडारण लागत बनाम होल्डिंग लाभ, और बिक्री के संकेत।',
    trust: '2017–2026 सांगली खरीफ और APMC मंडी रुझानों पर प्रशिक्षित',
    back: 'पीछे',
    formKicker: 'खेत प्रोफ़ाइल और ML इनपुट',
    formTitle: 'अपने खेत का विवरण दर्ज करें',
    formBody: 'अपनी तहसील के लिए सोयाबीन ML मॉडल चलाने के लिए फसल और मिट्टी के पैरामीटर प्रदान करें।',
    farmLocation: 'खेत का स्थान',
    farmPlaceholder: 'उदा. मिरज, सांगली',
    taluka: 'सांगली में तहसील',
    talukaPlaceholder: 'तहसील चुनें',
    crop: 'चुनी गई फसल',
    soil: 'मिट्टी का प्रकार',
    variety: 'सोयाबीन किस्म',
    acres: 'खेत का आकार (एकड़)',
    sowingDate: 'बुवाई की तारीख',
    storageCost: 'भंडारण लागत (₹/क्विंटल/माह)',
    interestRate: 'ब्याज दर (%/माह)',
    chooseCrop: 'फसल चुनें',
    soybean: 'सोयाबीन',
    liveLocation: 'GPS निर्देशांक',
    liveHelp: 'खेत का अक्षांश और देशांतर जांचें',
    locate: 'स्थान जांचें',
    locating: 'खोजा जा रहा है...',
    located: 'GPS लॉक हो गया',
    denied: 'स्थान पहुंच से इनकार किया गया।',
    unavailable: 'GPS अनुपलब्ध है।',
    formNote: 'आपके खेत के पैरामीटर सीधे हमारे सोयाबीन ML मॉडल पर चलते हैं।',
    submit: 'फसल विश्लेषण शुरू करें',
    analyzing: 'सोयाबीन ML मॉडल चल रहा है...',
    readyKicker: 'AI सलाह तैयार है',
    readyTitle: 'आपकी कृषि बुद्धिमत्ता तैयार है',
    readyBody: 'हमने सांगली जिले के कृषि-जलवायु वक्र और APMC मंडी पूर्वानुमानों के साथ आपके खेत के इनपुट का विश्लेषण किया है।',
    readyCrop: 'फसल की स्वास्थ्य स्थिति',
    readyYield: 'संभावित उपज',
    readyHarvest: 'कटाई का समय',
    readyDecision: 'बिक्री रणनीति',
    edit: 'खेत का विवरण बदलें',
    workspace: 'खेत का कार्यस्थान खोलें',
    readyDisclaimer: '2017–2026 APMC और मौसम डेटा का उपयोग करके सांगली जिले की तहसीलों के लिए कैलिब्रेट किया गया।',
    varieties: {
      'early': 'जल्दी (90 दिन, उदा. JS 93-05)',
      'medium': 'मध्यम (100 दिन, उदा. JS 335)',
      'late': 'देर (110 दिन, उदा. KDS 726)'
    },
    soils: {
      'Medium black': 'मध्यम काली',
      'Deep black (heavy)': 'गहरी काली (भारी)',
      'Alluvial / sandy loam': 'जलोढ़ / रेतीली दोमट',
      'Shallow / murum': 'हल्की / मुरुम',
      'Red / laterite': 'लाल / लेटराइट'
    },
    talukas: {
      'Miraj': 'मिरज',
      'Tasgaon': 'तासगांव',
      'Atpadi': 'आटपाडी',
      'Jath': 'जत',
      'Kadegaon': 'कड़ेगांव',
      'Kavathe Mahankal': 'कवठे महांकाल',
      'Khanapur': 'खानापुर',
      'Palus': 'पलूस',
      'Shirala': 'शिराला',
      'Walwa': 'वाळवा'
    }
  }
}

export function WelcomeScreen({ name, language, onAnalyze, onSignOut }) {
  const t = copy[language] || copy.en
  return (
    <main className="flow-page" lang={language}>
      <header className="flow-header">
        <a className="flow-brand">
          <span><Sprout size={18} /></span>
          <b>KrishiLens</b>
          <small>{t.logo}</small>
        </a>
        <div className="flow-user">
          <span>{name}</span>
          <button onClick={onSignOut}><LogOut size={15} />{t.signout}</button>
        </div>
      </header>

      <section className="flow-welcome">
        <div className="flow-welcome-copy">
          <div className="flow-greeting">Welcome, {name?.split(' ')[0] || 'Farmer'}</div>
          <div className="flow-kicker"><span /><span>{t.welcomeKicker}</span></div>
          <h1>{t.welcomeTitle}</h1>
          <p>{t.welcomeBody}</p>
          <div className="flow-actions">
            <button className="flow-primary flow-primary-hero" onClick={onAnalyze}>
              {t.analyze}<ArrowRight size={18} />
            </button>
            <span className="flow-time-pill"><Check size={15} />{t.time}</span>
          </div>
        </div>

        <div className="flow-preview-card">
          <div className="flow-preview-img">
            <img src={soybeanCloseup} alt="Healthy soybean crop in Sangli" />
            <span className="flow-preview-badge">
              <Leaf size={13} />
              Sangli Calibrated · Kharif 2026
            </span>
          </div>
          <div className="flow-preview-stats">
            <div>
              <small>Coverage</small>
              <strong>10 Talukas</strong>
            </div>
            <div>
              <small>Training Data</small>
              <strong>2017–2026</strong>
            </div>
            <div>
              <small>Outputs</small>
              <strong>Harvest &amp; Mandi</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="flow-benefits">
        <article>
          <span className="flow-benefit-icon"><Leaf size={18} /></span>
          <small>01</small>
          <h2>{t.step1}</h2>
          <p>{t.step1d}</p>
        </article>
        <article>
          <span className="flow-benefit-icon"><CalendarDays size={18} /></span>
          <small>02</small>
          <h2>{t.step2}</h2>
          <p>{t.step2d}</p>
        </article>
        <article>
          <span className="flow-benefit-icon"><TrendingUp size={18} /></span>
          <small>03</small>
          <h2>{t.step3}</h2>
          <p>{t.step3d}</p>
        </article>
      </section>

      <section className="flow-coverage">
        <div className="flow-coverage-left">
          <span className="eyebrow">SANGLI DISTRICT COVERAGE</span>
          <h3>Calibrated across all 10 talukas &amp; regional APMC mandis</h3>
          <p>Select your taluka, soil type, and soybean variety in the next step to get harvest dates, yield ranges, and sell-vs-hold guidance.</p>
        </div>
        <div className="flow-taluka-chips">
          {['Miraj', 'Tasgaon', 'Walwa', 'Palus', 'Kadegaon', 'Khanapur', 'Atpadi', 'Jath', 'Kavathe Mahankal', 'Shirala'].map(tal => (
            <span key={tal} className="flow-taluka-chip">{t.talukas?.[tal] || tal}</span>
          ))}
        </div>
      </section>

      <footer className="flow-footer">
        <ShieldCheck size={16} />
        <span>{t.trust}</span>
        <span className="flow-footer-brand">KrishiLens • Sangli District</span>
      </footer>
    </main>
  )
}

export function CropIntake({ language, onBack, onSubmit }) {
  const t = copy[language] || copy.en
  const { options, runAdvisory, loading } = useApp()

  const [taluka, setTaluka] = useState('')
  const [soil, setSoil] = useState('')
  const [variety, setVariety] = useState('')
  const [acres, setAcres] = useState('')
  const [sowingDate, setSowingDate] = useState('')
  const [storageCost, setStorageCost] = useState('')
  const [interestRate, setInterestRate] = useState('')
  const [gps, setGps] = useState(null)
  const [geoStatus, setGeoStatus] = useState('idle')
  const [apiError, setApiError] = useState(null)

  const locate = () => {
    if (!navigator.geolocation) {
      setGeoStatus('unavailable')
      return
    }
    setGeoStatus('loading')
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setGps({ latitude: coords.latitude, longitude: coords.longitude })
        setGeoStatus('located')
      },
      () => setGeoStatus('denied'),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setApiError(null)
    try {
      const formPayload = {
        taluka,
        crop: 'Soybean',
        sowing_date: sowingDate,
        soil,
        variety,
        acres: Number(acres),
        storage_cost: storageCost === '' ? 15 : Number(storageCost),
        interest_rate: interestRate === '' ? 1 : Number(interestRate)
      }
      const result = await runAdvisory(formPayload)
      onSubmit(result)
    } catch (err) {
      const detail = Array.isArray(err?.detail)
        ? err.detail.map(d => (typeof d === 'string' ? d : d?.msg || JSON.stringify(d))).join(', ')
        : err?.detail;
      setApiError(detail || err?.message || 'Calculation error. Please verify input values.')
    }
  }

  return (
    <main className="intake-page" lang={language}>
      <header className="flow-header">
        <a className="flow-brand">
          <span><Sprout size={18} /></span>
          <b>KrishiLens</b>
          <small>{t.logo}</small>
        </a>
        <button className="flow-back" onClick={onBack}>
          <ArrowLeft size={15} />{t.back}
        </button>
      </header>

      <div className="intake-layout">
        <section className="intake-intro">
          <div className="flow-kicker"><span className="kicker-dot" /><span>{t.formKicker}</span></div>
          <h1>{t.formTitle}</h1>
          <p>{t.formBody}</p>

          <div className="intake-steps">
            <div className="intake-step">
              <span className="intake-step-number">1</span>
              <div>
                <b>Taluka & Soil</b>
                <small>Sangli agro-climatic zone calibration</small>
              </div>
            </div>
            <div className="intake-step">
              <span className="intake-step-number">2</span>
              <div>
                <b>Crop & Sowing Date</b>
                <small>Growth curve & harvest timing prediction</small>
              </div>
            </div>
          </div>

          <div className="intake-assurance">
            <ShieldCheck size={18} />
            <span>{t.formNote}</span>
          </div>

          <div className="intake-illustration">
            <img src={farmerInspecting} alt="Farmer inspecting soybean crop in Sangli field" />
            <div className="intake-photo-caption">
              <span>Sangli Kharif 2026</span>
              <small>APMC Mandi &amp; Weather Calibrated</small>
            </div>
          </div>
        </section>

        <section className="intake-card">
          <form onSubmit={handleSubmit}>
            <div className="intake-card-head">
              <span className="eyebrow">{t.formKicker}</span>
              <h2>{t.formTitle}</h2>
              <p>{t.formBody}</p>
            </div>

            {apiError && (
              <div className="p-3 mb-3 bg-red-50 text-red-700 border border-red-200 rounded-md text-xs">
                {apiError}
              </div>
            )}

            <div className="intake-grid-2">
              {/* Taluka Selector */}
              <label className="intake-field">
                <span>{t.taluka} <i>*</i></span>
                <div className="intake-input select-wrap">
                  <Compass size={16} />
                  <select 
                    name="taluka" 
                    required 
                    value={taluka} 
                    onChange={e => setTaluka(e.target.value)}
                  >
                    <option value="" disabled>{t.talukaPlaceholder || 'Select taluka'}</option>
                    {options?.talukas?.map(tal => (
                      <option key={tal} value={tal}>{t.talukas?.[tal] || tal}</option>
                    ))}
                  </select>
                  <ChevronDown size={15} className="select-arrow" />
                </div>
              </label>

              {/* Soil Type */}
              <label className="intake-field">
                <span>{t.soil} <i>*</i></span>
                <div className="intake-input select-wrap">
                  <Leaf size={16} />
                  <select 
                    name="soil" 
                    required 
                    value={soil} 
                    onChange={e => setSoil(e.target.value)}
                  >
                    <option value="" disabled>{t.soilPlaceholder || 'Select soil type'}</option>
                    {options?.soils?.map(s => (
                      <option key={s} value={s}>{t.soils?.[s] || s}</option>
                    ))}
                  </select>
                  <ChevronDown size={15} className="select-arrow" />
                </div>
              </label>
            </div>

            {/* GPS Location Box */}
            <div className="gps-box">
              <div className="gps-copy">
                <span className="gps-icon"><Crosshair size={16} /></span>
                <span><b>{t.liveLocation}</b><small>{t.liveHelp}</small></span>
              </div>
              <button 
                className="gps-button" 
                type="button" 
                onClick={locate} 
                disabled={geoStatus === 'loading'}
              >
                {geoStatus === 'loading' ? t.locating : t.locate}
              </button>
              {gps && (
                <div className="gps-success">
                  <Check size={13} />
                  {t.located} • {gps.latitude.toFixed(4)}, {gps.longitude.toFixed(4)}
                </div>
              )}
              {['denied', 'unavailable'].includes(geoStatus) && (
                <div className="gps-message">
                  {geoStatus === 'denied' ? t.denied : t.unavailable}
                </div>
              )}
            </div>

            {/* Soybean Variety */}
            <label className="intake-field">
              <span>{t.variety} <i>*</i></span>
              <div className="intake-input select-wrap">
                <Sprout size={16} />
                <select 
                  name="variety" 
                  required 
                  value={variety} 
                  onChange={e => setVariety(e.target.value)}
                >
                  <option value="" disabled>{t.varietyPlaceholder || 'Select soybean variety'}</option>
                  <option value="early">{t.varieties?.['early'] || 'Early (~90 days, e.g. JS 93-05)'}</option>
                  <option value="medium">{t.varieties?.['medium'] || 'Medium (~100 days, e.g. JS 335, Phule Kalyani)'}</option>
                  <option value="late">{t.varieties?.['late'] || 'Late (~110 days, e.g. KDS 726 Phule Sangam)'}</option>
                </select>
                <ChevronDown size={15} className="select-arrow" />
              </div>
            </label>

            <div className="intake-grid-2">
              {/* Acres */}
              <label className="intake-field">
                <span>{t.acres} <i>*</i></span>
                <div className="intake-input">
                  <input 
                    type="number" 
                    step="0.5" 
                    min="0.5" 
                    max="100" 
                    required 
                    placeholder="Enter farm size (e.g. 5)"
                    value={acres} 
                    onChange={e => setAcres(e.target.value)}
                  />
                </div>
              </label>

              {/* Sowing Date */}
              <label className="intake-field">
                <span>{t.sowingDate} <i>*</i></span>
                <div className="intake-input">
                  <CalendarDays size={16} />
                  <input 
                    type="date" 
                    required 
                    value={sowingDate} 
                    onChange={e => setSowingDate(e.target.value)}
                  />
                </div>
              </label>
            </div>

            {/* Storage cost & interest rate */}
            <div className="intake-grid-2">
              <label className="intake-field">
                <span>{t.storageCost}</span>
                <div className="intake-input">
                  <input 
                    type="number" 
                    min="0" 
                    max="60" 
                    placeholder="e.g. 15"
                    value={storageCost} 
                    onChange={e => setStorageCost(e.target.value)}
                  />
                </div>
              </label>
              <label className="intake-field">
                <span>{t.interestRate}</span>
                <div className="intake-input">
                  <input 
                    type="number" 
                    step="0.1" 
                    min="0" 
                    max="5" 
                    placeholder="e.g. 1.0"
                    value={interestRate} 
                    onChange={e => setInterestRate(e.target.value)}
                  />
                </div>
              </label>
            </div>

            <div className="intake-card-foot">
              <button type="button" className="text-back" onClick={onBack}>
                <ArrowLeft size={14} />{t.back}
              </button>
              <button type="submit" className="flow-primary" disabled={loading}>
                {loading ? (
                  <>
                    <RefreshCw size={15} className="animate-spin" />
                    {t.analyzing}
                  </>
                ) : (
                  <>
                    {t.submit}
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  )
}

export function AnalysisReady({ language, farm, onEdit, onWorkspace, onSignOut }) {
  const t = copy[language] || copy.en
  const { uiData } = useApp()

  const data = uiData || farm
  const estRevenue = data?.sellingSignal?.revenueInr
    ? `₹${Number(data.sellingSignal.revenueInr).toLocaleString('en-IN')}`
    : null

  return (
    <main className="flow-page" lang={language}>
      <header className="flow-header">
        <a className="flow-brand">
          <span><Sprout size={18} /></span>
          <b>KrishiLens</b>
          <small>{t.logo}</small>
        </a>
        <div className="flow-user">
          <span>{data?.farm?.location || 'Sangli'}</span>
          <button onClick={onSignOut}><LogOut size={15} />{t.signout}</button>
        </div>
      </header>

      <section className="flow-welcome ready-hero">
        <div className="flow-welcome-copy">
          <div className="flow-kicker"><span /><span>{t.readyKicker}</span></div>
          <h1>{t.readyTitle}</h1>
          <p>{t.readyBody}</p>

          <div className="flow-actions">
            <button className="flow-primary flow-primary-hero" onClick={onWorkspace}>
              {t.workspace}<ArrowRight size={17} />
            </button>
            <button className="button button-outline flow-alt-btn" onClick={onEdit}>
              {t.edit}
            </button>
          </div>
        </div>

        {/* Live Model Summary Card */}
        <div className="ready-summary-card">
          <div className="ready-summary-banner">
            <img src={soybeanCloseup} alt="Soybean crop outlook" />
            <div className="ready-summary-banner-bar">
              <span>{data?.farm?.location} • {data?.farm?.area}</span>
              <strong>{data?.farm?.season || 'Kharif 2026'}</strong>
            </div>
          </div>

          <div className="ready-summary-body">
            <div className="ready-metric-grid">
              <div className="ready-metric-box">
                <span className="ready-metric-label">{t.readyYield}</span>
                <strong className="ready-metric-val">
                  {data?.yieldInfo?.range} <small>t/ha</small>
                </strong>
                <span className="ready-metric-sub">≈ {data?.yieldInfo?.productionQuintals} total</span>
              </div>

              <div className="ready-metric-box">
                <span className="ready-metric-label">{t.readyHarvest}</span>
                <strong className="ready-metric-val-sm">
                  {data?.harvest?.cropStage || 'Maturity stage'}
                </strong>
                <span className="ready-metric-sub">
                  {data?.harvest?.daysToHarvest > 0
                    ? `in ${data.harvest.daysToHarvest} days`
                    : data?.yieldInfo?.harvest}
                </span>
              </div>
            </div>

            <div className="ready-strategy-box">
              <div className="ready-strategy-top">
                <span className="ready-metric-label">{t.readyDecision}</span>
                {estRevenue && <span className="ready-rev-pill">Est. Revenue: {estRevenue}</span>}
              </div>
              <div className="ready-strategy-row">
                <span className={`ready-decision-badge ${data?.sellingSignal?.decision === 'HOLD' ? 'hold' : 'sell'}`}>
                  {data?.sellingSignal?.signal || 'SELL AT HARVEST'}
                </span>
                <span className="ready-price-est">
                  Est. ₹{data?.sellingSignal?.expectedNetPrice?.toLocaleString('en-IN')}/q
                </span>
              </div>
              {data?.sellingSignal?.reason && (
                <p className="ready-strategy-reason">{data.sellingSignal.reason}</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="flow-benefits ready-farmer-notes">
        <article>
          <span className="flow-benefit-icon"><Leaf size={18} /></span>
          <small>SOIL &amp; FIELD</small>
          <h2>{data?.soil?.type || data?.farm?.soil || 'Soil Advisory'}</h2>
          <p>{data?.soil?.note || 'Maintain balanced soil moisture during flowering and pod filling to avoid yield drop.'}</p>
        </article>

        <article>
          <span className="flow-benefit-icon"><CalendarDays size={18} /></span>
          <small>HARVEST PREP</small>
          <h2>Window: {data?.yieldInfo?.harvest || 'Mid October'}</h2>
          <p>{data?.harvest?.stageTip || 'Harvest when ~95% of pods turn brown and dry grain to ≤12% moisture before APMC sale.'}</p>
        </article>

        <article>
          <span className="flow-benefit-icon"><TrendingUp size={18} /></span>
          <small>WEATHER &amp; MANDI</small>
          <h2>Sangli APMC: ₹{(data?.marketAnalysis?.priceNow || 4760).toLocaleString('en-IN')}/q</h2>
          <p>
            Current district weather: {data?.weatherSummary?.avg_temp ?? 29}°C, {data?.weatherSummary?.humidity ?? 68}% humidity,{' '}
            {data?.weatherSummary?.rainfall_7d ?? 18} mm 7-day rain. Check moisture &amp; arrivals before transport.
          </p>
        </article>
      </section>

      <footer className="flow-footer">
        <ShieldCheck size={16} />
        <span>{t.readyDisclaimer}</span>
        <span className="flow-footer-brand">KrishiLens • Sangli District</span>
      </footer>
    </main>
  )
}
