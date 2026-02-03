import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { SEO, generateCourseSchema } from '@/utils/seo';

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
        fill="#8b9d83"
      />
    </svg>
  );
}

export default function PackagesPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <SEO
        title="Solace Egypt - Arabic & Qur'an Immersion Programme"
        description="Solace Egypt provides all-inclusive Arabic and Qur'an immersion programmes in Cairo, Egypt for international Muslim students. Structured, safe, and spiritually enriching pathway to Islamic learning with accommodation, classes, and 24/7 support."
        keywords="Arabic classes Cairo, Quran classes Egypt, Islamic studies Cairo, Arabic immersion Egypt, Solace Egypt"
        structuredData={generateCourseSchema()}
      />
      <div className="min-h-screen bg-[#FDFBF7]">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <SolaceLogo className="h-10 sm:h-12 w-auto text-[color:var(--accent)]" />
              <span className="text-xl sm:text-2xl md:text-3xl font-serif font-semibold text-[#2C2C2C]">
                &nbsp;Solace Egypt
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">
                Home
              </Link>
              <Link
                to="/programme-overview"
                className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors"
              >
                Programme
              </Link>
              <Link
                to="/packages"
                className="text-sm font-medium text-[#8B9D83] transition-colors"
              >
                Packages
              </Link>
              <Link to="/about" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">
                About
              </Link>
              <Link
                to="/egypt-guide"
                className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors"
              >
                Egypt Guide
              </Link>
              <Link to="/faq" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">
                FAQ
              </Link>
              <Link
                to="/apply"
                className="bg-[#8B9D83] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#6B7D63] transition-colors whitespace-nowrap"
              >
                Apply Now
              </Link>
            </div>
            <button
              className="md:hidden text-[#2C2C2C] p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <i className={`${mobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl`}></i>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
              <div className="px-4 py-4 space-y-3">
                <Link
                  to="/"
                  className="block text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  to="/programme-overview"
                  className="block text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Programme
                </Link>
                <Link
                  to="/packages"
                  className="block text-sm font-medium text-[#8B9D83] py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Packages
                </Link>
                <Link
                  to="/about"
                  className="block text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  About
                </Link>
                <Link
                  to="/egypt-guide"
                  className="block text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Egypt Guide
                </Link>
                <Link
                  to="/faq"
                  className="block text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  FAQ
                </Link>
                <Link
                  to="/apply"
                  className="block bg-[#8B9D83] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#6B7D63] transition-colors text-center mt-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Apply Now
                </Link>
              </div>
            </div>
          )}
        </nav>

        {/* Hero Section */}
        <section className="pt-32 sm:pt-36 md:pt-40 pb-16 sm:pb-20 md:pb-24 bg-gradient-to-b from-[#F5F1E8] to-[#FDFBF7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-4xl mx-auto text-center space-y-5 sm:space-y-6 md:space-y-8">
              <div className="inline-block border-2 border-[#8B9D83] rounded-full px-5 sm:px-6 py-2 sm:py-2.5 mb-2 sm:mb-3 md:mb-4">
                <span className="text-xs sm:text-sm uppercase tracking-wider text-[#8B9D83] font-medium">
                  OUR PACKAGES
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-[#2C2C2C] leading-tight px-4">
                Choose Your Path
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-[#5A5A5A] leading-relaxed max-w-3xl mx-auto px-4">
                Select the programme that best fits your needs and budget. Both packages provide
                comprehensive support for your Arabic and Qur'an studies in Cairo.
              </p>
            </div>
          </div>
        </section>

        {/* Package Comparison */}
        <section className="py-16 sm:py-20 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid md:grid-cols-2 gap-8 sm:gap-10 md:gap-12">
              {/* Study Holiday (2 Weeks) */}
              <div className="bg-white rounded-2xl sm:rounded-3xl border-2 border-[#82bfd9] overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="bg-[#82bfd9] px-6 sm:px-8 py-5 sm:py-6 flex justify-between items-center">
                  <h3 className="text-3xl sm:text-4xl font-serif text-white">Study-Holiday Package</h3>
                  <div className="text-right">
                    <p className="text-xs sm:text-sm text-white/90 uppercase tracking-wide font-medium mb-1">
                      2 Weeks
                    </p>
                    <div className="flex items-center justify-end gap-2">
                      <p className="text-base sm:text-lg text-white/60 line-through">£1,000</p>
                      <p className="text-2xl sm:text-3xl font-bold text-white">£650</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8 md:p-10 lg:p-12 space-y-6 sm:space-y-8">
                  <div className="bg-[#FFF4E0] border-l-4 border-[#82bfd9] px-5 sm:px-6 py-4 sm:py-5 rounded-r-lg">
                    <p className="text-xs sm:text-sm font-bold text-[#2C2C2C] uppercase tracking-wide mb-2">
                      ☀️ Short Stay
                    </p>
                    <p className="text-sm sm:text-base text-[#5A5A5A] leading-relaxed">
                      A focused two‑week study break in Cairo. Ideal if you want a taste of the
                      experience before committing longer.
                    </p>
                  </div>

                  <p className="text-base sm:text-lg text-[#5A5A5A] leading-relaxed">
                    A compact version of our full immersion experience, designed for students who
                    want maximum benefit in a short time.
                  </p>

                  <div className="space-y-4 sm:space-y-5 pt-2">
                    {[
                      'Intensive Arabic programme (approx. 6 hours daily)',
                      'Three curated excursions every week (including cultural and outdoor experiences)',
                      'Designed as both an intensive introduction for beginners and a refresher for returning students',
                      'Comfort‑focused living to support intensive study and rest',
                      'Daily lunch and dinner',
                      'Airport pickup and drop‑off',
                      '24‑hour student helpdesk',
                      'On‑ground support team',
                      'Study materials and resources',
                      'Community building activities',
                    ].map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3 sm:gap-4">
                        <i className="ri-checkbox-circle-fill text-xl sm:text-2xl text-[#82bfd9] mt-0.5"></i>
                        <span className="text-base sm:text-lg text-[#2C2C2C] leading-relaxed">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="px-6 sm:px-8 md:px-10 lg:px-12 pb-6 sm:pb-8 md:pb-10 lg:pb-12 pt-2">
                  <Link
                    to="/apply"
                    className="block w-full text-center border-2 border-[#82bfd9] text-[#82bfd9] px-6 sm:px-8 py-4 sm:py-5 rounded-full text-base sm:text-lg font-medium hover:bg-[#82bfd9] hover:text-white transition-all whitespace-nowrap"
                  >
                    Reserve Study Holiday <i className="ri-arrow-right-line ml-2"></i>
                  </Link>
                </div>
              </div>

              {/* Full Immersive Programme (6/12 Weeks) */}
              <div className="bg-white rounded-2xl sm:rounded-3xl border-2 border-[#CBA86A] overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="bg-[#CBA86A] px-6 sm:px-8 py-5 sm:py-6 flex justify-between items-center">
                  <h3 className="text-3xl sm:text-4xl font-serif text-white">Full Immersive Package</h3>
                  <div className="text-right">
                    <p className="text-xs sm:text-sm text-white/90 uppercase tracking-wide font-medium mb-1">
                      6&nbsp;/&nbsp;12 Weeks
                    </p>
                    <div className="flex items-center justify-end gap-2">
                      <p className="text-base sm:text-lg text-white/60 line-through">£1,500</p>
                      <p className="text-2xl sm:text-3xl font-bold text-white">£750</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8 md:p-10 lg:p-12 space-y-6 sm:space-y-8">
                  <div className="bg-[#FFF9E6] border-l-4 border-[#CBA86A] px-5 sm:px-6 py-4 sm:py-5 rounded-r-lg">
                    <p className="text-xs sm:text-sm font-bold text-[#2C2C2C] uppercase tracking-wide mb-2">
                      🎉 Launch Special
                    </p>
                    <p className="text-sm sm:text-base text-[#5A5A5A] leading-relaxed">
                      Save 50% on your 6‑week programme. Limited spots available at this price.
                    </p>
                  </div>

                  <p className="text-base sm:text-lg text-[#5A5A5A] leading-relaxed">
                    Our Full Immersive programme provides everything you need for a successful
                    experience in Cairo, with all essentials covered.
                  </p>

                  <div className="space-y-4 sm:space-y-5 pt-2">
                    {[
                      'Arabic classes at reputable markaz',
                      "Qur'an classes (tajwīd & memorisation)",
                      'Daily lunch and dinner',
                      'Shared accommodation in Cairo',
                      'Weekly excursions and activities',
                      'Airport pickup and drop‑off',
                      '24‑hour student helpdesk',
                      'On‑ground support team',
                      'Study materials and resources',
                      'Community building activities',
                    ].map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3 sm:gap-4">
                        <i className="ri-checkbox-circle-fill text-xl sm:text-2xl text-[#CBA86A] mt-0.5"></i>
                        <span className="text-base sm:text-lg text-[#2C2C2C] leading-relaxed">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="px-6 sm:px-8 md:px-10 lg:px-12 pb-6 sm:pb-8 md:pb-10 lg:pb-12 pt-2">
                  <Link
                    to="/apply"
                    className="block w-full text-center border-2 border-[#CBA86A] text-[#CBA86A] px-6 sm:px-8 py-4 sm:py-5 rounded-full text-base sm:text-lg font-medium hover:bg-[#CBA86A] hover:text-white transition-all whitespace-nowrap"
                  >
                    Reserve Full Immersive <i className="ri-arrow-right-line ml-2"></i>
                  </Link>
                </div>
              </div>

              {/* Premium Package (centered below) */}
              <div className="md:col-span-2 flex justify-center">
                <div
                  className="relative w-full md:max-w-[640px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow border border-[#6B7D63]/20"
                  style={{ background: 'linear-gradient(135deg, #FDFBF7 0%, #E9F1E6 100%)' }}
                >
                  <div className="absolute top-6 sm:top-8 right-6 sm:right-8 bg-[#2C2C2C] text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full text-xs sm:text-sm uppercase tracking-wider font-bold shadow-lg z-10">
                    COMING SOON
                  </div>

                  <div className="bg-[#6B7D63] px-6 sm:px-8 py-6 sm:py-8">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0">
                      <h3 className="text-3xl sm:text-4xl font-serif text-white">Premium</h3>
                      <div className="text-left sm:text-right">
                        <p className="text-xs sm:text-sm text-white/80 mb-2"></p>
                        <p className="text-2xl sm:text-3xl font-bold text-white"></p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-6 sm:p-8 md:p-10 space-y-3.5 sm:space-y-5">
                    {[
                        'All Standard package features included',
                        'Private accommodation option',
                        'Premium markaz placement',
                        "One-on-one Qur'an sessions",
                        'Extended excursion programme',
                        'Priority support access',
                        'Free Egypt Study Guide (digital)',
                        'Personalized study plan',
                        'Certificate of completion',
                        'Alumni network access',
                        'Post-programme support'
                    ].map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3 sm:gap-4">
                        <i className="ri-star-fill text-xl sm:text-2xl text-[#6B7D63] mt-0.5"></i>
                        <span className="text-sm sm:text-base md:text-lg text-[#2C2C2C]">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* See Full PAckage Details button */}
        <section className="py-16 sm:py-20 md:py-24 bg-[#F8FAF7]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <Link
              to="/apply"
              className="inline-block bg-[#8B9D83] px-8 sm:px-10 py-4 sm:py-5 rounded-full text-3xl sm:text-4xl md:text-5xl font-serif text-white hover:bg-[#6B7D63] transition-all shadow-lg whitespace-nowrap"
            >
              Apply Now <i className="ri-arrow-right-line ml-2"></i>
            </Link>
          </div>
        </section>

        {/* Pricing by Duration */}
        <section className="py-16 sm:py-20 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12 sm:mb-16 md:mb-20">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#2C2C2C] mb-4 sm:mb-6 px-4">Pricing by Duration</h2>
              <p className="text-base sm:text-lg text-[#5A5A5A] max-w-2xl mx-auto px-4">
                Choose the duration that fits your schedule. Pricing scales proportionally-simple, transparent, and fair.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {[
                { weeks: '2 Weeks', standard: '£650', standardOriginal: '£1,000', premium: '£3,200', isLaunch: true },
                { weeks: '6 Weeks', standard: '£750', standardOriginal: '£1,500', premium: '£6,400', popular: true },
                { weeks: '12 Weeks', standard: '£1,399', standardOriginal: '£2,750', premium: '£12,800' }
              ].map((pricing, index) => (
                <div key={index} className={`rounded-2xl sm:rounded-3xl p-6 sm:p-8 ${pricing.popular ? 'bg-[#8B9D83] text-white' : 'bg-[#F8FAF7]'} relative`}>
                  {pricing.popular && (
                    <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2 bg-[#2C2C2C] text-white px-4 sm:px-6 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap">
                      Best Value
                    </div>
                  )}
                  {pricing.isLaunch && (
                    <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2 bg-[#8B9D83] text-white px-4 sm:px-6 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap">
                      🎉 Launch Special
                    </div>
                  )}
                  <h3 className={`text-2xl sm:text-3xl font-serif mb-6 sm:mb-8 text-center ${pricing.popular ? 'text-white' : 'text-[#2C2C2C]'} ${(pricing.popular || pricing.isLaunch) ? 'mt-4 sm:mt-6' : ''}`}>{pricing.weeks}</h3>
                  <div className="space-y-5 sm:space-y-6">
                    <div className={`p-5 sm:p-6 rounded-xl sm:rounded-2xl ${pricing.popular ? 'bg-white/10' : 'bg-white'}`}>
                      <p className={`text-xs sm:text-sm mb-3 font-medium ${pricing.popular ? 'text-white/80' : 'text-[#5A5A5A]'}`}>Standard Package</p>
                      <div className="space-y-2 sm:space-y-3">
                        <p className={`text-lg sm:text-xl line-through ${pricing.popular ? 'text-white/60' : 'text-[#5A5A5A]'}`}>{pricing.standardOriginal}</p>
                        <p className={`text-3xl sm:text-4xl font-bold ${pricing.popular ? 'text-white' : 'text-[#2C2C2C]'}`}>{pricing.standard}</p>
                        <p className={`text-xs uppercase tracking-wide font-medium ${pricing.popular ? 'text-white/80' : 'text-[#8B9D83]'}`}>Save 50%</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 sm:mt-12 md:mt-16 text-center space-y-5 sm:space-y-6">
              <p className="text-sm sm:text-base text-[#5A5A5A] px-4">Custom durations available. Contact us for pricing on programmes longer than 12 weeks.</p>
              <Link to="/apply" className="inline-block bg-[#8B9D83] text-white px-8 sm:px-10 py-3.5 sm:py-4 rounded-full text-base sm:text-lg font-medium hover:bg-[#6B7D63] transition-all whitespace-nowrap">
                Get Started Today
              </Link>
            </div>
          </div>
        </section>

        {/* Payment Information */}
        <section className="py-16 sm:py-20 md:py-24 bg-[#F5F1E8]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 sm:mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#2C2C2C] mb-4 sm:mb-6 px-4">Payment Information</h2>
              <p className="text-base sm:text-lg text-[#5A5A5A] px-4">
                Flexible payment options to make your journey accessible.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 mb-10 sm:mb-12">
              <div className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#8B9D83] rounded-full flex items-center justify-center mb-5 sm:mb-6">
                  <i className="ri-bank-card-line text-xl sm:text-2xl text-white"></i>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#2C2C2C] mb-3 sm:mb-4">Deposit Payment</h3>
                <p className="text-sm sm:text-base text-[#5A5A5A] mb-5 sm:mb-6 leading-relaxed">
                  Secure your place with a £150 deposit. The remaining balance is due 4 weeks before your programme start date.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm sm:text-base text-[#2C2C2C]">
                    <i className="ri-check-line text-[#8B9D83] text-lg"></i>
                    Deposit: £150
                  </li>
                  <li className="flex items-center gap-3 text-sm sm:text-base text-[#2C2C2C]">
                    <i className="ri-check-line text-[#8B9D83] text-lg"></i>
                    Balance due 4 weeks before start
                  </li>
                  <li className="flex items-center gap-3 text-sm sm:text-base text-[#2C2C2C]">
                    <i className="ri-check-line text-[#8B9D83] text-lg"></i>
                    Secure online payment
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#8B9D83] rounded-full flex items-center justify-center mb-5 sm:mb-6">
                  <i className="ri-money-pound-circle-line text-xl sm:text-2xl text-white"></i>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#2C2C2C] mb-3 sm:mb-4">Full Payment</h3>
                <p className="text-sm sm:text-base text-[#5A5A5A] mb-5 sm:mb-6 leading-relaxed">
                  Pay the full amount upfront and receive a 5% discount on your total programme cost.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm sm:text-base text-[#2C2C2C]">
                    <i className="ri-check-line text-[#8B9D83] text-lg"></i>
                    5% discount applied
                  </li>
                  <li className="flex items-center gap-3 text-sm sm:text-base text-[#2C2C2C]">
                    <i className="ri-check-line text-[#8B9D83] text-lg"></i>
                    Immediate confirmation
                  </li>
                  <li className="flex items-center gap-3 text-sm sm:text-base text-[#2C2C2C]">
                    <i className="ri-check-line text-[#8B9D83] text-lg"></i>
                    No further payments needed
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 border-2 border-[#8B9D83]">
              <h3 className="text-lg sm:text-xl font-bold text-[#2C2C2C] mb-5 sm:mb-6 flex items-center gap-3">
                <i className="ri-shield-check-line text-[#8B9D83] text-xl sm:text-2xl"></i>
                What's Included in the Price
              </h3>
              <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                {[
                  'All classes and instruction',
                  'Accommodation for full duration',
                  'Daily meals (lunch & dinner)',
                  'Airport transfers (both ways)',
                  'Weekly excursions',
                  '24/7 support services',
                  'Study materials',
                  'Certificate (Premium only)'
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 text-sm sm:text-base text-[#2C2C2C]">
                    <i className="ri-checkbox-circle-fill text-[#8B9D83] text-lg"></i>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 sm:py-20 md:py-24 bg-[#8B9D83]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mb-5 sm:mb-6 px-4">Ready to Reserve Your Place?</h2>
            <p className="text-base sm:text-lg md:text-xl text-white/90 mb-8 sm:mb-10 leading-relaxed px-4">
              Applications are open year-round. Start your application today and take the first step toward Arabic and Qur'an mastery.
            </p>
            <Link to="/apply" className="inline-block bg-white text-[#8B9D83] px-8 sm:px-10 py-4 sm:py-5 rounded-full text-base sm:text-lg font-medium hover:bg-[#F5F1E8] transition-all shadow-lg whitespace-nowrap">
              Apply Now <i className="ri-arrow-right-line ml-2"></i>
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-[#2C2C2C] text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-5" style={{backgroundImage: 'url(https://readdy.ai/api/search-image?query=islamic%20geometric%20pattern%20white%20minimal%20seamless%20tile%20arabesque%20design%20simple%20elegant%20line%20art%20vector%20style%20clean&width=400&height=400&seq=footerpattern001&orientation=squarish)', backgroundRepeat: 'repeat', backgroundSize: '200px'}}></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 relative z-10">
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 mb-10 sm:mb-16">
              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <SolaceLogo className="h-10 w-auto text-[#FDFBF7]" />
                  <span className="text-xl sm:text-2xl font-serif text-[#FDFBF7]">Solace Egypt</span>
                </div>
                <p className="text-base sm:text-xl md:text-2xl font-serif text-[#FDFBF7] leading-snug">
                  Your trusted path to Arabic & Qur'an mastery in Cairo
                </p>
              </div>

              <div>
                <h4 className="text-xs sm:text-sm uppercase tracking-wider text-[#FDFBF7] mb-4 sm:mb-6 font-medium">Programme</h4>
                <ul className="space-y-3">
                  <li><Link to="/programme-overview" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors inline-block py-1">Overview</Link></li>
                  <li><Link to="/packages" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors inline-block py-1">Packages</Link></li>
                  <li><Link to="/apply" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors inline-block py-1">Apply Now</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs sm:text-sm uppercase tracking-wider text-[#FDFBF7] mb-4 sm:mb-6 font-medium">Resources</h4>
                <ul className="space-y-3">
                  <li><Link to="/egypt-guide" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors inline-block py-1">Egypt Study Guide</Link></li>
                  <li><Link to="/faq" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors inline-block py-1">FAQ</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs sm:text-sm uppercase tracking-wider text-[#FDFBF7] mb-4 sm:mb-6 font-medium">Connect</h4>
                <ul className="space-y-3">
                  <li><Link to="/about" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors inline-block py-1">About Us</Link></li>
                  <li><Link to="/apply" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors inline-block py-1">Contact</Link></li>
                  <li><a href="https://wa.me/message/FCKA446LLDR5H1" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors inline-block py-1">WhatsApp Support</a></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-white/10 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center gap-5 sm:gap-6">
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
    </>
  );
}