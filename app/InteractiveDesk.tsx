"use client";
/* eslint-disable @next/next/no-img-element */

import type { FormEvent } from "react";
import { useState } from "react";
import { deskItems, projectDetails } from "./portfolioData";

export function InteractiveDesk() {
  const [activeId, setActiveId] = useState("about");
  const [panelOpen, setPanelOpen] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [messageForm, setMessageForm] = useState({
    name: "",
    email: "",
    content: "",
  });
  const [contactOpen, setContactOpen] = useState(false);
  const [messageStatus, setMessageStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");
  const [experienceQuery, setExperienceQuery] = useState("");
  const [resumeQuestion, setResumeQuestion] = useState("");
  const [resumeAnswer, setResumeAnswer] = useState("");
  const activeItem =
    deskItems.find((item) => item.id === activeId) ?? deskItems[0];
  const activeProject = activeProjectId
    ? projectDetails.find((project) => project.id === activeProjectId)
    : null;
  const normalizedExperienceQuery = experienceQuery.trim().toLowerCase();
  const visibleExperienceEntries = activeItem.experienceEntries
    ? activeItem.experienceEntries.filter((entry) => {
        if (!normalizedExperienceQuery) return true;

        const searchableText = [
          entry.role,
          entry.organization,
          entry.location,
          entry.period,
          entry.summary,
          ...entry.focus,
          ...(entry.tags ?? []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableText.includes(normalizedExperienceQuery);
      })
    : [];

  const openItem = (itemId: string) => {
    setActiveId(itemId);
    setPanelOpen(true);
    if (itemId === "projects") setActiveProjectId(null);
    if (itemId !== "experience") setExperienceQuery("");
    if (itemId !== "resume") {
      setResumeQuestion("");
      setResumeAnswer("");
    }
  };

  const answerResumeQuestion = (question: string) => {
    const resumeProfile = activeItem.resumeProfile;
    if (!resumeProfile) return;

    const normalizedQuestion = question.trim().toLowerCase();
    if (!normalizedQuestion) {
      setResumeAnswer("Ask a question about Harvey's resume first.");
      return;
    }

    const matchedAnswer = resumeProfile.qa.find((item) =>
      item.keywords.some((keyword) => normalizedQuestion.includes(keyword)),
    );

    setResumeAnswer(
      matchedAnswer?.answer ??
        "Based on the resume, Harvey's profile combines computer science, data analysis, workflow automation, manufacturing operations, avionics maintenance, and research computing. A good follow-up question could focus on software fit, consulting fit, technical skills, or strongest projects.",
    );
  };

  const submitMessage = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessageStatus("sending");

    const topic =
      activeItem.id === "projects" && activeProject
        ? `${activeItem.label} / ${activeProject.title}`
        : activeItem.label;

    const response = await fetch("/api/messages", {
      body: JSON.stringify({ ...messageForm, topic }),
      headers: { "content-type": "application/json" },
      method: "POST",
    });

    if (!response.ok) {
      setMessageStatus("error");
      return;
    }

    setMessageForm({ name: "", email: "", content: "" });
    setMessageStatus("sent");
  };

  return (
    <main className={`deskShell ${panelOpen ? "drawerOpen" : ""}`}>
      <div className="deskShade" aria-hidden="true" />

      <header className="deskIdentity" aria-label="Portfolio identity">
        <span className="identityMark" aria-hidden="true">
          HJ
        </span>
        <div>
          <p>Harvey Ji</p>
          <h1>Software for real-world systems.</h1>
          <span>CS @ UW-Madison · systems-minded software · research computing</span>
        </div>
      </header>

      <button
        aria-label="Close details"
        className="deskCloseLayer"
        onClick={() => setPanelOpen(false)}
        type="button"
      />

      <nav className="deskHotspots" aria-label="Desk object navigation">
        {deskItems.map((item) => (
          <button
            aria-pressed={panelOpen && activeItem.id === item.id}
            className={`deskObject ${item.id}`}
            key={item.id}
            onClick={() => openItem(item.id)}
            type="button"
          >
            <span>{item.label}</span>
            <em>{item.object}</em>
          </button>
        ))}
      </nav>

      <section
        aria-hidden={!panelOpen}
        aria-live="polite"
        className={`deskDrawer ${panelOpen ? "isOpen" : ""}`}
      >
        <button
          aria-label="Close details"
          className="drawerClose"
          onClick={() => setPanelOpen(false)}
          type="button"
        >
          Close
        </button>

        <div className="drawerContent" key={activeItem.id}>
          <div className="panelTopline">
            <span>{activeItem.label}</span>
            <strong>{activeItem.object}</strong>
          </div>

          <h2>{activeItem.title}</h2>
          <p>{activeItem.intro}</p>

          {activeItem.experienceEntries ? (
            <label className="experienceSearch">
              <span>Search experience</span>
              <input
                aria-label="Search experience"
                onChange={(event) => setExperienceQuery(event.target.value)}
                placeholder="Search role, company, system, tool..."
                type="search"
                value={experienceQuery}
              />
            </label>
          ) : activeItem.aboutProfile ||
            activeItem.resumeProfile ||
            activeItem.awardsProfile ? null : (
            <div className="noteRow">
              {activeItem.notes.map((note) => (
                <span key={note}>{note}</span>
              ))}
            </div>
          )}

          {activeItem.id === "projects" ? (
            <p className="projectPrompt">
              Choose a project to view details and supporting materials.
            </p>
          ) : activeItem.experienceEntries ||
            activeItem.aboutProfile ||
            activeItem.resumeProfile ||
            activeItem.awardsProfile ? null : (
            <ul>
              {activeItem.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          )}

          {activeItem.experienceEntries ? (
            <div className="experienceTimeline">
              {visibleExperienceEntries.length ? (
                visibleExperienceEntries.map((entry) => (
                  <details className="experienceCard" key={entry.role}>
                    <summary>
                      <div className="experienceHeader">
                        <div>
                          <span>{entry.period}</span>
                          <h3>{entry.role}</h3>
                          <p>
                            {entry.organization}
                            {entry.location ? ` · ${entry.location}` : ""}
                          </p>
                        </div>
                      </div>
                      {entry.tags ? (
                        <div className="experienceTags">
                          {entry.tags.map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>
                      ) : null}
                    </summary>
                    <div className="experienceExpanded">
                      <p className="experienceSummary">{entry.summary}</p>
                      <ul>
                        {entry.focus.map((focus) => (
                          <li key={focus}>{focus}</li>
                        ))}
                      </ul>
                    </div>
                  </details>
                ))
              ) : (
                <p className="experienceEmpty">
                  No matching experience found.
                </p>
              )}
            </div>
          ) : (
            null
          )}

          {activeItem.aboutProfile ? (
            <div className="aboutProfile">
              <figure className="aboutPhoto">
                <img alt="Harvey Ji portrait" src={activeItem.aboutProfile.image} />
              </figure>

              <div className="aboutStory">
                {activeItem.aboutProfile.story.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="aboutLists">
                <section>
                  <h3>Current Focus</h3>
                  <ul>
                    {activeItem.aboutProfile.currentFocus.map((focus) => (
                      <li key={focus}>{focus}</li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h3>Areas of Interest</h3>
                  <div className="aboutInterestGrid">
                    {activeItem.aboutProfile.interests.map((interest) => (
                      <span key={interest}>{interest}</span>
                    ))}
                  </div>
                </section>
              </div>

              <section className="bringTable">
                <h3>What I Bring</h3>
                <div>
                  {activeItem.aboutProfile.bring.map((item) => (
                    <article key={item.area}>
                      <strong>{item.area}</strong>
                      <p>{item.value}</p>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          ) : null}

          {activeItem.awardsProfile ? (
            <div className="awardsBoard">
              {activeItem.awardsProfile.groups.map((group) => (
                <article className="awardGroup" key={group.title}>
                  <div className="awardGroupHeader">
                    <div>
                      <span>{group.category}</span>
                      <h3>{group.title}</h3>
                      <p>
                        {group.issuer} · {group.period}
                      </p>
                    </div>
                  </div>
                  <div className="awardGroupBody">
                    <p>{group.summary}</p>
                    {group.items ? (
                      <div className="awardMiniList">
                        {group.items.map((item) => (
                          <article key={item.name}>
                            <strong>{item.name}</strong>
                            <span>
                              {item.issuer ?? group.issuer} · {item.date}
                            </span>
                          </article>
                        ))}
                      </div>
                    ) : null}
                    {group.evidenceHref ? (
                      group.evidenceType === "image" ? (
                        <figure className="awardEvidence">
                          <img
                            alt={`${group.title} evidence`}
                            src={group.evidenceHref}
                          />
                          <figcaption>
                            <a
                              href={group.evidenceHref}
                              rel="noreferrer"
                              target="_blank"
                            >
                              View full image
                            </a>
                          </figcaption>
                        </figure>
                      ) : (
                        <a
                          href={group.evidenceHref}
                          rel="noreferrer"
                          target="_blank"
                        >
                          View evidence
                        </a>
                      )
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          ) : null}

          {activeItem.resumeProfile ? (
            <div className="resumeDesk">
              <div className="resumeSwitcher">
                {activeItem.resumeProfile.versions.map((version) => (
                  <article
                    className="resumeVersionCard"
                    key={version.id}
                  >
                    <strong>{version.label}</strong>
                    <span>{version.context}</span>
                    <div>
                      <a
                        href={version.href}
                        rel="noreferrer"
                        target="_blank"
                      >
                        Open in new tab
                      </a>
                      <a download href={version.href}>
                        Download
                      </a>
                    </div>
                  </article>
                ))}
              </div>

              <section className="resumeAsk">
                <div>
                  <span>Quick resume guide</span>
                  <h3>Ask a focused question</h3>
                </div>
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    answerResumeQuestion(resumeQuestion);
                  }}
                >
                  <input
                    aria-label="Ask a question about Harvey's resume"
                    onChange={(event) => setResumeQuestion(event.target.value)}
                    placeholder='Try "Why software roles?" or "Why consulting roles?"'
                    value={resumeQuestion}
                  />
                  <button type="submit">Ask</button>
                </form>
                <div className="resumeQuestionChips">
                  {activeItem.resumeProfile.qa.slice(0, 4).map((item) => (
                    <button
                      key={item.label}
                      onClick={() => {
                        setResumeQuestion(item.label);
                        answerResumeQuestion(item.label);
                      }}
                      type="button"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                {resumeAnswer ? (
                  <p className="resumeAnswer">{resumeAnswer}</p>
                ) : null}
              </section>
            </div>
          ) : null}

          {activeItem.sections &&
          activeItem.id !== "projects" &&
          !activeItem.experienceEntries &&
          !activeItem.aboutProfile &&
          !activeItem.resumeProfile &&
          !activeItem.awardsProfile ? (
            <div className="detailSections">
              {activeItem.sections.map((section) => (
                <article key={section.heading}>
                  <h3>{section.heading}</h3>
                  <p>{section.body}</p>
                </article>
              ))}
            </div>
          ) : null}

          {activeItem.id === "projects" ? (
            <div className="projectExplorer">
              {projectDetails.map((project) => {
                const isExpanded = activeProjectId === project.id;
                const approachVisual = project.visuals?.find(
                  (visual) => visual.section === "approach",
                );
                const resultVisual = project.visuals?.find(
                  (visual) => visual.section === "result",
                );

                return (
                  <article
                    className={`projectAccordionItem ${isExpanded ? "isExpanded" : ""}`}
                    key={project.id}
                  >
                    <button
                      aria-expanded={isExpanded}
                      className="projectAccordionToggle"
                      onClick={() =>
                        setActiveProjectId((current) =>
                          current === project.id ? null : project.id,
                        )
                      }
                      type="button"
                    >
                      <span>{project.context}</span>
                      <strong>{project.title}</strong>
                      <em>{project.summary}</em>
                    </button>

                    <div className="projectAccordionPanel">
                      <div className="projectAccordionInner">
                        <img
                          alt=""
                          className={[
                            "projectHeroImage",
                            project.imageLayout === "cover" ? "isCover" : "",
                            project.imageAspect
                              ? `is${project.imageAspect[0].toUpperCase()}${project.imageAspect.slice(1)}`
                              : "",
                          ]
                            .filter(Boolean)
                            .join(" ")}
                          src={project.image}
                          style={
                            project.imagePosition
                              ? { objectPosition: project.imagePosition }
                              : undefined
                          }
                        />
                        <div className="projectMeta">
                          {project.tags.map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>
                        <section className="projectOverview">
                          <h3>Overview</h3>
                          <p>{project.overview}</p>
                        </section>
                        <dl>
                          <div>
                            <dt>Problem</dt>
                            <dd>{project.problem}</dd>
                          </div>
                          <div>
                            <dt>Approach</dt>
                            <dd>
                              <p>{project.approach}</p>
                              {approachVisual ? (
                                <figure className="projectInlineFigure">
                                  <img
                                    alt={approachVisual.alt}
                                    src={approachVisual.image}
                                  />
                                  <figcaption>
                                    {approachVisual.caption}
                                  </figcaption>
                                </figure>
                              ) : null}
                            </dd>
                          </div>
                          <div>
                            <dt>Result</dt>
                            <dd>
                              <p>{project.outcome}</p>
                              {resultVisual ? (
                                <figure className="projectInlineFigure">
                                  <img
                                    alt={resultVisual.alt}
                                    src={resultVisual.image}
                                  />
                                  <figcaption>{resultVisual.caption}</figcaption>
                                </figure>
                              ) : null}
                            </dd>
                          </div>
                          {project.impact ? (
                            <div>
                              <dt>Impact</dt>
                              <dd>{project.impact}</dd>
                            </div>
                          ) : null}
                        </dl>
                        <div className="evidenceShelf">
                          <h3>Evidence / files</h3>
                          <div className="fileRow">
                            {project.files.map((file) => (
                              <a href={file.href} key={file.label}>
                                {file.label}
                              </a>
                            ))}
                          </div>
                          {project.abstract ? (
                            <details className="abstractDisclosure">
                              <summary>Research abstract</summary>
                              <div>
                                <h4>{project.abstract.title}</h4>
                                <p>{project.abstract.body}</p>
                                {project.abstract.keywords ? (
                                  <span>{project.abstract.keywords}</span>
                                ) : null}
                              </div>
                            </details>
                          ) : null}
                          {project.artifacts ? (
                            <div className="artifactRow">
                              {project.artifacts.map((artifact) =>
                                artifact.href ? (
                                  <a
                                    className="artifactCard"
                                    href={artifact.href}
                                    key={artifact.label}
                                  >
                                    <span>{artifact.label}</span>
                                    <code>{artifact.value}</code>
                                  </a>
                                ) : (
                                  <div
                                    className="artifactCard"
                                    key={artifact.label}
                                  >
                                    <span>{artifact.label}</span>
                                    <code>{artifact.value}</code>
                                  </div>
                                ),
                              )}
                            </div>
                          ) : null}
                          {project.promptExamples ? (
                            <div className="promptExampleShelf">
                              <h3>Prompt engineering examples</h3>
                              {project.promptExamples.map((example) => (
                                <article key={example.label}>
                                  <span>{example.label}</span>
                                  <code>{example.prompt}</code>
                                </article>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : null}

          <div className="contactBlock" id="contact-form">
            <button
              aria-controls="message-space"
              aria-expanded={contactOpen}
              className="contactToggle"
              onClick={() => setContactOpen((current) => !current)}
              type="button"
            >
              <span>Questions or follow-up?</span>
              <strong>{contactOpen ? "Hide note space" : "Leave a note"}</strong>
            </button>

            <div
              className={`messageSpace ${contactOpen ? "isExpanded" : ""}`}
              id="message-space"
            >
              <div className="messageSpaceInner">
                <p>
                  Leave a quick note here. It will be saved privately for
                  Harvey to review.
                </p>
                <form className="messageForm" onSubmit={submitMessage}>
                  <div className="messageFields">
                    <label>
                      <span>Name</span>
                      <input
                        autoComplete="name"
                        onChange={(event) =>
                          setMessageForm((current) => ({
                            ...current,
                            name: event.target.value,
                          }))
                        }
                        placeholder="Your name"
                        value={messageForm.name}
                      />
                    </label>
                    <label>
                      <span>Email</span>
                      <input
                        autoComplete="email"
                        onChange={(event) =>
                          setMessageForm((current) => ({
                            ...current,
                            email: event.target.value,
                          }))
                        }
                        placeholder="Optional"
                        type="email"
                        value={messageForm.email}
                      />
                    </label>
                  </div>
                  <label>
                    <span>Message</span>
                    <textarea
                      onChange={(event) =>
                        setMessageForm((current) => ({
                          ...current,
                          content: event.target.value,
                        }))
                      }
                      placeholder="Write a short note..."
                      required
                      rows={4}
                      value={messageForm.content}
                    />
                  </label>
                  <button
                    className="panelCta"
                    disabled={messageStatus === "sending"}
                    type="submit"
                  >
                    {messageStatus === "sending" ? "Saving..." : "Leave Note"}
                  </button>
                  <em>
                    {messageStatus === "sent"
                      ? "Saved. Thanks for leaving a note."
                      : messageStatus === "error"
                        ? "Message storage is not configured on this mirror yet."
                        : "Stored in the portfolio message database."}
                  </em>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
