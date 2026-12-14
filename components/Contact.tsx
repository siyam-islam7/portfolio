import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import ContactForm from "./ContactForm";

const phone = "01352801214";
const whatsappLink = "https://wa.me/8801352801214"; // Bangladesh code 880, without the leading 0
const email = "rxsiyam82408@gmail.com";

const quickLinks = [
  { label: "WhatsApp", value: phone, href: whatsappLink, external: true },
  { label: "Phone", value: phone, href: `tel:+88${phone}`, external: false },
  { label: "Email", value: email, href: `mailto:${email}`, external: false },
];

export default function Contact() {
  return (
    <section id="contact" className="py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle>Let&apos;s work together</SectionTitle>

        <div className="grid gap-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <p className="mb-8 text-lg text-mist/80">
              Have a project in mind? Send me a message with the form, or reach me directly. WhatsApp is the fastest.
            </p>
            <div className="space-y-4">
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="group flex items-center justify-between rounded-2xl border border-leaf/20 px-6 py-4 transition-colors hover:border-leaf hover:bg-forest"
                >
                  <span>
                    <span className="block text-sm text-mist/50">{link.label}</span>
                    <span className="font-semibold">{link.value}</span>
                  </span>
                  <span className="text-leaf transition-transform group-hover:translate-x-1">→</span>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-3">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}