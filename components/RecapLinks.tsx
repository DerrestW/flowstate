const recaps = {
  houston: {
    file: "/Houston_Graffiti_Run_Recap.pdf",
    label: "Read the Houston recap (PDF)",
    download: "Download the Houston Graffiti Run recap (PDF)",
  },
  lynchburg: {
    file: "/Lynchburg_Hill_City_Slide_Recap.pdf",
    label: "Read the 2024 recap (PDF)",
    download: "Download the Lynchburg Hill City Slide recap (PDF)",
  },
};

export default function RecapLinks({ city }: { city: keyof typeof recaps }) {
  const { file, label, download } = recaps[city];
  const link = {
    display: "inline-flex", alignItems: "center", gap: 5, minHeight: 44,
    color: "#1558a9", fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 4,
  };

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0 20px", fontSize: 14 }}>
      <a href={file} type="application/pdf" style={link}>{label}</a>
      <a href={file} download aria-label={download} style={link}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v12M7 10l5 5 5-5M4 16v4h16v-4" />
        </svg>
        Download
      </a>
    </div>
  );
}
