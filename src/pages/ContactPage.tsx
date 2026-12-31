import React, { useRef, useState } from 'react';

const AREA_CONFIGS: Record<string, { designWeeks: string; execWeeks: string; drawings: string }> = {
  'Under 2,000 sq.ft': { designWeeks: '3–4 Wks', execWeeks: '8–12 Wks', drawings: '18–24 Sheets' },
  '2,500 – 4,500 sq.ft': { designWeeks: '5–6 Wks', execWeeks: '16–22 Wks', drawings: '32–45 Sheets' },
  '4,500 – 10,000+ sq.ft': { designWeeks: '7–10 Wks', execWeeks: '26–38 Wks', drawings: '55–80+ Sheets' },
};

const SCOPE_CONFIGS: Record<string, { deliverable: string; involvement: string }> = {
  'Design & GFC Drawings Only': {
    deliverable: 'Concept + 3D + GFC Working Set',
    involvement: 'Bi-weekly site milestones & contractor clarifications',
  },
  'Design + Site Supervision': {
    deliverable: 'Design Package + Material Curation + Site Audits',
    involvement: 'Weekly principal inspections & mockup reviews',
  },
  'Turnkey Design & Build Solution': {
    deliverable: 'Concept to Handover · Single-Point Execution',
    involvement: 'Dedicated site engineer & cost transparency',
  },
};

const ESTIMATOR_TYPOLOGIES = [
  'Private Residence / Plotted House',
  'Luxury Villa / Masterplanning',
  'Commercial / Office Interior',
  'Hospitality / Clubhouse',
];

const PROJECT_TYPE_OPTIONS = [
  'Architecture',
  'Interior Design',
  'Private Residence / Plotted House',
  'Luxury Villa / Masterplanning',
  'Commercial / Office Interior',
  'Institutional / Educational Campus',
  'Hospitality / Clubhouse',
  'Turnkey Design & Build Solution',
];

export function ContactPage() {
  const [estimatorTypology, setEstimatorTypology] = useState(ESTIMATOR_TYPOLOGIES[0]);
  const [estimatorArea, setEstimatorArea] = useState('2,500 – 4,500 sq.ft');
  const [estimatorScope, setEstimatorScope] = useState('Turnkey Design & Build Solution');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState('');
  const [location, setLocation] = useState('');
  const [size, setSize] = useState('');
  const [budget, setBudget] = useState('');
  const [description, setDescription] = useState('');

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [briefText, setBriefText] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'manual'>('idle');

  const formRef = useRef<HTMLFormElement>(null);
  const fullNameRef = useRef<HTMLInputElement>(null);

  const areaInfo = AREA_CONFIGS[estimatorArea] || AREA_CONFIGS['2,500 – 4,500 sq.ft'];
  const scopeInfo = SCOPE_CONFIGS[estimatorScope] || SCOPE_CONFIGS['Turnkey Design & Build Solution'];

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleApplyEstimator = () => {
    setProjectType(estimatorTypology);
    setSize(estimatorArea);
    if (!description.trim()) {
      setDescription(
        `Interested in ${estimatorScope} for a ${estimatorTypology} (${estimatorArea}).`
      );
    }
    formRef.current?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'center',
    });
    window.setTimeout(() => fullNameRef.current?.focus(), 60);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedType = projectType.trim();
    const trimmedLocation = location.trim();
    const trimmedSize = size.trim() || 'Not specified';
    const trimmedBudget = budget.trim() || 'Not specified';
    const trimmedDesc = description.trim();

    if (
      !trimmedName ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail) ||
      !trimmedPhone ||
      !trimmedType ||
      !trimmedLocation ||
      !trimmedDesc
    ) {
      setBriefText(null);
      setErrorMsg('Please complete all required fields (*) with a valid email address.');
      return;
    }

    const lines = [
      'BOLD LINES — PROJECT ENQUIRY BRIEF',
      `Client: ${trimmedName} | ${trimmedEmail} | ${trimmedPhone}`,
      `Project Type: ${trimmedType}`,
      `Location: ${trimmedLocation} | Size: ${trimmedSize} | Budget: ${trimmedBudget}`,
      `Scope Notes: ${trimmedDesc}`,
    ].join('\n');

    setErrorMsg(null);
    setBriefText(lines);
    setCopyStatus('idle');
  };

  const handleCopyBrief = () => {
    if (!briefText) return;
    const fallbackCopy = () => {
      const tempArea = document.createElement('textarea');
      tempArea.value = briefText;
      tempArea.setAttribute('readonly', '');
      tempArea.style.position = 'fixed';
      tempArea.style.left = '-9999px';
      tempArea.style.opacity = '0';
      document.body.appendChild(tempArea);
      tempArea.focus();
      tempArea.select();
      if (typeof tempArea.setSelectionRange === 'function') {
        tempArea.setSelectionRange(0, briefText.length);
      }
      let ok = false;
      try {
        ok = document.execCommand('copy') === true;
      } catch {
        ok = false;
      } finally {
        if (tempArea.parentNode) tempArea.parentNode.removeChild(tempArea);
      }
      setCopyStatus(ok ? 'copied' : 'manual');
    };

    if (
      window.isSecureContext &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === 'function'
    ) {
      navigator.clipboard
        .writeText(briefText)
        .then(() => setCopyStatus('copied'))
        .catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  };

  return (
    <section className="bl-scroll-reveal py-14 sm:py-20 px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-4">
            <div className="text-[10px] uppercase tracking-[0.24em] text-walnut font-medium">
              06 · Project Enquiry
            </div>
            <h1 className="font-display-tight text-3xl sm:text-5xl font-semibold uppercase leading-[1.02] tracking-[-0.03em]">
              Let&rsquo;s create something{' '}
              <span className="font-editorial italic font-normal lowercase text-4xl sm:text-6xl text-walnut">
                worth
              </span>{' '}
              experiencing.
            </h1>
          </div>

          <div id="contact-scope-estimator">
            <div className="bl-panel-morph p-5 sm:p-6 bg-white border border-charcoal/16 rounded-xl space-y-5">
              <div className="flex items-baseline justify-between gap-2 border-b border-charcoal/12 pb-3">
                <h2 className="font-display-tight text-lg font-semibold uppercase tracking-tight text-charcoal">
                  Scope &amp; Timeline Schedule
                </h2>
                <span className="text-[9.5px] font-tech uppercase tracking-[0.14em] text-walnut">
                  GFC Ref
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-stonegray mb-2">
                    01 · Typology
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {ESTIMATOR_TYPOLOGIES.map((typ) => (
                      <button
                        key={typ}
                        type="button"
                        onClick={() => setEstimatorTypology(typ)}
                        className={`px-2.5 py-1.5 text-[10px] uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                          estimatorTypology === typ
                            ? 'bg-charcoal text-alabaster border-charcoal'
                            : 'border-charcoal/18 text-charcoal hover:border-walnut'
                        }`}
                      >
                        {typ}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-stonegray mb-2">
                    02 · Footprint
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {Object.keys(AREA_CONFIGS).map((ar) => (
                      <button
                        key={ar}
                        type="button"
                        onClick={() => setEstimatorArea(ar)}
                        className={`px-2.5 py-1.5 text-[10px] uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                          estimatorArea === ar
                            ? 'bg-charcoal text-alabaster border-charcoal'
                            : 'border-charcoal/18 text-charcoal hover:border-walnut'
                        }`}
                      >
                        {ar}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-stonegray mb-2">
                    03 · Engagement
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {Object.keys(SCOPE_CONFIGS).map((sc) => (
                      <button
                        key={sc}
                        type="button"
                        onClick={() => setEstimatorScope(sc)}
                        className={`px-2.5 py-1.5 text-[10px] uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                          estimatorScope === sc
                            ? 'bg-charcoal text-alabaster border-charcoal'
                            : 'border-charcoal/18 text-charcoal hover:border-walnut'
                        }`}
                      >
                        {sc}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-[#0B162B] text-alabaster rounded-lg border border-warmsand/25 overflow-hidden">
                <div className="grid grid-cols-3 divide-x divide-warmsand/20 border-b border-warmsand/20">
                  <div className="p-3">
                    <span className="block text-[9px] font-mono uppercase tracking-[0.16em] text-warmsand">
                      Design
                    </span>
                    <span className="font-tech text-xs">{areaInfo.designWeeks}</span>
                  </div>
                  <div className="p-3">
                    <span className="block text-[9px] font-mono uppercase tracking-[0.16em] text-warmsand">
                      Build
                    </span>
                    <span className="font-tech text-xs">{areaInfo.execWeeks}</span>
                  </div>
                  <div className="p-3">
                    <span className="block text-[9px] font-mono uppercase tracking-[0.16em] text-warmsand">
                      Drawings
                    </span>
                    <span className="font-tech text-xs">{areaInfo.drawings}</span>
                  </div>
                </div>
                <div className="p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="space-y-0.5">
                    <div className="text-alabaster font-medium">{scopeInfo.deliverable}</div>
                    <div className="text-[#C5D2E6] text-[11px]">{scopeInfo.involvement}</div>
                  </div>
                  <button
                    type="button"
                    id="apply-estimator-to-form-btn"
                    onClick={handleApplyEstimator}
                    className="text-[10px] font-mono uppercase tracking-[0.16em] text-warmsand hover:text-alabaster underline underline-offset-4 cursor-pointer"
                  >
                    Use Scope in Form &#8595;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 border-t border-charcoal/20 pt-6">
          <form
            ref={formRef}
            id="project-enquiry-form"
            noValidate
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="full-name"
                  className="block text-[10px] uppercase tracking-[0.18em] text-charcoal font-medium mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  ref={fullNameRef}
                  id="full-name"
                  name="fullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 bg-marble/45 border border-charcoal/20 text-sm text-charcoal focus:outline-none focus:border-walnut"
                />
              </div>
              <div>
                <label
                  htmlFor="email-address"
                  className="block text-[10px] uppercase tracking-[0.18em] text-charcoal font-medium mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  id="email-address"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full px-3.5 py-2.5 bg-marble/45 border border-charcoal/20 text-sm text-charcoal focus:outline-none focus:border-walnut"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="phone-number"
                  className="block text-[10px] uppercase tracking-[0.18em] text-charcoal font-medium mb-1.5"
                >
                  Phone Number *
                </label>
                <input
                  id="phone-number"
                  name="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+00 00000 00000"
                  className="w-full px-3.5 py-2.5 bg-marble/45 border border-charcoal/20 text-sm text-charcoal focus:outline-none focus:border-walnut"
                />
              </div>
              <div>
                <label
                  htmlFor="project-type"
                  className="block text-[10px] uppercase tracking-[0.18em] text-charcoal font-medium mb-1.5"
                >
                  Project Type *
                </label>
                <select
                  id="project-type"
                  name="projectType"
                  required
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-marble/45 border border-charcoal/20 text-sm text-charcoal focus:outline-none focus:border-walnut"
                >
                  <option value="">Select project type</option>
                  {PROJECT_TYPE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="project-location"
                  className="block text-[10px] uppercase tracking-[0.18em] text-charcoal font-medium mb-1.5"
                >
                  Location *
                </label>
                <input
                  id="project-location"
                  name="location"
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="City / Site"
                  className="w-full px-3.5 py-2.5 bg-marble/45 border border-charcoal/20 text-sm text-charcoal focus:outline-none focus:border-walnut"
                />
              </div>
              <div>
                <label
                  htmlFor="project-size"
                  className="block text-[10px] uppercase tracking-[0.18em] text-charcoal font-medium mb-1.5"
                >
                  Approximate Size
                </label>
                <input
                  id="project-size"
                  name="size"
                  type="text"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  placeholder="e.g. 2,800 sq.ft"
                  className="w-full px-3.5 py-2.5 bg-marble/45 border border-charcoal/20 text-sm text-charcoal focus:outline-none focus:border-walnut"
                />
              </div>
              <div>
                <label
                  htmlFor="estimated-budget"
                  className="block text-[10px] uppercase tracking-[0.18em] text-charcoal font-medium mb-1.5"
                >
                  Estimated Budget
                </label>
                <input
                  id="estimated-budget"
                  name="budget"
                  type="text"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="e.g. Flexible"
                  className="w-full px-3.5 py-2.5 bg-marble/45 border border-charcoal/20 text-sm text-charcoal focus:outline-none focus:border-walnut"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="project-description"
                className="block text-[10px] uppercase tracking-[0.18em] text-charcoal font-medium mb-1.5"
              >
                Project Description *
              </label>
              <textarea
                id="project-description"
                name="description"
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Share your spatial goals, timeline, or turnkey scope..."
                className="w-full px-3.5 py-2.5 bg-marble/45 border border-charcoal/20 text-sm text-charcoal focus:outline-none focus:border-walnut"
              />
            </div>

            {errorMsg && (
              <div
                id="enquiry-feedback"
                role="status"
                className="p-4 border border-walnut bg-marble text-charcoal text-xs leading-relaxed"
              >
                {errorMsg}
              </div>
            )}

            {briefText && (
              <div
                id="enquiry-feedback"
                role="status"
                className="p-4 border border-sage bg-sage/10 text-charcoal text-xs leading-relaxed space-y-2.5"
              >
                <div className="font-display-tight uppercase text-[11px] tracking-[0.16em] text-sage font-semibold">
                  Project Enquiry Brief Prepared
                </div>
                <pre className="whitespace-pre-wrap font-sans text-xs text-charcoal/90 bg-alabaster/80 p-3 border border-charcoal/12">
                  {briefText}
                </pre>
                <button
                  type="button"
                  id="copy-enquiry-brief-btn"
                  onClick={handleCopyBrief}
                  className="px-3.5 py-2 bg-charcoal text-alabaster text-[10px] uppercase tracking-[0.18em] hover:bg-walnut transition-colors cursor-pointer"
                >
                  {copyStatus === 'copied'
                    ? 'Copied to Clipboard ✓'
                    : copyStatus === 'manual'
                    ? 'Select & Copy Above'
                    : 'Copy Formatted Brief'}
                </button>
              </div>
            )}

            <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="touch-target px-6 py-3 bg-charcoal text-alabaster text-[10px] font-medium uppercase tracking-[0.2em] hover:bg-walnut transition-colors cursor-pointer"
              >
                Generate Project Brief
              </button>
              <span className="text-[10px] text-stonegray">* Required fields</span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
