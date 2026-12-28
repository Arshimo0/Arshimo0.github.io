import { Layout } from '@/components/layout';
import {
  AboutSection,
  EducationSection,
  ExperienceSection,
  HeroSection,
  ProjectsSection,
  SkillsSection,
} from '@/components/sections';

function App() {
  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <EducationSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
    </Layout>
  );
}

export default App;
