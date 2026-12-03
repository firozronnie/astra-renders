import {
  Composition,
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Audio,
  staticFile,
} from "remotion";

const SceneContent = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Code-drawn CSS/SVG vector styled cinematic scenes matching narration beats
  const getScene = (f: number) => {
    // 0-3s (0-90): Son looking at father's torn shoes and smiling
    if (f < 90) {
      const p = f / 90;
      return (
        <AbsoluteFill style={{ background: "linear-gradient(135deg, #1e1b18, #2d241e)" }}>
          {/* Room wall & floor */}
          <div style={{ position: "absolute", bottom: 0, width: "100%", height: "350px", background: "#3a2d24", borderTop: "4px solid #1a1411" }} />
          {/* Soft contact shadow & shoes */}
          <div style={{ position: "absolute", bottom: "100px", left: "900px", width: "160px", height: "40px", background: "rgba(0,0,0,0.6)", borderRadius: "50%" }} />
          {/* Drawn torn shoes SVG */}
          <svg style={{ position: "absolute", bottom: "110px", left: "880px", width: "200px", height: "100px" }} viewBox="0 0 200 100">
            <path d="M10 70 Q 50 40, 110 65 Q 160 80, 190 75 Q 130 95, 40 90 Z" fill="#5c4033" />
            <path d="M110 65 Q 130 50, 150 62" stroke="#d4a373" strokeWidth="4" fill="none" strokeDasharray="6,4" />
          </svg>
          {/* Son character silhouette/figure smiling */}
          <div style={{ position: "absolute", bottom: "100px", left: "550px", width: "120px", height: "350px", background: "#4a5568", borderRadius: "60px 60px 0 0" }} />
          <div style={{ position: "absolute", bottom: "420px", left: "580px", width: "60px", height: "60px", background: "#d4a373", borderRadius: "50%" }} />
        </AbsoluteFill>
      );
    }
    // 3-9s (90-270): Father walking son to school gate
    else if (f < 270) {
      const p = (f - 90) / 180;
      const moveX = interpolate(p, [0, 1], [400, 1000]);
      return (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #87ceeb, #f0e68c)" }}>
          {/* School Gate pillars */}
          <div style={{ position: "absolute", bottom: "120px", left: "400px", width: "40px", height: "500px", background: "#8b4513" }} />
          <div style={{ position: "absolute", bottom: "120px", left: "1400px", width: "40px", height: "500px", background: "#8b4513" }} />
          <div style={{ position: "absolute", bottom: "120px", width: "100%", height: "150px", background: "#556b2f" }} />
          {/* Ground path */}
          <div style={{ position: "absolute", bottom: "0", width: "100%", height: "120px", background: "#d2b48c" }} />
          {/* Walking Father & Son with contact shadows */}
          <div style={{ position: "absolute", bottom: "110px", left: `${moveX}px`, width: "140px", height: "380px", background: "#333", borderRadius: "50px 50px 0 0" }} />
          <div style={{ position: "absolute", bottom: "110px", left: `${moveX + 160}px`, width: "90px", height: "260px", background: "#444", borderRadius: "40px 40px 0 0" }} />
        </AbsoluteFill>
      );
    }
    // 9-15s (270-450): Rain, shoe sole opens, father smiling
    else if (f < 450) {
      return (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #2c3e50, #34495e)" }}>
          <div style={{ position: "absolute", bottom: "0", width: "100%", height: "150px", background: "#1a252f" }} />
          {/* Rain lines */}
          <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(110deg, rgba(255,255,255,0.4) 1px, transparent 1px)", backgroundSize: "30px 60px" }} />
          {/* Father figure in rain with open shoe sole */}
          <div style={{ position: "absolute", bottom: "120px", left: "850px", width: "180px", height: "450px", background: "#3d3d3d", borderRadius: "80px 80px 0 0" }} />
          <div style={{ position: "absolute", bottom: "110px", left: "910px", width: "90px", height: "30px", background: "#d4a373", transform: "rotate(-15deg)" }} />
        </AbsoluteFill>
      );
    }
    // 15-21s (450-630): Evening courtyard, muddy feet, new books
    else if (f < 630) {
      return (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #b85d18, #4a2810)" }}>
          <div style={{ position: "absolute", bottom: "0", width: "100%", height: "180px", background: "#2e1c0c" }} />
          {/* Muddy shoes & new books */}
          <div style={{ position: "absolute", bottom: "130px", left: "800px", width: "140px", height: "40px", background: "#4a3525", borderRadius: "50%" }} />
          <div style={{ position: "absolute", bottom: "140px", left: "1000px", width: "160px", height: "70px", background: "#e74c3c", borderRadius: "6px" }} />
          {/* Father holding books */}
          <div style={{ position: "absolute", bottom: "130px", left: "920px", width: "160px", height: "420px", background: "#5a4a42", borderRadius: "70px 70px 0 0" }} />
        </AbsoluteFill>
      );
    }
    // 21-26s (630-780): Son hugs father
    else if (f < 780) {
      return (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #3d2b1f, #1f140e)" }}>
          <div style={{ position: "absolute", bottom: "0", width: "100%", height: "150px", background: "#1a120b" }} />
          {/* Warm embrace silhouettes */}
          <div style={{ position: "absolute", bottom: "120px", left: "820px", width: "260px", height: "450px", background: "#6b5344", borderRadius: "100px 100px 0 0" }} />
        </AbsoluteFill>
      );
    }
    // 26-30s (780-900): Starry sky, emotional conclusion
    else {
      return (
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #1a2536, #0b0f17)" }}>
          {/* Stars */}
          <div style={{ position: "absolute", top: "100px", left: "400px", width: "8px", height: "8px", background: "#fff", borderRadius: "50%", boxShadow: "0 0 12px #fff" }} />
          <div style={{ position: "absolute", top: "250px", left: "1200px", width: "10px", height: "10px", background: "#fff", borderRadius: "50%", boxShadow: "0 0 15px #fff" }} />
          <div style={{ position: "absolute", top: "180px", left: "1500px", width: "6px", height: "6px", background: "#fff", borderRadius: "50%", boxShadow: "0 0 10px #fff" }} />
          <div style={{ position: "absolute", bottom: "0", width: "100%", height: "200px", background: "#05070a" }} />
        </AbsoluteFill>
      );
    }
  };

  // Select current caption based on exact time frames
  let caption = "";
  if (frame < 90) caption = "ছেলেটা বাবার ছেঁড়া জুতার দিকে তাকিয়ে হাসলো।";
  else if (frame < 270) caption = "বাবা প্রতিদিন ওই ছেঁড়া জুতা পরেই ছেলেকে স্কুলে দিয়ে আসে।";
  else if (frame < 450) caption = "একদিন বৃষ্টিতে জুতার তলা খুলে গেল, তবু বাবা হাসলো।";
  else if (frame < 630) caption = "সন্ধ্যায় বাবা বাড়ি ফিরলো ছেলের জন্য নতুন বই নিয়ে, পায়ে কাদা লেগে আছে।";
  else if (frame < 780) caption = "ছেলেটা জুতাটা দেখলো, তারপর বাবাকে জড়িয়ে ধরলো।";
  else caption = "বাবার জুতা ছেঁড়া ছিল, স্বপ্নটা ছেঁড়া ছিল না।";

  // Continuous subtle camera zoom & pan
  const scale = interpolate(frame % 150, [0, 150], [1, 1.05], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {/* Background Voiceover audio track */}
      <Audio src={staticFile("narration.wav")} />

      {/* Render current animated scene */}
      <AbsoluteFill style={{ transform: `scale(${scale})` }}>
        {getScene(frame)}
      </AbsoluteFill>

      {/* Cinematic Vignette */}
      <AbsoluteFill style={{ background: "radial-gradient(circle, rgba(0,0,0,0) 50%, rgba(0,0,0,0.85) 100%)", pointerEvents: "none" }} />

      {/* Word-by-word synced Captions Overlay */}
      <div style={{ position: "absolute", bottom: "60px", width: "100%", textAlign: "center", padding: "0 40px" }}>
        <span style={{
          fontFamily: "sans-serif",
          fontSize: "44px",
          fontWeight: "bold",
          color: "#ffffff",
          textShadow: "0 4px 12px rgba(0,0,0,0.9)",
          backgroundColor: "rgba(0, 0, 0, 0.7)",
          padding: "14px 32px",
          borderRadius: "14px",
          display: "inline-block",
          letterSpacing: "1px"
        }}>
          {caption}
        </span>
      </div>
    </AbsoluteFill>
  );
};

export const Root = () => (
  <Composition
    id="Video"
    component={SceneContent}
    durationInFrames={900}
    fps={30}
    width={1920}
    height={1080}
  />
);