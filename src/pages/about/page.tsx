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

export default function AboutPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <SEO
        title="About Solace Egypt - Arabic & Qur'an Immersion Programme"
        description="Learn about Solace Egypt, founded by brothers who have lived and studied in Cairo. Providing structured, safe, and spiritually enriching Arabic and Qur'an programmes for international Muslim students."
        keywords="Solace Egypt about, Islamic education Cairo, Arabic study Egypt, Quran programme Cairo, Muslim student support"
        structuredData={generateWebPageSchema(
          'About Solace Egypt',
          'Learn about Solace Egypt, founded by brothers who have lived and studied in Cairo. Providing structured, safe, and spiritually enriching Arabic and Qur\'an programmes for international Muslim students.'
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
              <Link to="/about" className="text-sm font-medium text-[#8B9D83] transition-colors">
                About
              </Link>
              <Link to="/egypt-guide" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">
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
              <div className="px-4 py-3 space-y-1">
                <Link to="/" className="block text-base font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-3" onClick={() => setIsMenuOpen(false)}>Home</Link>
                <Link to="/programme-overview" className="block text-base font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-3" onClick={() => setIsMenuOpen(false)}>Programme</Link>
                <Link to="/packages" className="block text-base font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-3" onClick={() => setIsMenuOpen(false)}>Packages</Link>
                <Link to="/about" className="block text-base font-medium text-[#8B9D83] py-3" onClick={() => setIsMenuOpen(false)}>About</Link>
                <Link to="/egypt-guide" className="block text-base font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-3" onClick={() => setIsMenuOpen(false)}>Egypt Guide</Link>
                <Link to="/faq" className="block text-base font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-3" onClick={() => setIsMenuOpen(false)}>FAQ</Link>
                <Link to="/apply" className="block bg-[#8B9D83] text-white px-6 py-4 rounded-full text-base font-medium hover:bg-[#6B7D63] transition-colors text-center mt-3" onClick={() => setIsMenuOpen(false)}>Apply Now</Link>
              </div>
            </div>
          )}
        </nav>

        {/* Hero Section */}
        <div className="relative pt-16 sm:pt-20">
          <div className="relative h-[300px] sm:h-[400px] lg:h-[500px]">
            <img
              src="https://readdy.ai/api/search-image?query=ancient%20islamic%20university%20courtyard%20in%20cairo%20egypt%20with%20traditional%20architecture%20stone%20arches%20and%20peaceful%20study%20atmosphere%20warm%20golden%20sunlight%20filtering%20through%20columns%20creating%20serene%20learning%20environment%20historical%20educational%20setting%20with%20beautiful%20geometric%20patterns&width=1920&height=500&seq=about-hero-1&orientation=landscape"
              alt="Islamic learning in Egypt"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center px-4">
                <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                  About Solace Egypt
                </h1>
                <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto">
                  Born from experience, built on sincerity
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          {/* Our Story */}
          <section className="mb-12 sm:mb-16">
            <div className="prose prose-lg max-w-none">
              <p className="text-base sm:text-lg text-[#5A5A5A] leading-relaxed mb-6">
                Solace Egypt was founded by brothers who have lived, studied, and walked the path of seeking knowledge in Egypt firsthand. Some of our team are currently based in Egypt, actively studying Arabic and Qur'an, while others have previously spent extended periods there doing the same.
              </p>
              <p className="text-base sm:text-lg text-[#5A5A5A] leading-relaxed mb-6">
                Solace was born from experience and from a shared belief that seeking sacred knowledge requires the right environment, sincere intention, and reliable support.
              </p>
            </div>
          </section>

          {/* First Quranic Quote */}
          <div className="bg-[#F0F4ED] border-l-4 border-[#8B9D83] p-6 sm:p-8 mb-12 sm:mb-16 rounded-r-lg">
            <p className="text-xl sm:text-2xl font-serif text-[#2C2C2C] mb-3 text-right" dir="rtl">
              وَقُل رَّبِّ زِدْنِي عِلْمًا
            </p>
            <p className="text-base sm:text-lg text-[#5A5A5A] italic mb-2">
              "And say: My Lord, increase me in knowledge."
            </p>
            <p className="text-sm text-[#6B6B6B]">
              (Qur'an 20:114)
            </p>
          </div>

          {/* Second Quranic Quote */}
          <div className="bg-[#F0F4ED] border-l-4 border-[#8B9D83] p-6 sm:p-8 mb-12 sm:mb-16 rounded-r-lg">
            <p className="text-xl sm:text-2xl font-serif text-[#2C2C2C] mb-3 text-right" dir="rtl">
              هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ
            </p>
            <p className="text-base sm:text-lg text-[#5A5A5A] italic mb-2">
              "Are those who know equal to those who do not know?"
            </p>
            <p className="text-sm text-[#6B6B6B]">
              (Qur'an 39:9)
            </p>
          </div>

          {/* The Journey of Knowledge */}
          <section className="mb-12 sm:mb-16">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C2C2C] mb-6">
              The Journey of Knowledge
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-base sm:text-lg text-[#5A5A5A] leading-relaxed mb-6">
                From the earliest generations, Muslims travelled far from their homes to seek knowledge-leaving comfort behind in pursuit of understanding the language of the Qur'an and the guidance of the Sunnah. Egypt has long been a place of learning, hosting scholars, institutes, and students from across the Muslim world.
              </p>
            </div>
          </section>

          {/* Hadith Quote */}
          <div className="bg-[#F5F1E8] border-l-4 border-[#C4A574] p-6 sm:p-8 mb-12 sm:mb-16 rounded-r-lg">
            <p className="text-base sm:text-lg text-[#5A5A5A] italic mb-2">
              "Whoever travels a path seeking knowledge, Allah will make easy for him a path to Paradise."
            </p>
            <p className="text-sm text-[#6B6B6B]">
              (Sahih Muslim)
            </p>
          </div>

          {/* Our Mission */}
          <section className="mb-12 sm:mb-16">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C2C2C] mb-6">
              Our Mission
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-base sm:text-lg text-[#5A5A5A] leading-relaxed mb-6">
                Solace Egypt exists to remove the unnecessary hardship that often distracts students from this path. We handle the practical realities of living in Egypt-accommodation, airport pickup, food, and on-ground support-so students can focus their hearts and minds on learning.
              </p>
              <p className="text-base sm:text-lg text-[#5A5A5A] leading-relaxed mb-6">
                This programme is not about tourism, nor is it a short-term experience built around comfort alone. It is designed for those who wish to step away from distraction, immerse themselves in study, and live a rhythm centred around the Qur'an and Arabic language.
              </p>
            </div>
          </section>

          {/* Third Quranic Quote */}
          <div className="bg-[#F0F4ED] border-l-4 border-[#8B9D83] p-6 sm:p-8 mb-12 sm:mb-16 rounded-r-lg">
            <p className="text-xl sm:text-2xl font-serif text-[#2C2C2C] mb-3 text-right" dir="rtl">
              فَسِيرُوا فِي الْأَرْضِ فَانظُرُوا كَيْفَ بَدَأَ الْخَلْقَ
            </p>
            <p className="text-base sm:text-lg text-[#5A5A5A] italic mb-2">
              "So travel through the land and observe how He began creation."
            </p>
            <p className="text-sm text-[#6B6B6B]">
              (Qur'an 29:20)
            </p>
          </div>

          {/* Our Approach */}
          <section className="mb-12 sm:mb-16">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C2C2C] mb-6">
              Our Approach
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-base sm:text-lg text-[#5A5A5A] leading-relaxed mb-6">
                At Solace, we aim to create a structured, supportive environment where students can study with clarity, consistency, and sincerity. Our approach is rooted in transparency, reliability, and care-shaped by lived experience and a deep respect for the responsibility of facilitating knowledge.
              </p>
              <p className="text-base sm:text-lg text-[#5A5A5A] leading-relaxed mb-6">
                Whether someone comes for an intensive period or a longer stay, Solace Egypt provides a clear pathway and a stable foundation for those who wish to invest in their relationship with the Qur'an and its language.
              </p>
            </div>
          </section>

          {/* Closing Dua */}
          <div className="bg-gradient-to-br from-[#8B9D83] to-[#6B7D63] p-8 sm:p-10 rounded-xl text-center">
            <p className="text-base sm:text-lg text-white/90 leading-relaxed italic">
              We ask Allah ﷻ to place barakah in every step taken for His sake, to make knowledge a means of closeness to Him, and to allow this effort to be a source of benefit for all who take part.
            </p>
          </div>

          {/* CTA Section */}
          <div className="mt-12 sm:mt-16 text-center">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C2C2C] mb-6">
              Ready to Begin Your Journey?
            </h3>
            <p className="text-base sm:text-lg text-[#5A5A5A] mb-8 max-w-2xl mx-auto">
              Explore our programmes and packages to find the path that suits your goals
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/programme-overview"
                className="bg-[#8B9D83] text-white px-8 py-3 rounded-full text-base font-medium hover:bg-[#6B7D63] transition-colors whitespace-nowrap cursor-pointer inline-block"
              >
                View Programme
              </Link>
              <Link
                to="/packages"
                className="bg-white text-[#8B9D83] border-2 border-[#8B9D83] px-8 py-3 rounded-full text-base font-medium hover:bg-[#F0F4ED] transition-colors whitespace-nowrap cursor-pointer inline-block"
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
    </>
  );
}
