import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO, generateWebPageSchema } from '@/utils/seo';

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

export default function EgyptGuidePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <SEO
        title="Egypt Study Guide - Solace Egypt"
        description="Practical guide to studying, living, and settling in Egypt. Written from lived experience by brothers currently based in Cairo. Essential information for international Muslim students."
        keywords="Egypt study guide, living in Cairo, studying in Egypt, Arabic study Cairo, student guide Egypt, Cairo accommodation"
        structuredData={generateWebPageSchema(
          'Egypt Study Guide',
          'Practical guide to studying, living, and settling in Egypt. Written from lived experience by brothers currently based in Cairo.'
        )}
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


            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">
                Home
              </Link>
              <Link to="/programme-overview" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">
                Programme
              </Link>
              <Link to="/packages" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">
                Packages
              </Link>
              <Link to="/about" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">
                About
              </Link>
              <Link to="/egypt-guide" className="text-sm font-medium text-[#8B9D83] transition-colors">
                Egypt Guide
              </Link>
              <Link to="/faq" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">
                FAQ
              </Link>
              <Link to="/apply" className="bg-[#8B9D83] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#6B7D63] transition-colors whitespace-nowrap">
                Apply Now
              </Link>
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
              <div className="px-4 py-4 space-y-3">
                <Link to="/" className="block text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-2" onClick={() => setIsMenuOpen(false)}>Home</Link>
                <Link to="/programme-overview" className="block text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-2" onClick={() => setIsMenuOpen(false)}>Programme</Link>
                <Link to="/packages" className="block text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-2" onClick={() => setIsMenuOpen(false)}>Packages</Link>
                <Link to="/about" className="block text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-2" onClick={() => setIsMenuOpen(false)}>About</Link>
                <Link to="/egypt-guide" className="block text-sm font-medium text-[#8B9D83] py-2" onClick={() => setIsMenuOpen(false)}>Egypt Guide</Link>
                <Link to="/faq" className="block text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-2" onClick={() => setIsMenuOpen(false)}>FAQ</Link>
                <Link to="/apply" className="block bg-[#8B9D83] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#6B7D63] transition-colors text-center mt-2" onClick={() => setIsMenuOpen(false)}>Apply Now</Link>
              </div>
            </div>
          )}
        </nav>

        {/* Hero Section */}
        <section className="relative pt-16 sm:pt-20">
          <div className="relative h-[280px] sm:h-[350px] md:h-[400px] lg:h-[500px]">
            <img
              src="https://static.readdy.ai/image/482395f81e1eddea0bedaf0f50690b35/6ff0f1b8021650bc162059b481ad760a.jpeg"
              alt="Egypt Study Guide"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center px-4">
                <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4">
                  The Solace Egypt Guide
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
                  A practical guide to studying, living, and settling in Egypt - written from lived experience
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 md:py-16 lg:py-20">
          {/* Intro Paragraph */}
          <section className="mb-10 sm:mb-12 md:mb-16">
            <div className="prose prose-lg max-w-none">
              <p className="text-base sm:text-lg text-[#5A5A5A] leading-relaxed">
                This guide is written by brothers who have lived, studied, and are currently based in Egypt. 
                It was created to remove uncertainty and confusion for students considering the journey-
                offering honest, practical insight into what life and study in Egypt truly looks.
              </p>
            </div>
          </section>

          {/* Free Public Section 1: What Most Students Struggle With */}
          <section className="mb-10 sm:mb-12 md:mb-16">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C2C2C] mb-5 sm:mb-6">
              What Most Students Struggle With
            </h2>
            <div className="bg-[#F0F4ED] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8">
              <p className="text-base sm:text-lg text-[#5A5A5A] leading-relaxed mb-5 sm:mb-6">
                While Egypt offers incredible opportunities for study, arriving without guidance can lead to 
                avoidable difficulties. These are the most common challenges students face:
              </p>
              
              <ul className="space-y-3 sm:space-y-4 mb-5 sm:mb-6">
                <li className="flex items-start gap-3">
                  <i className="ri-checkbox-circle-line text-xl text-[#8B9D83] mt-1 flex-shrink-0"></i>
                  <span className="text-sm sm:text-base md:text-lg text-[#5A5A5A]">Finding reliable, suitable accommodation in safe and appropriate areas</span>
                </li>
                <li className="flex items-start gap-3">
                  <i className="ri-checkbox-circle-line text-xl text-[#8B9D83] mt-1 flex-shrink-0"></i>
                  <span className="text-sm sm:text-base md:text-lg text-[#5A5A5A]">Navigating language barriers when Arabic proficiency is still developing</span>
                </li>
                <li className="flex items-start gap-3">
                  <i className="ri-checkbox-circle-line text-xl text-[#8B9D83] mt-1 flex-shrink-0"></i>
                  <span className="text-sm sm:text-base md:text-lg text-[#5A5A5A]">Knowing which areas and institutes are genuinely suitable for students</span>
                </li>
                <li className="flex items-start gap-3">
                  <i className="ri-checkbox-circle-line text-xl text-[#8B9D83] mt-1 flex-shrink-0"></i>
                  <span className="text-sm sm:text-base md:text-lg text-[#5A5A5A]">Avoiding common mistakes when first arriving - from transport to daily essentials</span>
                </li>
                <li className="flex items-start gap-3">
                  <i className="ri-checkbox-circle-line text-xl text-[#8B9D83] mt-1 flex-shrink-0"></i>
                  <span className="text-sm sm:text-base md:text-lg text-[#5A5A5A]">Understanding cultural etiquette and unwritten social norms</span>
                </li>
                <li className="flex items-start gap-3">
                  <i className="ri-checkbox-circle-line text-xl text-[#8B9D83] mt-1 flex-shrink-0"></i>
                  <span className="text-sm sm:text-base md:text-lg text-[#5A5A5A]">Managing expectations around cost of living and daily expenses</span>
                </li>
              </ul>

              <p className="text-base sm:text-lg text-[#5A5A5A] leading-relaxed">
                The full guide addresses each of these points in detail, offering practical, step-by-step 
                guidance based on real experience-so you can arrive prepared, confident, and focused on your studies.
              </p>
            </div>
          </section>

          {/* Email Capture Section */}
          <section className="mb-10 sm:mb-12 md:mb-16">
            <div className="bg-gradient-to-br from-[#8B9D83] to-[#6B7D63] rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10">
              <div className="text-center mb-6 sm:mb-7 md:mb-8">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">
                  Get the Full Egypt Study Guide
                </h2>
                <p className="text-base sm:text-lg text-white/90 leading-relaxed">
                  The complete guide is sent directly to your email and includes practical, step-by-step 
                  guidance based on real experience living and studying in Egypt.
                </p>
              </div>

              <div className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2C2C2C] mb-5 sm:mb-6">
                  What the full guide includes:
                </h3>
                
                <ul className="space-y-2.5 sm:space-y-3 mb-6 sm:mb-7 md:mb-8">
                  <li className="flex items-start gap-2">
                    <span className="text-sm sm:text-base text-[#5A5A5A] leading-relaxed">• Why Egypt Can Be a Blessed Place to Seek Knowledge</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm sm:text-base text-[#5A5A5A] leading-relaxed">• Understanding the Culture and Lifestyle in Egypt</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm sm:text-base text-[#5A5A5A] leading-relaxed">• The Arrival Process: Preparing for Your Journey to Egypt</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm sm:text-base text-[#5A5A5A] leading-relaxed">• Main Areas in Nasr City</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm sm:text-base text-[#5A5A5A] leading-relaxed">• Finding Accommodation in Egypt: A Step-by-Step Guide</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm sm:text-base text-[#5A5A5A] leading-relaxed">• The Arabic and Qur'an Institutions in Egypt</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm sm:text-base text-[#5A5A5A] leading-relaxed">• Leisure in Egypt</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm sm:text-base text-[#5A5A5A] leading-relaxed">• Wellbeing in Egypt</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm sm:text-base text-[#5A5A5A] leading-relaxed">• The Process for Renewing Your Visa in Egypt</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm sm:text-base text-[#5A5A5A] leading-relaxed">• Facilities for Families </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm sm:text-base text-[#5A5A5A] leading-relaxed">• Cost of Living in Egypt</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-sm sm:text-base text-[#5A5A5A] leading-relaxed">• Group Chats and Applications You Need Before Coming</span>
                  </li>
                </ul>

                <form 
                  id="mc-embedded-subscribe-form" 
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

                    console.log(new FormData(form)); //TEMP

                    fetch(form.action, {
                      method: 'POST',
                      body: new FormData(form),
                      mode: 'no-cors'
                    }).then(() => {
                      const successMessage = document.getElementById('mce-success-response');
                      if (successMessage) {
                        successMessage.style.display = 'block';
                        successMessage.textContent = "Done! We'll send the guide as soon as it's ready, insha'Allah";
                      }
                      emailInput.value = '';
                    }).catch(() => {
                      const errorMessage = document.getElementById('mce-error-response');
                      if (errorMessage) {
                        errorMessage.style.display = 'block';
                        errorMessage.textContent = 'Something went wrong. Please try again.';
                      }
                    });

                    e.preventDefault();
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
                      className="w-full px-4 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8B9D83] focus:border-transparent outline-none transition-all text-base"
                    />
                  </div>

                  <div style={{ position: 'absolute', left: '-5000px' }} aria-hidden="true">
                    <input type="text" name="b_1327ec7322b577197d6539a94_4fd690bbf8" tabIndex={-1} defaultValue="" />
                  </div>

                  <button
                    type="submit"
                    id="mc-embedded-subscribe"
                    className="
                      w-full bg-[#8B9D83] text-white px-6 sm:px-8 py-4 rounded-full
                      hover:bg-[#6B7D63] transition-colors font-medium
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

                <p className="text-xs text-[#6B6B6B] text-center mt-4">
                  We respect your privacy. Your email will only be used to send you the guide and occasional updates about Solace Egypt.
                </p>
              </div>
            </div>
          </section>

          {/* Trust & Closing Section */}
          <section className="mb-10 sm:mb-12 md:mb-16">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C2C2C] mb-5 sm:mb-6">
              Built by Brothers, For The Community...
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-base sm:text-lg text-[#5A5A5A] leading-relaxed mb-5 sm:mb-6">
                Solace Egypt is not a corporate programme. It is built by brothers who have lived, studied, 
                and continue to be based in Egypt. We understand the journey because we have walked it ourselves.
              </p>
              <p className="text-base sm:text-lg text-[#5A5A5A] leading-relaxed mb-5 sm:mb-6">
                This guide exists to make your path easier — to remove confusion, answer questions before 
                they arise, and provide clarity where others offer vague promises. We are not here to sell 
                hype. We are here to offer sincere guidance, rooted in real experience.
              </p>
              <p className="text-base sm:text-lg text-[#8B9D83] leading-relaxed font-medium">
                Whether you join our programme or not, this guide is our contribution to helping brothers 
                make informed, confident decisions about studying in Egypt.
              </p>
            </div>
          </section>

          {/* CTA Section */}
          <div className="text-center">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C2C2C] mb-5 sm:mb-6">
              Ready to Begin Your Journey?
            </h3>
            <p className="text-base sm:text-lg text-[#5A5A5A] mb-6 sm:mb-7 md:mb-8 max-w-2xl mx-auto">
              Explore our programmes and packages to find the path that suits your goals
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link
                to="/programme-overview"
                className="bg-[#8B9D83] text-white px-8 py-4 rounded-full text-base font-medium hover:bg-[#6B7D63] transition-colors whitespace-nowrap cursor-pointer inline-block"
              >
                View Programme
              </Link>
              <Link
                to="/packages"
                className="bg-white text-[#8B9D83] border-2 border-[#8B9D83] px-8 py-4 rounded-full text-base font-medium hover:bg-[#F0F4ED] transition-colors whitespace-nowrap cursor-pointer inline-block"
              >
                See Packages
              </Link>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-[#2C2C2C] text-white relative overflow-hidden mt-16 sm:mt-20">
          <div className="absolute inset-0 opacity-5" style={{backgroundImage: 'url(https://readdy.ai/api/search-image?query=islamic%20geometric%20pattern%20white%20minimal%20seamless%20tile%20arabesque%20design%20simple%20elegant%20line%20art%20vector%20style%20clean&width=400&height=400&seq=footerpattern001&orientation=squarish)', backgroundRepeat: 'repeat', backgroundSize: '200px'}}></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 relative z-10">
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 mb-12 sm:mb-16">
              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <SolaceLogo className="h-10 w-auto text-[#FDFBF7]" />
                  <span className="text-xl sm:text-2xl font-serif text-[#FDFBF7]">Solace Egypt</span>
                </div>
                <p className="text-lg sm:text-xl md:text-2xl font-serif text-[#FDFBF7] leading-snug">Your trusted path to Arabic &amp; Qur'an mastery in Cairo</p>
              </div>

              <div>
                <h4 className="text-xs sm:text-sm uppercase tracking-wider text-[#FDFBF7] mb-4 sm:mb-6 font-medium">Programme</h4>
                <ul className="space-y-2 sm:space-y-3">
                  <li><Link to="/programme-overview" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors">Overview</Link></li>
                  <li><Link to="/packages" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors">Packages</Link></li>
                  <li><Link to="/apply" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors">Apply Now</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs sm:text-sm uppercase tracking-wider text-[#FDFBF7] mb-4 sm:mb-6 font-medium">Resources</h4>
                <ul className="space-y-2 sm:space-y-3">
                  <li><Link to="/egypt-guide" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors">Egypt Study Guide</Link></li>
                  <li><Link to="/faq" className="text-sm sm:text-base text-[#B8B8B8] hover:text-white transition-colors">FAQ</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs sm:text-sm uppercase tracking-wider text-[#FDFBF7] mb-4 sm:mb-6 font-medium">Connect</h4>
                <ul className="space-y-2 sm:space-y-3">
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
    </>
  );
}