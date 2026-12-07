import Link from "next/link";
import { GoArrowLeft, GoContainer, GoDatabase, GoServer } from "react-icons/go";
import { SiModelcontextprotocol } from "react-icons/si";
import styles from "./McpSection.module.css";

export default function McpSection() {
  return (
    <section id="home-mcp" aria-labelledby="home-mcp-title" className={styles.banner}>
      <div className={styles.copy}>
        <span className={styles.protocol} lang="en" dir="ltr">Model Context Protocol</span>
        <h2 id="home-mcp-title">از MCP لیارا استفاده کنید</h2>
        <p>
          دستیار هوش مصنوعی‌تان را به لیارا وصل کنید و از آن بخواهید
          برنامه‌تان را مستقر کند، دیتابیس بسازد یا سرور مجازی‌تان را مدیریت کند.
        </p>
        <Link className={styles.link} href="/references/mcp/about/">
          راهنمای اتصال به MCP
          <GoArrowLeft aria-hidden="true" size={18} />
        </Link>
      </div>
      <div className={styles.diagram} dir="ltr" aria-hidden="true">
        <div className={styles.circuit}>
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
        <span className={styles.endpoint}>mcp.liara.ir/mcp</span>
      </div>
    </section>
  );
}
