import { getProjects } from '@/lib/cosmic';
import ProjectGrid from '@/components/ProjectGrid';
import Hero from '@/components/Hero';

export const revalidate = 60;

export default async function HomePage() {
  const projects = await getProjects();

  return (
    <div>
      <Hero />
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-gray-600 text-lg">
            Explore my latest design work across branding, web, and UI/UX
          </p>
        </div>
        <ProjectGrid projects={projects} />
      </section>
    </div>
  );
}