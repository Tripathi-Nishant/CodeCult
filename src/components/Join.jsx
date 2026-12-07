import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Mail, MessageCircle, Send } from 'lucide-react';
import { Github, Linkedin } from './ui/BrandIcons';
import { site, socials } from '../data/content';
import { MagneticButton } from './ui/MagneticButton';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

const LINKS = [
  { icon: Github, label: 'GitHub org', value: '@codecult', href: socials.github },
  { icon: Linkedin, label: 'LinkedIn', value: '/company/codecult', href: socials.linkedin },
  { icon: MessageCircle, label: 'Discord', value: 'join the server', href: socials.discord },
  { icon: Mail, label: 'Email', value: site.email, href: socials.email },
];

const FIELD =
  'w-full rounded-xl border border-line bg-ink/60 px-4 py-3 text-sm text-chalk placeholder:text-mist/45 transition-colors duration-300 focus:border-cyan/60 focus:outline-none focus-visible:outline-none';

export function Join() {
  const [sent, setSent] = useState(false);

  // UI only — there is no backend. Wire this to an API endpoint when you have one.
  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="join" aria-labelledby="join-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="grad-border relative overflow-hidden rounded-3xl border border-line bg-ink-2/50 p-7 sm:p-10 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber/[0.09] blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan/[0.08] blur-[90px]"
          />

          <div className="relative grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-8">
              <SectionHeading
                id="join-title"
                kicker="join the cult"
                title="Want to build with us?"
                sub="No prior AWS experience required — only a willingness to break things in a sandbox account and write down why. We onboard new members at the start of every semester, and labs are open all year."
              />

              <Reveal delay={0.1}>
                <MagneticButton href={socials.discord} variant="primary">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Join our Discord
                </MagneticButton>
              </Reveal>

              <Reveal stagger={0.07} delay={0.14} as="ul" className="grid gap-2.5 sm:grid-cols-2">
                {LINKS.map(({ icon: Icon, label, value, href }) => (
                  <Reveal.Item as="li" key={label}>
                    <a
                      href={href}
                      target={href.startsWith('mailto') ? undefined : '_blank'}
                      rel="noreferrer noopener"
                      className="group flex items-center gap-3 rounded-xl border border-line bg-white/[0.02] px-4 py-3 transition-colors duration-300 hover:border-amber/40 hover:bg-amber/[0.05]"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
                      <span className="min-w-0 flex-1">
                        <span className="mono-label block text-mist/50">{label}</span>
                        <span className="block truncate text-sm text-chalk">{value}</span>
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-mist transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber"
                        aria-hidden="true"
                      />
                    </a>
                  </Reveal.Item>
                ))}
              </Reveal>
            </div>

            {/* form */}
            <Reveal delay={0.12}>
              <form
                onSubmit={onSubmit}
                className="flex flex-col gap-4 rounded-2xl border border-line bg-ink/40 p-6 sm:p-7"
              >
                <p className="mono-label text-cyan">// say hello</p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="jn-name" className="mono-label mb-2 block text-mist">
                      Name
                    </label>
                    <input
                      id="jn-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Ada Lovelace"
                      className={FIELD}
                    />
                  </div>
                  <div>
                    <label htmlFor="jn-email" className="mono-label mb-2 block text-mist">
                      Email
                    </label>
                    <input
                      id="jn-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@college.edu"
                      className={FIELD}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="jn-interest" className="mono-label mb-2 block text-mist">
                    Track you’re curious about
                  </label>
                  <select id="jn-interest" name="interest" defaultValue="Serverless" className={FIELD}>
                    <option>Serverless</option>
                    <option>Data engineering</option>
                    <option>DevOps / containers</option>
                    <option>Security &amp; IAM</option>
                    <option>Still deciding</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="jn-msg" className="mono-label mb-2 block text-mist">
                    Message
                  </label>
                  <textarea
                    id="jn-msg"
                    name="message"
                    rows={4}
                    required
                    placeholder="What do you want to build?"
                    className={`${FIELD} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  data-cursor="grow"
                  className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-amber px-5 py-3.5 font-display text-sm font-semibold text-ink transition-all duration-300 hover:bg-amber-soft hover:shadow-[0_10px_40px_-10px_rgba(255,153,0,0.7)]"
                >
                  {sent ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Thanks — we’ll be in touch
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send message
                    </>
                  )}
                </button>

                <motion.p
                  animate={{ opacity: sent ? 1 : 0.6 }}
                  role="status"
                  aria-live="polite"
                  className="text-center font-mono text-[0.7rem] text-mist/60"
                >
                  {sent
                    ? 'Message captured locally — this demo form has no backend yet.'
                    : 'This form is UI-only; connect it to an endpoint to go live.'}
                </motion.p>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
