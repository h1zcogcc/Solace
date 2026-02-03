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

export default function ProgrammeOverviewPage() {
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
        title="Programme Overview - Solace Egypt Arabic & Qur'an Immersion"
        description="Complete immersion experience in Cairo with Arabic classes, Qur'an studies, accommodation, meals, airport transfers, and 24/7 support. Structured programmes from 6 weeks to 6+ months."
        keywords="Arabic programme Cairo, Quran immersion Egypt, Islamic studies programme, Arabic language course Cairo, Quran memorization Egypt"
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
              <Link to="/" className="text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] transition-colors">Home</Link>
              <Link to="/programme-overview" className="text-sm font-medium text-[#8B9D83] transition-colors">Programme</Link>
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
              <div className="px-4 py-4 space-y-3">
                <Link to="/" className="block text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-2" onClick={() => setMobileMenuOpen(false)}>Home</Link>
                <Link to="/programme-overview" className="block text-sm font-medium text-[#8B9D83] py-2" onClick={() => setMobileMenuOpen(false)}>Programme</Link>
                <Link to="/packages" className="block text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-2" onClick={() => setMobileMenuOpen(false)}>Packages</Link>
                <Link to="/about" className="block text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-2" onClick={() => setMobileMenuOpen(false)}>About</Link>
                <Link to="/egypt-guide" className="block text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-2" onClick={() => setMobileMenuOpen(false)}>Egypt Guide</Link>
                <Link to="/faq" className="block text-sm font-medium text-[#2C2C2C] hover:text-[#8B9D83] py-2" onClick={() => setMobileMenuOpen(false)}>FAQ</Link>
                <Link to="/apply" className="block bg-[#8B9D83] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#6B7D63] transition-colors text-center mt-2" onClick={() => setMobileMenuOpen(false)}>Apply Now</Link>
              </div>
            </div>
          )}
        </nav>

        {/* Hero Section */}
        <section className="pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 md:pb-20 bg-gradient-to-b from-[#F5F1E8] to-[#FDFBF7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-5 md:space-y-6">
              <div className="inline-block border-2 border-[#8B9D83] rounded-full px-4 sm:px-5 md:px-6 py-2 mb-2 sm:mb-3 md:mb-4">
                <span className="text-xs sm:text-sm uppercase tracking-wider text-[#8B9D83] font-medium">PROGRAMME OVERVIEW</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif text-[#2C2C2C] leading-tight px-4">
                A Complete Immersion<br />
                Experience in Cairo
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-[#5A5A5A] leading-relaxed max-w-3xl mx-auto px-4">
                Our all-inclusive programme is designed to provide international Muslim students with a structured, safe, and spiritually enriching pathway to Arabic and Quran mastery. Every detail is handled with care.
              </p>
            </div>
          </div>
        </section>

        {/* What's Included Section */}
        <section className="py-12 sm:py-16 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 sm:mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#2C2C2C] mb-4 sm:mb-5 md:mb-6 px-4">What's Included</h2>
              <p className="text-base sm:text-lg text-[#5A5A5A] max-w-2xl mx-auto px-4">
                From the moment you arrive until your departure, we take care of everything so you can focus on your learning journey.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 md:gap-8">
              {[
                {
                  icon: 'ri-book-open-line',
                  title: 'Arabic Classes',
                  description: 'Study at a reputable markaz with experienced teachers using proven methodologies.',
                  details: ['Beginner to advanced levels', 'Small class sizes', 'Structured curriculum', 'Regular assessments']
                },
                {
                  icon: 'ri-quill-pen-line',
                  title: "Quran Classes",
                  description: 'Master tajwid and strengthen your memorisation with qualified instructors.',
                  details: ['Tajwid fundamentals', 'Memorisation techniques', 'Recitation practice', 'Individual feedback']
                },
                {
                  icon: 'ri-home-4-line',
                  title: 'Accommodation',
                  description: 'Comfortable, safe housing in Cairo with all amenities included.',
                  details: ['Shared or private options', 'Fully furnished', 'Utilities included', 'Safe neighborhoods']
                },
                {
                  icon: 'ri-restaurant-line',
                  title: 'Daily Meals',
                  description: 'Nutritious lunch and dinner provided daily.',
                  details: ['Halal meals', 'Variety of cuisines', 'Dietary accommodations', 'Quality ingredients']
                },
                {
                  icon: 'ri-flight-takeoff-line',
                  title: 'Airport Transfers',
                  description: 'Seamless pickup and drop-off service for arrivals and departures.',
                  details: ['Meet and greet', 'Safe transport', 'Luggage assistance', 'Direct to accommodation']
                },
                {
                  icon: 'ri-map-pin-line',
                  title: 'Weekly Excursions',
                  description: "Explore Egypt's rich Islamic heritage through guided visits.",
                  details: ['Historical mosques', 'Islamic landmarks', 'Cultural sites', 'Group activities']
                },
                {
                  icon: 'ri-customer-service-2-line',
                  title: '24/7 Support',
                  description: 'Round-the-clock student helpdesk and on-ground assistance.',
                  details: ['Emergency support', 'General inquiries', 'Local guidance', 'Problem resolution']
                },
                {
                  icon: 'ri-book-2-line',
                  title: 'Study Resources',
                  description: 'Access to comprehensive learning materials and guides.',
                  details: ['Digital resources', 'Study materials', 'Egypt guide (Premium)', 'Progress tracking']
                }
              ].map((item, index) => (
                <div key={index} className="bg-[#F8FAF7] rounded-xl sm:rounded-2xl p-6 sm:p-7 md:p-8 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#8B9D83] rounded-full flex items-center justify-center mb-5 sm:mb-6">
                    <i className={`${item.icon} text-xl sm:text-2xl text-white`}></i>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#2C2C2C] mb-3">{item.title}</h3>
                  <p className="text-sm sm:text-base text-[#6B6B6B] mb-4 leading-relaxed">{item.description}</p>
                  <ul className="space-y-2">
                    {item.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-[#5A5A5A]">
                        <i className="ri-check-line text-[#8B9D83]"></i>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6-Week Programme Structure */}
        <section className="py-12 sm:py-16 md:py-20 bg-[#F5F1E8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 sm:mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#2C2C2C] mb-4 sm:mb-5 md:mb-6 px-4">
                6-Week Programme Structure
              </h2>
              <p className="text-base sm:text-lg text-[#5A5A5A] max-w-2xl mx-auto px-4">
                A typical week in the Solace Egypt programme balances intensive learning with cultural enrichment and personal time.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
              {/* TEXT (left on desktop) */}
              <div className="space-y-5 sm:space-y-6 order-2 md:order-1">
                {[
                  {
                    day: 'Sunday - Thursday',
                    activities: [
                      'Morning Arabic classes (3 hours)',
                      'Lunch break',
                      "Afternoon Quran sessions (2 hours)",
                      'Evening: Personal study time',
                      'Dinner provided'
                    ]
                  },
                  {
                    day: 'Friday',
                    activities: [
                      "Jumu'ah prayer",
                      'Free time for rest and reflection',
                      'Optional group activities',
                      'Community building'
                    ]
                  },
                  {
                    day: 'Saturday',
                    activities: [
                      'Weekly excursion to historical sites',
                      'Cultural immersion activities',
                      'Group bonding experiences',
                      'Guided tours with Islamic context'
                    ]
                  }
                ].map((schedule, index) => (
                  <div key={index} className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 shadow-md">
                    <h3 className="text-lg sm:text-xl font-bold text-[#CBA86A] mb-3 sm:mb-4">
                      {schedule.day}
                    </h3>
                    <ul className="space-y-2">
                      {schedule.activities.map((activity, idx) => (
                        <li key={idx} className="flex items-start gap-2 sm:gap-3 text-sm sm:text-base text-[#2C2C2C]">
                          <i className="ri-time-line text-[#CBA86A] mt-1 flex-shrink-0"></i>
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* IMAGE (right on desktop) */}
              <div className="order-1 md:order-2">
                <img
                  src="https://readdy.ai/api/search-image?query=traditional%20islamic%20library%20interior%20cairo%20egypt%20beautiful%20wooden%20shelves%20ancient%20arabic%20manuscripts%20books%20peaceful%20scholarly%20atmosphere%20warm%20ambient%20lighting%20architectural%20details%20ornate%20design%20historical%20setting%20authentic%20middle%20eastern%20study%20space&width=800&height=600&seq=structure002&orientation=landscape"
                  alt="Islamic library"
                  className="rounded-2xl sm:rounded-3xl shadow-xl w-full h-64 sm:h-80 md:h-96 object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2-Week Programme Timetable */}
        <section className="py-12 sm:py-16 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 sm:mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#2C2C2C] mb-4 sm:mb-5 md:mb-6 px-4">
                2-Week Programme Timetable
              </h2>
              <p className="text-base sm:text-lg text-[#5A5A5A] max-w-2xl mx-auto px-4">
                A typical timetable in the Solace Egypt 2 week holiday study programme that balances intensive learning with leisure.
              </p>
            </div>

            {/* Restructured to match Programme Structure layout */}
            <div className="grid md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
              {/* IMAGE (left on desktop) */}
              <div className="order-1">
                <img
                  src="https://static.readdy.ai/image/482395f81e1eddea0bedaf0f50690b35/743dc132939a4e1bac5ac806bf46aa98.png"
                  alt="Students studying in Cairo"
                  className="rounded-2xl sm:rounded-3xl shadow-xl w-full h-64 sm:h-80 md:h-96 object-cover object-center"
                />
              </div>

              {/* TEXT (right on desktop) */}
              <div className="space-y-5 sm:space-y-6 order-2">
                {[
                  {
                    day: 'Sunday - Thursday',
                    activities: [
                      'Intensive Arabic tuition each morning (around 6 hours a day)',
                      'Lunch break to reset and refuel',
                      'Afternoon downtime for rest, revision, or one-to-one catch-up',
                      'Selected mid-week evenings: lighter cultural activities such as (relaxed Nile cruise, mosque visits or local sightseeing)',
                      'Dinner included'
                    ]
                  },
                  {
                    day: 'Friday',
                    activities: [
                      "Jumu'ah prayer",
                      "Post-Jumu'ah group activity or excursion",
                      'More energetic end-of-week activities, suitable for the end of the study week',
                      'Community bonding and deeper cultural immersion'
                    ]
                  },
                  {
                    day: 'Saturday',
                    activities: [
                      'Full-day curated excursion',
                      'More physically engaging activities such as outdoor adventures or exploration',
                      "A deeper taste of Egypt’s history and heritage",
                      'Balanced mix of rest and adventure'
                    ]
                  }
                ].map((schedule, index) => (
                  <div key={index} className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 shadow-md">
                    <h3 className="text-lg sm:text-xl font-bold text-[#82bfd9] mb-3 sm:mb-4">
                      {schedule.day}
                    </h3>
                    <ul className="space-y-2">
                      {schedule.activities.map((activity, idx) => (
                        <li key={idx} className="flex items-start gap-2 sm:gap-3 text-sm sm:text-base text-[#2C2C2C]">
                          <i className="ri-time-line text-[#82bfd9] mt-1 flex-shrink-0"></i>
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 sm:mt-10 bg-[#F5F1E8] rounded-xl sm:rounded-2xl p-6 sm:p-7 md:p-8">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#82bfd9] rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="ri-lightbulb-line text-lg sm:text-xl text-white"></i>
                </div>
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-[#2C2C2C] mb-2">Thoughtfully Designed Schedule</h4>
                  <p className="text-sm sm:text-base text-[#5A5A5A] leading-relaxed">
                    Our timetable is intentionally structured to support your intensive learning experience. Lighter cultural activities are scheduled mid-week when study demands are highest, while more physically engaging excursions are planned for later in the week when you can fully enjoy them. This approach ensures you remain energized, focused, and able to make the most of both your studies and your time in Egypt.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>



        {/* Duration Options */}
        <section className="py-12 sm:py-16 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 sm:mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#2C2C2C] mb-4 sm:mb-5 md:mb-6 px-4">Programme Duration</h2>
              <p className="text-base sm:text-lg text-[#5A5A5A] max-w-2xl mx-auto px-4">
                Choose the duration that best fits your schedule and learning goals. All programmes are available year-round.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 md:gap-8">
              {[
                {
                  duration: '2 Weeks',
                  ideal: 'Intensive Study Holiday',
                  description: 'Ideal for those seeking a focused Arabic immersion during holidays or short breaks.',
                  outcomes: ['Intensive beginner immersion or Arabic refresher', "Jam packed with fun activities", 'Structured study without long-term commitment', 'Comfortable, high-quality stay']
                },
                {
                  duration: '6 Weeks',
                  ideal: 'Comprehensive Learning',
                  description: 'Our most popular option, providing substantial progress in both Arabic and Qur\'an studies.',
                  outcomes: ['Foundation Arabic', 'Strong tajwīd skills', 'Memorisation progress', 'Deep cultural understanding'],
                  popular: true
                },
                {
                  duration: '12 Weeks',
                  ideal: 'Advanced Mastery',
                  description: 'For serious students seeking significant advancement and long-term transformation.',
                  outcomes: ['Intermediate Arabic', 'Extensive memorisation', 'Fluency development', 'Lifelong connections']
                }
              ].map((option, index) => (
                <div key={index} className={`rounded-2xl sm:rounded-3xl p-6 sm:p-7 md:p-8 ${option.popular ? 'bg-gradient-to-b from-[#F0F4ED] to-white border-2 border-[#8B9D83]' : 'bg-[#F8FAF7]'} relative`}>
                  {option.popular && (
                    <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2 bg-[#8B9D83] text-white px-4 sm:px-5 md:px-6 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap">
                      Most Popular
                    </div>
                  )}
                  <div className="text-center mb-5 sm:mb-6">
                    <h3 className="text-3xl sm:text-4xl font-serif text-[#2C2C2C] mb-2">{option.duration}</h3>
                    <p className="text-base sm:text-lg text-[#8B9D83] font-medium">{option.ideal}</p>
                  </div>
                  <p className="text-sm sm:text-base text-[#5A5A5A] mb-5 sm:mb-6 leading-relaxed">{option.description}</p>
                  <div className="space-y-3">
                    <p className="text-xs sm:text-sm font-bold text-[#2C2C2C] uppercase tracking-wider">Expected Outcomes:</p>
                    {option.outcomes.map((outcome, idx) => (
                      <div key={idx} className="flex items-start gap-2 sm:gap-3">
                        <i className="ri-checkbox-circle-fill text-[#8B9D83] mt-1 flex-shrink-0"></i>
                        <span className="text-sm sm:text-base text-[#2C2C2C]">{outcome}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who Should Apply */}
        <section className="py-12 sm:py-16 md:py-20 bg-[#F5F1E8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 sm:mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#2C2C2C] mb-4 sm:mb-5 md:mb-6 px-4">Who Should Apply</h2>
              <p className="text-base sm:text-lg text-[#5A5A5A] max-w-2xl mx-auto px-4">
                Our programme is designed for international Muslim brothers seeking authentic Islamic education in a structured environment.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {[
                {
                  icon: 'ri-graduation-cap-line',
                  title: 'University Students',
                  description: 'Taking a gap year or semester break to deepen Islamic knowledge'
                },
                {
                  icon: 'ri-briefcase-line',
                  title: 'Working Professionals',
                  description: 'Using annual leave or sabbatical for spiritual development'
                },
                {
                  icon: 'ri-user-heart-line',
                  title: 'Recent Converts',
                  description: 'Building a strong foundation in Arabic and Qur\'an recitation'
                },
                {
                  icon: 'ri-compass-line',
                  title: 'Seekers of Knowledge',
                  description: 'Anyone committed to authentic Islamic learning in Cairo'
                }
              ].map((profile, index) => (
                <div key={index} className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-7 md:p-8 text-center hover:shadow-lg transition-shadow">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#8B9D83] rounded-full flex items-center justify-center mx-auto mb-5 sm:mb-6">
                    <i className={`${profile.icon} text-2xl sm:text-3xl text-white`}></i>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#2C2C2C] mb-3">{profile.title}</h3>
                  <p className="text-sm sm:text-base text-[#6B6B6B] leading-relaxed">{profile.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 sm:py-16 md:py-20 bg-[#8B9D83]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mb-5 sm:mb-6 px-4">Ready to Start Your Journey?</h2>
            <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 sm:mb-7 md:mb-8 leading-relaxed px-4">
              Explore our Standard and Premium packages to find the option that best suits your needs and budget.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 px-4">
              <Link to="/packages" className="bg-white text-[#8B9D83] px-8 py-4 rounded-full text-base sm:text-lg font-medium hover:bg-[#F5F1E8] transition-all whitespace-nowrap">
                View Packages
              </Link>
              <Link to="/apply" className="border-2 border-white text-white px-8 py-4 rounded-full text-base sm:text-lg font-medium hover:bg-white hover:text-[#8B9D83] transition-all whitespace-nowrap">
                Apply Now
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-[#2C2C2C] text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-5" style={{backgroundImage: 'url(https://readdy.ai/api/search-image?query=islamic%20geometric%20pattern%20white%20minimal%20seamless%20tile%20arabesque%20design%20simple%20elegant%20line%20art%20vector%20style%20clean&width=400&height=400&seq=footerpattern001&orientation=squarish)', backgroundRepeat: 'repeat', backgroundSize: '200px'}}></div>
          
          <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
            <div className="grid md:grid-cols-4 gap-12 mb-16">
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <SolaceLogo className="h-10 w-auto text-[#FDFBF7]" />
                  <span className="text-2xl font-serif text-[#FDFBF7]">Solace Egypt</span>
                </div>
                <p className="text-lg sm:text-xl md:text-2xl font-serif text-[#FDFBF7] leading-snug">Your trusted path to Arabic &amp; Qur'an mastery in Cairo</p>
              </div>

              <div>
                <h4 className="text-sm uppercase tracking-wider text-[#FDFBF7] mb-6 font-medium">Programme</h4>
                <ul className="space-y-3">
                  <li><Link to="/programme-overview" className="text-[#B8B8B8] hover:text-white transition-colors">Overview</Link></li>
                  <li><Link to="/packages" className="text-[#B8B8B8] hover:text-white transition-colors">Packages</Link></li>
                  <li><Link to="/apply" className="text-[#B8B8B8] hover:text-white transition-colors">Apply Now</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm uppercase tracking-wider text-[#FDFBF7] mb-6 font-medium">Resources</h4>
                <ul className="space-y-3">
                  <li><Link to="/egypt-guide" className="text-[#B8B8B8] hover:text-white transition-colors">Egypt Study Guide</Link></li>
                  <li><Link to="/faq" className="text-[#B8B8B8] hover:text-white transition-colors">FAQ</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm uppercase tracking-wider text-[#FDFBF7] mb-6 font-medium">Connect</h4>
                <ul className="space-y-3">
                  <li><Link to="/about" className="text-[#B8B8B8] hover:text-white transition-colors">About Us</Link></li>
                  <li><Link to="/apply" className="text-[#B8B8B8] hover:text-white transition-colors">Contact</Link></li>
                  <li><a href="https://wa.me/message/FCKA446LLDR5H1" className="text-[#B8B8B8] hover:text-white transition-colors">WhatsApp Support</a></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-sm text-[#8B8B8B]">© 2025 Solace Egypt. All rights reserved.</p>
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