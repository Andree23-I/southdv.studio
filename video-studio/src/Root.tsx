import "./index.css";
import { Composition } from "remotion";
import { AuditReelWithAvatar } from "./AuditReelWithAvatar";

export const RemotionRoot: React.FC = () => {
  return (
    <>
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
