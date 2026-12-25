"use client";

import { CheckCircle2, ExternalLink, Hash } from "lucide-react";
import { useState } from "react";
import { CareerSectionIcon } from "@/components/shared/career-icon";
import { MotionReveal } from "@/components/shared/motion-reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
  CAREER_SECTION_DEFINITIONS,
  sectionHasSubstantiveContent,
} from "@/lib/career-framework";
import { safeExternalUrl } from "@/lib/utils";
import type { CareerSectionKey, CourseCareerFrameworkData } from "@/types";

interface CareerValueSectionsProps {
  careerFramework: CourseCareerFrameworkData;
}

export function CareerValueSections({ careerFramework }: CareerValueSectionsProps) {
  const populatedDefinitions = CAREER_SECTION_DEFINITIONS.filter((def) => {
    const section = careerFramework[def.key];
    if (!section) return false;
    // Only display sections explicitly reviewed & marked Completed by an admin
    if (section.status !== "completed") return false;
    return sectionHasSubstantiveContent(section);
  });

  const hashtags = careerFramework.seo?.hashtags?.filter((t) => t.trim().length > 0) || [];

  const [openItems, setOpenItems] = useState<string[]>(() =>
    populatedDefinitions.length > 0 ? [populatedDefinitions[0].key] : []
  );

  if (populatedDefinitions.length === 0) {
    return null;
  }

  function focusSection(key: CareerSectionKey) {
    setOpenItems((prev) => (prev.includes(key) ? prev : [...prev, key]));
    const el = document.getElementById(`career-section-${key}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <MotionReveal>
      <section
        id="career-pathways"
        className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8"
      >
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            Career Value &amp; Future Pathways
          </p>
          <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Career Opportunities, Industry Connections &amp; Future Pathways
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            Discover how this course can help you develop practical skills, connect with
            industry opportunities, and plan your future.
          </p>
        </div>

        {/* Quick Section Jump Pills */}
        {populatedDefinitions.length > 1 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {populatedDefinitions.map((def) => {
              const isOpen = openItems.includes(def.key);
              return (
                <button
                  key={def.key}
                  type="button"
                  onClick={() => focusSection(def.key)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    isOpen
                      ? "border-blue-200 bg-blue-50 text-blue-700"
                      : "border-slate-200 bg-slate-50/70 text-slate-600 hover:border-blue-200 hover:bg-blue-50/50 hover:text-blue-700"
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-80">{def.number}</span>
                  <span>{def.shortLabel}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Six Expandable Career Value Sections */}
        <Accordion
          type="multiple"
          value={openItems}
          onValueChange={setOpenItems}
          className="mt-6 space-y-3"
        >
          {populatedDefinitions.map((def) => {
            const section = careerFramework[def.key];
            const bullets = section.bullets.filter((b) => b.trim().length > 0);
            const sources = (section.sources || []).filter((s) => s.label.trim().length > 0);
            const subSections = (section.subSections || []).filter(
              (sub) =>
                sub.content.trim().length > 0 ||
                sub.bullets.some((b) => b.trim().length > 0)
            );

            return (
              <AccordionItem
                key={def.key}
                id={`career-section-${def.key}`}
                value={def.key}
                className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-slate-50/30 transition-colors data-[state=open]:border-blue-200/80 data-[state=open]:bg-white"
              >
                <AccordionTrigger className="px-5 py-4 hover:bg-slate-50/80">
                  <div className="flex items-start gap-3.5 pr-3 text-left">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-700/10">
                      <CareerSectionIcon name={def.icon} className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-blue-700">
                        {def.number} · {def.shortLabel}
                      </span>
                      <p className="mt-0.5 text-sm font-bold text-slate-900 sm:text-base">
                        {section.title || def.suggestedHeading}
                      </p>
                    </div>
                  </div>
                </AccordionTrigger>

                <AccordionContent className="px-5 pb-6 pt-4">
                  <div className="space-y-5">
                    {section.summary.trim() && (
                      <p className="rounded-xl border border-blue-100 bg-blue-50/60 px-4 py-3 text-sm font-medium leading-relaxed text-slate-800">
                        {section.summary}
                      </p>
                    )}

                    {/* Daffodil Group approved metrics callout for Section 03 */}
                    {def.key === "daffodilEcosystem" && (
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                          <p className="text-2xl font-extrabold tracking-tight text-blue-700">
                            28 Institutes
                          </p>
                          <p className="mt-0.5 text-xs font-medium text-slate-600">
                            Across the broader Daffodil Group educational ecosystem
                          </p>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                          <p className="text-2xl font-extrabold tracking-tight text-emerald-700">
                            50+ Practical Platforms
                          </p>
                          <p className="mt-0.5 text-xs font-medium text-slate-600">
                            Applied learning, industry exposure, and project environments
                          </p>
                        </div>
                      </div>
                    )}

                    {section.content.trim() && (
                      <div className="whitespace-pre-line text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                        {section.content}
                      </div>
                    )}

                    {/* Structured A / B / C cards for Section 05 */}
                    {subSections.length > 0 && (
                      <div className="grid gap-4 md:grid-cols-3">
                        {subSections.map((sub, idx) => (
                          <div
                            key={idx}
                            className="flex flex-col rounded-xl border border-slate-200 bg-slate-50/60 p-4"
                          >
                            <div className="flex items-center gap-2">
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-600 text-xs font-bold text-white">
                                {String.fromCharCode(65 + idx)}
                              </span>
                              <h3 className="text-sm font-bold text-slate-900">
                                {sub.heading}
                              </h3>
                            </div>
                            {sub.content.trim() && (
                              <p className="mt-2.5 whitespace-pre-line text-xs leading-relaxed text-slate-700 sm:text-[13px]">
                                {sub.content}
                              </p>
                            )}
                            {sub.bullets.filter(Boolean).length > 0 && (
                              <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                                {sub.bullets.filter(Boolean).map((b, bIdx) => (
                                  <li key={bIdx} className="flex items-start gap-2">
                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                                    <span>{b}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Bullet list */}
                    {bullets.length > 0 && (
                      <div className="rounded-xl border border-slate-200/80 bg-white p-4 sm:p-5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          {def.bulletsLabel}
                        </p>
                        <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                          {bullets.map((item, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Sources & Research References */}
                    {sources.length > 0 && (
                      <div className="border-t border-slate-100 pt-3.5">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          Sources &amp; Research References
                        </p>
                        <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
                          {sources.map((src, sIdx) => {
                            const href = safeExternalUrl(src.url);
                            return (
                              <li key={sIdx} className="flex flex-wrap items-center gap-1.5">
                                <span className="font-semibold text-slate-800">
                                  {src.label}
                                </span>
                                {src.date && (
                                  <span className="text-slate-500">({src.date})</span>
                                )}
                                {href && (
                                  <a
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-0.5 font-medium text-blue-700 hover:underline"
                                  >
                                    Reference
                                    <ExternalLink className="h-3 w-3" />
                                  </a>
                                )}
                                {src.note && (
                                  <span className="text-slate-500">— {src.note}</span>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}

                    {/* Discreet policy footnote where relevant */}
                    {(def.key === "jobMarket" ||
                      def.key === "placementService" ||
                      def.key === "daffodilEcosystem" ||
                      def.key === "higherStudies") && (
                      <p className="text-[11px] leading-relaxed text-slate-500">
                        {def.key === "daffodilEcosystem"
                          ? "Note: Access to specific institutes or practical platforms depends on program structure, scheduling, and eligibility."
                          : def.key === "higherStudies"
                          ? "Note: Completing this course strengthens practical readiness; university admissions and third-party certifications have their own eligibility criteria."
                          : "Note: Career outcomes depend on individual effort, prior background, portfolio quality, and market conditions. Skill Jobs provides guidance and support rather than guaranteed placement."}
                      </p>
                    )}

                    {/* Section keywords */}
                    {section.keywords.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {section.keywords.map((kw, kIdx) => (
                          <Badge key={kIdx} variant="secondary" className="text-[11px]">
                            {kw}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>

        {/* Course-Specific Hashtags */}
        {hashtags.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-5">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
              <Hash className="h-3.5 w-3.5" />
              Topics:
            </span>
            {hashtags.map((tag, i) => (
              <span
                key={`${tag}-${i}`}
                className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </section>
    </MotionReveal>
  );
}
