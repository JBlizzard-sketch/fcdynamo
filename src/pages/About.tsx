import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, MapPin, ChevronDown, Users, Heart, Target, Star, Sparkles } from "lucide-react";

const milestones = [
  { year: "Pre-2023", title: "Foundation & County Leagues", desc: "FC Dynamo established in Kitui County's lower leagues (County Leagues), building from the grassroots with a focus on local youth talent. Director Hassan Mohammed's vision of 'Number One in Kitui County' took root.", badges: [] },
  { year: "2023/24", title: "Division Two Champions 🏆", desc: "Northern Zone champions with an incredible 78 points! Promoted via a thrilling 4-1 playoff victory over Bumbani Stars FC at Kitui Stadium. Isaac Agogo's injury-time thunderbolt sealed the promotion. 'Tunapanda Division One!'", badges: ["78 Points", "Champions", "Promoted"] },
  { year: "2024/25", title: "Division One Debut", desc: "FC Dynamo enters FKF Division One Zone B, competing against established clubs across Kenya. The foundations for 2025/26 success were laid. 'Tunajenga — we are building!'", badges: ["Div One"] },
  { year: "Oct 2025", title: "Mashujaa Cup Winners 🏆", desc: "Defeated AFC Leopards Youth 1-0 at Ithookwe Stadium. Enoch Ouma converted a 5th-minute penalty. KSh 500,000 prize money won! 'Kitui's Pride!'", badges: ["Cup Winners", "KSh 500K", "Enoch Ouma Hero"] },
  { year: "Feb 2026", title: "Rising to 3rd & Cup Run 🔥", desc: "Currently 3rd in Zone B with 23 points. Advanced to Mozzart Bet Cup Round of 32 after dramatic 4-3 penalty win. GK Brian Machisu saved two pens including a Panenka! 'Ushindi mkubwa!'", badges: ["3rd Place", "23 PTS", "Cup R32", "Machisu Hero"] },
];

const staff = [
  {
    name: "Hassan Mohammed",
    role: "Director",
    bio: "The visionary behind FC Dynamo. His motto 'Number One in Kitui County' has driven the club from County Leagues to Division One. Recognized for contributions to grassroots football.",
    image: "https://res.cloudinary.com/dbwfwuctp/image/upload/hassanrecognition_rjs4ay.jpg",
  },
  {
    name: "Januaris Mwendwa",
    role: "Head Coach",
    bio: "Tactical mastermind whose 4-3-3 system maximizes Dynamo's pace and creativity. Led the team to Division Two title and Mashujaa Cup glory.",
    image: "https://res.cloudinary.com/dbwfwuctp/image/upload/januaris_ggcz3z.jpg",
  },
  {
    name: "Bobori Albert",
    role: "Assistant Coach",
    bio: "Works closely with youth talent, bridging the gap between academy and first team. Key to developing the next generation.",
  },
];

const venues = [
  { name: "Ithookwe Stadium", desc: "Primary home ground, ~5,000–10,000 capacity. Scene of Mashujaa Cup glory.", icon: Trophy },
  { name: "Mkapa Stadium (Kitui Stadium)", desc: "Historic venue — 2024 promotion playoff & 2026 cup penalty heroics.", icon: Trophy, image: "https://res.cloudinary.com/dbwfwuctp/image/upload/mkapafans_rdh4pf.jpg" },
  { name: "Mpaka Stadium", desc: "Alternative home venue in Kitui County for league fixtures.", icon: MapPin },
];

const About = () => {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

  return (
    <main>
      {/* Cinematic Hero */}
      <section className="page-hero">
        <div className="absolute inset-0">
          <img src="https://res.cloudinary.com/dbwfwuctp/image/upload/teaminhomekits_aa5dkm.jpg" alt="FC Dynamo team" className="w-full h-full object-cover" />
          <div className="page-hero-overlay" />
          <div className="absolute inset-0 noise-overlay opacity-40" />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="red-line-wide" />
              <span className="font-accent text-primary text-sm tracking-[0.3em]">EST. KITUI COUNTY</span>
            </div>
            <h1 className="font-display text-6xl md:text-8xl text-primary-foreground text-shadow-hero leading-[0.9] mb-5">
              About <span className="text-gradient-ember">FC Dynamo</span>
            </h1>
            <p className="text-lg text-primary-foreground/60 leading-relaxed">
              Number One in Kitui County. A club built on community, youth development, and the relentless pursuit of footballing excellence.
            </p>
            <p className="text-primary-foreground/30 mt-2 italic font-body">"Winning Mentality" — Akili ya Ushindi.</p>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-background relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="container mx-auto px-4 relative">
          <div className="flex items-center gap-3 mb-12">
            <div className="red-line-wide" />
            <h2 className="font-display text-3xl md:text-5xl text-foreground">Our Journey</h2>
          </div>
          <div className="space-y-0 max-w-3xl">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex gap-6 pb-8 last:pb-0"
              >
                <div className="flex flex-col items-center">
                  <div className={`w-5 h-5 rounded-full shrink-0 transition-colors border-2 ${m.badges.length > 0 ? "bg-primary border-primary shadow-glow" : "bg-muted border-border"}`} />
                  {i < milestones.length - 1 && <div className="w-px flex-1 bg-border/50" />}
                </div>
                <div className="pb-4 flex-1">
                  <button
                    onClick={() => setExpandedIdx(expandedIdx === i ? null : i)}
                    className="flex items-center gap-2 w-full text-left group"
                  >
                    <div className="flex-1">
                      <p className="font-accent text-sm text-primary tracking-[0.2em]">{m.year}</p>
                      <h3 className="font-display text-xl text-foreground mb-1 group-hover:text-primary transition-colors">{m.title}</h3>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${expandedIdx === i ? "rotate-180 text-primary" : ""}`} />
                  </button>

                  <AnimatePresence>
                    {expandedIdx === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="text-muted-foreground text-sm leading-relaxed mt-3 mb-3">{m.desc}</p>
                        {m.badges.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {m.badges.map((b) => (
                              <span key={b} className="text-[9px] font-display tracking-wider bg-primary/10 text-primary px-2.5 py-1 rounded-full border border-primary/20">{b}</span>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {expandedIdx !== i && (
                    <p className="text-muted-foreground text-sm leading-relaxed mt-1 line-clamp-2">{m.desc}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Staff */}
      <section className="section-padding bg-muted/50 relative stripe-pattern">
        <div className="container mx-auto px-4 relative">
          <div className="flex items-center gap-3 mb-12">
            <div className="red-line-wide" />
            <h2 className="font-display text-3xl md:text-5xl text-foreground">Leadership & Staff</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {staff.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="premium-card-glow overflow-hidden"
              >
                <div className="h-64 overflow-hidden group relative">
                  {s.image ? (
                    <img src={s.image} alt={s.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                  ) : (
                    <div className="gradient-hero w-full h-full flex items-center justify-center">
                      <Star className="w-16 h-16 text-primary-foreground/10" />
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-card to-transparent" />
                  {/* Role tag */}
                  <span className="absolute top-3 left-3 text-[9px] font-display tracking-[0.2em] bg-primary/90 text-primary-foreground px-3 py-1.5 rounded-full shadow-glow">{s.role}</span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl text-card-foreground mb-3">{s.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ethos */}
      <section className="section-padding bg-background relative">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/3 rounded-full blur-[120px] pointer-events-none" />
        <div className="container mx-auto px-4 relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="red-line-wide" />
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <h2 className="font-display text-3xl md:text-5xl text-foreground mb-8">Our Ethos</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                <strong className="text-foreground font-display">"Winning Mentality" — "Akili ya Ushindi"</strong> — This is more than a motto. It's the spirit that drives every player, every match, every community initiative.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                FC Dynamo is deeply rooted in Kitui County's footballing culture. We believe in developing homegrown talent, giving young players a platform to pursue professional careers.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                From equipment donations to para-volleyball events, FC Dynamo is committed to being a force for good beyond the pitch. <em className="text-muted-foreground/70">"Jamii yetu ndio msingi wetu" — Our community is our foundation.</em>
              </p>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { icon: Target, label: "Winning Mentality", value: "Akili ya Ushindi" },
                  { icon: Users, label: "Youth First", value: "Vijana Kwanza" },
                  { icon: Heart, label: "Community", value: "Jamii Yetu" },
                ].map((item) => (
                  <motion.div
                    key={item.label}
                    whileHover={{ y: -4 }}
                    className="text-center p-5 bg-muted rounded-xl border border-border/50 hover:border-primary/20 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <p className="font-display text-xs text-foreground">{item.label}</p>
                    <p className="text-[10px] text-muted-foreground italic mt-0.5">{item.value}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <h3 className="font-display text-xl text-foreground mb-5 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" /> Home Grounds
              </h3>
              {venues.map((v) => (
                <motion.div key={v.name} whileHover={{ y: -2 }} className="premium-card overflow-hidden">
                  {v.image && (
                    <img src={v.image} alt={v.name} className="w-full h-40 object-cover" loading="lazy" />
                  )}
                  <div className="p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <v.icon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-display text-foreground">{v.name}</p>
                      <p className="text-sm text-muted-foreground mt-0.5">{v.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}

              <div className="gradient-premium border border-primary/15 rounded-xl p-5 mt-5">
                <p className="font-display text-sm text-primary mb-3 tracking-wider">SOCIAL MEDIA</p>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>📘 <a href="https://www.facebook.com/profile.php?id=100064738485023" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">@Fc Dynamo (23K+ likes)</a></p>
                  <p>📸 <a href="https://www.instagram.com/fc.dynamo.kitui" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">@fc.dynamo.kitui</a></p>
                  <p>🎵 <a href="https://www.tiktok.com/@fcdynamo015" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">@fcdynamo015</a></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
