import { getAbout } from '@/lib/cosmic';
import ReactMarkdown from 'react-markdown';
import { notFound } from 'next/navigation';

export const metadata = {
  title: 'About - Alex Thompson',
  description: 'Learn more about Alex Thompson, a passionate designer with over 8 years of experience.',
};

export const revalidate = 60;

export default async function AboutPage() {
  const about = await getAbout();

  if (!about) {
    notFound();
  }

  const { bio, profile_photo, skills } = about.metadata;

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="mb-12">
        {profile_photo && (
          <div className="flex justify-center mb-8">
            <img
              src={`${profile_photo.imgix_url}?w=400&h=400&fit=crop&auto=format,compress`}
              alt="Alex Thompson"
              width="200"
              height="200"
              className="rounded-full shadow-lg"
            />
          </div>
        )}
        
        <article className="prose prose-lg max-w-none mb-12">
          <ReactMarkdown>{bio}</ReactMarkdown>
        </article>

        {skills && skills.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Skills & Expertise</h2>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-gray-100 text-gray-800 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}