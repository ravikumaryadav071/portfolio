/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { ContentCreationSection } from './components/ContentCreationSection';
import { Header } from './components/Header';
import { IntroHero, ProjectsAndSkillsSection } from './components/HeroAndHighlights';
import { MediaModal } from './components/MediaModal';
import { ProjectModal } from './components/ProjectModal';
import { ResumeDetails } from './components/ResumeDetails';
import {
  CREATION_ITEMS,
  type CreationItem,
  type ProjectItem,
} from './data/portfolioData';

export default function App() {
  const [selectedCreation, setSelectedCreation] = useState<CreationItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const selectedIndex = useMemo(() => {
    if (!selectedCreation) return -1;
    return CREATION_ITEMS.findIndex((i) => i.id === selectedCreation.id);
  }, [selectedCreation]);

  const handlePrev = () => {
    if (selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + CREATION_ITEMS.length) % CREATION_ITEMS.length;
    setSelectedCreation(CREATION_ITEMS[prevIdx]);
  };

  const handleNext = () => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % CREATION_ITEMS.length;
    setSelectedCreation(CREATION_ITEMS[nextIdx]);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111827]">
      <Header />
      <main>
        <IntroHero onSelectProject={setSelectedProject} />
        <ContentCreationSection onSelectCreation={setSelectedCreation} />
        <ProjectsAndSkillsSection onSelectProject={setSelectedProject} />
        <ResumeDetails />
      </main>

      <MediaModal
        item={selectedCreation}
        onClose={() => setSelectedCreation(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        currentIndex={selectedIndex}
        totalCount={CREATION_ITEMS.length}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
