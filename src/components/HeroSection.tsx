import heroPerfumes from "@/assets/BANNER-01.jpg";

export function HeroSection() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-black pt-20">
      <img
        src={heroPerfumes}
        alt="Perfumes e cosmeticos de luxo"
        className="block w-full h-auto max-h-[calc(100vh-5rem)] object-contain object-center"
      />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
