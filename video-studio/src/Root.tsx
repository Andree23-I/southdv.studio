import "./index.css";
import { Composition } from "remotion";
import { AuditReel } from "./AuditReel";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AuditReel"
        component={AuditReel}
        durationInFrames={840}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
