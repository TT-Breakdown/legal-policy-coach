import { CopyEmail } from "@/components/copy-email";
import { Icon } from "@/components/icon";
import { email } from "@/components/resources";

export const metadata = { title: "Support" };
const address = <a className="inline-link" href={`mailto:${email}`}>{email}</a>;

export default function Support() {
  return (
    <div className="detail-grid">
      <header className="detail-intro enter">
        <span className="eyebrow"><i aria-hidden="true"/>Help center</span>
        <h1>TTCoach Support</h1>
        <p>Help with your account, match videos, drills, and squad connections.</p>
      </header>
      <div className="detail-sections">
        <section className="detail-card enter">
          <h2>Contact Support</h2>
          <p>For technical support, account assistance, or privacy inquiries, email our support team at {address}.</p>
          <div className="actions flex flex-wrap">
            <a className="button primary" href={`mailto:${email}`}><Icon name="mail"/>Email Support</a>
            <CopyEmail/>
          </div>
        </section>
        <section className="detail-card enter">
          <h2>Account &amp; Data Deletion</h2>
          <ol>
            <li>Open TTCoach and go to the <strong>Profile</strong> tab.</li>
            <li>Select <strong>Delete Account</strong> and confirm to permanently remove your account and associated records.</li>
            <li>If you cannot sign in to the app, email {address} from your registered email address and we will assist you.</li>
          </ol>
        </section>
      </div>
    </div>
  );
}
