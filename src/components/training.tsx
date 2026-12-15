import Image from "next/image";

const panels = [
  {
    word: "Strength",
    image: "/images/strength.jpg",
    alt: "A lifter seen from behind with a barbell across the shoulders",
    position: "object-[60%_30%]",
    text: "Squat, bench, deadlift and overhead press, in sets of three to six. Every weight is written down, so you can see the line going up.",
  },
  {
    word: "Muscle",
    image: "/images/muscle.jpg",
    alt: "A pull-up seen from behind, back muscles in hard light",
    position: "object-[50%_18%]",
    text: "Rows, pull-ups, dips and split squats, in sets of eight to twelve. Enough work to grow, with two days before the same muscle trains again.",
  },
  {
    word: "Stamina",
    image: "/images/stamina.jpg",
    alt: "Heavy ropes whipping across concrete",
    position: "object-[60%_60%]",
    text: "Sled pushes, ropes and short intervals, forty minutes at most. You will take the stairs and keep talking.",
  },
  {
    word: "Control",
    image: "/images/control.jpg",
    alt: "A push-up held low on a gym floor",
    position: "object-[50%_42%]",
    text: "Bracing, balance and full range under load. Ten minutes at the start of every session, because it decides how the other fifty go.",
  },
];

export function Training() {
  return (
    <section id="training" className="bg-black">
      <div className="px-edge pt-section pb-16 md:flex md:items-end md:justify-between">
        <h2 data-reveal className="display text-head">
          What you train
        </h2>
        <p data-reveal className="mt-6 max-w-[40ch] md:mt-0">
          Four qualities, all in the same week. The mix moves toward whatever you came for.
        </p>
      </div>
      {panels.map((p) => (
        <article
          key={p.word}
          data-stack
          className="sticky top-0 h-svh min-h-[36rem] overflow-hidden bg-black"
        >
          <div className="absolute inset-0 overflow-hidden">
            <Image
              data-drift="4"
              src={p.image}
              alt={p.alt}
              fill
              sizes="(max-aspect-ratio: 1/1) 80vh, 100vw"
              className={`object-cover brightness-[0.72] ${p.position}`}
            />
            <div className="absolute inset-x-edge bottom-8 grid grid-cols-12 items-end gap-x-6 gap-y-5 md:bottom-10">
              <h3
                data-reveal
                className="display col-span-12 text-[23vw] leading-[0.8] lg:col-span-8 lg:text-giant"
              >
                {p.word}
              </h3>
              <p
                data-reveal
                className="col-span-12 max-w-[38ch] font-medium lg:col-span-4 lg:justify-self-end"
              >
                {p.text}
              </p>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
