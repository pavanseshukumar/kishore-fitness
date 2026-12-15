import { About } from "@/components/about";
import { Faq } from "@/components/faq";
import { Footer } from "@/components/footer";
import { Formats } from "@/components/formats";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Plan } from "@/components/plan";
import { Readiness } from "@/components/readiness";
import { Start } from "@/components/start";
import { Training } from "@/components/training";
import { WeekBuilder } from "@/components/week-builder";
import { WeekProvider } from "@/components/week-context";

export default function Home() {
  return (
    <WeekProvider>
      <Header />
      <main>
        <Hero />
        <About />
        <WeekBuilder />
        <Training />
        <Readiness />
        <Plan />
        <Formats />
        <Faq />
        <Start />
      </main>
      <Footer />
    </WeekProvider>
  );
}
