import { useState } from 'react';
import { Link } from 'react-router-dom';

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

export default function PrivacyPolicyPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <SolaceLogo className="h-10 sm:h-12 w-auto text-[#8B9D83]" />
            <span className="text-xl sm:text-2xl md:text-3xl font-serif font-semibold text-[#2C2C2C]">
              &nbsp;Solace Egypt
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">Home</Link>
            <Link to="/programme-overview" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">Programme</Link>
            <Link to="/packages" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">Packages</Link>
            <Link to="/about" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">About</Link>
            <Link to="/egypt-guide" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">Egypt Guide</Link>
            <Link to="/faq" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">FAQ</Link>
            <Link to="/apply" className="bg-[#8B9D83] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#6B7D63] transition-colors whitespace-nowrap">Apply Now</Link>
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
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-3">Home</Link>
              <Link to="/programme-overview" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-3">Programme</Link>
              <Link to="/packages" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-3">Packages</Link>
              <Link to="/about" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-3">About</Link>
              <Link to="/egypt-guide" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-3">Egypt Guide</Link>
              <Link to="/faq" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-3">FAQ</Link>
              <Link to="/apply" onClick={() => setIsMenuOpen(false)} className="block bg-[#8B9D83] text-white px-6 py-4 rounded-full text-base font-medium hover:bg-[#6B7D63] transition-colors text-center mt-3">Apply Now</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 sm:pt-40 pb-12 sm:pb-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-5xl font-serif text-[#2C2C2C] leading-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-base text-[#5A5A5A] leading-relaxed">
            Last updated: January 2025
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16 bg-[#FDFBF7]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          {/* Summary */}
          <div className="bg-[#F0F4ED] rounded-xl p-6 sm:p-8 mb-10 sm:mb-12 border-l-4 border-[#8B9D83]">
            <h2 className="text-xl sm:text-2xl font-serif font-semibold text-[#2C2C2C] mb-4">What This Policy Covers</h2>
            <p className="text-base text-[#5A5A5A] leading-relaxed">
              This Privacy Policy explains how Solace Egypt collects, uses, and protects your personal information when you visit our website and apply for our Arabic and Qur'an study programmes in Egypt. We are committed to protecting your privacy and handling your data responsibly in accordance with UK data protection law.
            </p>
          </div>

          {/* 1. Who We Are */}
          <div className="mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#2C2C2C] mb-4 sm:mb-6">1. Who We Are</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                We are <strong className="text-[#2C2C2C]">The Solace Group</strong>, trading as <strong className="text-[#2C2C2C]">Solace Egypt</strong>.
              </p>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li><strong className="text-[#2C2C2C]">Email:</strong> egypt@solaceco.org</li>
                <li><strong className="text-[#2C2C2C]">Data Protection contact:</strong> Mohammed Milan Hameed</li>
              </ul>
              <p className="text-base text-[#5A5A5A] leading-relaxed mt-4">
                For the purposes of UK data protection law, we are the data controller responsible for your personal information.
              </p>
            </div>
          </div>

          {/* 2. Scope of This Policy */}
          <div className="mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#2C2C2C] mb-4 sm:mb-6">2. Scope of This Policy</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                This policy applies to:
              </p>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>Visitors to our website</li>
                <li>Applicants who submit an application through our <strong className="text-[#2C2C2C]">/apply</strong> form</li>
                <li>Individuals who subscribe to our newsletter or Egypt Study Guide</li>
                <li>Programme participants and alumni</li>
              </ul>
              <p className="text-base text-[#5A5A5A] leading-relaxed mt-4">
                It covers personal data collected online via our website, application forms, email communications, and related channels.
              </p>
            </div>
          </div>

          {/* 3. What Information We Collect */}
          <div className="mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#2C2C2C] mb-4 sm:mb-6">3. What Information We Collect</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                We collect different types of information depending on how you interact with us:
              </p>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">Identity and Contact Information</h3>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>Full name</li>
                <li>Email address</li>
                <li>Mobile phone number</li>
                <li>WhatsApp number (if different)</li>
                <li>Country code and nationality</li>
                <li>Postal address (if provided)</li>
              </ul>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">Application Details</h3>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>Package choice (Study-Holiday, Full Immersive, Premium)</li>
                <li>Intended start month and programme length</li>
                <li>Current Islamic study level</li>
                <li>Arabic language ability</li>
                <li>Qur'an focus preferences</li>
                <li>Study goals and additional information you provide</li>
              </ul>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">Travel and Identification (if collected)</h3>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>Passport number</li>
                <li>Date of birth</li>
                <li>Visa information</li>
                <li>Flight details</li>
              </ul>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">Emergency Contact Details</h3>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>Emergency contact name and relationship</li>
                <li>Emergency contact phone number</li>
              </ul>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">Health and Special Requirements (Special Category Data)</h3>
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-2">
                Only if you choose to provide it:
              </p>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>Health conditions or medical information relevant to your participation</li>
                <li>Dietary requirements (which may indicate religious beliefs)</li>
                <li>Accessibility needs</li>
              </ul>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">Payment Information</h3>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>We do not store full payment card details</li>
                <li>Payment processing is handled securely by [Stripe/payment provider]</li>
                <li>We retain transaction references and payment status for accounting purposes</li>
              </ul>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">Technical Data</h3>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>IP address</li>
                <li>Browser type and version</li>
                <li>Device type and operating system</li>
                <li>Pages visited and time spent on site</li>
                <li>Referring website</li>
              </ul>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">Cookies and Analytics</h3>
              <p className="text-base text-[#5A5A5A] leading-relaxed">
                We use cookies and similar technologies to improve your experience. See our <Link to="/cookie-policy" className="text-[#8B9D83] underline hover:text-[#6B7D63]">Cookie Policy</Link> for details.
              </p>
            </div>
          </div>

          {/* 4. How We Use Your Information */}
          <div className="mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#2C2C2C] mb-4 sm:mb-6">4. How We Use Your Information</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                We use your personal information for the following purposes:
              </p>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">Application Processing</h3>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>To review and assess your application</li>
                <li>To arrange interviews and communicate with you about your application</li>
                <li>To verify your identity and eligibility</li>
              </ul>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">Programme Administration</h3>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>To manage bookings and programme participation</li>
                <li>To coordinate travel arrangements and airport transfers</li>
                <li>To arrange accommodation</li>
                <li>To provide study materials and class schedules</li>
                <li>To issue certificates upon completion</li>
              </ul>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">Safeguarding and Duty of Care</h3>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>To contact emergency contacts if necessary</li>
                <li>To accommodate health or accessibility needs</li>
                <li>To ensure your safety and wellbeing during the programme</li>
              </ul>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">Customer Support</h3>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>To respond to your enquiries and provide support</li>
                <li>To communicate important updates about your programme</li>
                <li>To provide post-programme support and alumni services</li>
              </ul>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">Marketing Communications (with consent)</h3>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>To send you our newsletter (only if you subscribe)</li>
                <li>To send you the Egypt Study Guide (only if you request it)</li>
                <li>To inform you about future programmes and opportunities</li>
                <li>You can opt out at any time using the unsubscribe link in our emails</li>
              </ul>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">Security and Fraud Prevention</h3>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>To protect our website from security threats</li>
                <li>To prevent and detect fraud</li>
                <li>To maintain the integrity of our systems</li>
              </ul>

              <h3 className="text-xl font-serif font-semibold text-[#2C2C2C] mt-6 mb-3">Analytics and Improvement</h3>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6">
                <li>To understand how visitors use our website</li>
                <li>To improve our services and user experience</li>
                <li>To analyse programme effectiveness</li>
              </ul>
            </div>
          </div>

          {/* 5. Lawful Bases (UK GDPR) */}
          <div className="mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#2C2C2C] mb-4 sm:mb-6">5. Lawful Bases for Processing (UK GDPR)</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                We process your personal data on the following legal grounds:
              </p>

              <div className="bg-white rounded-lg p-5 sm:p-6 mb-4">
                <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">Contract / Steps Prior to Contract</h3>
                <p className="text-base text-[#5A5A5A] leading-relaxed">
                  Processing your application, arranging interviews, managing bookings, and delivering the programme are necessary steps to enter into or perform a contract with you.
                </p>
              </div>

              <div className="bg-white rounded-lg p-5 sm:p-6 mb-4">
                <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">Legitimate Interests</h3>
                <p className="text-base text-[#5A5A5A] leading-relaxed mb-2">
                  We have a legitimate interest in:
                </p>
                <ul className="space-y-1 text-base text-[#5A5A5A] leading-relaxed ml-6">
                  <li>Protecting our website and systems from security threats</li>
                  <li>Improving our services and user experience</li>
                  <li>Maintaining business records and accounts</li>
                  <li>Building an alumni community</li>
                </ul>
                <p className="text-base text-[#5A5A5A] leading-relaxed mt-2">
                  We have balanced these interests against your rights and freedoms and believe they do not override your interests.
                </p>
              </div>

              <div className="bg-white rounded-lg p-5 sm:p-6 mb-4">
                <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">Legal Obligation</h3>
                <p className="text-base text-[#5A5A5A] leading-relaxed">
                  We process certain data to comply with legal obligations, such as accounting and tax requirements, and safeguarding duties where applicable.
                </p>
              </div>

              <div className="bg-white rounded-lg p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">Consent</h3>
                <p className="text-base text-[#5A5A5A] leading-relaxed mb-2">
                  We rely on your consent for:
                </p>
                <ul className="space-y-1 text-base text-[#5A5A5A] leading-relaxed ml-6">
                  <li>Marketing emails and newsletters</li>
                  <li>Optional cookies (analytics, marketing)</li>
                  <li>Processing special category data (health information)</li>
                </ul>
                <p className="text-base text-[#5A5A5A] leading-relaxed mt-2">
                  You can withdraw consent at any time by contacting us or using the unsubscribe link in emails.
                </p>
              </div>
            </div>
          </div>

          {/* 6. Special Category Data */}
          <div className="mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#2C2C2C] mb-4 sm:mb-6">6. Special Category Data</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                <strong className="text-[#2C2C2C]">What is special category data?</strong> This includes information about your health, religious beliefs (which may be inferred from dietary requirements), and other sensitive personal information.
              </p>
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                <strong className="text-[#2C2C2C]">Why we collect it:</strong> We only collect this information if you choose to provide it, and only to:
              </p>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6 mb-4">
                <li>Accommodate your health or accessibility needs</li>
                <li>Provide appropriate meals and facilities</li>
                <li>Ensure your safety and wellbeing during the programme</li>
              </ul>
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                <strong className="text-[#2C2C2C]">Legal basis:</strong> We process special category data based on your <strong>explicit consent</strong>. By providing this information in your application, you are giving us explicit consent to process it for the purposes stated above.
              </p>
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                <strong className="text-[#2C2C2C]">How we protect it:</strong> Special category data is subject to enhanced security measures, including restricted access and encryption.
              </p>
              <p className="text-base text-[#5A5A5A] leading-relaxed">
                <strong className="text-[#2C2C2C]">Withdrawing consent:</strong> You can withdraw your consent at any time by contacting us. However, this may affect our ability to accommodate your specific needs.
              </p>
            </div>
          </div>

          {/* 7. Sharing and Processors */}
          <div className="mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#2C2C2C] mb-4 sm:mb-6">7. Who We Share Your Information With</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                We only share your personal information when necessary and with appropriate safeguards. We may share your data with:
              </p>

              <div className="bg-white rounded-lg p-5 sm:p-6 mb-4">
                <h3 className="text-lg font-semibold text-[#2C2C2C] mb-3">Service Providers (Data Processors)</h3>
                <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed">
                  <li><strong className="text-[#2C2C2C]">Form processing and hosting:</strong> [provider]</li>
                  <li><strong className="text-[#2C2C2C]">Email service provider:</strong> Mailchimp (for newsletters and communications)</li>
                  <li><strong className="text-[#2C2C2C]">Analytics:</strong> [Google Analytics]</li>
                  <li><strong className="text-[#2C2C2C]">Payment processing:</strong> [Stripe]</li>
                  <li><strong className="text-[#2C2C2C]">Scheduling and video calls:</strong> [Calendly/Zoom/Google Meet]</li>
                  <li><strong className="text-[#2C2C2C]">Cloud storage:</strong> [Google Drive]</li>
                  <li><strong className="text-[#2C2C2C]">SMS and WhatsApp:</strong> [provider]</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-5 sm:p-6 mb-4">
                <h3 className="text-lg font-semibold text-[#2C2C2C] mb-3">Programme Partners in Egypt</h3>
                <p className="text-base text-[#5A5A5A] leading-relaxed">
                  We share necessary information with our trusted partners in Cairo, including accommodation providers, Arabic institutes, and local support staff, to deliver the programme.
                </p>
              </div>

              <div className="bg-white rounded-lg p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-[#2C2C2C] mb-3">Legal Requirements</h3>
                <p className="text-base text-[#5A5A5A] leading-relaxed">
                  We may disclose your information if required by law, court order, or to protect our legal rights, safety, or the safety of others.
                </p>
              </div>

              <p className="text-base text-[#5A5A5A] leading-relaxed mt-6">
                <strong className="text-[#2C2C2C]">Data processing agreements:</strong> All service providers are required to protect your data and only use it for the purposes we specify. We have data processing agreements in place with all processors.
              </p>
            </div>
          </div>

          {/* 8. International Transfers */}
          <div className="mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#2C2C2C] mb-4 sm:mb-6">8. International Transfers</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                Some of our service providers are based outside the UK and European Economic Area (EEA), including in the United States. When we transfer your data internationally, we ensure appropriate safeguards are in place:
              </p>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6 mb-4">
                <li><strong className="text-[#2C2C2C]">UK Addendum to Standard Contractual Clauses (SCCs):</strong> We use approved contractual terms that require overseas providers to protect your data to UK standards</li>
                <li><strong className="text-[#2C2C2C]">Adequacy decisions:</strong> Where the UK government has determined that a country provides adequate data protection</li>
                <li><strong className="text-[#2C2C2C]">Certification schemes:</strong> Such as the EU-US Data Privacy Framework (where applicable)</li>
              </ul>
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                <strong className="text-[#2C2C2C]">Egypt:</strong> As our programme is based in Egypt, we will transfer necessary information to our partners and service providers there. We ensure appropriate contractual protections are in place.
              </p>
              <p className="text-base text-[#5A5A5A] leading-relaxed">
                You can request more information about the safeguards we use for international transfers by contacting us.
              </p>
            </div>
          </div>

          {/* 9. Retention */}
          <div className="mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#2C2C2C] mb-4 sm:mb-6">9. How Long We Keep Your Information</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                We only keep your personal information for as long as necessary for the purposes we collected it. Retention periods vary depending on the type of data:
              </p>

              <div className="bg-white rounded-lg p-5 sm:p-6 mb-4">
                <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">Unsuccessful Applications</h3>
                <p className="text-base text-[#5A5A5A] leading-relaxed">
                  We retain unsuccessful application data for <strong className="text-[#2C2C2C]">[12 months]</strong> in case you reapply, then securely delete it.
                </p>
              </div>

              <div className="bg-white rounded-lg p-5 sm:p-6 mb-4">
                <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">Successful Applications and Programme Participants</h3>
                <p className="text-base text-[#5A5A5A] leading-relaxed">
                  We retain participant data for <strong className="text-[#2C2C2C]">[7 years]</strong> after programme completion for administrative, legal, and accounting purposes.
                </p>
              </div>

              <div className="bg-white rounded-lg p-5 sm:p-6 mb-4">
                <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">Marketing and Newsletter Subscribers</h3>
                <p className="text-base text-[#5A5A5A] leading-relaxed">
                  We keep your data until you unsubscribe or after <strong className="text-[#2C2C2C]">[3 years]</strong> of inactivity (no email opens or clicks).
                </p>
              </div>

              <div className="bg-white rounded-lg p-5 sm:p-6 mb-4">
                <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">Website Logs and Analytics</h3>
                <p className="text-base text-[#5A5A5A] leading-relaxed">
                  Technical logs are retained for <strong className="text-[#2C2C2C]">[90 days]</strong>. Aggregated analytics data (which cannot identify you) may be kept indefinitely.
                </p>
              </div>

              <div className="bg-white rounded-lg p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">Financial Records</h3>
                <p className="text-base text-[#5A5A5A] leading-relaxed">
                  Payment and accounting records are retained for <strong className="text-[#2C2C2C]">[7 years]</strong> to comply with UK tax and accounting regulations.
                </p>
              </div>

              <p className="text-base text-[#5A5A5A] leading-relaxed mt-6">
                When we no longer need your data, we securely delete or anonymise it.
              </p>
            </div>
          </div>

          {/* 10. Security */}
          <div className="mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#2C2C2C] mb-4 sm:mb-6">10. How We Protect Your Information</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                We take the security of your personal information seriously and implement appropriate technical and organisational measures, including:
              </p>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6 mb-4">
                <li><strong className="text-[#2C2C2C]">Encryption:</strong> Data is encrypted in transit using HTTPS/TLS</li>
                <li><strong className="text-[#2C2C2C]">Access controls:</strong> Only authorised personnel can access personal data, on a need-to-know basis</li>
                <li><strong className="text-[#2C2C2C]">Least privilege:</strong> Staff only have access to the minimum data necessary for their role</li>
                <li><strong className="text-[#2C2C2C]">Secure storage:</strong> Data is stored on secure servers with regular backups</li>
                <li><strong className="text-[#2C2C2C]">Monitoring:</strong> We monitor systems for security threats and suspicious activity</li>
                <li><strong className="text-[#2C2C2C]">Staff training:</strong> Our team is trained on data protection and security best practices</li>
              </ul>
              <p className="text-base text-[#5A5A5A] leading-relaxed">
                While we take all reasonable steps to protect your data, no internet transmission is completely secure. We cannot guarantee absolute security but will notify you and the ICO of any data breach where legally required.
              </p>
            </div>
          </div>

          {/* 11. Your Rights */}
          <div className="mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#2C2C2C] mb-4 sm:mb-6">11. Your Rights</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                Under UK data protection law, you have the following rights:
              </p>

              <div className="space-y-4">
                <div className="bg-white rounded-lg p-5 sm:p-6">
                  <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">Right of Access</h3>
                  <p className="text-base text-[#5A5A5A] leading-relaxed">
                    You can request a copy of the personal information we hold about you.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-5 sm:p-6">
                  <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">Right to Rectification</h3>
                  <p className="text-base text-[#5A5A5A] leading-relaxed">
                    You can ask us to correct inaccurate or incomplete information.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-5 sm:p-6">
                  <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">Right to Erasure ('Right to be Forgotten')</h3>
                  <p className="text-base text-[#5A5A5A] leading-relaxed">
                    You can request deletion of your data in certain circumstances (e.g., if it's no longer needed or you withdraw consent). This right is not absolute and may not apply if we have a legal obligation to retain the data.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-5 sm:p-6">
                  <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">Right to Restriction of Processing</h3>
                  <p className="text-base text-[#5A5A5A] leading-relaxed">
                    You can ask us to limit how we use your data in certain situations.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-5 sm:p-6">
                  <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">Right to Data Portability</h3>
                  <p className="text-base text-[#5A5A5A] leading-relaxed">
                    You can request your data in a structured, commonly used format to transfer to another service.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-5 sm:p-6">
                  <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">Right to Object</h3>
                  <p className="text-base text-[#5A5A5A] leading-relaxed">
                    You can object to processing based on legitimate interests or for direct marketing purposes.
                  </p>
                </div>

                <div className="bg-white rounded-lg p-5 sm:p-6">
                  <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">Right to Withdraw Consent</h3>
                  <p className="text-base text-[#5A5A5A] leading-relaxed">
                    Where we rely on consent, you can withdraw it at any time. This won't affect processing that occurred before withdrawal.
                  </p>
                </div>
              </div>

              <p className="text-base text-[#5A5A5A] leading-relaxed mt-6 mb-4">
                <strong className="text-[#2C2C2C]">How to exercise your rights:</strong> Contact us at privacy@solaceco.org. We will respond within one month.
              </p>

              <div className="bg-[#F0F4ED] rounded-lg p-5 sm:p-6 border-l-4 border-[#8B9D83]">
                <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2">Right to Complain</h3>
                <p className="text-base text-[#5A5A5A] leading-relaxed mb-2">
                  If you're unhappy with how we've handled your data, you have the right to complain to the UK Information Commissioner's Office (ICO):
                </p>
                <ul className="space-y-1 text-base text-[#5A5A5A] leading-relaxed ml-6">
                  <li><strong className="text-[#2C2C2C]">Website:</strong> ico.org.uk</li>
                  <li><strong className="text-[#2C2C2C]">Phone:</strong> 0303 123 1113</li>
                  <li><strong className="text-[#2C2C2C]">Address:</strong> Information Commissioner's Office, Wycliffe House, Water Lane, Wilmslow, Cheshire SK9 5AF</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 12. Cookies */}
          <div className="mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#2C2C2C] mb-4 sm:mb-6">12. Cookies</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                We use cookies and similar technologies to improve your experience on our website. Cookies are small text files stored on your device.
              </p>
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                <strong className="text-[#2C2C2C]">Types of cookies we use:</strong>
              </p>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6 mb-4">
                <li><strong className="text-[#2C2C2C]">Essential cookies:</strong> Necessary for the website to function (e.g., security, session management)</li>
                <li><strong className="text-[#2C2C2C]">Analytics cookies:</strong> Help us understand how visitors use our site (e.g., Google Analytics)</li>
                <li><strong className="text-[#2C2C2C]">Functional cookies:</strong> Remember your preferences and settings</li>
              </ul>
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                For detailed information about the cookies we use and how to manage them, please see our <Link to="/cookie-policy" className="text-[#8B9D83] underline hover:text-[#6B7D63]">Cookie Policy</Link>.
              </p>
              <p className="text-base text-[#5A5A5A] leading-relaxed">
                You can manage cookie preferences through your browser settings or our cookie consent banner (if present).
              </p>
            </div>
          </div>

          {/* 13. Children */}
          <div className="mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#2C2C2C] mb-4 sm:mb-6">13. Children's Privacy</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                Our programmes are designed for adults aged 18 and over. We do not knowingly collect personal information from individuals under 18 without parental consent.
              </p>
              <p className="text-base text-[#5A5A5A] leading-relaxed">
                If you are under 18 and wish to apply, a parent or legal guardian must complete the application on your behalf and provide consent for your participation.
              </p>
            </div>
          </div>

          {/* 14. Automated Decision-Making */}
          <div className="mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#2C2C2C] mb-4 sm:mb-6">14. Automated Decision-Making</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-base text-[#5A5A5A] leading-relaxed">
                We do not use solely automated decision-making or profiling that produces legal effects or similarly significantly affects you. All application decisions involve human review and assessment.
              </p>
            </div>
          </div>

          {/* 15. Changes to This Policy */}
          <div className="mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#2C2C2C] mb-4 sm:mb-6">15. Changes to This Privacy Policy</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
                We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. When we make material changes, we will:
              </p>
              <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed ml-6 mb-4">
                <li>Update the "Last updated" date at the top of this page</li>
                <li>Notify you by email if you're an applicant or participant</li>
                <li>Display a prominent notice on our website</li>
              </ul>
              <p className="text-base text-[#5A5A5A] leading-relaxed">
                We encourage you to review this policy periodically. Your continued use of our website after changes indicates acceptance of the updated policy.
              </p>
            </div>
          </div>

          {/* Contact Section */}
          <div className="bg-[#F0F4ED] rounded-xl p-6 sm:p-8 border-l-4 border-[#8B9D83]">
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#2C2C2C] mb-4">Contact Us</h2>
            <p className="text-base text-[#5A5A5A] leading-relaxed mb-4">
              If you have any questions about this Privacy Policy or how we handle your personal information, please contact us:
            </p>
            <ul className="space-y-2 text-base text-[#5A5A5A] leading-relaxed">
              <li><strong className="text-[#2C2C2C]">Enquiries:</strong> egypt@solaceco.org</li>
              <li><strong className="text-[#2C2C2C]">WhatsApp:</strong> <a href="https://wa.me/message/FCKA446LLDR5H1" className="text-[#8B9D83] underline hover:text-[#6B7D63]">Contact us on WhatsApp</a></li>
            </ul>
          </div>

        </div>
      </section>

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
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-center md:text-left">
              <p className="text-xs sm:text-sm text-[#8B8B8B]">© 2025 Solace Egypt. All rights reserved.</p>
              <div className="flex items-center gap-3">
                <Link to="/privacy-policy" className="text-xs sm:text-sm text-[#8B8B8B] hover:text-white transition-colors">Privacy Policy</Link>
                <span className="text-[#8B8B8B]">•</span>
                <Link to="/cookie-policy" className="text-xs sm:text-sm text-[#8B8B8B] hover:text-white transition-colors">Cookie Policy</Link>
              </div>
            </div>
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
