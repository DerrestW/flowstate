import { reportPdf } from "@/lib/conversationReport";
import styles from "./ReportDownload.module.css";

export default function ReportDownload({ light = false }: { light?: boolean }) {
  return (
    <div className={light ? styles.light : styles.dark}>
      <a className={styles.download} href={reportPdf} download>
        <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true">
          <path d="M12 3v12M7 10l5 5 5-5M4 16v4h16v-4" />
        </svg>
        Download report (PDF)
      </a>
      <span className={styles.detail}>10 pages · Under 1 MB</span>
    </div>
  );
}
