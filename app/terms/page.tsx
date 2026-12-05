import { Policy } from "@/components/policy";

export const metadata = { title: "Terms of Use" };

export default function Terms() {
  return <Policy icon="book" title="Terms of Use" subtitle="Service terms and coaching guidelines" sections={[
    { heading: "Use of Service", text: "TTCoach provides video breakdown, drill scheduling, and coach-to-player feedback tools for table tennis training. Coaches are responsible for obtaining appropriate consent before reviewing or sharing player match footage." },
    { heading: "Account Security", text: "You are responsible for maintaining the confidentiality of your sign-in credentials and linked squad invitations." },
    { heading: "Termination", text: "You may stop using TTCoach and permanently delete your account at any time via Profile settings." },
  ]}/>;
}
