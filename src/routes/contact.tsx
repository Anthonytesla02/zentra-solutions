import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { MapPin, Mail, Phone, Clock, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { PageHero } from "@/components/site/Layout";
import { company, services } from "@/components/site/data";
import { meta } from "@/components/site/meta";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact-schema";

export const Route = createFileRoute("/contact")({
  head: () => meta("Contact Zentra Solutions — Start Your Project", "Get in touch with Zentra Solutions in Afienya, Accra to discuss your website, app or AI project."),
  component: Contact,
});

const field = "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-hidden focus:border-primary";

function Contact() {
  const send = useServerFn(submitContact);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const m = useMutation({
    mutationFn: send,
    onSuccess: (r) => (r.ok ? setDone(true) : toast.error("We couldn't send your message. Please try again.")),
    onError: () => toast.error("We couldn't send your message. Please try again."),
  });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const raw = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) errs[String(i.path[0])] = i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    m.mutate({ data: parsed.data });
  }

  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk about your project." text="Share a few details and our team will get back to you." />
      <section className="mx-auto grid max-w-6xl gap-8 px-5 pb-24 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          {[[MapPin, "Visit us", company.address], [Mail, "Email", company.email], [Phone, "Call", company.phone], [Clock, "Hours", "Mon – Fri, 8:00 – 17:00 GMT"]].map(([I, t, v]) => {
            const Icon = I as typeof MapPin;
            return (
              <div key={t as string} className="flex gap-4 rounded-2xl border border-border bg-card p-5">
                <Icon className="h-5 w-5 shrink-0 text-primary" />
                <div className="min-w-0"><p className="text-sm text-muted-foreground">{t as string}</p><p className="font-medium">{v as string}</p></div>
              </div>
            );
          })}
          <iframe title="Map of Afienya, Accra" className="h-64 w-full rounded-2xl border border-border" loading="lazy"
            src="https://www.google.com/maps?q=Apolonia+Road,+Afienya,+Ghana&output=embed" />
        </div>
        <div className="rounded-3xl border border-border bg-card p-7 md:p-10">
          {done ? (
            <div className="py-16 text-center">
              <CheckCircle2 className="mx-auto h-14 w-14 text-primary" />
              <h2 className="mt-5 font-display text-2xl font-bold">Message sent</h2>
              <p className="mt-2 text-muted-foreground">Thanks for reaching out. We'll be in touch soon.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
              <F label="Full name" name="name" err={errors["name"]} />
              <F label="Email" name="email" type="email" err={errors["email"]} />
              <F label="Company (optional)" name="company" />
              <label className="grid gap-2 text-sm">Service
                <select name="service" className={field} defaultValue="">
                  <option value="">Choose a service</option>
                  {services.map((s) => <option key={s.title}>{s.title}</option>)}
                  <option>Other</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm sm:col-span-2">Budget (optional)
                <select name="budget" className={field} defaultValue="">
                  <option value="">Not sure yet</option>
                  <option>Under GH₵10,000</option><option>GH₵10,000 – 50,000</option><option>GH₵50,000 – 150,000</option><option>Above GH₵150,000</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm sm:col-span-2">Project details
                <textarea name="message" rows={5} className={field} />
                {errors["message"] && <span className="text-destructive">{errors["message"]}</span>}
              </label>
              <button disabled={m.isPending} className="rounded-full bg-gradient-primary px-7 py-3 font-semibold text-primary-foreground shadow-glow disabled:opacity-60 sm:col-span-2">
                {m.isPending ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

function F({ label, name, type = "text", err }: { label: string; name: string; type?: string; err?: string | undefined }) {
  return (
    <label className="grid gap-2 text-sm">{label}
      <input name={name} type={type} className={field} />
      {err && <span className="text-destructive">{err}</span>}
    </label>
  );
}
