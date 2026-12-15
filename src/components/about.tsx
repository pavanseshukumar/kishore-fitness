import Image from "next/image";

export function About() {
  return (
    <section className="grid grid-cols-12 items-end gap-x-6 gap-y-12 px-edge py-section">
      <div className="relative col-span-12 aspect-3/2 overflow-hidden lg:col-span-7">
        <Image
          data-drift="5"
          src="/images/hands.jpg"
          alt="A hand closing around a barbell next to a training shoe"
          fill
          sizes="(max-width: 1023px) 100vw, 58vw"
          className="object-cover"
        />
      </div>
      <div className="col-span-12 lg:col-span-5 lg:pl-6">
        <h2 data-reveal className="display text-head">
          Get strong, stay strong
        </h2>
        <p data-reveal className="mt-8 text-lead">
          Kishore coaches people with jobs, families and bad nights of sleep. The plan has to survive all
          three.
        </p>
        <p data-reveal className="mt-6 max-w-[48ch]">
          That means a few big lifts done well, weights that go up in small steps, and a week that changes
          when yours does. You will know what you are lifting, why, and what comes next.
        </p>
      </div>
    </section>
  );
}
