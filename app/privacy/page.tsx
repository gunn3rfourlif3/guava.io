import PolicyPage from "@/components/PolicyPage";
import { policy, contact } from "@/lib/policies";

export const metadata = { title: "Privacy notice", description: "What personal information Guavaa.io collects when you order, why, and your rights." };

export default function Privacy() {
  return (
    <PolicyPage eyebrow="Legal" title="Privacy notice" updated={policy.lastUpdated}>
      <section>
        <h2>Who we are</h2>
        <p>Guavaa.io is the responsible party for the personal information described here.{contact.email ? <> You can reach us at <a href={`mailto:${contact.email}`}>{contact.email}</a>.</> : " Contact details are on our contact page."}</p>
      </section>
      <section>
        <h2>What we collect</h2>
        <ul>
          <li>Your name, email address and mobile number.</li>
          <li>Your delivery address.</li>
          <li>What you ordered and what you paid.</li>
        </ul>
        <p>We do not see or store your card details. Payment is handled by PayFast.</p>
      </section>
      <section>
        <h2>Why we use it</h2>
        <ul>
          <li>To process payment, deliver your order and send you order updates.</li>
          <li>To handle returns, warranty claims and support requests.</li>
          <li>To keep the records the law requires us to keep.</li>
        </ul>
      </section>
      <section>
        <h2>Who we share it with</h2>
        <p>Only with those who need it to complete your order: PayFast for payment and the courier for delivery. We do not sell your information.</p>
      </section>
      <section>
        <h2>Your rights</h2>
        <p>Under the Protection of Personal Information Act (POPIA) you can ask us what we hold about you, ask us to correct it, and ask us to delete it where we no longer need it. Contact us to do so. If you are unhappy with how we handle your information, you can complain to the Information Regulator.</p>
      </section>
    </PolicyPage>
  );
}
