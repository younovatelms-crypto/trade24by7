import { FiCpu, FiCreditCard, FiActivity, FiShield, FiCloud } from "react-icons/fi";

const map = {
  cpu: FiCpu,
  wallet: FiCreditCard,
  activity: FiActivity,
  shield: FiShield,
  cloud: FiCloud,
};

export default function Icon({ name, className = "" }) {
  const Cmp = map[name] || FiCpu;
  return <Cmp className={className} />;
}
