import Link from "next/link";
import { CtaBand } from "@/components/SectionParts";
import BlankQuestionnaireDownload from "@/components/BlankQuestionnaireDownload";
import { visaPrices } from "@/lib/visaPrices";
import styles from "./UkVisaPage.module.css";

const services = [
  "консультация и разбор вашей ситуации;",
  "заполнение анкеты DS-160;",
  "запись на собеседование;",
  "оплата консульского сбора.",
];

export default function UsaVisaPage() {
  const prices = visaPrices.usa ?? [];

  return (
    <>
      <section className={styles.hero} aria-labelledby="usa-title">
        <div className="container">
          <div className={styles.heroTop}>
            <div className={styles.heroBrand}>VIZERA <span>/</span> VISA CONSULTING</div>
            <div className={styles.heroCode}>USA</div>
          </div>
          <div className={styles.breadcrumbs}>
            <Link href="/visas">Все направления</Link>
            <span aria-hidden="true">/</span>
            <span>США</span>
          </div>
          <div className={styles.heroSplit}>
            <div>
              <h1 id="usa-title">США</h1>
              <p className={styles.heroIntro}>Америка ближе, чем кажется 🙌</p>
              <Link className="button button-dark" href="#usa-application">Оставить заявку ↗</Link>
            </div>
            <figure className={styles.heroMedia}>
              <img src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/images/destinations/usa.jpg"} alt="Нью-Йорк, США" width={1400} height={960} />
            </figure>
          </div>
        </div>
      </section>

      <section className={"section " + styles.visaOptions} aria-labelledby="usa-categories-title">
        <div className="container">
          <h2 className={styles.sectionTitle} id="usa-categories-title">Категории виз:</h2>
          <div className={styles.optionRow}>
            <div><h3>B1/B2</h3></div>
            <p>— для туризма, частных визитов и деловых поездок.</p>
          </div>
          <div className={styles.optionRow}>
            <div><h3>F-1 / M-1</h3><span>— для учёбы.</span></div>
            <div>
              <p>F-1 — университеты, колледжи, языковые и другие академические программы.</p>
              <p>M-1 — профессиональное и техническое обучение.</p>
            </div>
          </div>
          <div className={styles.optionRow}>
            <div><h3>ESTA</h3></div>
            <p>— электронное разрешение на поездку для тех, кому оно доступно по гражданству.</p>
          </div>
          <div className={styles.optionExtra}>
            <h3>Лотерея Green Card</h3>
            <p>Приём заявок пока не открыт.</p>
          </div>
        </div>
      </section>

      <section className={"section " + styles.documents} aria-labelledby="usa-documents">
        <div className="container">
          <h2 className={styles.sectionTitle} id="usa-documents">Что нужно для получения визы?</h2>
          <p className={styles.documentsLead}>Оформление американской визы отличается от многих других. Не нужно собирать справки с работы и банковские выписки для подтверждения своего финансового положения. Необходимая информация о вас — в анкете и ваших ответах на собеседовании. Консулу не нужно видеть бумаги, чтобы поверить вам. Ему хватит беседы.</p>
          <p className={styles.introEmphasis}>Чем понятнее ваша жизненная ситуация и логичнее цель поездки, тем лучше шансы.</p>
          <div className={styles.documentsContent}>
            <p className={styles.documentsLead}>Но одной хорошо заполненной анкеты недостаточно. Впереди — собеседование с консулом, который и принимает решение по визе.</p>
            <p className={styles.documentsLead}>Результат вы узнаете сразу после беседы.</p>
            <p className={styles.documentsLead}><strong>Для оформления визы понадобятся:</strong></p>
            <ul className={styles.documentList}>
              <li><span>паспорт;</span></li>
              <li><span>фотография в электронном и бумажном виде;</span></li>
              <li>
                <span>Анкета опросник для подготовки заявления DS-160</span>
                <div className={styles.questionnaireActions}>
                  <Link className="button button-dark" href="/questionnaire/usa/">Заполнить онлайн ↗</Link>
                  <BlankQuestionnaireDownload slug="usa" className={styles.downloadButton} />
                </div>
              </li>
              <li><span>документы, подтверждающие цель поездки, при необходимости.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className={"section " + styles.interview} aria-labelledby="usa-interview">
        <div className="container">
          <h2 className={styles.sectionTitle} id="usa-interview">Где проходим собеседование?</h2>
          <p className={styles.interviewIntro}>В стране своего гражданства или проживания. Но!</p>
          <div className={styles.interviewGrid}>
            <article className={styles.interviewCard}>
              <h3>Граждане России</h3>
              <p>Астана (Казахстан), Варшава (Польша) или страна текущего резидентства.</p>
            </article>
            <article className={styles.interviewCard}>
              <h3>Граждане Беларуси</h3>
              <p>Варшава (Польша), Вильнюс (Литва) или страна текущего резидентства.</p>
            </article>
          </div>
        </div>
      </section>

      <section className={"section " + styles.pricing} aria-labelledby="usa-pricing">
        <div className="container">
          <h2 id="usa-pricing" className={styles.sectionTitle}>Стоимость оформления</h2>
          <div className={styles.priceGrid}>
            {prices.map((price) => (
              <div className={styles.priceItem} key={price.label}>
                <span>{price.label}</span>
                <strong>{price.rub.toLocaleString("ru-RU")} ₽</strong>
              </div>
            ))}
          </div>
          <p className={styles.consularFee}><span aria-hidden="true">✓</span> Консульский сбор включён в стоимость.</p>
          <p className={styles.servicesNotice}><strong aria-hidden="true">!</strong> Если полное сопровождение вам не нужно, можно обратиться за отдельной услугой:</p>
          <ul className={styles.serviceRows}>
            {services.map((service) => <li key={service}>{service}</li>)}
          </ul>
        </div>
      </section>

      <div id="usa-application" className={styles.formAnchor}>
        <CtaBand title="Остались вопросы?" description="Нужна консультация или хотите оценить свои шансы на получение визы?" hideEyebrow />
      </div>
    </>
  );
}
