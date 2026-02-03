import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { SEO, generateOrganizationSchema, generateCourseSchema } from '@/utils/seo';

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

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedReviews, setExpandedReviews] = useState<Record<number, boolean>>({});
  const [activeReview, setActiveReview] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isFading, setIsFading] = useState<boolean>(false);

  const toggleReview = (index: number) => {
    setExpandedReviews(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const truncateText = (text: string, maxLength: number = 150) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength).trim() + '...';
  };

  const testimonials = [
    {
      name: 'Jibreel',
      quote: "Smooth and reassuring from day one...",
      review:
        "My experience with Solace was smooth and reassuring from day one. They organised airport pickup, helped me secure accommodation, and supported me with signing up for Markaz for Arabic as well as finding a Qur'an teacher.\n\nWhat stood out most was how straightforward everything felt. I wasn&apos;t left trying to figure things out on my own, there was always guidance when needed. The process was calm, organised, and genuinely helpful, which made transitioning into life in Egypt far less stressful than it could have been.\n\nOverall, it was a solid and dependable experience, and I felt looked after throughout.",
      avatar: 'J'
    },
    {
      name: 'Anas',
      quote: "Solace made settling into Egypt feel genuinely easy from the start...",
      review:
        "Solace made settling into Egypt feel genuinely easy from the start. From helping me find suitable accommodation to arranging airport pickup, everything was handled with care and clarity.\n\nThey supported me with signing up to Markaz for Arabic studies and helped me find a reliable Qur'an teacher, which removed a lot of uncertainty early on. Beyond the essentials, a member of the Solace team also took the time to accompany me for different activities, from exploring various areas of Egypt to things like horse riding, which really helped me feel comfortable and settled.\n\nThey even helped with initial shopping for necessities, which might sound small but made a huge difference when everything was new. It didn&apos;t feel transactional at all, it felt like genuine support from people who actually cared.",
      avatar: 'A'
    },
    {
      name: 'Ibrahim',
      quote: "No drama, no confusion, everything just worked...",
      review:
        "Solace made going in Egypt feel way less stressful. They had the airport pickup sorted (no messing about), and gave me a SIM straight away which was honestly a lifesaver.\n\nThe apartment wasn&apos;t ready the second I got there, but instead of leaving me stuck, they put me up in a really nice temporary room with a few other brothers I actually got on with, so it felt calm and easy rather than awkward. Then when the apartment was ready, the move over was seamless. No drama, no confusion, everything just worked.\n\nGenuinely good experience. They looked after me from day one.",
      avatar: 'I'
    }, 
    { name: 'Anonymous', 
      quote: "They housed me for free while I looked for a place...",
      review: "Solace honestly came through for me in a way I won’t forget. I came to them in an emergency situation in my previous apartment. I had nowhere to stay and they housed me for free while I looked for a place. I decided to stay with them, they let me stay in a more larger room at no extra charge while they worked on finding a tenant for it, they could’ve easily said no, but they didn’t. And when I eventually moved into my designated room, they even bought me an air cooler out of their own pocket just to make me more comfortable. It didn’t feel like I was dealing with a company trying to squeeze every dollar out of me, it felt like people who genuinely cared. If you’re looking for a place in Egypt and want to be treated like a human, I’d absolutely recommend them.", 
      avatar: 'A' }
  ];

  const wrapIndex = (i: number) => (i + testimonials.length) % testimonials.length;

  // Left, Middle, Right (middle is the highlighted one)
  const visibleIndexes = [
    wrapIndex(activeReview - 1),
    wrapIndex(activeReview),
    wrapIndex(activeReview + 1)
  ];

  const animateToReview = (nextIndex: number) => {
    // Fade out
    setIsFading(true);

    // Halfway through fade, switch content
    window.setTimeout(() => {
      setActiveReview(wrapIndex(nextIndex));

      // Fade back in
      setIsFading(false);
    }, 250); // half of the CSS duration below (500ms)
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const id = window.setInterval(() => {
      animateToReview(activeReview + 1);
    }, 6000);

    return () => window.clearInterval(id);
  }, [isPaused, activeReview, testimonials.length]);



  return (
    <>
      <SEO
        title="Solace Egypt - Arabic & Qur'an Immersion Programme"
        description="Solace Egypt provides all-inclusive Arabic and Qur'an immersion programmes in Cairo, Egypt for international Muslim students. Structured, safe, and spiritually enriching pathway to Islamic learning with accommodation, classes, and 24/7 support."
        keywords="study Arabic Cairo,Arabic immersion Egypt,Quran program Cairo,Islamic studies Cairo,student accommodation Cairo,airport pickup Cairo,Solace Egypt"
        structuredData={{
          '@context': 'https://schema.org',
          '@graph': [
            generateOrganizationSchema(),
            generateCourseSchema()
          ]
        }}
      />
      <div className="min-h-screen bg-[#FDFBF7]">
        {/* Navigation */}
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-sm' : 'bg-transparent'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <SolaceLogo className="h-10 sm:h-12 w-auto text-[color:var(--accent)]" />
              <span className="text-xl sm:text-2xl md:text-3xl font-serif font-semibold text-[#2C2C2C]">
                &nbsp;Solace Egypt
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">Home</Link>
              <Link to="/programme-overview" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">Programme</Link>
              <Link to="/packages" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">Packages</Link>
              <Link to="/about" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">About</Link>
              <Link to="/egypt-guide" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">Egypt Guide</Link>
              <Link to="/faq" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">FAQ</Link>
              <Link to="/apply" className="bg-[#8B9D83] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#6B7D63] transition-colors whitespace-nowrap">Apply Now</Link>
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
              <div className="px-4 py-3 space-y-1">
                <Link to="/" className="block text-base font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-3" onClick={() => setMobileMenuOpen(false)}>Home</Link>
                <Link to="/programme-overview" className="block text-base font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-3" onClick={() => setMobileMenuOpen(false)}>Programme</Link>
                <Link to="/packages" className="block text-base font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-3" onClick={() => setMobileMenuOpen(false)}>Packages</Link>
                <Link to="/about" className="block text-base font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-3" onClick={() => setMobileMenuOpen(false)}>About</Link>
                <Link to="/egypt-guide" className="block text-base font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-3" onClick={() => setMobileMenuOpen(false)}>Egypt Guide</Link>
                <Link to="/faq" className="block text-base font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-3" onClick={() => setMobileMenuOpen(false)}>FAQ</Link>
                <Link to="/apply" className="block bg-[#8B9D83] text-white px-6 py-4 rounded-full text-base font-medium hover:bg-[#6B7D63] transition-colors text-center mt-3" onClick={() => setMobileMenuOpen(false)}>Apply Now</Link>
              </div>
            </div>
          )}
        </nav>

        {/* Hero Section */}
        <section className="relative min-h-[85vh] md:min-h-screen flex items-center pt-16 sm:pt-20" style={{background: 'linear-gradient(135deg, #FDFBF7 0%, #F5F1E8 100%)'}}>
          <div className="absolute inset-0 opacity-5" style={{backgroundImage: 'url(https://static.readdy.ai/image/482395f81e1eddea0bedaf0f50690b35/614c0248879242a01e766fc04ba8d615.jpeg)', backgroundRepeat: 'repeat', backgroundSize: '200px'}}></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full grid md:grid-cols-2 gap-8 md:gap-12 items-center relative z-10 py-8 md:py-0">
            <div className="space-y-5 sm:space-y-8 order-2 md:order-1">
              <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-[#2C2C2C] leading-tight">
                Your Complete Path<br />
                to Arabic & Quran Mastery<br />
                <span className="text-[#8B9D83]">in the Heart of Cairo</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-[#5A5A5A] max-w-xl leading-relaxed">
                Meals, Accommodation, Classes, Airport Transfers and Support<br /><br />Studying and living in Egypt made simple for international Muslim students
              </p>
              <div className="flex flex-col gap-4">
                <Link to="/packages" className="bg-[#8B9D83] text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-[#6B7D63] transition-all inline-flex items-center justify-center gap-3 whitespace-nowrap w-full sm:w-auto">
                  Book Now
                  <span className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <i className="ri-arrow-right-line text-[#8B9D83]"></i>
                  </span>
                </Link>
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-3 sm:gap-6">
                  <a href="https://wa.me/message/FCKA446LLDR5H1" target="_blank" rel="noreferrer" className="text-[#2C2C2C] text-base font-medium hover:text-[#8B9D83] transition-colors inline-flex items-center gap-2 whitespace-nowrap">
                    Speak with us <i className="ri-whatsapp-line"></i> <i className="ri-arrow-right-line"></i>
                  </a>
                  <Link to="/egypt-guide" className="text-[#2C2C2C] text-base font-medium hover:text-[#8B9D83] transition-colors inline-flex items-center gap-2 whitespace-nowrap">
                    Download Egypt Guide <i className="ri-booklet-line"></i> <i className="ri-arrow-right-line"></i>
                  </Link>
                </div>
              </div>
            </div>
            <div className="relative order-1 md:order-2">
              <img
                src="https://static.readdy.ai/image/482395f81e1eddea0bedaf0f50690b35/f4e637b373aa43982c5b0bc486a0d483.jpeg"
                alt="Cairo Skyline"
                className="rounded-2xl sm:rounded-3xl shadow-2xl w-full h-56 sm:h-96 md:h-[600px] object-cover object-top"
              />
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-6 sm:py-12 md:py-16 bg-[#F5F1E8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="mb-10 sm:mb-16 text-center">
              <div className="inline-block border-2 border-[#8B9D83] rounded-md px-4 sm:px-6 py-2 mb-4 sm:mb-6">
                <span className="text-xs sm:text-sm uppercase tracking-wider text-[#8B9D83] font-medium">STUDENT VOICES</span>
              </div>
              <p className="mt-2 sm:mt-3 mb-0 sm:mb-1 text-left text-lg sm:text-2xl md:text-3xl font-serif text-[#2C2C2C] leading-tight">

                Hear From Those we&apos;ve helped before you...
              </p>
            </div>

            <div
              className="relative"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* 3-up row (desktop), 1 card (mobile) */}
              <div
                className={`grid gap-5 sm:gap-6 lg:grid-cols-3 transition-opacity duration-500 ease-in-out ${
                  isFading ? "opacity-0" : "opacity-100"
                }`}
              >
                {visibleIndexes.map((tIndex, position) => {
                  const testimonial = testimonials[tIndex];

                  const isMiddle = position === 1; // middle card highlighted
                  const isExpanded = expandedReviews[tIndex];
                  const displayText = isExpanded ? testimonial.review : truncateText(testimonial.review);

                  return (
                    <div
                      key={`${tIndex}-${position}`}
                      className={`${!isMiddle ? "hidden lg:block" : ""}`}  // hides side cards on mobile/tablet
                    >
                      <div
                        className={[
                          "bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-md transition-all relative",
                          isMiddle
                            ? "ring-2 ring-[#8B9D83] shadow-xl scale-[1.02]"
                            : "opacity-85"
                        ].join(" ")}
                      >
                        <div className="absolute top-4 sm:top-6 right-4 sm:right-6 text-5xl sm:text-7xl md:text-8xl text-[#8B9D83] opacity-10 font-serif">
                          &quot;
                        </div>

                        <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                          <div className="w-11 h-11 sm:w-12 sm:h-12 bg-[#8B9D83] rounded-full flex items-center justify-center text-white font-bold text-base sm:text-base">
                            {testimonial.avatar}
                          </div>
                          <div>
                            <p className="font-bold text-[#2C2C2C] text-base sm:text-base">{testimonial.name}</p>
                          </div>
                        </div>

                        <p className="text-sm sm:text-base text-[#4A4A4A] leading-relaxed whitespace-pre-line mb-3">
                          <span className="font-bold text-[#2C2C2C]">
                          {testimonial.quote + "\n"}
                        </span>
                        {displayText}
                        </p>

                        <button
                          onClick={() => toggleReview(tIndex)}
                          className="text-[#8B9D83] hover:text-[#6B7D63] text-sm sm:text-base font-medium transition-colors cursor-pointer inline-flex items-center gap-1 min-h-[44px] py-2"
                        >
                          {isExpanded ? (
                            <>
                              Read less <i className="ri-arrow-up-s-line text-lg"></i>
                            </>
                          ) : (
                            <>
                              Read more <i className="ri-arrow-down-s-line text-lg"></i>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => animateToReview(activeReview - 1)}
                  className="bg-white/90 hover:bg-white shadow px-3 py-2 rounded-full"
                  aria-label="Previous"
                >
                  ‹
                </button>

                <div className="flex justify-center gap-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => animateToReview(i)}
                      className={`h-2.5 rounded-full transition-all ${
                        i === activeReview ? "w-6 bg-[#8B9D83]" : "w-2.5 bg-[#8B9D83]/30"
                      }`}
                      aria-label={`Go to review ${i + 1}`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => animateToReview(activeReview + 1)}
                  className="bg-white/90 hover:bg-white shadow px-3 py-2 rounded-full"
                  aria-label="Next"
                >
                  ›
                </button>
              </div>
            </div>

          </div>
        </section>

        {/* Programme Overview Section */}
        <section className="py-12 sm:py-24 md:py-32 bg-[#F8FAF7] relative">
          <div className="absolute inset-0 opacity-3" style={{backgroundImage: 'url(https://readdy.ai/api/search-image?query=arabic%20calligraphy%20watermark%20very%20light%20subtle%20background%20texture%20islamic%20art%20minimal%20elegant%20beige%20cream%20color%20soft%20gentle%20pattern&width=1200&height=800&seq=watermark001&orientation=landscape)', backgroundSize: 'cover', backgroundPosition: 'center'}}></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="text-center mb-10 sm:mb-16">
              <div className="inline-block border-2 border-[#8B9D83] rounded-md px-4 sm:px-6 py-2 mb-4 sm:mb-6">
                <span className="text-xs sm:text-sm uppercase tracking-wider text-[#8B9D83] font-medium">WHAT WE OFFER</span>
              </div>
              <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-[#2C2C2C] leading-tight px-4">
                Everything You Need for<br />
                Authentic Islamic Learning
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
              {[
                { icon: 'ri-book-open-line', title: 'Arabic Classes', description: 'Study at a reputable institution with experienced teachers and a proven approach designed to help you learn Arabic quickly.' },
                { icon: 'ri-quill-pen-line', title: 'Quran Classes', description: 'Master tajwīd and strengthen your memorisation with private tutors.' },
                { icon: 'ri-home-4-line', title: 'Accommodation', description: 'Comfortable, safe housing in Cairo with all amenities included, carefully selected for student wellbeing.' },
                { icon: 'ri-restaurant-line', title: 'Daily Meals', description: 'Nutritious lunch and dinner provided daily, allowing you to focus entirely on your studies without worry.' },
                { icon: 'ri-flight-takeoff-line', title: 'Airport Transfers', description: 'Seamless pickup and drop-off service ensuring a smooth arrival and departure experience in Cairo.' },
                { icon: 'ri-map-pin-line', title: 'Weekly Excursions', description: "Explore Egypt's rich Islamic heritage through guided visits to historical sites and cultural landmarks." },
                { icon: 'ri-customer-service-2-line', title: '24/7 Support', description: 'Round-the-clock student helpdesk and on-ground assistance for any needs or emergencies that arise.' },
                { icon: 'ri-book-2-line', title: 'Egypt Study Guide', description: 'Comprehensive digital guide covering everything you need to know about studying and living in Egypt.' }
              ].map((service, index) => (
                <div key={index} className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#8B9D83] rounded-full flex items-center justify-center mb-4 sm:mb-6">
                    <i className={`${service.icon} text-2xl sm:text-3xl text-white`}></i>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#2C2C2C] mb-3 sm:mb-4">{service.title}</h3>
                  <p className="text-sm sm:text-base text-[#6B6B6B] leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Package Preview Section */}
        <section className="py-12 sm:py-24 md:py-32 bg-[#FDFBF7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 sm:mb-16 gap-6">
              <div>
                <div className="inline-block border-2 border-[#8B9D83] rounded-md px-4 sm:px-6 py-2 mb-4 sm:mb-6">
                  <span className="text-xs sm:text-sm uppercase tracking-wider text-[#8B9D83] font-medium">OUR PACKAGES</span>
                </div>
                <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-[#2C2C2C] leading-tight mb-4 md:mb-0">
                  Choose your Path...
                </h2>
                <p className="text-base sm:text-lg text-[#5A5A5A] max-w-md leading-relaxed mt-4">
                  Select the programme that best fits your needs and budget. Both packages provide comprehensive support for your Arabic and Quran studies in Cairo.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 sm:gap-12">
              {/* Study Holiday (2 Weeks) */}
              <div className="bg-white rounded-2xl sm:rounded-3xl border-2 border-[#82bfd9] overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="bg-[#82bfd9] px-6 sm:px-8 py-5 sm:py-6 flex justify-between items-center">
                  <h3 className="text-3xl sm:text-4xl font-serif text-white">Study-Holiday Package</h3>
                  <div className="text-right">
                    <p className="text-xs sm:text-sm text-white/90 uppercase tracking-wide font-medium mb-1">2 Weeks</p>
                    <div className="flex items-center justify-end gap-2">
                      <p className="text-base sm:text-lg text-white/60 line-through">£1,000</p>
                      <p className="text-2xl sm:text-3xl font-bold text-white">£650</p>
                    </div>
                  </div>
                </div>

                {/* TEMP: copied Standard card content */}
                <div className="p-6 sm:p-8 md:p-10 space-y-3.5 sm:space-y-5">
                  {[
                    'Intensive Arabic programme (approx. 6 hours daily)',
                    'Three curated excursions per week (including cultural and outdoor experiences)',
                    'Designed as both an intensive introduction for beginners and a refresher for returning students',
                    'Comfort-focused living to support intensive study and rest',
                    'Daily lunch and dinner',
                    'Airport pickup and drop-off',
                    '24-hour student helpdesk',
                    'On-ground support team'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-start gap-3 sm:gap-4">
                      <i className="ri-checkbox-circle-fill text-xl sm:text-xl text-[#82bfd9] mt-0.5"></i>
                      <span className="text-sm sm:text-base md:text-lg text-[#2C2C2C]">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="px-6 sm:px-8 md:px-10 pb-6 sm:pb-8 md:pb-10">
                  <Link
                    to="/packages"
                    className="block w-full text-center border-2 border-[#82bfd9] text-[#82bfd9] px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-base sm:text-lg font-medium hover:bg-[#82bfd9] hover:text-white transition-all whitespace-nowrap"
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
                    <p className="text-xs sm:text-sm text-white/90 uppercase tracking-wide font-medium mb-1">6&nbsp; / 12 Weeks</p>
                    <div className="flex items-center justify-end gap-2">
                      <p className="text-base sm:text-lg text-white/60 line-through">£1,500</p>
                      <p className="text-2xl sm:text-3xl font-bold text-white">£750</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8 md:p-10 space-y-3.5 sm:space-y-5">
                  {[
                    'Arabic classes at reputable markaz',
                    'Quran classes (tajwīd & memorisation)',
                    'Weekly excursions and activities',
                    'Daily lunch and dinner',
                    'Airport pickup and drop-off',
                    'Shared accommodation in Cairo',
                    '24-hour student helpdesk',
                    'On-ground support team'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-start gap-3 sm:gap-4">
                      <i className="ri-checkbox-circle-fill text-xl sm:text-xl text-[#CBA86A] mt-0.5"></i>
                      <span className="text-sm sm:text-base md:text-lg text-[#2C2C2C]">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="px-6 sm:px-8 md:px-10 pb-6 sm:pb-8 md:pb-10">
                  <Link
                    to="/packages"
                    className="block w-full text-center border-2 border-[#CBA86A] text-[#CBA86A] px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-base sm:text-lg font-medium hover:bg-[#CBA86A] hover:text-white transition-all whitespace-nowrap"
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
                      'All Standard package features',
                      'Private accommodation option',
                      'Premium markaz placement',
                      'One-on-one Quran sessions',
                      'Extended excursion programme',
                      'Priority support access',
                      'Free Egypt Study Guide (digital)',
                      'Personalized study plan',
                      'Certificate of completion'
                    ].map((feature, index) => (
                      <div key={index} className="flex items-start gap-3 sm:gap-4">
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

        {/* About Preview Section */}
        <section className="py-12 sm:py-24 md:py-32 bg-[#F9F9F9] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid md:grid-cols-5 gap-8 sm:gap-12 items-center">
              <div className="md:col-span-2 space-y-5 sm:space-y-8">
                <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-[#2C2C2C] leading-tight">
                  Built on Trust,<br />
                  Rooted in Purpose
                </h2>
                <p className="text-base sm:text-lg text-[#5A5A5A] leading-relaxed">
                  Solace Egypt was founded to provide international Muslim students with a structured, safe, and spiritually enriching pathway to Arabic and Quran mastery. We handle every detail so you can focus on what matters most - your learning and growth.
                </p>
                <Link to="/about" className="inline-block border-2 border-[#8B9D83] text-[#8B9D83] px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-base sm:text-lg font-medium hover:bg-[#8B9D83] hover:text-white transition-all whitespace-nowrap">
                  Read Our Story <i className="ri-arrow-right-line ml-2"></i>
                </Link>
              </div>
              <div className="md:col-span-3 space-y-4 sm:space-y-6">
                <img
                  src="https://readdy.ai/api/search-image?query=muslim%20students%20studying%20arabic%20quran%20in%20cairo%20egypt%20classroom%20peaceful%20learning%20environment%20diverse%20international%20students%20islamic%20education%20professional%20photography%20warm%20natural%20lighting%20focused%20study%20atmosphere&width=900&height=600&seq=about001&orientation=landscape"
                  alt="Students studying"
                  className="rounded-2xl sm:rounded-3xl shadow-xl w-full h-56 sm:h-80 md:h-96 object-cover object-top"
                />
                <div className="grid grid-cols-3 gap-3 sm:gap-4">
                  <div className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-6 text-center shadow-md">
                  <p className="font-serif text-[#8B9D83] mb-1 sm:mb-2 leading-none
                                text-[clamp(1.125rem,6vw,1.5rem)] sm:text-4xl">
                    Growing
                  </p>
                  <p className="text-xs sm:text-sm text-[#2C2C2C] font-medium">Student Community</p>
                </div>

                  <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center shadow-md">
                    <p className="text-2xl sm:text-4xl font-serif text-[#8B9D83] mb-1 sm:mb-2">5★</p>
                    <p className="text-xs sm:text-sm text-[#2C2C2C] font-medium">Reviews</p>
                  </div>
                  <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center shadow-md">
                    <p className="text-2xl sm:text-4xl font-serif text-[#8B9D83] mb-1 sm:mb-2">24/7</p>
                    <p className="text-xs sm:text-sm text-[#2C2C2C] font-medium">Support</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Application CTA Section */}
        <section className="relative py-16 sm:py-32 md:py-40 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://readdy.ai/api/search-image?query=cairo%20egypt%20at%20dusk%20twilight%20beautiful%20cityscape%20islamic%20architecture%20peaceful%20evening%20atmosphere%20warm%20golden%20light%20professional%20photography%20high%20quality%20serene%20spiritual%20ambiance%20panoramic%20view&width=1600&height=900&seq=cta001&orientation=landscape"
              alt="Cairo at dusk"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/50"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 sm:gap-8">
              <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-white leading-tight">
                Ready to Begin<br />
                Your Journey?
              </h2>
              <div className="text-left md:text-right space-y-4 sm:space-y-6 w-full md:w-auto">
                <p className="text-lg sm:text-xl md:text-2xl text-white leading-relaxed max-w-md">
                  Applications are open year-round.<br />
                  Secure your place in 3 simple steps.
                </p>
                <Link to="/apply" className="inline-flex items-center justify-center gap-3 sm:gap-4 bg-white text-[#2C2C2C] px-8 sm:px-10 py-4 sm:py-5 rounded-full text-base sm:text-lg font-medium hover:bg-[#F5F1E8] transition-all whitespace-nowrap w-full md:w-auto">
                  Apply Now
                  <span className="w-9 h-9 sm:w-10 sm:h-10 bg-[#8B9D83] rounded-full flex items-center justify-center">
                    <i className="ri-arrow-right-line text-white"></i>
                  </span>
                </Link>
              </div>
            </div>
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