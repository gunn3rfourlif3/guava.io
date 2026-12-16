import PolicyPage from "@/components/PolicyPage";
import { contact } from "@/lib/policies";

export const metadata = { title: "Contact", description: "Get in touch with Guavaa.io about an order, a return or a product." };

export default function Contact() {
  const any = contact.email || contact.phone || contact.whatsapp;
  return (
    <PolicyPage eyebrow="Support" title="Contact">
      {any ? (
        <section>
          <h2>Get in touch</h2>
          <ul>
            {contact.email && <li>Email: <a href={`mailto:${contact.email}`}>{contact.email}</a></li>}
            {contact.phone && <li>Phone: <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></li>}
            {contact.whatsapp && <li>WhatsApp: <a href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`}>Message us</a></li>}
            {contact.hours && <li>Hours: {contact.hours}</li>}
          </ul>
          <p>Please include your order reference if you are writing about an order.</p>
        </section>
      ) : (
        <section>
          <h2>Contact details coming soon</h2>
          <p>We are setting up our support channels. Please check back shortly.</p>
        </section>
      )}
    </PolicyPage>
  );
}
