import { useEffect, useState } from "react";
import Link from "next/link";
import { GoArrowLeft, GoCheck, GoContainer, GoCopy, GoDatabase, GoServer } from "react-icons/go";
import { SiModelcontextprotocol } from "react-icons/si";
import styles from "./McpSection.module.css";

const endpoint = "mcp.liara.ir/mcp";

export default function McpSection() {
  const [copyStatus, setCopyStatus] = useState("idle");

  useEffect(() => {
    if (copyStatus === "idle") return;
    const timer = setTimeout(() => setCopyStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [copyStatus]);

  async function copyEndpoint() {
    try {
      await navigator.clipboard.writeText(`https://${endpoint}`);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  }

  return (
    <section id="home-mcp" aria-labelledby="home-mcp-title" className={styles.banner}>
      <div className={styles.copy}>
        <span className={styles.protocol} lang="en" dir="ltr">Model Context Protocol & Skills</span>
        <h2 id="home-mcp-title">از MCP و Skillهای لیارا استفاده کنید</h2>
        <p>
          دستیار هوش مصنوعی‌تان را به لیارا وصل کنید و از آن بخواهید
          برنامه‌تان را مستقر کند، دیتابیس بسازد یا سرور مجازی‌تان را مدیریت کند.
        </p>
        <div className={styles.actions}>
          <Link className={styles.link} href="/references/mcp/about/">
            راهنمای اتصال به MCP
            <GoArrowLeft aria-hidden="true" size={18} />
          </Link>
          <Link className={styles.link} href="/references/agent-skills/about/">
            کار با اسکیل ها
            <GoArrowLeft aria-hidden="true" size={18} />
          </Link>
        </div>
      </div>
      <div className={styles.diagram} dir="ltr">
        <div className={styles.circuit} aria-hidden="true">
          <div className={styles.chip}>
            <SiModelcontextprotocol size={42} />
            <span>Liara MCP</span>
          </div>
          <div className={styles.services}>
            <span><GoContainer />Apps</span>
            <span><GoDatabase />Databases</span>
            <span><GoServer />Servers</span>
          </div>
        </div>
        <button
          type="button"
          className={styles.endpoint}
          aria-label={`کپی آدرس https://${endpoint}`}
          onClick={copyEndpoint}
        >
          {endpoint}
          {copyStatus === "copied" ? <GoCheck aria-hidden="true" /> : <GoCopy aria-hidden="true" />}
        </button>
        <span role="status" dir="rtl" className={copyStatus === "error" ? "text-xs" : "sr-only"}>
          {copyStatus === "copied" && "آدرس کپی شد."}
          {copyStatus === "error" && "کپی نشد. آدرس را دستی کپی کنید."}
        </span>
      </div>
    </section>
  );
}
