import data from "../../data/features.json";
import Reveal from "../ui/Reveal";
import Icon from "../ui/Icon";

export default function Features() {
  return (
    <section className="relative py-28 bg-bg-coal">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <Reveal direction="up" className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-neon-purple mb-4">
            {data.eyebrow}
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
            {data.title}
          </h2>
          <p className="mt-4 text-silver">{data.subtitle}</p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.items.map((item, i) => (
            <Reveal key={item.title} direction={i % 2 === 0 ? "left" : "right"} delay={i * 0.08}>
              <div
                className="group h-full rounded-[14px] border border-[#1C1C1C] bg-white/[0.03] p-6
                  transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-red/50 hover:shadow-[0_0_30px_rgba(215,38,56,0.25)]"
              >
                <div className="w-12 h-12 rounded-full border border-brand-red/50 flex items-center justify-center mb-5 text-brand-red group-hover:glow-red transition-shadow">
                  <Icon name={item.icon} className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-2">{item.title}</h3>
                <p className="text-sm text-silver leading-relaxed">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
