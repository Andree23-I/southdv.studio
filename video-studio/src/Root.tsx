import "./index.css";
import { Composition } from "remotion";
import { AuditReelBold } from "./AuditReelBold";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AuditReelBold"
        component={AuditReelBold}
        durationInFrames={888}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
