"use client";

import { useState } from "react";
import { countryQuestionnaires } from "@/lib/countryQuestionnaires";

export default function BlankQuestionnaireDownload({ slug, className }: { slug: string; className?: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleDownload() {
    const questionnaire = countryQuestionnaires[slug];
    if (!questionnaire || loading) return;
    setLoading(true);
    setError("");
    try {
      const { Document, HeadingLevel, Packer, Paragraph, TextRun } = await import("docx");
      const sections = [
        new Paragraph({ text: "ОПРОСНЫЙ ЛИСТ VIZERA", heading: HeadingLevel.TITLE }),
        new Paragraph({ text: questionnaire.country, spacing: { after: 240 } }),
        ...questionnaire.groups.flatMap((group) => [
          new Paragraph({ text: group.title, heading: HeadingLevel.HEADING_1, spacing: { before: 240, after: 140 } }),
          ...group.questions.map((question) => new Paragraph({
            children: [
              new TextRun({ text: question.label, bold: true }),
              new TextRun({ text: "\nОтвет: ______________________________________" }),
            ],
            spacing: { after: 190 },
          })),
        ]),
        new Paragraph({ text: "Опросник VIZERA для подготовки; не является официальной визовой анкетой." }),
      ];
      const doc = new Document({
        creator: "VIZERA",
        title: "Опросный лист VIZERA — " + questionnaire.country,
        sections: [{ properties: {}, children: sections }],
      });
      const blob = await Packer.toBlob(doc);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "vizera-questionnaire-" + slug + "-blank.docx";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 30000);
    } catch {
      setError("Не удалось создать файл. Опросник можно заполнить онлайн.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button className={className} type="button" onClick={handleDownload} disabled={loading}>
        {loading ? "Создаём Word…" : "Скачать Word ↓"}
      </button>
      {error && <span role="status">{error}</span>}
    </>
  );
}
