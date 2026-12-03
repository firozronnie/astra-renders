import {
  Composition,
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const SceneContent = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background images (Painted style via Pollinations)
  const bg1 = encodeURI("https://image.pollinations.ai/prompt/oil painting of a humble village courtyard, old wooden walls, rustic morning light, detailed, real life style, no text?width=1920&height=1080&nologo=true");
  const bg2 = encodeURI("https://image.pollinations.ai/prompt/oil painting of a worn out school gate in a rural area, morning sunlight, soft trees, painted style, no text?width=1920&height=1080&nologo=true");
  const bg3 = encodeURI("https://image.pollinations.ai/prompt/oil painting of a rainy muddy street in a village, heavy monsoon rain falling, gloomy dramatic light, painted style?width=1920&height=1080&nologo=true");
  const bg4 = encodeURI("https://image.pollinations.ai/prompt/oil painting of a cozy village courtyard in the evening, warm glowing lantern, rainy mud on ground, painted style?width=1920&height=1080&nologo=true");
  const bg5 = encodeURI("https://image.pollinations.ai/prompt/oil painting of a warm rural home interior at night, wooden table, soft lamp glow, emotional atmosphere?width=1920&height=1080&nologo=true");
  const bg6 = encodeURI("https://image.pollinations.ai/prompt/oil painting of a serene starry night sky over a peaceful village roof, emotional cinematic shot?width=1920&height=1080&nologo=true");

  // Time brackets in frames (30 fps)
  // 0-3s: 0-90
  // 3-9s: 90-270
  // 9-15s: 270-450
  // 15-21s: 450-630
  // 21-26s: 630-780
  // 26-30s: 780-900

  let currentBg = bg1;
  let captionText = "";

  if (frame < 90) {
    currentBg = bg1;
    captionText = "ছেলেটা বাবার ছেঁড়া জুতার দিকে তাকিয়ে হাসলো।";
  } else if (frame < 270) {
    currentBg = bg2;
    captionText = "বাবা প্রতিদিন ওই ছেঁড়া জুতা পরেই ছেলেকে স্কুলে দিয়ে আসে।";
  } else if (frame < 450) {
    currentBg = bg3;
    captionText = "একদিন বৃষ্টিতে জুতার তলা খুলে গেল, তবু বাবা হাসলো।";
  } else if (frame < 630) {
    currentBg = bg4;
    captionText = "সন্ধ্যায় বাবা বাড়ি ফিরলো ছেলের জন্য নতুন বই নিয়ে, পায়ে কাদা লেগে আছে।";
  } else if (frame < 780) {
    currentBg = bg5;
    captionText = "ছেলেটা জুতাটা দেখলো, তারপর বাবাকে জড়িয়ে ধরলো।";
  } else {
    currentBg = bg6;
    captionText = "বাবার জুতা ছেঁড়া ছিল, স্বপ্নটা ছেঁড়া ছিল না।";
  }

  // Continuous subtle camera zoom & pan per shot
  const shotProgress = frame % 180;
  const scale = interpolate(shotProgress, [0, 180], [1, 1.08], {
    extrapolateRight: "clamp",
  });
  const translateX = interpolate(shotProgress, [0, 180], [0, -20], {
    extrapolateRight: "clamp",
  });

  // Fade transition between shots
  const opacity = interpolate(
    frame % 90,
    [0, 15, 75, 90],
    [0.7, 1, 1, 0.7],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {/* Background Image with motion */}
      <AbsoluteFill
        style={{
          transform: `scale(${scale}) translateX(${translateX}px)`,
          transition: "transform 0.1s linear",
        }}
      >
        <img
          src={currentBg}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: opacity,
          }}
          alt="Scene background"
        />
      </AbsoluteFill>

      {/* Cinematic Vignette Overlay */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle, rgba(0,0,0,0) 50%, rgba(0,0,0,0.7) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Ground Shadow & Atmospheric Depth */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: "250px",
          background:
            "linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0))",
          pointerEvents: "none",
        }}
      />

      {/* Word-by-word animated captions at the bottom */}
      <div
        style={{
          position: "absolute",
          bottom: "60px",
          width: "100%",
          textAlign: "center",
          padding: "0 40px",
        }}
      >
        <span
          style={{
            fontFamily: "sans-serif",
            fontSize: "44px",
            fontWeight: "bold",
            color: "#ffffff",
            textShadow: "0 4px 12px rgba(0,0,0,0.9)",
            backgroundColor: "rgba(0, 0, 0, 0.6)",
            padding: "12px 28px",
            borderRadius: "12px",
            display: "inline-block",
            letterSpacing: "1px",
          }}
        >
          {captionText}
        </span>
      </div>
    </AbsoluteFill>
  );
};

export const Root = () => {
  return (
    <Composition
      id="Video"
      component={SceneContent}
      durationInFrames={900}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};