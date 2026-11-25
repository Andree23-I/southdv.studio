import "./index.css";
import { Composition } from "remotion";
import { AuditReelHeyGen } from "./AuditReelHeyGen";
import { AuditReelWithAvatar } from "./AuditReelWithAvatar";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AuditReelHeyGen"
        component={AuditReelHeyGen}
        durationInFrames={743} // 29.7s at 25fps
        fps={25}
        width={720}
        height={1280}
      />
      <Composition
        id="AuditReelWithAvatar"
        component={AuditReelWithAvatar}
        durationInFrames={888}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
