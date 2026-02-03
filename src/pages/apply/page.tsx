import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

const MC_ACTION = 'https://solaceco.us20.list-manage.com/subscribe/post';
const MC_U = '1327ec7322b577197d6539a94';
const MC_ID = '1c993b95e9';
const MC_B = 'b_1327ec7322b577197d6539a94_1c993b95e9';
const DEFAULT_ACCENT = '#8B9D83';
const DEFAULT_ACCENT_DARK = '#6B7D63';

const STUDY_HOLIDAY_ACCENT = '#82bfd9';
const FULL_IMMERSIVE_ACCENT = '#CBA86A';

const clamp = (n: number, min = 0, max = 255) => Math.max(min, Math.min(max, n));

const darkenHex = (hex: string, amount = 0.18) => {
  const h = hex.replace('#', '');
  if (h.length !== 6) return hex;

  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);

  const nr = clamp(Math.round(r * (1 - amount)));
  const ng = clamp(Math.round(g * (1 - amount)));
  const nb = clamp(Math.round(b * (1 - amount)));

  return `#${nr.toString(16).padStart(2, '0')}${ng.toString(16).padStart(2, '0')}${nb.toString(16).padStart(2, '0')}`;
};

const pickAccent = (pkg: string) => {
  if (pkg === 'Study-Holiday Package') return STUDY_HOLIDAY_ACCENT;
  if (pkg === 'Full Immersive Package') return FULL_IMMERSIVE_ACCENT;
  return DEFAULT_ACCENT;
};

type FormData = {
  packageChoice: string;
  startMonth: string;
  programmeLength: string;
  customLength: string;
  fullName: string;
  email: string;
  mobile: string;
  mobileCountry: string;
  whatsappDifferent: boolean;
  whatsapp: string;
  whatsappCountry: string;
  studyLevel: string;
  arabicLevel: string;
  quranFocus: string;
  additionalInfo: string;
  ageConfirm: boolean;
  contactConsent: boolean;
  paymentExpectation: boolean;
};

type LogoProps = {
  className?: string;
  title?: string;
};

function SolaceLogo({ className = '', title = 'Solace Egypt' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 268.688 268.687"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      className={className}
    >
      <title>{title}</title>
      <path
        d="M134.344 0C59.917 0 0 59.917 0 134.344s59.917 134.344 134.344 134.344 134.344-59.917 134.344-134.344S208.77 0 134.344 0zm0 32.766h0c3.576 0 6.475 2.889 6.525 6.453l.025.002v.002c0 .028-.01.057-.01.084.001.016 0 .016 0 .039l-2.5 31.973v.002c0 .002-.012.071-.012.105v.02l-.02-.002c-.044 1.222-.511 2.217-1.242 2.867-.767.682-1.771 1.012-2.768 1.012s-2-.33-2.768-1.012c-.732-.65-1.198-1.646-1.242-2.867l-.023.002v-.002c0-.052-.01-.121-.01-.123v-.002l-2.5-31.973c-.01-.062-.01-.089-.01-.105v-.016-.002-.002l.025-.002c.05-3.564 2.949-6.453 6.525-6.453zM63.791 59.25h0 0c1.906.001 3.803.733 5.266 2.166 0-.002.023-.018.023-.018v.002.004.002h0v.002h0v.002h0v.002h0v.002h0v.002a4.51 4.51 0 0 1 .064.084L89.277 86.58l.076.094v.002.002.002l-.014.012h0c.824.893 1.198 1.92 1.141 2.893-.06 1.025-.535 1.969-1.24 2.674s-1.649 1.18-2.674 1.24c-.973.057-2-.316-2.893-1.141l-.012.01-.01-.006v-.002l-.082-.066-25.084-20.133-.082-.066v-.002-.002h0l-.01-.004v-.002-.002-.002s.01-.01.014-.016v-.002-.002c-2.886-2.946-2.882-7.681.041-10.604a7.52 7.52 0 0 1 5.33-2.207zm141.076.498c1.802 0 3.606.688 4.981 2.063 2.75 2.75 2.75 7.209 0 9.959l-25.084 20.133c-3.339 3.339-8.347-1.669-5.008-5.008l20.133-25.084a7.02 7.02 0 0 1 4.978-2.062zm-70.523 28.955c24.142 0 43.842 19.7 43.842 43.842s-19.7 43.842-43.842 43.842-43.842-19.7-43.842-43.842 19.7-43.842 43.842-43.842zm0 12.084a31.67 31.67 0 0 0-31.76 31.758 31.67 31.67 0 0 0 31.76 31.76 31.67 31.67 0 0 0 31.758-31.76c0-17.611-14.146-31.758-31.758-31.758zm-94.295 24.205h.01l.02.002.105.012.035.004h.41v.045l31.527 3.451c.07.008.106.011.119.012v.002c1.214.066 2.206.529 2.854 1.258.682.767 1.012 1.771 1.012 2.768s-.33 2-1.012 2.768c-.647.728-1.64 1.192-2.854 1.24v.018h-.01 0a3.38 3.38 0 0 1-.118.014l-31.527 3.451v.043h-.393l-.053.006-.105.012c-.019.002-.018-.028-.019-.033-4.119-.042-7.461-3.389-7.461-7.518s3.342-7.477 7.461-7.52zm188.576 0h0c.01 0 .01.029.01.033 4.118.043 7.459 3.391 7.459 7.52s-3.341 7.476-7.459 7.52v.033c-.023-.001-.057-.006-.127-.014l-.035-.004h-.412v-.045l-31.527-3.451c-.07-.008-.106-.011-.119-.012v-.002c-1.214-.066-2.204-.53-2.851-1.258-.682-.767-1.014-1.771-1.014-2.768s.332-2 1.014-2.768c.647-.728 1.638-1.192 2.851-1.24v-.018l.124-.014 31.527-3.451v-.045h.412l.035-.004.113-.014zm-188.592.139l-.4.359h.361v-.002l.039-.357zm188.619 0l.037.359v.002h.363zm-189.019.393v.004c.018-.001.035-.003.053-.004zm189.348 0l.07.004v-.004zM39.633 139.561v.006c0 0 .036 0 .086 0-.026-.001-.054-.004-.08-.006zm189.418.002c-.022.002-.046.003-.068.004h.072zm-189.42.035l.402.361-.039-.359v-.002c-.136 0-.344 0-.363 0zm189.059.002a22.8 22.8 0 0 1-.037.359l.398-.359h-.361zM79.461 177.418c2.754-.048 5.515.132 8.252.547 7.537 1.141 14.255 3.87 20.486 6.379 4.693 1.89 9.141 3.671 13.496 4.762 4.091 1.024 8.326 1.509 12.543 1.436l.106-.002.106.002a48.3 48.3 0 0 0 12.543-1.436c4.355-1.09 8.803-2.872 13.496-4.762 6.231-2.509 12.947-5.238 20.484-6.379a50.04 50.04 0 0 1 31.938 5.873 6.042 6.042 0 1 1-5.941 10.521c-7.23-4.082-15.976-5.692-24.185-4.449-5.714.865-11.58 3.145-17.781 5.643-4.678 1.884-9.631 3.91-15.076 5.273-5.089 1.274-10.336 1.871-15.582 1.789-5.246.082-10.495-.515-15.584-1.789-5.445-1.363-10.396-3.389-15.074-5.273-6.201-2.497-12.068-4.778-17.781-5.643-8.21-1.243-16.957.367-24.187 4.449a6.042 6.042 0 0 1-5.94-10.521c7.231-4.083 15.422-6.277 23.684-6.42zm3.721 30.313a47.95 47.95 0 0 1 2.834.063c7.966.412 15.302 2.748 22.051 5.283 4.883 1.835 9.36 3.709 13.674 4.824a45.32 45.32 0 0 0 12.451 1.424l.152-.004.15.004a45.33 45.33 0 0 0 12.453-1.424c4.314-1.115 8.791-2.99 13.674-4.824 6.749-2.535 14.085-4.871 22.051-5.283a47.99 47.99 0 0 1 2.836-.062c3.336.026 6.02 2.752 5.994 6.088s-2.752 6.02-6.088 5.994c-.707-.005-1.414.01-2.119.047-5.955.308-12.126 2.16-18.426 4.527-4.572 1.718-9.434 3.798-14.898 5.211-5.096 1.318-10.364 1.919-15.627 1.801-5.263.118-10.532-.483-15.629-1.801-5.465-1.413-10.327-3.493-14.898-5.211-6.3-2.367-12.471-4.22-18.426-4.527-.703-.036-1.41-.052-2.121-.047-3.336.025-6.061-2.66-6.086-5.996s2.661-6.062 5.998-6.086z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function ApplyPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [showIntro, setShowIntro] = useState(true);
  const mcFormRef = useRef<HTMLFormElement | null>(null);
  const [finalSubmitAttempted, setFinalSubmitAttempted] = useState(false);
  
  useEffect(() => {
    // Whenever you leave Step 4, reset the "attempted submit" flag
    if (currentStep !== 4) setFinalSubmitAttempted(false);
  }, [currentStep]);

  // Newsletter form state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'success' | 'error'>('idle');
  
  const [formData, setFormData] = useState<FormData>({
    packageChoice: '',
    startMonth: '',
    programmeLength: '',
    customLength: '',
    fullName: '',
    email: '',
    mobile: '',
    mobileCountry: '+44',
    whatsappDifferent: false,
    whatsapp: '',
    whatsappCountry: '+44',
    studyLevel: '',
    arabicLevel: '',
    quranFocus: '',
    additionalInfo: '',
    ageConfirm: false,
    contactConsent: false,
    paymentExpectation: false
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  // ---- Input hardening helpers ----
  const PHONE_MIN_DIGITS = 7;
  const PHONE_MAX_DIGITS = 15;

  const sanitiseDigits = (value: string, max = PHONE_MAX_DIGITS) =>
    value.replace(/\D/g, '').slice(0, max);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData(prev => {
      let next: any = type === 'checkbox' ? checked : value;

      // Digits-only fields
      if (name === 'mobile' || name === 'whatsapp') {
        next = sanitiseDigits(String(value));
      }

      // "Other months" field: digits only, max 2 chars (supports 1–12)
      if (name === 'customLength') {
        next = sanitiseDigits(String(value), 2);
      }

      // Mild hygiene
      if (name === 'fullName') {
        next = String(value).replace(/\s+/g, ' ').trimStart();
      }
      if (name === 'email') {
        next = String(value).trim();
      }

      const updated = { ...prev, [name]: next };

      // Package-dependent behaviour (programme length + Qur'an focus)
      if (name === 'packageChoice') {
        // If user goes back to the placeholder, reset dependent fields
        if (!next) {
          updated.programmeLength = '';
          updated.customLength = '';
          updated.quranFocus = '';
        }

        // Study-Holiday: fixed at 2 weeks + hide Qur'an Focus
        if (next === 'Study-Holiday Package') {
          updated.programmeLength = '2 weeks';
          updated.customLength = '';
          updated.quranFocus = '';
        }

        // Full Immersive: user must choose (6 or 12 weeks)
        if (next === 'Full Immersive Package') {
          updated.programmeLength = '';
          updated.customLength = '';
        }
      }

      // Extra safety: ignore length changes when Study-Holiday is selected
      if (name === 'programmeLength' && prev.packageChoice === 'Study-Holiday Package') {
        updated.programmeLength = '2 weeks';
      }


      // If user unticks "WhatsApp different", clear WhatsApp to avoid stale data being submitted
      if (name === 'whatsappDifferent' && !checked) {
        updated.whatsapp = '';
      }

      return updated;
    });

    // Clear field error when user edits it
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    // Also clear WhatsApp error when toggled off
    if (name === 'whatsappDifferent' && !checked && errors.whatsapp) {
      setErrors(prev => ({ ...prev, whatsapp: '' }));
    }
  };


  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePhone = (countryCode: string, phone: string) => {
    const digits = phone.replace(/\D/g, '');

    // General sanity bounds (E.164 max is 15 digits)
    if (digits.length < PHONE_MIN_DIGITS || digits.length > PHONE_MAX_DIGITS) return false;

    // UK: accept either 07xxxxxxxxx (11 digits) OR 7xxxxxxxxx (10 digits)
    if (countryCode === '+44') {
      if (digits.startsWith('0')) return digits.length === 11;
      return digits.length === 10;
    }

    return true;
  };

  // Prevent non-digit characters from ever being inserted (works for most typing)
  const handlePhoneBeforeInput = (e: React.FormEvent<HTMLInputElement>) => {
    const native = e.nativeEvent as any;
    const data = native?.data as string | null;
    if (data && /\D/.test(data)) e.preventDefault();
  };

  // Start month must be current month or later
  const isCurrentOrFutureMonth = (ym: string) => {
    if (!ym) return false;
    const [y, m] = ym.split('-').map(Number);
    if (!y || !m) return false;

    const now = new Date();
    const cy = now.getFullYear();
    const cm = now.getMonth() + 1;

    return y > cy || (y === cy && m >= cm);
  };


  const validateStep = (step: number): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (step === 1) {
      if (!formData.packageChoice) newErrors.packageChoice = 'Please select a package';

      if (!formData.startMonth) {
        newErrors.startMonth = 'Please select a start month';
      } else if (!isCurrentOrFutureMonth(formData.startMonth)) {
        newErrors.startMonth = 'Start month must be this month or later';
      }

      // Programme length depends on package
      if (formData.packageChoice === 'Study-Holiday Package') {
        if (formData.programmeLength !== '2 weeks') {
          newErrors.programmeLength = 'Study-Holiday is fixed at 2 weeks';
        }
      } else if (formData.packageChoice === 'Full Immersive Package') {
        if (!formData.programmeLength) {
          newErrors.programmeLength = 'Please select programme length';
        } else if (!['6 weeks', '12 weeks'].includes(formData.programmeLength)) {
          newErrors.programmeLength = 'Full Immersive must be 6 or 12 weeks';
        }
      } else {
        if (!formData.programmeLength) newErrors.programmeLength = 'Please select programme length';

        if (formData.programmeLength === 'Other') {
          const months = parseInt(formData.customLength, 10);
          if (!formData.customLength) {
            newErrors.customLength = 'Please specify number of months';
          } else if (Number.isNaN(months) || months < 1 || months > 12) {
            newErrors.customLength = 'Please enter a number between 1 and 12';
          }
        }
      }
    }

    if (step === 2) {
      if (!formData.fullName.trim()) newErrors.fullName = 'Please enter your full name';
      if (!formData.email.trim()) {
        newErrors.email = 'Please enter your email';
      } else if (!validateEmail(formData.email)) {
        newErrors.email = 'Please enter a valid email';
      }
      if (!formData.mobile.trim()) {
        newErrors.mobile = 'Please enter your mobile number';
      } else if (!validatePhone(formData.mobileCountry, formData.mobile)) {
        newErrors.mobile = 'Please enter a valid phone number';
      }

      if (formData.whatsappDifferent) {
        if (!formData.whatsapp.trim()) {
          newErrors.whatsapp = 'Please enter your WhatsApp number';
        } else if (!validatePhone(formData.whatsappCountry, formData.whatsapp)) {
          newErrors.whatsapp = 'Please enter a valid WhatsApp number';
        }
      }

    }

    if (step === 3) {
      if (!formData.studyLevel) newErrors.studyLevel = 'Please select your study level';
      if (!formData.arabicLevel) newErrors.arabicLevel = 'Please select your Arabic level';
      if (formData.additionalInfo.length > 400) {
        newErrors.additionalInfo = 'Please keep this under 400 characters';
      }
    }

    if (step === 4) {
      if (!formData.ageConfirm) newErrors.ageConfirm = 'You must be 18+ to apply ';
      if (!formData.contactConsent) newErrors.contactConsent = 'Please consent to be contacted';
      if (!formData.paymentExpectation) newErrors.paymentExpectation = 'Please acknowledge the payment terms';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => prev - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Format phone numbers properly
  const formatPhone = (countryCode: string, number: string) => {
    const digits = number.replace(/\D/g, '');
    if (!digits) return '';
    
    // For UK numbers, remove leading 0 and add country code
    if (countryCode === '+44' && digits.startsWith('0')) {
      return `${countryCode}${digits.substring(1)}`;
    }
    
    // For other countries, just combine
    return `${countryCode}${digits}`;
  };

  const formattedMobile = formatPhone(formData.mobileCountry, formData.mobile);
  const formattedWhatsapp = formData.whatsappDifferent
    ? formatPhone(formData.whatsappCountry, formData.whatsapp)
    : formattedMobile;
  
  const programmeLengthOptions =
    formData.packageChoice === 'Study-Holiday Package'
      ? ['2 weeks']
      : formData.packageChoice === 'Full Immersive Package'
      ? ['6 weeks', '12 weeks']
      : [];

  const programmeLengthLocked = formData.packageChoice === 'Study-Holiday Package';


  // Accent colour depends on package choice (but reverts to green after successful submit)
  const accent = submitStatus === 'success'
    ? DEFAULT_ACCENT
    : pickAccent(formData.packageChoice);

  const accentDark = submitStatus === 'success'
    ? DEFAULT_ACCENT_DARK
    : (accent === DEFAULT_ACCENT ? DEFAULT_ACCENT_DARK : darkenHex(accent, 0.18));


  const totalSteps = 4;

  const handleSubmit = async (e: React.FormEvent | React.MouseEvent) => {
    e.preventDefault();

    // If user presses Enter (or submits) on steps 1–3, treat it as "Next"
    if (currentStep !== totalSteps) {
      handleNext();
      return;
    }

    // Only show Step 4 checkbox errors after an actual submit attempt
    setFinalSubmitAttempted(true);

    setFinalSubmitAttempted(true);
    if (!validateStep(4)) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      mcFormRef.current?.submit();
      setSubmitStatus('success');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error('Form submission error:', err);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
};


  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newsletterEmail || !validateEmail(newsletterEmail)) {
      setNewsletterStatus('error');
      return;
    }

    if (!newsletterConsent) {
      setNewsletterStatus('error');
      return;
    }

    setNewsletterStatus('idle');

    try {
      const formBody = new URLSearchParams();
      formBody.append('EMAIL', newsletterEmail);
      formBody.append('gdpr[51485]', newsletterConsent ? 'Y' : '');
      formBody.append('b_1327ec7322b577197d6539a94_1c993b95e9', '');

      await fetch('https://solaceco.us20.list-manage.com/subscribe/post?u=1327ec7322b577197d6539a94&id=1c993b95e9&v_id=3&f_id=00d56ee0f0', {
        method: 'POST',
        body: formBody,
      });

      setNewsletterStatus('success');
      setNewsletterEmail('');
      setNewsletterConsent(false);
    } catch (error) {
      setNewsletterStatus('error');
    }
  };

  const startApplication = () => {
    setShowIntro(false);
    setCurrentStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const progressPercentage = (currentStep / totalSteps) * 100;

  return (
    <div
      className="min-h-screen bg-white"
      style={
        {
          ['--accent' as any]: accent,
          ['--accentDark' as any]: accentDark
        } as any
      }
    >

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <SolaceLogo className="h-10 sm:h-12 w-auto text-[color:var(--accent)]" />
            <span className="text-xl sm:text-2xl md:text-3xl font-serif font-semibold text-[#2C2C2C]">
              &nbsp;Solace Egypt
            </span>
          </Link>


          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] transition-colors">Home</Link>
            <Link to="/programme-overview" className="text-sm font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] transition-colors">Programme</Link>
            <Link to="/packages" className="text-sm font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] transition-colors">Packages</Link>
            <Link to="/about" className="text-sm font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] transition-colors">About</Link>
            <Link to="/egypt-guide" className="text-sm font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] transition-colors">Egypt Guide</Link>
            <Link to="/faq" className="text-sm font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] transition-colors">FAQ</Link>
            <Link to="/apply" className="bg-[color:var(--accent)] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[color:var(--accentDark)] transition-colors whitespace-nowrap">Apply Now</Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-[#2C2C2C] p-2"
          >
            <i className={`${isMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
            <div className="px-4 py-3 space-y-1">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] py-3">Home</Link>
              <Link to="/programme-overview" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] py-3">Programme</Link>
              <Link to="/packages" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] py-3">Packages</Link>
              <Link to="/about" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] py-3">About</Link>
              <Link to="/egypt-guide" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] py-3">Egypt Guide</Link>
              <Link to="/faq" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-[#2C2C2C] hover:text-[color:var(--accent)] py-3">FAQ</Link>
              <Link to="/apply" onClick={() => setIsMenuOpen(false)} className="block bg-[color:var(--accent)] text-white px-6 py-4 rounded-full text-base font-medium hover:bg-[color:var(--accentDark)] transition-colors text-center mt-3">Apply Now</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 sm:pt-40 pb-12 sm:pb-16 bg-[#FDFBF7]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-5xl font-serif text-[#2C2C2C] leading-tight mb-4">
            Apply to Study Arabic & Qur'an<br />
            <span className="text-[color:var(--accent)]">in Egypt</span>
          </h1>
          <p className="text-lg text-[#5A5A5A] leading-relaxed">
            Begin your journey with full support - from arrival to study.
          </p>
        </div>
      </section>

      {submitStatus === 'success' ? (
        <>
          {/* Success Message */}
          <section className="py-12 sm:py-16 bg-white">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
              <div className="w-20 h-20 bg-[color:var(--accent)] rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-checkbox-circle-line text-white text-4xl"></i>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#2C2C2C] mb-4">Application Received</h2>
              <p className="text-lg text-[#5A5A5A] leading-relaxed">
                Thanks, we'll review your application and contact you soon to arrange a quick chat, insh'Allah.
              </p>
            </div>
          </section>

          {/* What Happens Next Section */}
          <section className="py-12 sm:py-16 bg-[#FDFBF7]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <h2 className="text-3xl sm:text-4xl font-serif text-[#2C2C2C] text-center mb-10 sm:mb-12">What Happens Next</h2>
              
              <div className="space-y-6">
                <div className="flex gap-4 sm:gap-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[color:var(--accent)] rounded-full flex items-center justify-center flex-shrink-0 text-white font-semibold text-lg">1</div>
                  <div className="flex-1 pt-1">
                    <h4 className="text-lg sm:text-xl font-semibold text-[#2C2C2C] mb-2">Application Review</h4>
                    <p className="text-base text-[#5A5A5A] leading-relaxed">We review your application within 2-3 business days to ensure mutual compatibility and readiness.</p>
                  </div>
                </div>

                <div className="flex gap-4 sm:gap-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[color:var(--accent)] rounded-full flex items-center justify-center flex-shrink-0 text-white font-semibold text-lg">2</div>
                  <div className="flex-1 pt-1">
                    <h4 className="text-lg sm:text-xl font-semibold text-[#2C2C2C] mb-2">Personal WhatsApp Contact</h4>
                    <p className="text-base text-[#5A5A5A] leading-relaxed">Once approved, you'll receive a personal WhatsApp message from our team to discuss your programme details and answer any questions.</p>
                  </div>
                </div>

                <div className="flex gap-4 sm:gap-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[color:var(--accent)] rounded-full flex items-center justify-center flex-shrink-0 text-white font-semibold text-lg">3</div>
                  <div className="flex-1 pt-1">
                    <h4 className="text-lg sm:text-xl font-semibold text-[#2C2C2C] mb-2">Guided Onboarding</h4>
                    <p className="text-base text-[#5A5A5A] leading-relaxed">We'll guide you through every step: booking flights, visa requirements, accommodation setup, and what to expect upon arrival in Cairo.</p>
                  </div>
                </div>

                <div className="flex gap-4 sm:gap-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[color:var(--accent)] rounded-full flex items-center justify-center flex-shrink-0 text-white font-semibold text-lg">4</div>
                  <div className="flex-1 pt-1">
                    <h4 className="text-lg sm:text-xl font-semibold text-[#2C2C2C] mb-2">Full Support from Arrival</h4>
                    <p className="text-base text-[#5A5A5A] leading-relaxed">From the moment you land at Cairo airport, we're with you. Airport pickup, settling into accommodation, and starting your classes-all handled with care.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Newsletter Subscription Section */}
          <section className="py-12 sm:py-16 bg-white">
            <div className="max-w-2xl mx-auto px-4 sm:px-6">
              <div className="bg-[#F0F4ED] rounded-2xl p-6 sm:p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl sm:text-3xl font-serif text-[#2C2C2C] mb-3">Stay Updated</h3>
                  <p className="text-base text-[#5A5A5A] leading-relaxed">
                    Subscribe to receive updates, tips, and guidance for your journey to Egypt.
                  </p>
                </div>

                <form 
                  id="mc-embedded-subscribe-form" 
                  data-readdy-form
                  action="https://solaceco.us20.list-manage.com/subscribe/post?u=1327ec7322b577197d6539a94&amp;id=4fd690bbf8&amp;f_id=00d16ee0f0"
                  method="post"
                  target="_blank"
                  onSubmit={(e) => {
                    const form = e.currentTarget;
                    const emailInput = form.querySelector('input[name="EMAIL"]') as HTMLInputElement;
                    
                    if (!emailInput || !emailInput.value) {
                      e.preventDefault();
                      return;
                    }

                    // Let the form submit naturally to Mailchimp
                    // Don't prevent default - allow browser to POST to Mailchimp
                  }}
                  className="space-y-4"
                >
                  <input type="hidden" name="tags" value="1637056" />
                  
                  <div>
                    <label htmlFor="mce-EMAIL" className="block text-sm font-medium text-[#2C2C2C] mb-2">
                      Enter your email to receive the full guide <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="email"
                      id="mce-EMAIL"
                      name="EMAIL"
                      required
                      placeholder="your.email@example.com"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[color:var(--accent)] focus:border-transparent outline-none transition-all text-base"
                    />
                  </div>

                  <div style={{ position: 'absolute', left: '-5000px' }} aria-hidden="true">
                    <input type="text" name="b_1327ec7322b577197d6539a94_4fd690bbf8" tabIndex={-1} defaultValue="" />
                  </div>

                  <button
                    type="submit"
                    id="mc-embedded-subscribe"
                    className="
                      w-full bg-[color:var(--accent)] text-white px-6 sm:px-8 py-4 rounded-full
                      hover:bg-[color:var(--accentDark)] transition-colors font-medium
                      text-sm leading-snug sm:text-base
                      whitespace-normal sm:whitespace-nowrap
                      text-center
                      cursor-pointer
                    "
                  >
                    Send Me the Full Guide when it's Ready
                  </button>

                  <div id="mce-responses" className="clear">
                    <div id="mce-error-response" className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg text-center text-sm" style={{ display: 'none' }}>
                      <i className="ri-error-warning-line text-xl mr-2"></i>
                      <span></span>
                    </div>
                    <div id="mce-success-response" className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg text-center text-sm" style={{ display: 'none' }}>
                      <i className="ri-check-circle-line text-xl mr-2"></i>
                      <span></span>
                    </div>
                  </div>
                </form>

              </div>
            </div>
          </section>

          {/* Trust Section */}
          <section className="py-12 sm:py-16 bg-[#FDFBF7]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-10">
                <h2 className="text-3xl sm:text-4xl font-serif text-[#2C2C2C] mb-6">You're in Safe Hands</h2>
                <p className="text-base sm:text-lg text-[#5A5A5A] leading-relaxed max-w-2xl mx-auto">
                  Solace Egypt was founded by brothers who have lived, studied, and walked the path of seeking knowledge in Egypt firsthand.
                </p>
              </div>

              <div className="grid sm:grid-cols-3 gap-6 sm:gap-8">
                <div className="bg-white rounded-xl p-6 text-center">
                  <div className="w-14 h-14 bg-[color:var(--accent)] rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-map-pin-line text-white text-2xl"></i>
                  </div>
                  <h4 className="text-lg font-semibold text-[#2C2C2C] mb-2">Based in Cairo</h4>
                  <p className="text-sm text-[#5A5A5A] leading-relaxed">Team members currently studying and living in Egypt</p>
                </div>

                <div className="bg-white rounded-xl p-6 text-center">
                  <div className="w-14 h-14 bg-[color:var(--accent)] rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-home-heart-line text-white text-2xl"></i>
                  </div>
                  <h4 className="text-lg font-semibold text-[#2C2C2C] mb-2">Full Accommodation</h4>
                  <p className="text-sm text-[#5A5A5A] leading-relaxed">Safe, comfortable housing arranged and managed by us</p>
                </div>

                <div className="bg-white rounded-xl p-6 text-center">
                  <div className="w-14 h-14 bg-[color:var(--accent)] rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-hand-heart-line text-white text-2xl"></i>
                  </div>
                  <h4 className="text-lg font-semibold text-[#2C2C2C] mb-2">Local Guidance</h4>
                  <p className="text-sm text-[#5A5A5A] leading-relaxed">On-ground support from arrival to departure</p>
                </div>
              </div>

              <div className="mt-10 bg-white rounded-xl p-6 sm:p-8 border-l-4 border-[color:var(--accent)]">
                <p className="text-base text-[#5A5A5A] leading-relaxed italic text-center">
                  "We've experienced the challenges of studying abroad firsthand. Solace exists to remove those obstacles so you can focus entirely on your studies and spiritual growth."
                </p>
              </div>
            </div>
          </section>
        </>
      ) : showIntro ? (
        <>
          {/* Reassurance Section */}
          <section className="py-12 sm:py-16 bg-white">
            <div className="max-w-2xl mx-auto px-4 sm:px-6">
              <div className="bg-[#F0F4ED] rounded-2xl p-6 sm:p-8 border-l-4 border-[color:var(--accent)] mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[color:var(--accent)] rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="ri-shield-check-line text-white text-xl"></i>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl sm:text-2xl font-serif text-[#2C2C2C]">No Payment Required</h3>
                    <p className="text-base text-[#5A5A5A] leading-relaxed">
                      Submitting this application does not require any payment. We review each application carefully to ensure our programme is the right fit for you, and you are the right fit for us. This is about finding sincere students who are ready to commit to their studies.
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <button
                  onClick={startApplication}
                  className="bg-[color:var(--accent)] text-white px-10 py-4 rounded-full text-lg font-medium hover:bg-[color:var(--accentDark)] transition-all whitespace-nowrap inline-flex items-center gap-2 cursor-pointer"
                >
                  Quick Apply
                  <i className="ri-arrow-right-line text-xl"></i>
                </button>
              </div>
            </div>
          </section>

          {/* Trust Section */}
          <section className="py-12 sm:py-16 bg-[#FDFBF7]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-10">
                <h2 className="text-3xl sm:text-4xl font-serif text-[#2C2C2C] mb-6">You're in Safe Hands</h2>
                <p className="text-base sm:text-lg text-[#5A5A5A] leading-relaxed max-w-2xl mx-auto">
                  Solace Egypt was founded by brothers who have lived, studied, and walked the path of seeking knowledge in Egypt firsthand.
                </p>
              </div>

              <div className="grid sm:grid-cols-3 gap-6 sm:gap-8">
                <div className="bg-white rounded-xl p-6 text-center">
                  <div className="w-14 h-14 bg-[color:var(--accent)] rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-map-pin-line text-white text-2xl"></i>
                  </div>
                  <h4 className="text-lg font-semibold text-[#2C2C2C] mb-2">Based in Cairo</h4>
                  <p className="text-sm text-[#5A5A5A] leading-relaxed">Team members currently studying and living in Egypt</p>
                </div>

                <div className="bg-white rounded-xl p-6 text-center">
                  <div className="w-14 h-14 bg-[color:var(--accent)] rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-home-heart-line text-white text-2xl"></i>
                  </div>
                  <h4 className="text-lg font-semibold text-[#2C2C2C] mb-2">Full Accommodation</h4>
                  <p className="text-sm text-[#5A5A5A] leading-relaxed">Safe, comfortable housing arranged and managed by us</p>
                </div>

                <div className="bg-white rounded-xl p-6 text-center">
                  <div className="w-14 h-14 bg-[color:var(--accent)] rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-hand-heart-line text-white text-2xl"></i>
                  </div>
                  <h4 className="text-lg font-semibold text-[#2C2C2C] mb-2">Local Guidance</h4>
                  <p className="text-sm text-[#5A5A5A] leading-relaxed">On-ground support from arrival to departure</p>
                </div>
              </div>

              <div className="mt-10 bg-white rounded-xl p-6 sm:p-8 border-l-4 border-[color:var(--accent)]">
                <p className="text-base text-[#5A5A5A] leading-relaxed italic text-center">
                  "We've experienced the challenges of studying abroad firsthand. Solace exists to remove those obstacles so you can focus entirely on your studies and spiritual growth."
                </p>
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          {/* Progress Bar */}
          {currentStep > 0 && (
            <section className="bg-white border-b border-gray-100 sticky top-[72px] sm:top-[80px] z-40">
              <div className="max-w-2xl mx-auto px-4 sm:px-6 py-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-[#2C2C2C]">Step {currentStep} of {totalSteps}</span>
                  <span className="text-sm text-[#5A5A5A]">{Math.round(progressPercentage)}%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[color:var(--accent)] transition-all duration-300 ease-out"
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                </div>
              </div>
            </section>
          )}

          {/* Form Section */}
          <section className="py-12 sm:py-16 bg-white min-h-[60vh]">
            <div className="max-w-2xl mx-auto px-4 sm:px-6">
              <form id="application-form" onSubmit={handleSubmit} className="space-y-8">
                
                {/* Step 1: Plan Your Stay */}
                {currentStep === 1 && (
                  <div className="space-y-8">
                    <div className="text-center mb-8">
                      <h2 className="text-2xl sm:text-3xl font-serif text-[#2C2C2C] mb-2">Plan Your Stay</h2>
                      <p className="text-sm text-[#5A5A5A]">Let's start with the basics</p>
                    </div>

                    {/* Package */}
                    <div>
                      <label htmlFor="packageChoice" className="block text-base font-medium text-[#2C2C2C] mb-3">
                        Package <span className="text-[color:var(--accent)]">*</span>
                      </label>

                      <select
                        id="packageChoice"
                        name="packageChoice"
                        value={formData.packageChoice}
                        onChange={handleChange}
                        className={`w-full px-4 py-4 border ${errors.packageChoice ? 'border-red-400' : 'border-gray-200'} rounded-lg text-base text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] focus:border-transparent`}
                      >
                        <option value="">Select a package</option>
                        <option value="Study-Holiday Package">Study-Holiday Package</option>
                        <option value="Full Immersive Package">Full Immersive Package</option>
                        <option value="Premium" disabled>Premium</option>
                      </select>

                      {errors.packageChoice && <p className="text-sm text-red-600 mt-2">{errors.packageChoice}</p>}
                    </div>

                    {/* Start Month */}
                    <div>
                      <label htmlFor="startMonth" className="block text-base font-medium text-[#2C2C2C] mb-3">
                        Intended Start Month <span className="text-[color:var(--accent)]">*</span>
                      </label>
                      <input
                        type="month"
                        id="startMonth"
                        name="startMonth"
                        value={formData.startMonth}
                        onChange={handleChange}
                        className={`w-full px-4 py-4 border ${errors.startMonth ? 'border-red-400' : 'border-gray-200'} rounded-lg text-base text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] focus:border-transparent`}
                      />
                      {errors.startMonth && <p className="text-sm text-red-600 mt-2">{errors.startMonth}</p>}
                    </div>

                    {/* Programme Length */}
                    <div>
                      <label className="block text-base font-medium text-[#2C2C2C] mb-3">
                        Programme Length <span className="text-[color:var(--accent)]">*</span>
                      </label>
                      <div className="space-y-3">
                        {programmeLengthOptions.map((option) => (
                          <label
                            key={option}
                            className={`flex items-center gap-3 p-4 border border-gray-200 rounded-lg transition-colors cursor-pointer ${
                              programmeLengthLocked ? 'opacity-70 cursor-not-allowed' : 'hover:border-[color:var(--accent)]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="programmeLength"
                              value={option}
                              checked={formData.programmeLength === option}
                              onChange={handleChange}
                              disabled={programmeLengthLocked}
                              className="w-5 h-5 text-[color:var(--accent)] focus:ring-[color:var(--accent)] cursor-pointer disabled:cursor-not-allowed"
                            />
                            <span className="text-base text-[#2C2C2C]">
                              {option}
                            </span>
                          </label>
                        ))}
                      </div>
                      {errors.programmeLength && <p className="text-sm text-red-600 mt-2">{errors.programmeLength}</p>}
                    </div>

                    {/* Conditional: Custom Length */}
                    {formData.programmeLength === 'Other' && programmeLengthOptions.includes('Other') && (
                      <div>
                        <label htmlFor="customLength" className="block text-base font-medium text-[#2C2C2C] mb-3">
                          Number of Months <span className="text-[color:var(--accent)]">*</span>
                        </label>
                        <input
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          id="customLength"
                          name="customLength"
                          value={formData.customLength}
                          onChange={handleChange}
                          onBeforeInput={handlePhoneBeforeInput}
                          placeholder="e.g., 4"
                          className={`w-full px-4 py-4 border ${errors.customLength ? 'border-red-400' : 'border-gray-200'} rounded-lg text-base text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] focus:border-transparent`}
                        />
                        {errors.customLength && <p className="text-sm text-red-600 mt-2">{errors.customLength}</p>}
                      </div>
                    )}
                  </div>
                )}

                {/* Step 2: Contact */}
                {currentStep === 2 && (
                  <div className="space-y-8">
                    <div className="text-center mb-8">
                      <h2 className="text-2xl sm:text-3xl font-serif text-[#2C2C2C] mb-2">Contact Details</h2>
                      <p className="text-sm text-[#5A5A5A]">How can we reach you?</p>
                    </div>

                    {/* Full Name */}
                    <div>
                      <label htmlFor="fullName" className="block text-base font-medium text-[#2C2C2C] mb-3">
                        Full Name <span className="text-[color:var(--accent)]">*</span>
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className={`w-full px-4 py-4 border ${errors.fullName ? 'border-red-400' : 'border-gray-200'} rounded-lg text-base text-[#2C2C2C] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] focus:border-transparent`}
                      />
                      {errors.fullName && <p className="text-sm text-red-600 mt-2">{errors.fullName}</p>}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-base font-medium text-[#2C2C2C] mb-3">
                        Email <span className="text-[color:var(--accent)]">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={`w-full px-4 py-4 border ${errors.email ? 'border-red-400' : 'border-gray-200'} rounded-lg text-base text-[#2C2C2C] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] focus:border-transparent`}
                      />
                      {errors.email && <p className="text-sm text-red-600 mt-2">{errors.email}</p>}
                    </div>

                    {/* Mobile Number */}
                    <div>
                      <label htmlFor="mobile" className="block text-base font-medium text-[#2C2C2C] mb-3">
                        Mobile Number <span className="text-[color:var(--accent)]">*</span>
                      </label>
                      <div className="flex gap-2">
                        <select
                          name="mobileCountry"
                          value={formData.mobileCountry}
                          onChange={handleChange}
                          className="px-3 py-4 border border-gray-200 rounded-lg text-base text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] focus:border-transparent"
                        >
                          <option value="+44">🇬🇧 +44</option>
                          <option value="+1">🇺🇸 +1</option>
                          <option value="+20">🇪🇬 +20</option>
                          <option value="+971">🇦🇪 +971</option>
                          <option value="+966">🇸🇦 +966</option>
                          <option value="+91">🇮🇳 +91</option>
                          <option value="+92">🇵🇰 +92</option>
                          <option value="+60">🇲🇾 +60</option>
                          <option value="+65">🇸🇬 +65</option>
                          <option value="+61">🇦🇺 +61</option>
                          <option value="+64">🇳🇿 +64</option>
                          <option value="+27">🇿🇦 +27</option>
                        </select>
                        <input
                          type="tel"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          autoComplete="tel"
                          id="mobile"
                          name="mobile"
                          value={formData.mobile}
                          onChange={handleChange}
                          onBeforeInput={handlePhoneBeforeInput}
                          maxLength={15}
                          placeholder="e.g., 07123456789"
                          className={`flex-1 px-4 py-4 border ${errors.mobile ? 'border-red-400' : 'border-gray-200'} rounded-lg text-base text-[#2C2C2C] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] focus:border-transparent`}
                        />

                      </div>
                      {errors.mobile && <p className="text-sm text-red-600 mt-2">{errors.mobile}</p>}
                      <p className="text-xs text-[#5A5A5A] mt-2">Used only for your application and interview scheduling.</p>
                    </div>

                    {/* WhatsApp Different Checkbox */}
                    <div>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          name="whatsappDifferent"
                          checked={formData.whatsappDifferent}
                          onChange={handleChange}
                          className="w-5 h-5 text-[color:var(--accent)] focus:ring-[color:var(--accent)] rounded mt-0.5 cursor-pointer"
                        />
                        <span className="text-base text-[#2C2C2C]">My WhatsApp number is different to my mobile</span>
                      </label>
                    </div>

                    {/* Conditional: WhatsApp Number */}
                    {formData.whatsappDifferent && (
                      <div>
                        <label htmlFor="whatsapp" className="block text-base font-medium text-[#2C2C2C] mb-3">
                          WhatsApp Number
                        </label>
                        <div className="flex gap-2">
                          <select
                            name="whatsappCountry"
                            value={formData.whatsappCountry}
                            onChange={handleChange}
                            className="px-3 py-4 border border-gray-200 rounded-lg text-base text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] focus:border-transparent"
                          >
                            <option value="+44">🇬🇧 +44</option>
                            <option value="+1">🇺🇸 +1</option>
                            <option value="+20">🇪🇬 +20</option>
                            <option value="+971">🇦🇪 +971</option>
                            <option value="+966">🇸🇦 +966</option>
                            <option value="+91">🇮🇳 +91</option>
                            <option value="+92">🇵🇰 +92</option>
                            <option value="+60">🇲🇾 +60</option>
                            <option value="+65">🇸🇬 +65</option>
                            <option value="+61">🇦🇺 +61</option>
                            <option value="+64">🇳🇿 +64</option>
                            <option value="+27">🇿🇦 +27</option>
                          </select>
                          <input
                            type="tel"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            autoComplete="tel"
                            id="whatsapp"
                            name="whatsapp"
                            value={formData.whatsapp}
                            onChange={handleChange}
                            onBeforeInput={handlePhoneBeforeInput}
                            maxLength={15}
                            placeholder="e.g., 07123456789"
                            className={`flex-1 px-4 py-4 border ${errors.whatsapp ? 'border-red-400' : 'border-gray-200'} rounded-lg text-base text-[#2C2C2C] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] focus:border-transparent`}
                          />
                        </div>
                        {errors.whatsapp && <p className="text-sm text-red-600 mt-2">{errors.whatsapp}</p>}
                      </div>
                    )}
                  </div>
                )}

                {/* Step 3: Study Profile */}
                {currentStep === 3 && (
                  <div className="space-y-8">
                    <div className="text-center mb-8">
                      <h2 className="text-2xl sm:text-3xl font-serif text-[#2C2C2C] mb-2">Study Profile</h2>
                      <p className="text-sm text-[#5A5A5A]">Help us understand your background</p>
                    </div>

                    {/* Study Level */}
                    <div>
                      <label htmlFor="studyLevel" className="block text-base font-medium text-[#2C2C2C] mb-3">
                        Current Islamic Study Level <span className="text-[color:var(--accent)]">*</span>
                      </label>
                      <select
                        id="studyLevel"
                        name="studyLevel"
                        value={formData.studyLevel}
                        onChange={handleChange}
                        className={`w-full px-4 py-4 border ${errors.studyLevel ? 'border-red-400' : 'border-gray-200'} rounded-lg text-base text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] focus:border-transparent`}
                      >
                        <option value="">Select your level</option>
                        <option value="Exploring / early stages (voluntary study under 1 year)">Exploring / early stages (voluntary study under 1 year)</option>
                        <option value="Consistent learner (voluntary study 2-4 years)">Consistent learner (voluntary study 2-4 years)</option>
                        <option value="Committed student (voluntary study for 5-7 years)">Committed student (voluntary study for 5-7 years)</option>
                        <option value="Advanced (voluntary study for 7+ years)">Advanced (voluntary study for 7+ years)</option>
                        <option value="Prefer not to say">Prefer not to say</option>
                      </select>
                      {errors.studyLevel && <p className="text-sm text-red-600 mt-2">{errors.studyLevel}</p>}
                    </div>

                    {/* Arabic Level */}
                    <div>
                      <label htmlFor="arabicLevel" className="block text-base font-medium text-[#2C2C2C] mb-3">
                        Arabic Ability <span className="text-[color:var(--accent)]">*</span>
                      </label>
                      <select
                        id="arabicLevel"
                        name="arabicLevel"
                        value={formData.arabicLevel}
                        onChange={handleChange}
                        className={`w-full px-4 py-4 border ${errors.arabicLevel ? 'border-red-400' : 'border-gray-200'} rounded-lg text-base text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] focus:border-transparent`}
                      >
                        <option value="">Select your level</option>
                        <option value="Beginner">Beginner</option>
                        <option value="Some basics">Some basics</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                      </select>
                      {errors.arabicLevel && <p className="text-sm text-red-600 mt-2">{errors.arabicLevel}</p>}
                    </div>

                    {/* Quran Focus */}
                    {formData.packageChoice !== 'Study-Holiday Package' && (
                      <div>
                        <label htmlFor="quranFocus" className="block text-base font-medium text-[#2C2C2C] mb-3">
                          Qur'an Focus
                        </label>
                        <select
                          id="quranFocus"
                          name="quranFocus"
                          value={formData.quranFocus}
                          onChange={handleChange}
                          className="w-full px-4 py-4 border border-gray-200 rounded-lg text-base text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] focus:border-transparent"
                        >
                          <option value="">Select your focus (optional)</option>
                          <option value="Recitation">Recitation</option>
                          <option value="Tajwīd">Tajwīd</option>
                          <option value="Memorisation">Memorisation</option>
                          <option value="Unsure">Unsure</option>
                        </select>
                      </div>
                    )}
                    
                    {/* Additional Info */}
                    <div>
                      <label htmlFor="additionalInfo" className="block text-base font-medium text-[#2C2C2C] mb-3">
                        Anything else we should know?
                      </label>
                      <textarea
                        id="additionalInfo"
                        name="additionalInfo"
                        value={formData.additionalInfo}
                        onChange={handleChange}
                        maxLength={400}
                        rows={4}
                        placeholder="Goals, constraints, anything helpful…"
                        className={`w-full px-4 py-4 border ${errors.additionalInfo ? 'border-red-400' : 'border-gray-200'} rounded-lg text-base text-[#2C2C2C] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] focus:border-transparent resize-none`}
                      ></textarea>
                      <div className="flex justify-between items-center mt-2">
                        <p className="text-xs text-[#5A5A5A]">Optional, max 400 characters</p>
                        <p className="text-xs text-[#5A5A5A]">{formData.additionalInfo.length}/400</p>
                      </div>
                      {errors.additionalInfo && <p className="text-sm text-red-600 mt-2">{errors.additionalInfo}</p>}
                    </div>
                  </div>
                )}

                {/* Step 4: Confirmations */}
                {currentStep === 4 && (
                  <div className="space-y-8">
                    <div className="text-center mb-8">
                      <h2 className="text-2xl sm:text-3xl font-serif text-[#2C2C2C] mb-2">Final Confirmations</h2>
                      <p className="text-sm text-[#5A5A5A]">Just a few quick confirmations</p>
                    </div>

                    {/* Age Confirmation */}
                    <div>
                      <label className={`flex items-start gap-3 p-4 border ${finalSubmitAttempted && errors.ageConfirm ? 'border-red-400' : 'border-gray-200'} rounded-lg cursor-pointer hover:border-[color:var(--accent)] transition-colors`}>
                        <input
                          type="checkbox"
                          name="ageConfirm"
                          checked={formData.ageConfirm}
                          onChange={handleChange}
                          className="w-5 h-5 text-[color:var(--accent)] focus:ring-[color:var(--accent)] rounded mt-0.5 cursor-pointer"
                        />
                        <span className="text-base text-[#2C2C2C]">I confirm I'm 18+. <span className="text-[color:var(--accent)]">*</span></span>
                      </label>
                      {finalSubmitAttempted && errors.ageConfirm && (
                        <p className="text-sm text-red-600 mt-2">{errors.ageConfirm}</p>
                      )}
                    </div>

                    {/* Contact Consent */}
                    <div>
                      <label className={`flex items-start gap-3 p-4 border ${finalSubmitAttempted && errors.contactConsent ? 'border-red-400' : 'border-gray-200'} rounded-lg cursor-pointer hover:border-[color:var(--accent)] transition-colors`}>
                        <input
                          type="checkbox"
                          name="contactConsent"
                          checked={formData.contactConsent}
                          onChange={handleChange}
                          className="w-5 h-5 text-[color:var(--accent)] focus:ring-[color:var(--accent)] rounded mt-0.5 cursor-pointer"
                        />
                        <span className="text-base text-[#2C2C2C]">You can contact me about my application by email/WhatsApp/SMS. <span className="text-[color:var(--accent)]">*</span></span>
                      </label>
                      {finalSubmitAttempted && errors.contactConsent && <p className="text-sm text-red-600 mt-2">{errors.contactConsent}</p>}
                    </div>

                    {/* Payment Expectation */}
                    <div>
                      <label className={`flex items-start gap-3 p-4 border ${finalSubmitAttempted && errors.paymentExpectation ? 'border-red-400' : 'border-gray-200'} rounded-lg cursor-pointer hover:border-[color:var(--accent)] transition-colors`}>
                        <input
                          type="checkbox"
                          name="paymentExpectation"
                          checked={formData.paymentExpectation}
                          onChange={handleChange}
                          className="w-5 h-5 text-[color:var(--accent)] focus:ring-[color:var(--accent)] rounded mt-0.5 cursor-pointer"
                        />
                        <span className="text-base text-[#2C2C2C]">I understand places are confirmed only after review and payment, and terms will be shown before I pay. <span className="text-[color:var(--accent)]">*</span></span>
                      </label>
                      {finalSubmitAttempted && errors.paymentExpectation && <p className="text-sm text-red-600 mt-2">{errors.paymentExpectation}</p>}
                    </div>

                    {/* Privacy Policy */}
                    <div className="bg-[#F0F4ED] rounded-lg p-4">
                      <p className="text-sm text-[#5A5A5A]">
                        By submitting this application, you agree to our{' '}
                        <Link to="/privacy-policy" className="text-[color:var(--accent)] underline hover:text-[color:var(--accentDark)]">Privacy Policy</Link>
                      </p>
                    </div>

                    {submitStatus === 'error' && (
                      <div className="bg-red-50 border border-red-300 rounded-lg p-4 text-center">
                        <i className="ri-error-warning-line text-red-600 text-2xl mb-2"></i>
                        <p className="text-red-800 font-medium">Something went wrong. Please try again.</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Navigation Buttons */}
                {currentStep > 0 && (
                  <div className="hidden md:flex gap-4 pt-4">
                    {currentStep > 1 && (
                      <button
                        type="button"
                        onClick={handleBack}
                        className="flex-1 bg-white text-[#2C2C2C] px-6 py-4 rounded-full text-lg font-medium border-2 border-gray-200 hover:border-[color:var(--accent)] transition-all whitespace-nowrap"
                      >
                        Back
                      </button>
                    )}
                    
                    {currentStep < totalSteps ? (
                      <button
                        type="button"
                        onClick={handleNext}
                        className="flex-1 bg-[color:var(--accent)] text-white px-6 py-4 rounded-full text-lg font-medium hover:bg-[color:var(--accentDark)] transition-all whitespace-nowrap"
                      >
                        Next
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-1 bg-[color:var(--accent)] text-white px-6 py-4 rounded-full text-lg font-medium hover:bg-[color:var(--accentDark)] transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit Application'}
                      </button>
                    )}
                  </div>
                )}
              </form>
            </div>
          </section>

          {/* Mobile Sticky Button */}
          {currentStep > 0 && (
            <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40" style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}>
              <div className="px-4 pt-4 pb-0">
                <div className="flex gap-3">
                  {currentStep > 1 && (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="flex-1 bg-white text-[#2C2C2C] px-6 py-4 rounded-full text-base font-medium border-2 border-gray-200 hover:border-[color:var(--accent)] transition-all whitespace-nowrap"
                    >
                      Back
                    </button>
                  )}
                  
                  {currentStep < totalSteps ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="flex-1 bg-[color:var(--accent)] text-white px-6 py-4 rounded-full text-base font-medium hover:bg-[color:var(--accentDark)] transition-all whitespace-nowrap"
                    >
                      Next
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="flex-1 bg-[color:var(--accent)] text-white px-6 py-4 rounded-full text-base font-medium hover:bg-[color:var(--accentDark)] transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Application'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </>
      )}
      {/* Hidden Mailchimp iframe + hidden form to avoid CORS */}
      <iframe
        name="mc_hidden_iframe"
        title="mc_hidden_iframe"
        style={{ display: 'none' }}
      />

      <form
        ref={mcFormRef}
        action={MC_ACTION}
        method="post"
        target="mc_hidden_iframe"
        style={{ display: 'none' }}
      >
        <input type="hidden" name="u" value={MC_U} />
        <input type="hidden" name="id" value={MC_ID} />

        {/* New field */}
        <input type="hidden" name="PACKAGE" value={formData.packageChoice} />

        {/* Required */}
        <input type="hidden" name="EMAIL" value={formData.email} />

        {/* Merge fields */}
        <input type="hidden" name="FULLNAME" value={formData.fullName} />
        <input type="hidden" name="MOBILE" value={formattedMobile} />
        <input type="hidden" name="WHATSAPP" value={formattedWhatsapp} />
        <input type="hidden" name="STARTMO" value={formData.startMonth} />
        <input
          type="hidden"
          name="PROGLEN"
          value={
            formData.programmeLength === 'Other'
              ? `${formData.customLength} months`
              : formData.programmeLength
          }
        />

        {/* Your confirmed Mailchimp merge tags */}
        <input type="hidden" name="STUDYLVL" value={formData.studyLevel} />
        <input type="hidden" name="ARABLVL" value={formData.arabicLevel} />

        <input type="hidden" name="QURANF" value={formData.quranFocus || ''} />
        <input type="hidden" name="ADDINFO" value={formData.additionalInfo || ''} />
        <input type="hidden" name="CONSENT" value={formData.contactConsent ? 'Y' : 'N'} />

        {/* GDPR marketing checkbox */}
        <input
          type="hidden"
          name="gdpr[51485]"
          value={formData.contactConsent ? 'Y' : ''}
        />

        {/* Honeypot (must exist and be empty) */}
        <div aria-hidden="true" style={{ position: 'absolute', left: '-5000px' }}>
          <input type="text" name={MC_B} tabIndex={-1} defaultValue="" />
        </div>
      </form>


      {/* Footer */}
      <footer className="bg-[#2C2C2C] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{backgroundImage: 'url(https://readdy.ai/api/search-image?query=islamic%20geometric%20pattern%20white%20minimal%20seamless%20tile%20arabesque%20design%20simple%20elegant%20line%20art%20vector%20style%20clean&width=400&height=400&seq=footerpattern001&orientation=squarish)', backgroundRepeat: 'repeat', backgroundSize: '200px'}}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 relative z-10">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 mb-12 sm:mb-16">
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <SolaceLogo className="h-10 w-auto text-[#FDFBF7]" />
                <span className="text-xl sm:text-2xl font-serif text-[#FDFBF7]">Solace Egypt</span>
              </div>
              <p className="text-base sm:text-xl md:text-2xl font-serif text-[#FDFBF7] leading-snug">Your trusted path to Arabic &amp; Qur'an mastery in Cairo</p>
            </div>

            <div>
              <h4 className="text-xs sm:text-sm uppercase tracking-wider text-[#FDFBF7] mb-4 sm:mb-6 font-medium">Programme</h4>
              <ul className="space-y-3">
                <li><Link to="/programme-overview" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors">Overview</Link></li>
                <li><Link to="/packages" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors">Packages</Link></li>
                <li><Link to="/apply" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors">Apply Now</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs sm:text-sm uppercase tracking-wider text-[#FDFBF7] mb-4 sm:mb-6 font-medium">Resources</h4>
              <ul className="space-y-3">
                <li><Link to="/egypt-guide" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors">Egypt Study Guide</Link></li>
                <li><Link to="/faq" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors">FAQ</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs sm:text-sm uppercase tracking-wider text-[#FDFBF7] mb-4 sm:mb-6 font-medium">Connect</h4>
              <ul className="space-y-3">
                <li><Link to="/about" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="/apply" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors">Contact</Link></li>
                <li><a href="https://wa.me/message/FCKA446LLDR5H1" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors">WhatsApp Support</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6">
            <p className="text-xs sm:text-sm text-[#8B8B8B] text-center md:text-left">© 2025 Solace Egypt. All rights reserved.</p>
            <div className="flex items-center gap-3 sm:gap-4">
              <a href="https://www.tiktok.com/@solace.egypt" className="w-11 h-11 sm:w-9 sm:h-9 border border-[#FDFBF7]/30 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors">
                <i className="ri-tiktok-fill text-[#FDFBF7] text-lg sm:text-base"></i>
              </a>
              <a href="https://wa.me/message/FCKA446LLDR5H1" className="w-11 h-11 sm:w-9 sm:h-9 border border-[#FDFBF7]/30 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors">
                <i className="ri-whatsapp-line text-[#FDFBF7] text-lg sm:text-base"></i>
              </a>
              <a href="mailto:egypt@solaceco.org" className="w-11 h-11 sm:w-9 sm:h-9 border border-[#FDFBF7]/30 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors">
                <i className="ri-mail-line text-[#FDFBF7] text-lg sm:text-base"></i>
              </a>
              <a href="https://www.instagram.com/solace.egypt" className="w-11 h-11 sm:w-9 sm:h-9 border border-[#FDFBF7]/30 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors">
                <i className="ri-instagram-line text-[#FDFBF7] text-lg sm:text-base"></i>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

