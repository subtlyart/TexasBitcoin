import { graphicTheme as theme } from "@/lib/graphic-theme";

export function EditorialSocialCard({ title, kicker, stat, snapshot, domain }: {
  title: string;
  kicker: string;
  stat: string;
  snapshot: string;
  domain: string;
}) {
  const fontSize = title.length <= 55 ? 68 : title.length <= 90 ? 60 : title.length <= 125 ? 52 : 44;
  return (
    <div style={{
      display: "flex", flexDirection: "column", justifyContent: "space-between",
      width: "100%", height: "100%", padding: "46px 60px", borderLeft: `12px solid ${theme.pine}`,
      background: theme.paper, color: theme.ink, fontFamily: "sans-serif",
    }}>
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        borderBottom: `2px solid ${theme.rule}`, paddingBottom: 22,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 32, fontWeight: 700, color: theme.pine }}>
          <svg aria-hidden="true" width="27" height="27" viewBox="0 0 24 24">
            <path fill={theme.rust} d="m12 1.5 2.95 6.4 7.05.62-5.32 4.65 1.6 6.83L12 16.9l-6.28 3.6 1.6-6.83L2 8.52l7.05-.62z" />
          </svg>
          TexasBitcoin.com
        </div>
        {snapshot ? (
          <div style={{
            display: "flex", border: `1px solid ${theme.rule}`, background: theme.surface,
            padding: "10px 16px", color: theme.pine, fontSize: 18, fontWeight: 600,
          }}>Data snapshot · {snapshot}</div>
        ) : null}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
        {kicker ? <div style={{ color: theme.pine, fontSize: 26, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>{kicker}</div> : null}
        <div style={{ display: "flex", fontSize, fontWeight: 700, lineHeight: 1.12, letterSpacing: -1.1, overflowWrap: "break-word" }}>
          {title}
        </div>
      </div>
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        paddingTop: 18, borderTop: `2px solid ${theme.rule}`, color: theme.muted, fontSize: 22,
      }}>
        <div>{domain}</div>
        {stat ? <div style={{ color: theme.steel, fontWeight: 700 }}>{stat}</div> : null}
      </div>
    </div>
  );
}
