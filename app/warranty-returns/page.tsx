import Link from "next/link";
import PolicyPage from "@/components/PolicyPage";
import { policy } from "@/lib/policies";

export const metadata = { title: "Warranty & returns", description: "Your cooling-off period, six-month quality warranty and how to return an item to Guavaa.io." };

export default function WarrantyReturns() {
  return (
    <PolicyPage eyebrow="Support" title="Warranty & returns" updated={policy.lastUpdated}>
      <section>
        <h2>Changed your mind? {policy.coolingOffDays} days.</h2>
        <p>
          You can cancel an online order within {policy.coolingOffDays} days of receiving the goods, without giving a reason, and we will refund you within {policy.refundWithinDays} days. This is your right under section 44 of the Electronic Communications and Transactions Act.
        </p>
        <ul>
          <li>Return the item in its original condition, with its packaging and accessories.</li>
          <li>The cost of sending it back is yours.</li>
          <li>Goods made to your own specification are not covered by this right.</li>
        </ul>
      </section>
      <section>
        <h2>Faulty? {policy.warrantyMonths} months, your choice of remedy.</h2>
        <p>
          Every product we sell carries an implied warranty of quality under section 56 of the Consumer Protection Act. If an item turns out to be defective or unsafe within {policy.warrantyMonths} months of delivery, you can return it to us and choose a repair, a replacement or a refund. Returning a faulty item is at our risk and expense.
        </p>
        <p>The warranty does not cover damage you cause, or changes or tampering after the item leaves our hands.</p>
      </section>
      <section>
        <h2>Manufacturer warranties</h2>
        <p>Some brands also offer their own warranty. Where we have confirmed one, it is stated on the product page. It adds to your rights above and never replaces them.</p>
      </section>
      <section>
        <h2>How to make a return</h2>
        <ul>
          <li>Contact us through the <Link href="/contact">contact page</Link> with your order reference, which is shown on your confirmation page and receipt.</li>
          <li>Tell us whether it is a change of mind or a fault, and send photos or a short description of any fault.</li>
          <li>We will confirm the return address and what happens next.</li>
        </ul>
      </section>
    </PolicyPage>
  );
}
