import Image from "next/image";
import AnimatedAvatar from "@/components/AnimatedAvatar";
import BirthdayBanner from "@/components/BirthdayBanner";
import SiteHeader from "@/components/SiteHeader";
import FloatingDecorations from "@/components/motion/FloatingDecorations";
import MotionProvider from "@/components/motion/MotionProvider";
import { RevealCard, RevealSection, StaggerContainer } from "@/components/motion/Reveal";
import TimelineConnector from "@/components/motion/TimelineConnector";
import { dreams } from "@/data/dreams";
import { guestbookMessages } from "@/data/guestbookMessages";
import { currentInterests, futureInterests, universeCards } from "@/data/interests";
import { favoriteBias, favoriteGroups, type KpopProfile } from "@/data/kpop";
import { birthDate, hero } from "@/data/site";
import { youtubeChannelUrl, youtubeVideos, type YouTubeVideo } from "@/data/youtubeVideos";

const studioSteps = [
  {
    title: "Je choisis l'idée",
    text: "Une chanson, une danse, une ambiance ou un moment que j'ai envie de transformer en vidéo.",
  },
  {
    title: "Je monte le rythme",
    text: "Je coupe, j'assemble et je cherche le bon tempo pour que tout soit fluide.",
  },
  {
    title: "J'ajoute les effets",
    text: "Transitions, textes, couleurs et petits détails pour donner une vraie identité.",
  },
  {
    title: "Je partage",
    text: "Je publie quand la vidéo ressemble à ce que j'avais imaginé.",
  },
] as const;

const schoolTimeline = [
  "Aujourd'hui",
  "Dernière année primaire",
  "Entrée au collège",
  "Nouveaux défis",
  "Nouveaux rêves",
] as const;

const studioSymbols = ["✎", "✂", "✦", "↗"] as const;
const dreamSymbols = ["🩺", "✈", "🗼", "▶", "✦"] as const;

export default function Home() {
  const featuredVideo = youtubeVideos.find((video) => video.featured);
  const secondaryVideos = youtubeVideos.filter((video) => !video.featured);

  return (
    <MotionProvider>
      <main className="min-h-screen overflow-hidden bg-[#fffaf3] text-[#3d3036]">
      <SiteHeader />
      <BirthdayBanner birthDate={birthDate} />

      <section
        id="accueil"
        className="relative isolate min-h-[calc(100svh-72px)] px-5 py-14 sm:px-8 lg:px-10"
      >
        <SoftPattern />
        <FloatingDecorations />
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.03fr_0.97fr]">
          <StaggerContainer className="max-w-2xl pt-8 text-center lg:text-left" stagger={0.12}>
            <RevealCard tapFeedback={false}>
              <p className="section-kicker hero-kicker mx-auto lg:mx-0">Mayssene World</p>
            </RevealCard>
            <RevealCard tapFeedback={false}>
              <h1 className="mt-5 text-5xl font-black leading-[1.02] text-[#46313d] sm:text-6xl lg:text-7xl">
                {hero.title}
              </h1>
            </RevealCard>
            <RevealCard tapFeedback={false}>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-[#725b65] sm:text-xl lg:mx-0">
                {hero.subtitle}
              </p>
            </RevealCard>
            <RevealCard tapFeedback={false}>
              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <a className="primary-action hero-action" href="#univers">
                  {hero.cta}
                </a>
                <a className="secondary-action" href={youtubeChannelUrl} target="_blank" rel="noreferrer">
                  Ma chaîne YouTube
                </a>
              </div>
            </RevealCard>
          </StaggerContainer>

          <RevealSection className="relative mx-auto w-full max-w-[420px]" delay={0.18}>
            <div className="absolute inset-x-8 bottom-2 h-24 rounded-full bg-[#b08978]/15 blur-2xl" />
            <AnimatedAvatar />
          </RevealSection>
        </div>

        <StaggerContainer className="mx-auto mt-10 grid max-w-6xl gap-4 sm:grid-cols-3">
          <RevealCard><HeroNote title="Créative" text="Je monte mes vidéos et j'aime inventer des ambiances." /></RevealCard>
          <RevealCard><HeroNote title="Curieuse" text="J'ai plein de rêves et de nouvelles passions à découvrir." /></RevealCard>
          <RevealCard><HeroNote title="K-Pop mood" text="Des chansons, des chorés et une esthétique qui m'inspirent." /></RevealCard>
        </StaggerContainer>
      </section>

      <Section id="interets" kicker="Aujourd'hui" title="Ce que j'aime en ce moment">
        <StaggerContainer className="grid gap-4 md:grid-cols-5">
          {currentInterests.map((interest) => (
            <RevealCard key={interest.title}><MiniCard {...interest} /></RevealCard>
          ))}
        </StaggerContainer>

        <div className="mt-10">
          <h3 className="text-xl font-bold text-[#46313d]">Demain je pourrais découvrir</h3>
          <StaggerContainer className="mt-4 grid gap-4 md:grid-cols-5">
            {futureInterests.map((interest) => (
              <RevealCard key={interest.title}><MiniCard {...interest} muted /></RevealCard>
            ))}
          </StaggerContainer>
        </div>
      </Section>

      <Section id="univers" kicker="Mon univers" title="Mes mondes préférés">
        <StaggerContainer className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {universeCards.map((card) => (
            <RevealCard key={card.title}>
              <a
                href={card.href}
                className="motion-card group block h-full rounded-[8px] border border-[#ead7df] bg-white/70 p-5 shadow-sm"
              >
                <h3 className="text-lg font-bold text-[#46313d]">{card.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#725b65]">{card.text}</p>
                <span className="mt-5 inline-flex text-sm font-semibold text-[#9b6f2f] transition group-hover:translate-x-1">
                  Explorer →
                </span>
              </a>
            </RevealCard>
          ))}
        </StaggerContainer>
      </Section>

      <Section id="youtube" kicker="Ma chaîne YouTube" title="Je réalise moi-même mes montages vidéos">
        <StaggerContainer className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]" stagger={0.14}>
          {featuredVideo ? <RevealCard><FeaturedVideo video={featuredVideo} /></RevealCard> : null}
          <RevealCard tapFeedback={false}>
            <StaggerContainer className="grid gap-3" stagger={0.06}>
            {secondaryVideos.map((video) => (
              <RevealCard key={video.url}><VideoLink video={video} /></RevealCard>
            ))}
            </StaggerContainer>
          </RevealCard>
        </StaggerContainer>
      </Section>

      <Section id="studio" kicker="Mon studio créatif" title="Comment je crée mes vidéos">
        <div className="timeline-shell">
          <TimelineConnector />
          <StaggerContainer className="timeline-grid grid gap-4 md:grid-cols-4">
          {studioSteps.map((step, index) => (
            <RevealCard key={step.title}>
              <article className="timeline-card motion-card relative h-full rounded-[8px] border border-[#ead7df] bg-white/90 p-5">
                <span className="timeline-number flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#46313d] text-sm font-bold text-white">
                  {index + 1}
                </span>
                <span aria-hidden="true" className="studio-symbol">{studioSymbols[index]}</span>
                <div className="timeline-copy">
                  <h3 className="mt-5 text-lg font-bold text-[#46313d]">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#725b65]">{step.text}</p>
                </div>
              </article>
            </RevealCard>
          ))}
          </StaggerContainer>
        </div>
      </Section>

      <section id="kpop" className="bg-[#f7edf3] px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <RevealSection>
            <p className="section-kicker">Mon univers K-Pop</p>
            <h2 className="mt-4 max-w-3xl text-4xl font-black leading-tight text-[#46313d] sm:text-5xl">
              Les groupes et bias qui m&apos;inspirent
            </h2>
          </RevealSection>

          <KpopGallery title="Mes groupes favoris" items={favoriteGroups} />
          <KpopGallery title="Mes Bias" items={favoriteBias} compact />
        </div>
      </section>

      <Section id="roblox" kicker="Roblox Corner" title="Mon carnet de collection">
        <StaggerContainer className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]" stagger={0.12}>
          <RevealCard>
            <div className="motion-card h-full rounded-[8px] border border-[#ead7df] bg-white/75 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#9c6b83]">
                Jeu préféré
              </p>
              <h3 className="mt-3 text-3xl font-black text-[#46313d]">Brookhaven</h3>
              <p className="mt-4 leading-7 text-[#725b65]">
                J&apos;aime imaginer des scènes, créer des moments et collectionner les petits souvenirs de jeu.
              </p>
            </div>
          </RevealCard>

          <RevealCard tapFeedback={false}>
            <StaggerContainer className="grid h-full gap-4 sm:grid-cols-3" stagger={0.07}>
              {["Captures d'écran", "Moments préférés", "Histoires à inventer"].map((item) => (
                <RevealCard key={item}>
                  <article className="notebook-card motion-card h-full">
                    <span className="text-2xl">✦</span>
                    <h3 className="mt-4 text-lg font-bold text-[#46313d]">{item}</h3>
                    <p className="mt-3 text-sm leading-6 text-[#725b65]">
                      Contenu à compléter avec les souvenirs Roblox préférés.
                    </p>
                  </article>
                </RevealCard>
              ))}
            </StaggerContainer>
          </RevealCard>
        </StaggerContainer>
      </Section>

      <Section id="reves" kicker="Mes rêves" title="Les choses que j&apos;aimerais vivre">
        <StaggerContainer className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {dreams.map((dream, index) => (
            <RevealCard key={dream.title}>
              <article className="motion-card group relative h-full overflow-hidden rounded-[8px] border border-[#ead7df] bg-white/75">
                <span aria-hidden="true" className="dream-floating-icon">{dreamSymbols[index]}</span>
                {dream.visual === "youtube" ? (
                  <div className="flex aspect-[4/3] items-center justify-center bg-[#fff4f4] px-6" aria-label="YouTube">
                    <div className="flex flex-col items-center gap-4">
                      <span className="flex aspect-video w-40 items-center justify-center rounded-[22px] bg-[#ff0033] shadow-[0_12px_30px_rgba(255,0,51,0.22)] sm:w-52 lg:w-28 xl:w-32">
                        <span className="ml-1 block h-0 w-0 border-y-[20px] border-l-[32px] border-y-transparent border-l-white lg:border-y-[14px] lg:border-l-[22px] xl:border-y-[16px] xl:border-l-[26px]" />
                      </span>
                      <span className="text-3xl font-black text-[#0f0f0f] lg:text-xl xl:text-2xl">YouTube</span>
                    </div>
                  </div>
                ) : dream.image ? (
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={dream.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 20vw, 50vw"
                      className={`${dream.imageFit === "contain" ? "bg-white object-contain" : "object-cover"} transition duration-500 group-hover:scale-[1.035]`}
                    />
                  </div>
                ) : null}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-[#46313d]">{dream.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#725b65]">{dream.description}</p>
                  {dream.visual === "youtube" ? <DreamMilestones /> : null}
                </div>
              </article>
            </RevealCard>
          ))}
        </StaggerContainer>
      </Section>

      <section id="futur" className="bg-[#fff6ec] px-5 py-20 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <RevealSection>
            <p className="section-kicker">Quand je serai grande</p>
            <h2 className="mt-4 text-4xl font-black leading-tight text-[#46313d] sm:text-5xl">
              👩‍⚕️ Future pédiatre
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[#725b65]">
              J&apos;aimerais aider les enfants, les écouter et les rassurer. C&apos;est un rêve qui peut grandir avec moi,
              étape par étape.
            </p>
          </RevealSection>

          <RevealSection delay={0.12}>
            <div className="motion-card group relative aspect-[3/2] overflow-hidden rounded-[8px] border border-[#ead7df] bg-white">
              <Image
                src="/pediatre2.jpg"
                alt="Un ours en peluche avec un stéthoscope"
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-[1.025]"
              />
            </div>
          </RevealSection>
        </div>
      </section>

      <Section id="college" kicker="Vers le collège" title="Un souvenir de cette nouvelle étape">
        <div className="timeline-shell school-timeline">
          <TimelineConnector />
          <StaggerContainer className="timeline-grid grid gap-3 md:grid-cols-5">
            {schoolTimeline.map((step, index) => (
              <RevealCard key={step}>
                <article className="timeline-card motion-card h-full rounded-[8px] border border-[#ead7df] bg-white/90 p-5 text-left md:text-center">
                  <span className="timeline-number flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d6b85f] text-sm font-bold text-white md:mx-auto">
                    {index + 1}
                  </span>
                  <div className="timeline-copy">
                    <h3 className="mt-4 text-base font-bold text-[#46313d]">{step}</h3>
                  </div>
                </article>
              </RevealCard>
            ))}
          </StaggerContainer>
        </div>
      </Section>

      <Section id="livre-or" kicker="Livre d'or" title="Des messages à garder près de moi">
        <StaggerContainer className="grid gap-4 md:grid-cols-4" stagger={0.11}>
          {guestbookMessages.map((message, index) => (
            <RevealCard key={`${message.relation}-${message.author}-${index}`}>
              <article className="guestbook-letter motion-card h-full rounded-[8px] border border-[#ead7df] bg-white/75 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#9c6b83]">{message.relation}</p>
                <h3 className="mt-3 text-xl font-bold text-[#46313d]">{message.author}</h3>
                <p className="mt-4 whitespace-pre-line text-sm leading-6 text-[#725b65]">{message.message}</p>
              </article>
            </RevealCard>
          ))}
        </StaggerContainer>
      </Section>

      <footer className="border-t border-[#ead7df] bg-[#46313d] px-5 py-10 text-white sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xl font-bold">&quot;N&apos;arrête jamais de rêver.&quot;</p>
          <div className="flex gap-4 text-sm font-semibold">
            <a href={youtubeChannelUrl} target="_blank" rel="noreferrer" className="hover:text-[#f5d889]">
              YouTube
            </a>
            <a href="#accueil" className="hover:text-[#f5d889]">
              Retour en haut
            </a>
          </div>
        </div>
      </footer>
      </main>
    </MotionProvider>
  );
}

function Section({
  id,
  kicker,
  title,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <RevealSection>
          <p className="section-kicker">{kicker}</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-black leading-tight text-[#46313d] sm:text-5xl">
            {title}
          </h2>
        </RevealSection>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

function SoftPattern() {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(214,184,95,0.18),transparent_28%),radial-gradient(circle_at_82%_30%,rgba(185,163,220,0.22),transparent_30%),linear-gradient(135deg,#fffaf3_0%,#f7edf3_52%,#fff6ec_100%)]" />
      <div className="stars-field absolute inset-0 opacity-55" />
    </div>
  );
}

function HeroNote({ title, text }: { title: string; text: string }) {
  return (
    <article className="motion-card h-full rounded-[8px] border border-white/70 bg-white/62 p-5 shadow-sm backdrop-blur">
      <h2 className="text-lg font-bold text-[#46313d]">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-[#725b65]">{text}</p>
    </article>
  );
}

function MiniCard({
  icon,
  title,
  description,
  muted,
}: {
  icon: string;
  title: string;
  description: string;
  muted?: boolean;
}) {
  return (
    <article className={`motion-card h-full rounded-[8px] border p-5 ${muted ? "border-[#ead7df] bg-[#fff6ec]/70" : "border-[#ead7df] bg-white/75"}`}>
      <span className="text-3xl" aria-hidden="true">
        {icon}
      </span>
      <h3 className="mt-4 text-lg font-bold text-[#46313d]">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-[#725b65]">{description}</p>
    </article>
  );
}

function FeaturedVideo({ video }: { video: YouTubeVideo }) {
  return (
    <article className="youtube-card motion-card h-full overflow-hidden rounded-[8px] border border-[#ead7df] bg-white/75 shadow-sm">
      <div className="aspect-video w-full bg-[#241a20]">
        <iframe
          title={video.title}
          src={toYouTubeEmbedUrl(video.url)}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      <div className="p-5">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#9c6b83]">Vidéo mise en avant</p>
          <span className="creator-badge">Créé par Mayssene</span>
        </div>
        <h3 className="mt-2 text-2xl font-black text-[#46313d]">{video.title}</h3>
        <p className="mt-3 leading-7 text-[#725b65]">{video.description}</p>
      </div>
    </article>
  );
}

function VideoLink({ video }: { video: YouTubeVideo }) {
  return (
    <a
      href={video.url}
      target="_blank"
      rel="noreferrer"
      className="youtube-link motion-card group block h-full rounded-[8px] border border-[#ead7df] bg-white/75 p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9c6b83]">{video.type}</p>
        <span className="creator-badge">Créé par Mayssene</span>
      </div>
      <h3 className="mt-2 text-lg font-bold text-[#46313d]">{video.title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#725b65]">{video.description}</p>
      <span className="mt-3 inline-flex text-sm font-semibold text-[#9b6f2f] transition group-hover:translate-x-1">
        Ouvrir sur YouTube →
      </span>
    </a>
  );
}

function KpopGallery({
  title,
  items,
  compact,
}: {
  title: string;
  items: KpopProfile[];
  compact?: boolean;
}) {
  return (
    <div className="mt-10">
      <RevealSection>
        <h3 className="text-2xl font-black text-[#46313d]">{title}</h3>
      </RevealSection>
      <StaggerContainer className={`mt-5 grid gap-4 ${compact ? "sm:grid-cols-2 lg:grid-cols-5" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
        {items.map((item) => (
          <RevealCard key={item.name}>
            <article className="photocard motion-card group h-full overflow-hidden rounded-[8px] border border-white/80 bg-white/70 shadow-sm">
              <div className={`photocard-image relative overflow-hidden ${compact ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes={compact ? "(min-width: 1024px) 20vw, 50vw" : "(min-width: 1024px) 25vw, 50vw"}
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="photocard-badge">{compact ? "Bias" : "Favori"}</span>
              </div>
              <div className="p-4">
                <h4 className="text-lg font-bold text-[#46313d]">{item.name}</h4>
                <p className="mt-2 text-sm leading-6 text-[#725b65]">{item.description}</p>
              </div>
            </article>
          </RevealCard>
        ))}
      </StaggerContainer>
    </div>
  );
}

function DreamMilestones() {
  return (
    <div className="mt-5" aria-label="Progression symbolique du rêve YouTube">
      <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase text-[#9c6b83]">
        <span>Créer</span>
        <span>Grandir</span>
        <span>1 million</span>
      </div>
      <div className="dream-progress-track">
        <span className="dream-progress-start" />
        <span className="dream-progress-dot left-1/2" />
        <span className="dream-progress-dot right-0" />
      </div>
      <p className="mt-2 text-xs font-semibold text-[#9b6f2f]">Aventure en cours</p>
    </div>
  );
}

function toYouTubeEmbedUrl(url: string) {
  const parsedUrl = new URL(url);
  const watchId = parsedUrl.searchParams.get("v");
  const shortId = parsedUrl.pathname.split("/").filter(Boolean).at(-1);
  const videoId = watchId ?? shortId;

  return `https://www.youtube-nocookie.com/embed/${videoId}`;
}
