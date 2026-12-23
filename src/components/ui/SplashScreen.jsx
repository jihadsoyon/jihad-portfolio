import { Anton } from "next/font/google";
import { site } from "@/data/site";

const anton = Anton({ weight: "400", subsets: ["latin"], display: "block" });

// Desktop ও mobile-এর আলাদা লেখা
function Text({ d, m }) {
  return (
    <>
      <span className="splash-d">{d}</span>
      <span className="splash-m">{m}</span>
    </>
  );
}

// পর্দার পুরো content। উপরের ও নিচের অর্ধেকে একই জিনিস দুবার বসে।
function BootFace() {
  return (
    <>
      <div className="splash-meta splash-meta-top">
        <div>SYS // 01</div>
        <div><Text d="JIHAD.OS [BOOT SEQUENCE]" m="JIHAD.OS [BOOT]" /></div>
        <div>
          LOC: DHAKA • UTC+6 <span className="splash-ok">[•]</span>
        </div>
        <div className="splash-stack">
          <span className="splash-stage-1"><Text d="LOAD_STAGE: LOADING_KERNEL" m="LOAD: KERNEL" /></span>
          <span className="splash-stage-2"><Text d="LOAD_STAGE: MOUNTING_WORKSPACE" m="LOAD: MOUNT_WORKSPACE" /></span>
          <span className="splash-stage-3"><Text d="LOAD_STAGE: COMPLETE" m="LOAD: COMPLETE" /></span>
        </div>
      </div>

      <div className={`splash-name ${anton.className}`}>
        {site.name.split(" ").map((word) => (
          <span key={word}>{word}</span>
        ))}
      </div>

      <div className="splash-meta splash-meta-bottom">
        <div><Text d="MERN STACK // NEXT.JS // KERNEL_OK" m="MERN // NEXT.JS // OK" /></div>
        <div className="splash-stack">
          <span className="splash-busy"><Text d="INITIALIZATION: IN_PROGRESS" m="SYS_READY: FALSE" /></span>
          <span className="splash-stage-3"><Text d="INITIALIZATION: COMPLETE" m="SYS_READY: TRUE" /></span>
        </div>
      </div>

      <div className="splash-percent">
        <span className="splash-count" />
        <span className="splash-sign">%</span>
      </div>
    </>
  );
}

// কোনো JavaScript লাগে না। কখন দেখাবে তা layout-এর head script ঠিক করে।
export default function SplashScreen() {
  return (
    <div className="splash-overlay" aria-hidden="true">
      <div className="splash-half splash-half-top"><BootFace /></div>
      <div className="splash-half splash-half-bottom"><BootFace /></div>
      <div className="splash-line" />
    </div>
  );
}