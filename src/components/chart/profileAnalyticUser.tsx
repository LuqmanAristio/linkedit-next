import { CardDashboard } from "../card/cardDashboard";
import ProfileClickChart from "./profileClickChart";

export default function ProfileAnalyticUser() {
  return (
    <CardDashboard
      title="Page views"
      description="Monthly views across all of your pages."
    >
      <ProfileClickChart />
    </CardDashboard>
  );
}
