import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="hero-grid-glow relative overflow-hidden border-b border-border/80 bg-white py-18 md:py-22">
      <div className="site-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="title-xl mt-3 text-slate-950">{title}</h1>
          <p className="copy mt-5 max-w-3xl">{description}</p>
        </motion.div>
      </div>
    </section>
  );
}

export function Section({
  children,
  className,
  soft = false,
}: {
  children: React.ReactNode;
  className?: string;
  soft?: boolean;
}) {
  return (
    <section className={cn("section-space", soft && "bg-soft section-divider", className)}>
      <div className="site-container">{children}</div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}
    >
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="title-lg mt-2">{title}</h2>
      {description ? <p className="copy mt-5">{description}</p> : null}
    </motion.div>
  );
}
