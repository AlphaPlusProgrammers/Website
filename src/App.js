import React, { useState } from 'react';
import { Menu, X, Calendar, Users, Award, Heart, Mail, Phone, MapPin, Github, Instagram, Youtube, Zap, Cpu, Wrench, Target, TrendingUp, ChevronRight, ExternalLink, Download, Star, Home, Info, Bot, Handshake, DollarSign, MessageSquare } from 'lucide-react';

export default function Team2130Website() {
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const pages = {
    home: <HomePage setCurrentPage={setCurrentPage} />,
    about: <AboutPage />,
    robots: <RobotsPage />,
    outreach: <OutreachPage />,
    sponsors: <SponsorsPage />,
    contact: <ContactPage />
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      {/* Navigation */}
      <nav style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        borderBottom: '1px solid rgba(102, 126, 234, 0.2)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '70px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '20px',
              }}>
                <img src="logo.png"  width="50" height="50"></img>
              </div>
              <div>
                <div style={{ fontWeight: 'bold', fontSize: '18px', color: '#2d3748' }}>Team 2130</div>
                <div style={{ fontSize: '12px', color: '#718096' }}>Alpha Plus Robotics</div>
              </div>
            </div>
            
            <div style={{ display: window.innerWidth > 768 ? 'flex' : 'none', gap: '5px', background: '#f7fafc', padding: '5px', borderRadius: '12px' }}>
              {[
                { id: 'home', label: 'Home', icon: <Home size={16} /> },
                { id: 'about', label: 'About', icon: <Info size={16} /> },
                { id: 'robots', label: 'Robots', icon: <Bot size={16} /> },
                { id: 'outreach', label: 'Outreach', icon: <Heart size={16} /> },
                { id: 'sponsors', label: 'Sponsors', icon: <Star size={16} /> },
                { id: 'contact', label: 'Contact', icon: <MessageSquare size={16} /> }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 20px',
                    borderRadius: '8px',
                    border: 'none',
                    background: currentPage === item.id ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
                    color: currentPage === item.id ? 'white' : '#4a5568',
                    fontWeight: currentPage === item.id ? 'bold' : 'normal',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    fontSize: '14px'
                  }}
                  onMouseEnter={(e) => {
                    if (currentPage !== item.id) {
                      e.target.style.background = '#edf2f7';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (currentPage !== item.id) {
                      e.target.style.background = 'transparent';
                    }
                  }}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>

            <button
              style={{ display: window.innerWidth <= 768 ? 'block' : 'none', background: 'none', border: 'none', cursor: 'pointer' }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={28} color="#2d3748" /> : <Menu size={28} color="#2d3748" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div style={{ background: 'white', borderTop: '1px solid #e2e8f0', padding: '20px' }}>
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About' },
              { id: 'robots', label: 'Robots' },
              { id: 'outreach', label: 'Outreach' },
              { id: 'sponsors', label: 'Sponsors' },
              { id: 'contact', label: 'Contact' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  setMobileMenuOpen(false);
                }}
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '15px',
                  marginBottom: '10px',
                  borderRadius: '8px',
                  border: 'none',
                  background: currentPage === item.id ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#f7fafc',
                  color: currentPage === item.id ? 'white' : '#2d3748',
                  fontWeight: currentPage === item.id ? 'bold' : 'normal',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontSize: '16px'
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Page Content */}
      {pages[currentPage]}

      {/* Footer */}
      <footer style={{ background: '#1a202c', color: 'white', padding: '40px 20px', textAlign: 'center' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', marginBottom: '20px' }}>
            <div style={{
              width: '50px',
              height: '50px',
              background: 'linear-gradient(135deg,rgb(255, 255, 255) 0%,rgb(255, 255, 255) 100%)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '20px'
            }}>
             <img src="logo.png"  width="40" height="40"></img>
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: 'bold' }}>FRC Team 2130</div>
              <div style={{ fontSize: '14px', color: '#a0aec0' }}>Alpha Plus Robotics</div>
            </div>
          </div>
          <p style={{ color: '#a0aec0', marginBottom: '10px' }}>Bonners Ferry High School • Bonners Ferry, Idaho</p>
          <p style={{ color: '#718096', fontSize: '14px' }}>© 2024 Team 2130. Inspiring STEM Excellence Since 2007.</p>
        </div>
      </footer>
    </div>
  );
}

// HOME PAGE
function HomePage({ setCurrentPage }) {
  return (
    <div>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '100px 20px',
        textAlign: 'center',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '20%',
          left: '10%',
          width: '300px',
          height: '300px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          animation: 'float 6s ease-in-out infinite'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '20%',
          right: '10%',
          width: '400px',
          height: '400px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '50%',
          filter: 'blur(80px)',
          animation: 'float 8s ease-in-out infinite'
        }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'inline-block',
            padding: '10px 20px',
            background: 'rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(10px)',
            borderRadius: '30px',
            marginBottom: '30px',
            fontSize: '14px',
            fontWeight: 'bold'
          }}>
            EST. 2007 • BONNERS FERRY, IDAHO
          </div>

          <h1 style={{ fontSize: '72px', fontWeight: '900', marginBottom: '20px', lineHeight: '1.1' }}>
            FRC TEAM 2130
          </h1>
          <h2 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '30px' }}>
            ALPHA<span style={{ color: '#fbbf24' }}>+</span>
          </h2>
          <p style={{ fontSize: '24px', marginBottom: '40px', opacity: 0.95, maxWidth: '800px', margin: '0 auto 40px' }}>
          Badger Robotics
          Bonners Ferry High School
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center', marginBottom: '60px' }}>
            <button
              onClick={() => setCurrentPage('about')}
              style={{
                padding: '15px 35px',
                background: 'white',
                color: '#667eea',
                border: 'none',
                borderRadius: '12px',
                fontWeight: 'bold',
                fontSize: '18px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
                transition: 'transform 0.3s ease'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'translateY(-3px)'}
              onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
            >
              Learn More <ChevronRight size={20} />
            </button>
            <button
              onClick={() => setCurrentPage('sponsors')}
              style={{
                padding: '15px 35px',
                background: 'rgba(255, 255, 255, 0.2)',
                color: 'white',
                border: '2px solid white',
                borderRadius: '12px',
                fontWeight: 'bold',
                fontSize: '18px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'white';
                e.target.style.color = '#667eea';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                e.target.style.color = 'white';
              }}
            >
              <Star size={20} /> Become a Sponsor
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '20px', maxWidth: '900px', margin: '0 auto' }}>
            
            <StatCard number="2007" label="Founded" />
            <StatCard number="18+" label="Years" />
          </div>
        </div>
      </section>

      {/* Quick Info Section */}
      <section style={{ padding: '80px 20px', background: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '42px', fontWeight: 'bold', textAlign: 'center', marginBottom: '60px', color: '#2d3748' }}>
            What We Do
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
            <InfoCard
              icon={<Wrench size={40} color="#667eea" />}
              title="Design & Build"
              description="We design and fabricate competition robots using CAD, machining, and advanced manufacturing techniques."
            />
            <InfoCard
              icon={<Cpu size={40} color="#764ba2" />}
              title="Program & Control"
              description="Our programming team develops autonomous routines, driver controls, and vision systems for optimal performance."
            />
            <InfoCard
              icon={<Heart size={40} color="#f56565" />}
              title="Community Outreach"
              description="We inspire the next generation through STEM education programs and community partnerships across Northern Idaho."
            />
          </div>
        </div>
      </section>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
}

// ABOUT PAGE
function AboutPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#f7fafc', padding: '60px 20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '20px', color: '#2d3748', textAlign: 'center' }}>
          About Team 2130
        </h1>
        <p style={{ fontSize: '20px', color: '#718096', textAlign: 'center', marginBottom: '60px' }}>
          Our Story, Mission, and Values
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '30px', marginBottom: '60px' }}>
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '40px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
            border: '3px solid transparent',
            backgroundClip: 'padding-box',
            position: 'relative'
          }}>
            <div style={{
              width: '60px',
              height: '60px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px'
            }}>
              <Target size={30} color="white" />
            </div>
            <h3 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '20px', color: '#2d3748' }}>Our History</h3>
            <p style={{ color: '#4a5568', lineHeight: '1.8', marginBottom: '15px' }}>
              FIRST Team 2130 was started in 2007 by Edward Katz, a now retired chemistry and physics teacher 
              at Bonners Ferry High School. Bonners Ferry is a small town in rural Northern Idaho with a 
              population of 2,515.
            </p>
            <p style={{ color: '#4a5568', lineHeight: '1.8' }}>
              Our town was founded on agriculture and logging businesses, so our technologically-based team 
              adds variety to our small town. We've been privileged to receive sponsorship from companies 
              like Boeing and Autodesk.
            </p>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '20px',
            padding: '40px',
            boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)',
            color: 'white'
          }}>
            <div style={{
              width: '60px',
              height: '60px',
              background: 'rgba(255, 255, 255, 0.2)',
              borderRadius: '15px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px'
            }}>
              <Zap size={30} color="white" />
            </div>
            <h3 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' }}>Our Mission</h3>
            <div style={{
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(10px)',
              borderRadius: '15px',
              padding: '25px',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
              <p style={{ fontSize: '18px', lineHeight: '1.8', fontStyle: 'italic' }}>
                ""
              </p>
            </div>
          </div>
        </div>

        <h2 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '40px', color: '#2d3748', textAlign: 'center' }}>
          Our Subteams
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '25px' }}>
          <SubteamCard icon={<Wrench size={32} color="white" />} title="Mechanical" color="linear-gradient(135deg, #667eea 0%, #764ba2 100%)" />
          <SubteamCard icon={<Cpu size={32} color="white" />} title="Programming" color="linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)" />
          <SubteamCard icon={<Zap size={32} color="white" />} title="Electrical" color="linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)" />
          <SubteamCard icon={<Heart size={32} color="white" />} title="Outreach" color="linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)" />
          <SubteamCard icon={<Instagram size={32} color="white" />} title="Media" color="linear-gradient(135deg, #10b981 0%, #06b6d4 100%)" />
          <SubteamCard icon={<TrendingUp size={32} color="white" />} title="Business" color="linear-gradient(135deg, #6366f1 0%, #a855f7 100%)" />
        </div>
      </div>
    </div>
  );
}

// ROBOTS PAGE
function RobotsPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'white', padding: '60px 20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '20px', color: '#2d3748', textAlign: 'center' }}>
          Competition Robots
        </h1>
        <p style={{ fontSize: '20px', color: '#718096', textAlign: 'center', marginBottom: '60px' }}>
          Innovation Through Engineering Excellence
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '40px', marginBottom: '60px' }}>
          <RobotCard
            year="2024"
            name="Ringo"
            description="Our latest competition robot featuring advanced autonomous capabilities, precision mechanisms, and cutting-edge control systems."
            achievements={['']}
          />
          <RobotCard
            year="2023"
            name="Robot"
            description="Competition robot showcasing our team's technical growth with improved design methodology and strategic gameplay."
            achievements={['']}
          />
        </div>

        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '20px',
          padding: '50px',
          textAlign: 'center',
          color: 'white'
        }}>
          <h3 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '30px' }}>Technical Resources</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            <ResourceButton icon={<Github size={24} />} text="Source Code" href="https://github.com/2130-Programmers" />
            <ResourceButton icon={<Cpu size={24} />} text="CAD Models"  href=""/>
            <ResourceButton icon={<Youtube size={24} />} text="Match Videos" href="https://www.thebluealliance.com/team/2130"/>
            <ResourceButton icon={<Award size={24} />} text="Results Archive" href="https://www.thebluealliance.com/team/2130" />
          </div>
        </div>
      </div>
    </div>
  );
}

// OUTREACH PAGE
function OutreachPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#f7fafc', padding: '60px 20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '20px', color: '#2d3748', textAlign: 'center' }}>
          Outreach & Impact
        </h1>
        <p style={{ fontSize: '20px', color: '#718096', textAlign: 'center', marginBottom: '60px' }}>
          Making a Difference in Our Community
        </p>

        {/* <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', marginBottom: '60px' }}>
          <ImpactCard icon={<Users size={40} />} number="500+" label="Students Reached" color="linear-gradient(135deg, #667eea 0%, #764ba2 100%)" />
          <ImpactCard icon={<Calendar size={40} />} number="1000+" label="Volunteer Hours" color="linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)" />
          <ImpactCard icon={<Heart size={40} />} number="15+" label="Community Events" color="linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)" />
        </div> */}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          <OutreachCard
            title="Summer Robotics Camp"
            description="During camp kis learn STEM skills while, building and programing a robot. The camp started in 2016 and has since educated many students."
          />
          <OutreachCard
            title="Fair Presentations"
            description="Collaborating with our local fair to demonstrate what we can do."
          />

        </div>
      </div>
    </div>
  );
}

// SPONSORS PAGE
function SponsorsPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'white', padding: '60px 20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '20px', color: '#2d3748', textAlign: 'center' }}>
          Our Sponsors
        </h1>
        <p style={{ fontSize: '20px', color: '#718096', textAlign: 'center', marginBottom: '60px' }}>
          Thank You to Our Generous Supporters
        </p>

        <div style={{ marginBottom: '60px' }}>
          <h3 style={{ fontSize: '32px', fontWeight: 'bold', textAlign: 'center', marginBottom: '30px', color: '#2d3748' }}>
            Title Sponsors
          </h3>
          
        
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '25px' }}>
            <SponsorTierCard tier="" companies={['Local Business Partners']} color="linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)" />
            <SponsorTierCard tier="" companies={['Community Supporters']} color="linear-gradient(135deg, #e2e8f0 0%, #cbd5e0 100%)" />
            <SponsorTierCard tier="" companies={['Individual Donors']} color="linear-gradient(135deg, #f97316 0%, #ea580c 100%)" />
          </div>
        </div>

        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '20px',
          padding: '60px 40px',
          textAlign: 'center',
          color: 'white'
        }}>
          <h3 style={{ fontSize: '40px', fontWeight: 'bold', marginBottom: '20px' }}>Become a Sponsor</h3>
          <p style={{ fontSize: '20px', marginBottom: '40px', opacity: 0.95 }}>
            Help us inspire the next generation of STEM leaders. Your support creates lasting impact.
          </p>
          <button style={{
            padding: '18px 40px',
            background: 'white',
            color: '#667eea',
            border: 'none',
            borderRadius: '12px',
            fontWeight: 'bold',
            fontSize: '18px',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
            transition: 'transform 0.3s ease'
          }}
          onMouseEnter={(e) => e.target.style.transform = 'translateY(-3px)'}
          onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
          >
            <Download size={20} /> Download Sponsorship Packet
          </button>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
            <BenefitBox text="Logo on Robot & Materials" />
            <BenefitBox text="Recognition at Events" />
            <BenefitBox text="Tax Deductible Donation" />
          </div>
        </div>
      </div>
    </div>
  );
}

// CONTACT PAGE
function ContactPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#f7fafc', padding: '60px 20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '20px', color: '#2d3748', textAlign: 'center' }}>
          Get In Touch
        </h1>
        <p style={{ fontSize: '20px', color: '#718096', textAlign: 'center', marginBottom: '60px' }}>
          We'd Love to Hear From You
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px' }}>
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '40px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'
          }}>
            <h3 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '30px', color: '#2d3748' }}>
              Contact Information
            </h3>

            <div style={{ marginBottom: '25px' }}>
              <ContactItem
                icon={<Mail size={24} color="#667eea" />}
                label="Email"
                value="2130alphaplus@gmail.com"
              />
            </div>
            <div style={{ marginBottom: '25px' }}>
              <ContactItem
                icon={<Phone size={24} color="#764ba2" />}
                label="Phone"
                value="(208) 267-3149"
              />
            </div>
            <div style={{ marginBottom: '25px' }}>
              <ContactItem
                icon={<MapPin size={24} color="#f59e0b" />}
                label="Address"
                value="Bonners Ferry High School, 6485 Tamarack Lane, Bonners Ferry, ID 83805"
              />
            </div>

            <div style={{ marginTop: '40px', paddingTop: '30px', borderTop: '2px solid #e2e8f0' }}>
              <h4 style={{ fontWeight: 'bold', fontSize: '18px', marginBottom: '20px', color: '#2d3748' }}>
                Follow Our Journey
              </h4>
              <div style={{ display: 'flex', gap: '15px' }}>
                <SocialBtn icon={<Instagram size={24} />} color="linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" />
                <SocialBtn icon={<Youtube size={24} />} color="linear-gradient(135deg, #ff0844 0%, #ffb199 100%)" />
                <SocialBtn icon={<Github size={24} />} color="linear-gradient(135deg, #4b6cb7 0%, #182848 100%)" />
              </div>
            </div>
          </div>

          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '40px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'
          }}>
            <h3 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '30px', color: '#2d3748' }}>
              Send a Message
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <input
                type="text"
                placeholder="Your Name"
                style={{
                  padding: '15px 20px',
                  border: '2px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '16px',
                  outline: 'none',
                  transition: 'border-color 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
              />
              <input
                type="email"
                placeholder="Your Email"
                style={{
                  padding: '15px 20px',
                  border: '2px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '16px',
                  outline: 'none',
                  transition: 'border-color 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
              />
              <textarea
                placeholder="Your Message"
                rows="6"
                style={{
                  padding: '15px 20px',
                  border: '2px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '16px',
                  outline: 'none',
                  resize: 'vertical',
                  fontFamily: 'inherit',
                  transition: 'border-color 0.3s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
              />
              <button
                onClick={() => alert('Thank you for your message! We will get back to you soon.')}
                style={{
                  padding: '18px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  fontWeight: 'bold',
                  fontSize: '18px',
                  cursor: 'pointer',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)';
                }}
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// COMPONENT HELPERS
function StatCard({ number, label }) {
  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.15)',
      backdropFilter: 'blur(10px)',
      borderRadius: '15px',
      padding: '30px 20px',
      textAlign: 'center',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      transition: 'transform 0.3s ease'
    }}
    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '10px' }}>{number}</div>
      <div style={{ fontSize: '14px', opacity: 0.9 }}>{label}</div>
    </div>
  );
}

function InfoCard({ icon, title, description }) {
  return (
    <div style={{
      background: 'white',
      borderRadius: '20px',
      padding: '40px',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-10px)';
      e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
    }}
    >
      <div style={{ marginBottom: '20px' }}>{icon}</div>
      <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '15px', color: '#2d3748' }}>{title}</h3>
      <p style={{ color: '#718096', lineHeight: '1.7' }}>{description}</p>
    </div>
  );
}

function SubteamCard({ icon, title, color }) {
  return (
    <div style={{
      background: color,
      borderRadius: '15px',
      padding: '30px',
      textAlign: 'center',
      color: 'white',
      transition: 'transform 0.3s ease',
      cursor: 'pointer',
      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
    }}
    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
    >
      <div style={{ marginBottom: '15px' }}>{icon}</div>
      <h4 style={{ fontSize: '20px', fontWeight: 'bold' }}>{title}</h4>
    </div>
  );
}

function RobotCard({ year, name, description, achievements }) {
  return (
    <div style={{
      background: 'white',
      borderRadius: '20px',
      padding: '40px',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
      border: '3px solid #e2e8f0',
      transition: 'border-color 0.3s ease, transform 0.3s ease'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.borderColor = '#667eea';
      e.currentTarget.style.transform = 'translateY(-5px)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.borderColor = '#e2e8f0';
      e.currentTarget.style.transform = 'translateY(0)';
    }}
    >
      <div style={{
        display: 'inline-block',
        padding: '10px 20px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '10px',
        color: 'white',
        fontWeight: 'bold',
        marginBottom: '20px'
      }}>
        {year} Season
      </div>
      <h3 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '15px', color: '#2d3748' }}>{name}</h3>
      <p style={{ color: '#718096', marginBottom: '25px', lineHeight: '1.7' }}>{description}</p>
      <div>
        <p style={{ fontWeight: 'bold', fontSize: '14px', color: '#4a5568', marginBottom: '15px' }}></p>
        {achievements.map((achievement, idx) => (
          <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <Award size={18} color="#fbbf24" />
            <span style={{ color: '#4a5568' }}>{achievement}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
function ResourceButton({ icon, text, href }) {
  const Component = href ? "a" : "button";

  return (
    <Component
      href={href}
      target={href ? "_blank" : undefined}
      rel={href ? "noopener noreferrer" : undefined}
      style={{
        background: "rgba(255, 255, 255, 0.2)",
        backdropFilter: "blur(10px)",
        border: "2px solid rgba(255, 255, 255, 0.3)",
        borderRadius: "12px",
        padding: "20px",
        color: "white",
        fontWeight: "bold",
        fontSize: "16px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px",
        transition: "all 0.3s ease",
        textDecoration: "none" // so <a> doesn't get underlined
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "white";
        e.currentTarget.style.color = "#667eea";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "rgba(255, 255, 255, 0.2)";
        e.currentTarget.style.color = "white";
      }}
    >
      {icon}
      {text}
    </Component>
  );
}


function ImpactCard({ icon, number, label, color }) {
  return (
    <div style={{
      background: color,
      borderRadius: '20px',
      padding: '40px',
      textAlign: 'center',
      color: 'white',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
      transition: 'transform 0.3s ease'
    }}
    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
    >
      <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'center' }}>{icon}</div>
      <div style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '10px' }}>{number}</div>
      <div style={{ fontSize: '18px', opacity: 0.95 }}>{label}</div>
    </div>
  );
}

function OutreachCard({ title, description }) {
  return (
    <div style={{
      background: 'white',
      borderRadius: '20px',
      padding: '30px',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-5px)';
      e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.15)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
    }}
    >
      <h4 style={{ fontSize: '22px', fontWeight: 'bold', marginBottom: '15px', color: '#2d3748' }}>{title}</h4>
      <p style={{ color: '#718096', lineHeight: '1.7' }}>{description}</p>
    </div>
  );
}

function SponsorTierCard({ tier, companies, color }) {
  return (
    <div style={{
      background: color,
      borderRadius: '20px',
      padding: '30px',
      textAlign: 'center',
      color: 'white',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
      transition: 'transform 0.3s ease'
    }}
    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
    >
      <h4 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' }}>{tier}</h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {companies.map((company, idx) => (
          <div key={idx} style={{
            background: 'rgba(255, 255, 255, 0.9)',
            borderRadius: '10px',
            padding: '15px',
            color: '#2d3748',
            fontWeight: 'bold'
          }}>
            {company}
          </div>
        ))}
      </div>
    </div>
  );
}

function BenefitBox({ text }) {
  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.2)',
      backdropFilter: 'blur(10px)',
      borderRadius: '12px',
      padding: '20px',
      border: '1px solid rgba(255, 255, 255, 0.3)',
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    }}>
      <Star size={20} />
      <span style={{ fontWeight: '500' }}>{text}</span>
    </div>
  );
}

function ContactItem({ icon, label, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '15px' }}>
      <div style={{
        minWidth: '50px',
        height: '50px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {icon}
      </div>
      <div>
        <p style={{ fontWeight: 'bold', fontSize: '14px', color: '#718096', marginBottom: '5px' }}>{label}</p>
        <p style={{ color: '#2d3748', fontSize: '16px' }}>{value}</p>
      </div>
    </div>
  );
}

function SocialBtn({ icon, color }) {
  return (
    <button style={{
      width: '50px',
      height: '50px',
      background: color,
      border: 'none',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      color: 'white',
      transition: 'transform 0.3s ease',
      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
    }}
    onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
    >
      {icon}
    </button>
  );
}