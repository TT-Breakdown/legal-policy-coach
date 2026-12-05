import { Policy } from "@/components/policy";

export const metadata = { title: "Privacy Policy" };

export default function Privacy() {
  return <Policy icon="shield" title="Privacy Policy" subtitle="How your data & videos are protected" sections={[
    { heading: "Data We Collect", text: "TTCoach collects your account name, email address, coaching squad relationships, training drill assignments, coaching notes, and uploaded table tennis match videos solely to provide coaching and performance analysis." },
    { heading: "How Your Data Is Used", text: "Match telemetry, notes, and scheduled drills are shared only between linked coaches and players. TTCoach does not sell user data or use third-party ad tracking." },
    { heading: "Account & Data Deletion", text: "You can permanently delete your account and associated profile data at any time from Profile → Delete Account." },
  ]}/>;
}
