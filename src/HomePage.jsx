import { siteContent } from './data/siteContent';
import { SiteHeader } from './sections/SiteHeader';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ClassesSection } from './sections/ClassesSection';
import { PricingSection } from './sections/PricingSection';
import { ScheduleSection } from './sections/ScheduleSection';
import { InstructorsSection } from './sections/InstructorsSection';
import { Footer } from './sections/Footer';

export function HomePage() {
  return (
    <div className="min-h-screen bg-[#fbfaf7] text-ink selection:bg-[#f4d160] selection:text-ink">
      <SiteHeader navItems={siteContent.navItems} />
      
      <main>
        <HeroSection hero={siteContent.hero} />
        
        <AboutSection benefits={siteContent.benefits} />
        
        <ClassesSection data={siteContent.onTheGo} />
        
        <PricingSection 
          data={{
            eyebrow: 'Our Programs',
            title: 'Challenge Yourself',
            description: 'Push your boundaries and find new depth in your practice with our intensive series.'
          }} 
        />
        
        <ScheduleSection courses={siteContent.courses} />
        
        <InstructorsSection />
      </main>

      <Footer data={siteContent.footer} />
    </div>
  );
}