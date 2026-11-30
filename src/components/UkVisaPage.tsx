import Link from "next/link";
import { CtaBand, Eyebrow } from "@/components/SectionParts";
import BlankQuestionnaireDownload from "@/components/BlankQuestionnaireDownload";
import { visaPrices, formatRub } from "@/lib/visaPrices";
import styles from "./UkVisaPage.module.css";

const documentItems = [
  {
    title: "Паспорта и история поездок.",
    text: "Действующий и предыдущие паспорта, информация о прошлых поездках.",
  },
  {
    title: "Работа и занятость.",
    text: "Справка с работы, документы о бизнесе или самозанятости, подтверждение учёбы или получения пенсии.",
  },
  {
    title: "Финансы.",
    text: "Банковские выписки, сведения о доходах и накоплениях.",
  },
  {
    title: "Семья и имущество.",
    text: "Документы о браке, детях, недвижимости, ипотеке и другие подтверждения связи со страной проживания.",
  },
  {
    title: "Планы на поездку.",
    text: "Приглашения от родственников, друзей или компаний, документы о мероприятиях, обучении и другие подтверждения — в зависимости от цели поездки.",
  },
  {
    title: "Дополнительно для детей.",
    text: "Свидетельство о рождении, согласие родителей при необходимости и другие документы в зависимости от того, с кем путешествует ребёнок.",
  },
];

const stages = [
  "Собираем документы в электронном виде.",
  "Мы готовим документы и подаём онлайн вместе с заявлением.",
  "Вы посещаете визовый центр для сдачи отпечатков пальцев.",
  "Ожидаем решение и помогаем активировать электронную визу (eVisa) после одобрения.",
];

export default function UkVisaPage() {
  const prices = visaPrices.uk ?? [];

  return (
    <>
      <section className={styles.hero} aria-labelledby="uk-page-title">
        <div className="container">
          <div className={styles.heroTop}>
            <div className={styles.heroBrand}>VIZERA <span>/</span> VISA CONSULTING</div>
            <div className={styles.heroCode}>UK</div>
          </div>
          <div className={styles.breadcrumbs}>
            <Link href="/visas">Все направления</Link>
            <span aria-hidden="true">/</span>
            <Link href="/visas#uk-ireland">Великобритания и Ирландия</Link>
          </div>
          <h1 id="uk-page-title">Великобритания</h1>
          <Link className="button button-light" href="#uk-application">Оставить заявку ↗</Link>
        </div>
      </section>

      <section className={`section ${styles.visaOptions}`} aria-labelledby="uk-types-heading">
        <div className="container">
          <Eyebrow>ВАРИАНТЫ ОФОРМЛЕНИЯ</Eyebrow>
          <h2 id="uk-types-heading" className={styles.sectionTitle}>Визы и разрешения</h2>
          <div className={styles.optionRow}>
            <div><h3>Standard Visitor</h3><span>Виза на 6 месяцев, 2 года, 5 или 10 лет</span></div>
            <p>Для краткосрочных поездок: туризм, посещение родственников и друзей, деловые встречи или короткое обучение.</p>
          </div>
          <div className={styles.optionRow}>
            <div><h3>ETA</h3><span>Электронное разрешение на поездку</span></div>
            <p>Для тех, кому оно доступно по гражданству.</p>
          </div>
        </div>
      </section>

      <section className={`section ${styles.documents}`} aria-labelledby="uk-documents-heading">
        <div className="container">
          <div className={styles.documentsIntro}>
            <div>
              <Eyebrow>ПОДГОТОВКА К ПОДАЧЕ</Eyebrow>
              <h2 id="uk-documents-heading" className={styles.sectionTitle}>Что нужно для получения визы?</h2>
            </div>
            <p>Для британской визы важно не только показать, что у вас достаточно денег на поездку, но и подтвердить, откуда вы получаете доход и что связывает вас со страной проживания.</p>
          </div>
          <div className={styles.documentsContent}>
            <ul className={styles.documentList}>
              {documentItems.slice(0, 5).map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </li>
              ))}
              <li className={styles.questionnaireRow}>
                <strong>Анкета-опросник.</strong>
                <span>Для подготовки данных к заполнению британского визового заявления.</span>
                <div className={styles.questionnaireActions}>
                  <Link className="button button-dark" href="/questionnaire/uk/">Заполнить онлайн ↗</Link>
                  <BlankQuestionnaireDownload slug="uk" className={styles.downloadButton} />
                </div>
              </li>
              <li>
                <strong>{documentItems[5].title}</strong>
                <span>{documentItems[5].text}</span>
              </li>
            </ul>
            <p className={styles.note}>Это примерный список. Документы собираем в электронном виде. Всё, что возможно, готовим сразу на английском языке, с остальными переводами помогаем.</p>
          </div>
        </div>
      </section>

      <section className={`section ${styles.steps}`} aria-labelledby="uk-steps-heading">
        <div className="container">
          <Eyebrow>ПОРЯДОК ОФОРМЛЕНИЯ</Eyebrow>
          <h2 id="uk-steps-heading" className={styles.sectionTitle}>С чего начать? Какие этапы?</h2>
          <ol className={styles.stepsList}>
            {stages.map((step, index) => (
              <li key={step}>
                <span className={styles.stepNumber}>{String(index + 1).padStart(2, "0")}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`section ${styles.pricing}`} aria-labelledby="uk-pricing-heading">
        <div className="container">
          <Eyebrow>ТАРИФЫ</Eyebrow>
          <h2 id="uk-pricing-heading" className={styles.sectionTitle}>Стоимость оформления</h2>
          <div className={styles.priceGrid}>
            {prices.map((price) => (
              <div className={styles.priceItem} key={price.label}>
                <span>{price.label}</span>
                <strong>{formatRub(price.rub)}</strong>
              </div>
            ))}
          </div>
          <p className={styles.consularFee}><span aria-hidden="true">✓</span> Консульский сбор включён в стоимость.</p>
        </div>
      </section>

      <section className={styles.notice} aria-labelledby="uk-notice-heading">
        <div className="container">
          <div className={styles.noticeInner}>
            <span className={styles.noticeIcon} aria-hidden="true">!</span>
            <div>
              <h2 id="uk-notice-heading">Важно! Планируйте оформление заранее.</h2>
              <p>Рекомендуем начинать подготовку за 3–4 месяца до поездки.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${styles.story}`} aria-labelledby="uk-story-heading">
        <div className="container">
          <Eyebrow>VIZERA / ВЕЛИКОБРИТАНИЯ</Eyebrow>
          <h2 id="uk-story-heading">И ещё кое-что о британской визе</h2>
          <p className={styles.storyLead}>Британская виза может стать хорошим дополнением к вашей истории путешествий.</p>
          <p>Великобритания внимательно проверяет заявления, поэтому полученная виза и поездки по ней без нарушений могут стать дополнительным плюсом при оформлении виз в другие страны.</p>
        </div>
      </section>

      <div id="uk-application" className={styles.formAnchor}>
        <CtaBand title="Заинтересовала виза? Или остались вопросы?" description="Расскажите о своей поездке, и мы обсудим дальнейшие шаги." hideEyebrow />
      </div>
    </>
  );
}
