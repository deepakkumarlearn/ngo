import Link from 'next/link';
import Hero from '@/components/Hero';
import ServiceCard from '@/components/ServiceCard';
import ProjectCard from '@/components/ProjectCard';
import StoryCard from '@/components/StoryCard';
import DonationCard from '@/components/DonationCard';

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Our Mission</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-4 mb-6">
              We Love Serving Our Community
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Nari Vikas Manch was established in 1969 with a belief that <strong>"Empowerment and Health – a reality for all"</strong>.
              For over five decades, we have been working tirelessly to promote women's empowerment, community health, and social development across Bihar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div className="bg-linear-to-br from-blue-50 to-cyan-50 p-8 rounded-xl text-center hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-blue-600 mb-2">Vision</h3>
              <p className="text-gray-700">Health and wellbeing a reality for rural and urban poor of Bihar</p>
            </div>
            <div className="bg-linear-to-br from-cyan-50 to-blue-50 p-8 rounded-xl text-center hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-cyan-600 mb-2">Mission</h3>
              <p className="text-gray-700">Augmentation of preventive, promotive, curative and rehabilitative services</p>
            </div>
            <div className="bg-linear-to-br from-blue-50 to-blue-50 p-8 rounded-xl text-center hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-blue-600 mb-2">Identity</h3>
              <p className="text-gray-700">A health promotion organization and collective of grassroot CSOs</p>
            </div>
            <div className="bg-linear-to-br from-blue-50 to-cyan-50 p-8 rounded-xl text-center hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-blue-600 mb-2">Role</h3>
              <p className="text-gray-700">Implementation, capacity building and enabling environment</p>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/about"
              className="inline-block bg-linear-to-r from-blue-500 to-cyan-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all transform hover:scale-105"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Our Services</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-4">What We Do</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              icon="👩‍⚕️"
              title="Health & Wellness"
              description="Providing comprehensive healthcare services including mobile health units, maternal health programs, and community health education."
            />
            <ServiceCard
              icon="💪"
              title="Women Empowerment"
              description="Skill development, economic empowerment, and leadership training programs for women across Bihar."
            />
            <ServiceCard
              icon="📚"
              title="Education & Training"
              description="Capacity building workshops, vocational training, and educational support for underprivileged communities."
            />
            <ServiceCard
              icon="🌱"
              title="Livelihood Support"
              description="Sustainable livelihood programs, self-help groups, and microfinance initiatives for economic independence."
            />
            <ServiceCard
              icon="🤝"
              title="Advocacy & Rights"
              description="Promoting women's rights, legal awareness, and advocacy for policy changes at grassroots and state levels."
            />
            <ServiceCard
              icon="🏥"
              title="Emergency Response"
              description="Disaster response, emergency healthcare, and support during natural calamities and health emergencies."
            />
          </div>
        </div>
      </section>

      {/* Current Projects Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Current Projects</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-4 mb-6">
              Building Better Tomorrow for People
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              A snapshot of projects that we are currently implementing. All these projects are targeted at building a better tomorrow for the people we work with.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <ProjectCard
              title="Health Wellness and Equity Project"
              description="Comprehensive health intervention focusing on maternal and child health, nutrition, and preventive healthcare in rural Bihar."
              image="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800&q=80"
              category="Health"
              link="/projects/health-wellness"
            />
            <ProjectCard
              title="Women's Skill Development Program"
              description="Empowering women through vocational training in tailoring, handicrafts, and digital literacy to enhance economic independence."
              image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80"
              category="Empowerment"
              link="/projects/skill-development"
            />
            <ProjectCard
              title="Sustainable Livelihood Initiative"
              description="Supporting rural women with sustainable livelihood opportunities through agriculture, animal husbandry, and small-scale enterprises."
              image="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&q=80"
              category="Livelihood"
              link="/projects/livelihood"
            />
            <ProjectCard
              title="Mobile Health Services"
              description="Bringing healthcare to remote villages through mobile health units providing free medical consultations and medicines."
              image="https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=800&q=80"
              category="Health"
              link="/projects/mobile-health"
            />
            <ProjectCard
              title="Education for Girl Child"
              description="Promoting education among girls through scholarships, school supplies, and awareness programs in underserved communities."
              image="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80"
              category="Education"
              link="/projects/education"
            />
            <ProjectCard
              title="Community Empowerment Centers"
              description="Establishing resource centers providing legal aid, counseling, health services, and skill training for women."
              image="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&q=80"
              category="Support"
              link="/projects/empowerment-centers"
            />
          </div>

          <div className="text-center">
            <Link
              href="/projects"
              className="inline-block bg-white text-blue-600 border-2 border-blue-500 px-8 py-3 rounded-full font-semibold hover:bg-blue-500 hover:text-white transition-all"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Stories Section */}
      <section className="py-20 bg-linear-to-br from-blue-50 via-cyan-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Stories from the Field</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-4 mb-6">
              A Snapshot of the Impact
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Here are some inspiring stories from the field that show the impact our work is making in the lives of women across Bihar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <StoryCard
              title="A Journey to Empowerment: Sunita's Success"
              excerpt="From a hesitant homemaker to a confident entrepreneur, my journey with Nari Vikas Manch has transformed not just my life, but my entire family's future."
              image="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80"
              author="Sunita Devi"
              date="March 2025"
              link="/stories/sunita-success"
            />
            <StoryCard
              title="Breaking Barriers: Kavita's Education Journey"
              excerpt="Thanks to the scholarship program, I became the first girl in my village to complete college. Now I'm inspiring other girls to dream big."
              image="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80"
              author="Kavita Kumar"
              date="February 2025"
              link="/stories/kavita-education"
            />
            <StoryCard
              title="Health and Hope: Rekha's Recovery"
              excerpt="The mobile health unit came to our remote village and diagnosed my condition early. Today, I'm completely healthy and helping others access healthcare."
              image="https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=800&q=80"
              author="Rekha Singh"
              date="January 2025"
              link="/stories/rekha-recovery"
            />
          </div>

          <div className="text-center">
            <Link
              href="/stories"
              className="inline-block bg-white text-blue-600 border-2 border-blue-500 px-8 py-3 rounded-full font-semibold hover:bg-blue-500 hover:text-white transition-all"
            >
              Read More Stories
            </Link>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      {/* <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Support Us</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-4 mb-6">
              Donate to Make a Difference
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Your contribution can change lives. Support our campaigns and help us bring health, education, and empowerment to thousands of women across Bihar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <DonationCard
              title="Women's Health Initiative"
              description="Support our healthcare programs providing free medical services, health camps, and wellness programs for women in rural areas."
              raised={145000}
              goal={500000}
              link="/donate/health"
            />
            <DonationCard
              title="Skill Development for Women"
              description="Help us train 1000 women in marketable skills through our vocational training centers across Bihar."
              raised={89000}
              goal={300000}
              link="/donate/skills"
            />
            <DonationCard
              title="Education Support Fund"
              description="Provide scholarships, books, and educational resources to underprivileged girls pursuing their dreams."
              raised={67000}
              goal={200000}
              link="/donate/education"
            />
          </div>

          <div className="text-center bg-linear-to-r from-blue-500 to-cyan-600 text-white rounded-2xl p-12">
            <h3 className="text-3xl font-bold mb-4">Make a General Contribution</h3>
            <p className="text-lg mb-6 opacity-90">
              Your donation helps us continue our mission of empowering women and building healthier communities.
            </p>
            <Link
              href="/donate"
              className="inline-block bg-white text-blue-600 px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all transform hover:scale-105"
            >
              Donate Now
            </Link>
          </div>
        </div>
      </section> */}

      {/* Call to Action Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Our goal is to empower women and address health and social needs of communities in Bihar
          </h2>
          <p className="text-xl mb-8 text-gray-300 max-w-3xl mx-auto">
            Join us in our mission to create a more equitable and healthy society. Whether through volunteering, donating, or partnering with us, your support makes a real difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/volunteer"
              className="bg-linear-to-r from-blue-500 to-cyan-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-2xl transition-all transform hover:scale-105"
            >
              Become a Volunteer
            </Link>
            <Link
              href="/contact"
              className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold hover:shadow-2xl transition-all transform hover:scale-105"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
