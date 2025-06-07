import { CardDashboard } from "../card/cardDashboard";
import ProfileClickChart from "./profileClickChart";

export default function ProfileAnalyticUser() {
  return (
    <CardDashboard className="w-full h-4/5">
      <h1 className="font-bold text-xl">Profile Views</h1>
      <ProfileClickChart />
    </CardDashboard>
  );
}
