
import { ContactForm } from '@/components/ContactForm';
import { Section } from '@/app/page';

export const ContactSection = () => (
  <Section id="contact" title="Get In Touch" className="bg-secondary/50 dark:bg-card">
    <div className="max-w-3xl mx-auto">
      <p className="text-center text-muted-foreground mb-8">
        Have a project, a job opportunity, or just want to say hi? Fill out the form below and the message will be sent directly to my inbox!
      </p>
      <ContactForm />
    </div>
  </Section>
);
