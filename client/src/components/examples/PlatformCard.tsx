import PlatformCard from "../PlatformCard";
import { SiFacebook } from "react-icons/si";

export default function PlatformCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <PlatformCard
        icon={<SiFacebook className="text-[#1877F2]" />}
        name="Facebook Ads"
        description="Reach 2.9B users with precise targeting and drive conversions through the world's largest social network."
        path="/facebook-ads"
        color="#1877F2"
      />
    </div>
  );
}
