import { getVersionInfo } from "@/lib/version";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";

export default function Home() {
  const info = getVersionInfo();
  const rows = [
    { component: "App", name: info.app.name, version: info.app.version },
    { component: "Next.js", name: "next", version: info.nextjs.version },
    { component: "Helm chart", name: info.chart.name, version: info.chart.version },
  ];

  return (
    <main className={styles.main}>
      <h1>Version Dashboard</h1>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Component</th>
            <th>Name</th>
            <th>Version</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.component}>
              <td>{row.component}</td>
              <td>{row.name}</td>
              <td className={styles.version}>{row.version}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
