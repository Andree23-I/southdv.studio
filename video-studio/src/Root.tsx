import "./index.css";
import { Composition } from "remotion";
import { AuditReelFriendly } from "./AuditReelFriendly";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AuditReelFriendly"
        component={AuditReelFriendly}
        durationInFrames={966}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
