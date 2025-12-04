import { getContactFormSettings } from '@/lib/cosmic';
import ContactForm from '@/components/ContactForm';
import { notFound } from 'next/navigation';

export const metadata = {
  title: 'Contact - Alex Thompson',
  description: 'Get in touch with Alex Thompson for design inquiries and collaborations.',
};

export const revalidate = 60;

export default async function ContactPage() {
  const settings = await getContactFormSettings();

  if (!settings) {
    notFound();
  }

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold mb-4">{settings.metadata.form_title}</h1>
        <p className="text-gray-600 text-lg">
          I'm always interested in hearing about new projects and opportunities.
        </p>
      </div>
      
      <ContactForm 
        successMessage={settings.metadata.success_message}
        emailRecipient={settings.metadata.email_recipient}
      />
    </div>
  );
}