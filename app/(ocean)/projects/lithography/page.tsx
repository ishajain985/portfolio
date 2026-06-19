import Link from "next/link";
import ProjectSkills from "@/components/ProjectSkills";

export const metadata = {
  title: "Self-Supervised Hotspot Detection — Isha Jain",
  description: "Masked autoencoders for lithography hotspot detection under distribution shift.",
};

const T = "#EAF2FF";

function Figure({ src, alt, caption, max }: { src: string; alt: string; caption: string; max?: number }) {
  return (
    <figure style={{ margin: 0, marginBottom: "3rem", maxWidth: max }}>
      <div style={{ borderRadius: 14, overflow: "hidden", background: "rgba(255,255,255,0.96)", padding: 8 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} style={{ width: "100%", display: "block", borderRadius: 8 }} />
      </div>
      <figcaption style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.92rem", color: T, opacity: 0.45, marginTop: "0.7rem" }}>
        {caption}
      </figcaption>
    </figure>
  );
}

function Para({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: "var(--font-cormorant), Georgia, serif",
      fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
      fontWeight: 300, color: T, lineHeight: 1.8,
      maxWidth: 600, marginBottom: "3rem",
    }}>
      {children}
    </p>
  );
}

export default function LithographyPage() {
  return (
    <>
      {/* vibrant colour wash sits behind the swimming fish */}
      <div aria-hidden style={{ position: "fixed", inset: 0, background: "#6A3CA6", opacity: 0.92, zIndex: 0 }} />
      <div style={{ minHeight: "100vh", color: T, position: "relative", zIndex: 2 }}>

      {/* nav */}
      <div className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex justify-between items-center"
        style={{ background: "rgba(106,60,166,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(234,242,255,0.1)" }}>
        <Link href="/" style={{ fontFamily: "var(--font-inter)", fontSize: "0.82rem", color: T, opacity: 0.5, textDecoration: "none" }}>
          ← Isha Jain
        </Link>
        <span style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.14em", textTransform: "uppercase" }}>
          Software · ML Research
        </span>
      </div>

      <div className="max-w-3xl mx-auto px-6" style={{ paddingTop: "120px", paddingBottom: "80px" }}>

        {/* header */}
        <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "0.8rem" }}>
          Software · Machine Learning
        </p>
        <h1 style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontSize: "clamp(2.6rem, 6vw, 4.6rem)",
          fontWeight: 300, color: T, lineHeight: 0.95,
          letterSpacing: "-0.02em", marginBottom: "0.8rem",
        }}>
          Self-Supervised Learning for Lithography
        </h1>
        <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.25rem", color: T, opacity: 0.55, marginBottom: "2.5rem" }}>
          masked autoencoders for hotspot detection
        </p>

        <ProjectSkills id="lithography" />

        {/* links */}
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "3.5rem" }}>
          <a href="https://drive.google.com/file/d/1khCNC2bE2so_EdOhRd6Ix5_tn_UUUa71/view" target="_blank" rel="noopener noreferrer" className="me210-link">
            read the paper →
          </a>
          <a href="https://drive.google.com/file/d/14fHXJG9EnxBVVom24d_cNoOXNr2H1HMu/view" target="_blank" rel="noopener noreferrer" className="me210-link">
            see the poster →
          </a>
          <a href="https://github.com/ishajain985/hotspotdetection" target="_blank" rel="noopener noreferrer" className="me210-link">
            view the code →
          </a>
        </div>

        {/* intro */}
        <Para>
          Lithography hotspots are small regions in chip layouts that are likely to print
          incorrectly during semiconductor manufacturing, creating defects that can hurt yield
          or require expensive redesigns. While supervised machine learning methods can detect
          known hotspot patterns, they often fail on truly never-before-seen layouts from newer
          chip process nodes.
        </Para>

        {/* method */}
        <Para>
          With two teammates, I built a self-supervised hotspot detection system using masked
          autoencoders. We pretrained Vision Transformer and CNN / ResNet-18 MAE models on
          unlabeled binary chip layout patches from ICCAD 2012, masking 75% of each image and
          training the models to reconstruct the missing geometry. At test time, we used
          reconstruction error as an anomaly score: layouts the model reconstructed poorly were
          more likely to be hotspots.
        </Para>

        <Figure
          src="/lithography/method.jpg"
          alt="Pretraining and inference pipeline"
          caption="the pipeline: mask 75% of a layout, reconstruct, and score by how badly it fails"
        />

        <Figure
          src="/lithography/reconstruction.png"
          alt="Original, masked, reconstruction, and error maps for hotspot and non-hotspot layouts"
          caption="original · masked input · reconstruction · error map, on truly-never-seen-before layouts"
          max={460}
        />

        {/* results */}
        <Para>
          We evaluated across three levels of distribution shift: in-distribution ICCAD 2012
          layouts, mildly out-of-distribution ICCAD 2019 layouts, and the ICCAD 2019 &ldquo;truly
          never seen before&rdquo; (TNSB) benchmark. The supervised ResNet-18 baseline achieved
          0.989 AUROC in-distribution but dropped to 0.456 AUROC on TNSB, showing how brittle
          supervised detectors can be on novel geometries.
        </Para>

        <Figure
          src="/lithography/auroc.png"
          alt="ViT MAE reconstruction-error AUROC across ICCAD 2012, ICCAD 2019, and TNSB"
          caption="ViT MAE reconstruction-error AUROC across the three datasets as distribution shift increases (left to right). Each curve is a different pretraining setup: trained on all layouts vs. non-hotspots only (NHS), at 25% or 75% masking."
        />

        <Para>
          In contrast, our best MAE reconstruction model reached 0.870 AUROC on TNSB,
          outperforming the supervised baseline by over 0.4 AUROC. These results suggest that
          self-supervised reconstruction can learn geometric layout priors that transfer better
          to new chip nodes, even without labeled hotspot examples from the target dataset.
        </Para>

        <Para>
          To check what the pretrained encoder had actually learned, we also ran a linear probe:
          freezing the ViT MAE features and training only a linear classifier on top. The probe
          climbed past 0.99 validation AUROC in-distribution, confirming that the self-supervised
          features carry strong, linearly-separable signal about layout structure, not just
          reconstruction quirks.
        </Para>

        <Figure
          src="/lithography/linearprobe.png"
          alt="Linear probe on frozen ViT MAE features"
          caption="linear probe on frozen ViT MAE (non-hotspot pretrained) features, reaching >0.99 in-distribution AUROC"
        />

      </div>

      {/* footer */}
      <div className="max-w-3xl mx-auto px-6 pb-12" style={{ borderTop: "1px solid rgba(234,242,255,0.08)", paddingTop: "2rem" }}>
        <Link href="/work" style={{ fontFamily: "var(--font-inter)", fontSize: "0.8rem", color: T, opacity: 0.4, textDecoration: "none" }}>
          ← back to work
        </Link>
      </div>

    </div>
    </>
  );
}
