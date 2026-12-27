import Link from "next/link";
import { checkedOn } from "@/content/overview";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="inner">
        <span>Sources checked on {checkedOn}.</span>
        <Link href="/evidence">Evidence and decisions behind this plan</Link>
      </div>
    </footer>
  );
}
