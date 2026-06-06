import Link from "next/link";
import { Carousel } from "@/components/features/carousel";
import { Card } from "@/components/ui/card";

const services = [
  {
    title: "Meditation",
    desc: "The foundation of the work: steadiness, perception, and a deeper center from which life can be met.",
  },
  {
    title: "Jyotisha",
    desc: "A serious Vedic discipline for dharma, timing, temperament, karma, and life direction — not fortune-telling.",
  },
  {
    title: "Yoga & Sadhana",
    desc: "Daily embodied practice through yoga, breath, discipline, devotion, and integration.",
  },
  {
    title: "Vedic Wisdom",
    desc: "Teachings on mantra, dharma, mind, intellect, emotion, soul direction, and right action.",
  },
];

const ctaCards = [
  {
    title: "Join a free meditation",
    desc: "For beginners and sincere seekers who want to experience the work directly.",
    href: "/book?type=meditation",
    label: "See next session →",
  },
  {
    title: "Seek Jyotisha guidance",
    desc: "For life direction, work, relationships, timing, spiritual questions, and dharma reflection.",
    href: "/jyotisha",
    label: "Learn about guidance →",
  },
  {
    title: "Invite a teaching",
    desc: "For community gatherings, meditation sessions, workshops, and serious conversations.",
    href: "/contact",
    label: "Invite Raj & Shilpa →",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="max-w-[1180px] mx-auto px-5 py-16 md:py-20 grid md:grid-cols-[0.95fr_1.05fr] gap-10 items-center min-h-[650px]">
        <div>
          <p className="text-xs font-sans tracking-widest uppercase text-accent mb-4">
            Meditation • Jyotisha • Yoga • Vedic Wisdom
          </p>
          <h1 className="text-[clamp(44px,6vw,76px)] leading-[0.98] font-serif font-medium mb-4">
            Raj &amp; Shilpa Mehta
          </h1>
          <p className="text-[clamp(23px,3vw,34px)] leading-tight font-serif font-normal mb-4">
            A living path of practice and insight for modern life.
          </p>
          <p className="text-lg text-muted max-w-[580px] mb-7 font-sans">
            Meditation-first guidance for clarity, steadiness, dharma, and right action —
            rooted in Guru, daily practice, Vedic study, Jyotisha, yoga, and lived experience.
          </p>
          <div className="flex flex-wrap gap-3 mb-5">
            <Link href="/book?type=meditation" className="inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-sans font-medium bg-accent text-white hover:bg-accent-dark border border-accent transition-colors">
              Join a Free Meditation
            </Link>
            <Link href="/vedic-wisdom" className="inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-sans font-medium border border-accent text-accent-dark hover:bg-warm transition-colors">
              Explore Teachings
            </Link>
          </div>
          <p className="text-sm font-sans text-muted max-w-[560px]">
            Longtime students of Gurudev Sri Sri Ravi Shankar. Raj&rsquo;s Jyotisha work is shaped by
            the tradition of Pt. Sanjay Rath. Formal programs, where applicable, are listed through
            the appropriate official channels.
          </p>
        </div>

        <Carousel />
      </section>

      <section className="max-w-[1180px] mx-auto px-5 py-14">
        <div className="max-w-[760px] mb-8">
          <h2 className="text-[clamp(32px,4vw,48px)] leading-tight font-serif font-medium mb-3">
            The work begins with practice.
          </h2>
          <p className="font-sans text-muted text-lg">
            We offer meditation, Vedic study, Jyotisha, yoga, and lived wisdom —
            rooted in tradition and shaped for modern life.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((s) => (
            <Card key={s.title}>
              <h3 className="text-2xl font-serif font-medium mb-2">{s.title}</h3>
              <p className="font-sans text-muted text-base">{s.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-warm mt-8">
        <div className="max-w-[1180px] mx-auto px-5 py-16">
          <div className="max-w-[760px] mb-8">
            <h2 className="text-[clamp(32px,4vw,48px)] leading-tight font-serif font-medium mb-3">
              Two teachers. Distinct strengths. One living tradition.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <article className="bg-white/74 border border-line/90 rounded-3xl p-7">
              <div className="h-[240px] rounded-2xl mb-5 flex items-end p-5 text-white font-sans text-xs tracking-widest uppercase bg-[linear-gradient(180deg,rgba(0,0,0,0.05),rgba(0,0,0,0.55)),radial-gradient(circle_at_50%_25%,#bba072,#746045_55%,#32291f)]">
                Replace with Raj portrait
              </div>
              <h3 className="text-3xl font-serif font-medium mb-2">Raj Mehta</h3>
              <p className="text-accent-dark font-sans text-base mb-4">
                Meditation • Jyotisha • Vedic Wisdom • Mantra
              </p>
              <p className="font-sans text-muted text-base">
                Raj is a longtime student of Gurudev Sri Sri Ravi Shankar, with decades of meditation,
                service, and personal guidance. His work brings together meditation, Vedic study, mantra,
                and Jyotisha in the tradition of Pt. Sanjay Rath for people seeking clarity, dharma,
                and right action.
              </p>
            </article>

            <article className="bg-white/74 border border-line/90 rounded-3xl p-7">
              <div className="h-[240px] rounded-2xl mb-5 flex items-end p-5 text-white font-sans text-xs tracking-widest uppercase bg-[linear-gradient(180deg,rgba(0,0,0,0.05),rgba(0,0,0,0.55)),radial-gradient(circle_at_50%_25%,#d4c093,#7a6650_55%,#30271e)]">
                Replace with Shilpa portrait
              </div>
              <h3 className="text-3xl font-serif font-medium mb-2">Shilpa Mehta</h3>
              <p className="text-accent-dark font-sans text-base mb-4">
                Meditation • Yoga • Daily Sadhana • Advanced Practice
              </p>
              <p className="font-sans text-muted text-base">
                Shilpa is a meditation teacher and 500-hour certified yoga teacher blessed by Gurudev
                to teach advanced yoga programs. She brings warmth, discipline, devotion, and daily practice
                into yoga and meditation so sadhana becomes part of life.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="max-w-[1180px] mx-auto px-5 py-16">
        <div className="max-w-[760px] mb-8">
          <h2 className="text-[clamp(32px,4vw,48px)] leading-tight font-serif font-medium mb-3">
            Start with one clear next step.
          </h2>
          <p className="font-sans text-muted text-lg">
            Choose the doorway that fits where you are.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {ctaCards.map((c) => (
            <div key={c.title} className="bg-card border border-line rounded-3xl p-7">
              <h3 className="text-2xl font-serif font-medium mb-2">{c.title}</h3>
              <p className="font-sans text-muted text-base mb-4">{c.desc}</p>
              <Link href={c.href} className="font-sans text-accent-dark font-bold text-sm no-underline hover:text-accent transition-colors">
                {c.label}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1180px] mx-auto px-5 py-10">
        <div className="grid md:grid-cols-2 gap-6 items-center bg-card border border-line rounded-3xl p-7">
          <div className="min-h-[300px] rounded-2xl bg-[linear-gradient(180deg,rgba(0,0,0,0.10),rgba(0,0,0,0.55)),radial-gradient(circle_at_55%_30%,#c9b483,#765d43_55%,#2b241f)] flex items-center justify-center text-white font-sans text-xs tracking-widest uppercase">
            Featured Video / Talk
          </div>
          <div>
            <p className="text-xs font-sans tracking-widest uppercase text-accent mb-4">
              Featured teaching
            </p>
            <h2 className="text-[clamp(30px,4vw,44px)] leading-tight font-serif font-medium mb-3">
              Why meditation is the first remedy
            </h2>
            <p className="font-sans text-muted text-lg mb-5">
              A guided reflection on why stillness comes before strategy — and how daily practice
              transforms the way we meet life.
            </p>
            <Link href="/vedic-wisdom" className="inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-sans font-medium bg-accent text-white hover:bg-accent-dark border border-accent transition-colors">
              Watch or read
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
