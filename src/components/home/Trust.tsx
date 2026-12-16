import { RevealSection } from "@/components/ui/RevealSection";
import { CLIENTS } from "@/lib/content";
import { ClientMark } from "./ClientMark";
import { LogoLoop } from "./LogoLoop";

/** "Trusted by teams at": the client logos as a LogoLoop band of its own, below the hero. */
export function Trust() {
  return (
    <RevealSection className="band trust" threshold={0.3}>
      <div className="in h-strip" data-rv>
        <span>Trusted by teams at</span>
        <LogoLoop
          label="Client logos"
          items={CLIENTS.map((c) => (
            <ClientMark key={c.name} client={c} />
          ))}
          copy={CLIENTS.map((c) => (
            <ClientMark key={c.name} client={c} hidden />
          ))}
        />
      </div>
    </RevealSection>
  );
}
