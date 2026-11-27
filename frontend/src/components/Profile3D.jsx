import { motion } from "framer-motion";
import { Code2, Sparkles } from "lucide-react";
import TiltCard from "./TiltCard";
import { PROFILE } from "../data/profile";

/**
 * 3D glassmorphic portrait component displaying Khushi Maisuriya's
 * real photograph with glowing purple/blue border, gentle float, and 3D tilt.
 */
function Profile3D() {
  return (
    <motion.div
      className="profile-3d-wrapper"
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
    >
      <TiltCard className="profile-3d" maxTilt={10} glare>
        <div className="profile-3d__ring" aria-hidden="true" />

        <div className="profile-3d__frame">
          <img
            src={PROFILE.avatarUrl}
            alt={`${PROFILE.name} — ${PROFILE.title}`}
            className="profile-3d__image"
            loading="eager"
            decoding="async"
          />
        </div>

        <div className="profile-3d__badge profile-3d__badge--top">
          <Sparkles size={14} aria-hidden="true" />
          <span>Laravel &amp; AI</span>
        </div>

        <div className="profile-3d__badge profile-3d__badge--bottom">
          <Code2 size={14} aria-hidden="true" />
          <span>{PROFILE.experienceYears} Yrs Experience</span>
        </div>
      </TiltCard>
    </motion.div>
  );
}

export default Profile3D;

