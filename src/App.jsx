import React, { useEffect, useState } from "react";

const Section = ({ title, children }) => (
  <section className="max-w-6xl mx-auto px-4 py-10">
    <h2 className="text-2xl md:text-3xl font-bold mb-6">{title}</h2>
    <div className="grid gap-6">{children}</div>
  </section>
);

const Card = ({ children }) => (
  <div className="glass rounded-2xl p-6 shadow-lg">{children}</div>
);

const Badge = ({ children }) => (
  <span className="inline-block rounded-full border px-3 py-1 text-sm mr-2 mt-2">
    {children}
  </span>
);

function useAPI(endpoint) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    fetch(endpoint)
      .then((res) => res.json())
      .then((json) => {
        if (isMounted) {
          setData(json);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => (isMounted = false);
  }, [endpoint]);

  return { data, loading, error };
}

export default function App() {
  const profile = useAPI("/api/profile");
  const skills = useAPI("/api/skills");
  const experience = useAPI("/api/experience");
  const projects = useAPI("/api/projects");
  const contact = useAPI("/api/contact");

  return (
    <div>
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-30">
          <div className="h-[400px] bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 blur-3xl"></div>
        </div>
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="glass rounded-2xl p-8 md:p-12">
            {profile.loading ? (
              <p>Loading...</p>
            ) : profile.error ? (
              <p>Error: {profile.error}</p>
            ) : (
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                  <h1 className="text-3xl md:text-5xl font-extrabold">
                    {profile.data.name}
                  </h1>
                  <p className="mt-2 text-lg opacity-90">
                    {profile.data.title}
                  </p>
                  <p className="mt-2 opacity-80">{profile.data.summary}</p>
                  <div className="mt-4 opacity-75 text-sm">
                    <span>{profile.data.location}</span> ·{" "}
                    <a href={`mailto:${profile.data.email}`} className="underline">
                      {profile.data.email}
                    </a>
                  </div>
                  <div className="mt-3">
                    {(profile.data.socials || []).map((s, i) => (
                      <a key={i} href={s.url} className="underline mr-3" target="_blank" rel="noreferrer">
                        {s.name}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <a
                    href="../src/assests/resume.pdf" 
                    className="inline-block rounded-xl px-5 py-3 border hover:bg-white/10 transition"
                  >
                    Download Résumé
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <Section title="Skills">
        <Card>
          {skills.loading ? (
            <p>Loading...</p>
          ) : skills.error ? (
            <p>Error: {skills.error}</p>
          ) : (
            <div>
              {(skills.data || []).map((s, i) => (
                <Badge key={i}>{s}</Badge>
              ))}
            </div>
          )}
        </Card>
      </Section>

      <Section title="Experience">
        {experience.loading ? (
          <Card>Loading...</Card>
        ) : experience.error ? (
          <Card>Error: {experience.error}</Card>
        ) : (
          (experience.data || []).map((exp, idx) => (
            <Card key={idx}>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                <div>
                  <h3 className="text-xl font-semibold">{exp.role}</h3>
                  <p className="opacity-80">
                    {exp.company} · {exp.location}
                  </p>
                </div>
                <div className="opacity-60 text-sm">
                  {exp.from} — {exp.to}
                </div>
              </div>
              <ul className="list-disc ml-6 mt-3 space-y-1">
                {(exp.highlights || []).map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </Card>
          ))
        )}
      </Section>

      <Section title="Projects">
        {projects.loading ? (
          <Card>Loading...</Card>
        ) : projects.error ? (
          <Card>Error: {projects.error}</Card>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {(projects.data || []).map((p, i) => (
              <Card key={i}>
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="opacity-80 mt-1">{p.description}</p>
                <div className="mt-3">
                  {(p.tech || []).map((t, idx) => (
                    <Badge key={idx}>{t}</Badge>
                  ))}
                </div>
                {p.modules && (
                  <details className="mt-3">
                    <summary className="cursor-pointer opacity-80">Modules</summary>
                    <ul className="list-disc ml-6 mt-2 space-y-1">
                      {p.modules.map((m, j) => <li key={j}>{m}</li>)}
                    </ul>
                  </details>
                )}
              </Card>
            ))}
          </div>
        )}
      </Section>

      <Section title="Contact">
        {contact.loading ? (
          <Card>Loading...</Card>
        ) : contact.error ? (
          <Card>Error: {contact.error}</Card>
        ) : (
          <Card>
            <p className="opacity-80">I'm open to full-time opportunities.</p>
            <div className="mt-3">
              <p>Email: <a className="underline" href={`mailto:${contact.data.email}`}>{contact.data.email}</a></p>
              <p>Phone: {contact.data.phone}</p>
              <p>City: {contact.data.city}</p>
            </div>
          </Card>
        )}
      </Section>

      <footer className="max-w-6xl mx-auto px-4 py-10 opacity-60 text-sm">
        © {new Date().getFullYear()} Rajkumar R. Built with React, Tailwind, and Node.
      </footer>
    </div>
  );
}
