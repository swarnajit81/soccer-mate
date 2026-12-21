import { memo } from "react";
import { SectionHeading } from "@/molecules/SectionHeading";
import { WaitlistForm } from "@/molecules/WaitlistForm";
import { useWaitlist } from "@/hooks/useWaitlist";
import { SECTION_IDS } from "@/constants/sections";

export const WaitlistSection = memo(function WaitlistSection() {
  const { draft, joinedEmail, isInvalid, hasJoined, inputId, errorId, onChange, onSubmit } =
    useWaitlist();

  return (
    <section
      id={SECTION_IDS.waitlist}
      className="border-ink bg-pitch scroll-mt-16 border-t-2 py-20"
    >
      <div className="mx-auto grid max-w-6xl items-end gap-10 px-5 md:grid-cols-2">
        <SectionHeading
          tone="dark"
          eyebrow="Early access"
          title="Be first on the pitch"
          intro="We're testing with turf players in Kolkata first. Leave your email and we'll tell you when the quiz opens."
        />
        {hasJoined ? (
          <div role="status" className="border-ink bg-accent text-ink border-2 p-6">
            <p className="font-condensed text-3xl font-black uppercase">You&rsquo;re on the list</p>
            <p className="mt-1">We&rsquo;ll write to {joinedEmail} when it&rsquo;s ready.</p>
          </div>
        ) : (
          <WaitlistForm
            inputId={inputId}
            errorId={errorId}
            value={draft}
            invalid={isInvalid}
            onChange={onChange}
            onSubmit={onSubmit}
          />
        )}
      </div>
    </section>
  );
});
