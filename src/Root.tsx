import {
  Composition,
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const SceneContent = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Painted style background images via Pollinations (matching exact story beats)
  const bg1 = encodeURI("https://image.pollinations.ai/prompt/oil painting of a young boy looking down at a pair of worn out leather shoes belonging to his father, warm indoor lighting, highly detailed, real life style, no text?width=1920&height=1080&nologo=true");
  const bg2 = encodeURI("https://image.pollinations.ai/prompt/oil painting of a caring father walking his young son to a rural school gate wearing worn out shoes, morning sunlight, painted style, no text?width=1920&height=1080&nologo=true");
  const bg3 = encodeURI("https://image.pollinations.ai/prompt/oil painting of a father walking on a rainy muddy street in a village, sole of shoe coming off, heavy monsoon rain falling, dramatic light?width=1920&height=1080&nologo=true");
  const bg4 = encodeURI("https://image.pollinations.ai/prompt/oil painting of a father returning home in the evening carrying new school books, muddy feet on courtyard ground, warm lantern light?width=1920&height=1080&nologo=true");
  const bg5 = encodeURI("https://image.pollinations.ai/prompt/oil painting of an emotional moment where a loving son hugs his father tightly, worn shoes nearby on the floor, cozy indoor light?width=1920&height=1080&nologo=true");
  const bg6 = encodeURI("https://image.pollinations.ai/prompt/oil painting of a starry night sky shining brightly over a peaceful village roof, symbolic emotional cinematic shot, inspirational?width=1920&height=1080&nologo=true");

  // Exact time brackets in frames (30 fps)
  // 0-3s: 0 - 90
  // 3-9s: 90 - 270
  // 9-15s: 270 - 450
  // 15-21s: 450 - 630
  // 21-26s: 630 - 780
  // 26-30s: 780 - 900

  let currentBg = bg1;
  let captionText = "";
  let shotFrame = frame;

  if (frame < 90) {
    currentBg = bg1;
    captionText = "ছেলেটা বাবার ছেঁড়া জুতার দিকে তাকিয়ে হাসলো।";
    shotFrame = frame;
  } else if (frame < 270) {
    currentBg = bg2;
    captionText = "বাবা প্রতিদিন ওই ছেঁড়া জুতা পরেই ছেলেকে স্কুলে দিয়ে আসে।";
    shotFrame = frame - 90;
  } else if (frame < 450) {
    currentBg = bg3;
    captionText = "একদিন বৃষ্টিতে জুতার তলা খুলে গেল, তবু বাবা হাসলো।";
    shotFrame = frame - 270;
  } else if (frame < 630) {
    currentBg = bg4;
    captionText = "সন্ধ্যায় বাবা বাড়ি ফিরলো ছেলের জন্য নতুন বই নিয়ে, পায়ে কাদা লেগে আছে।";
    shotFrame = frame - 450;
  } else if (frame < 780) {
    currentBg = bg5;
    captionText = "ছেলেটা জুতাটা দেখলো, তারপর বাবাকে জড়িয়ে ধরলো।";
    shotFrame = frame - 630;
  } else {
    currentBg = bg6;
    captionText = "বাবার জুতা ছেঁড়া ছিল, স্বপ্নটা ছেঁড়া ছিল না।";
    shotFrame = frame - 780;
  }

  // Continuous subtle camera movement (Zoom & Pan) per shot
  const scale = interpolate(shotFrame, [0, 180], [1, 1.07], {
    extrapolateRight: "clamp",
  });
  const translateX = interpolate(shotFrame, [0, 180], [0, -15], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {/* Background Image with motion */}
      <AbsoluteFill
        style={{
          transform: `scale(${scale}) translateX(${translateX}px)`,
        }}
      >
        <img
          src={currentBg}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
          alt="Scene background"
        />
      </AbsoluteFill>

      {/* Cinematic Vignette Overlay */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle, rgba(0,0,0,0) 40%, rgba(0,0,0,0.8) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Ground Shadow & Atmospheric Depth */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: "220px",
          background:
            "linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0))",
          pointerEvents: "none",
        }}
      />

      {/* Animated Bengali Captions at the bottom */}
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
            backgroundColor: "rgba(0, 0, 0, 0.65)",
            padding: "12px 30px",
            borderRadius: "14px",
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