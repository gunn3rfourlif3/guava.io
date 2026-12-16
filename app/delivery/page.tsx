import PolicyPage from "@/components/PolicyPage";
import { policy } from "@/lib/policies";
import { SHIPPING_FLAT } from "@/lib/pricing";
import { formatPrice } from "@/lib/products";

export const metadata = { title: "Delivery", description: "Delivery costs, dispatch and delivery times for Guavaa.io orders." };

export default function Delivery() {
  return (
    <PolicyPage eyebrow="Support" title="Delivery" updated={policy.lastUpdated}>
      <section>
        <h2>Where we deliver</h2>
        <p>We currently deliver within {policy.deliveryArea}. Orders are sent by courier to the address you give at checkout.</p>
      </section>
      <section>
        <h2>What it costs</h2>
        <p>Delivery is a flat {formatPrice(SHIPPING_FLAT)} per order. The full price, including delivery, is shown in your cart before you pay.</p>
      </section>
      <section>
        <h2>How long it takes</h2>
        <ul>
          <li>We dispatch in {policy.handlingTime} once payment is confirmed.</li>
          <li>Delivery usually takes {policy.deliveryTime}.</li>
          <li>Items that are sourced to order may take longer. We&rsquo;ll tell you before you pay.</li>
        </ul>
      </section>
      <section>
        <h2>When it arrives</h2>
        <p>Check the parcel before you sign. If it is damaged, or something is missing, tell the courier and contact us the same day. Keep the packaging until you are sure everything works. You will need it for any return.</p>
      </section>
      <section>
        <h2>Payment</h2>
        <p>Payments are processed by PayFast. We never see or store your card details.</p>
      </section>
    </PolicyPage>
  );
}
