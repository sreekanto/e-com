import { createPortal } from "react-dom";
interface PortalType {
  children: React.ReactNode;
}
export default function Portal({ children }: PortalType) {
  const rootPortal = document.getElementById("root-portal");
  if (!rootPortal) return null;
  return createPortal(children, rootPortal);
}
