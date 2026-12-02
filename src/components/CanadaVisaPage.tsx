import Link from "next/link";
import { CtaBand, Eyebrow } from "@/components/SectionParts";
import BlankQuestionnaireDownload from "@/components/BlankQuestionnaireDownload";
import { visaPrices, formatRub } from "@/lib/visaPrices";
import styles from "./UkVisaPage.module.css";

const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const visaTypes = [
  {
    label: "Temporary Resident Visa (TRV)",
    subtitle: "Гостевая и туристическая виза",
    description: "Для туризма, посещения друзей и родственников, деловых поездок.",
  },
  {
    label: "eTA",
    subtitle: "Электронное разрешение на поездку",
    description: "Для тех, кому оно доступно по гражданству и условиям въезда. Это не то же самое, что гостевая виза.",
  },
];

const stages = [
  "Собираете документы в электронном виде.",
  "Мы готовим заявление и подаём его онлайн вместе с документами.",
  "Вы посещаете визовый центр для сдачи биометрии, если она требуется.",
  "Ожидаем решение по визе и, после запроса от визового ведомства, передаём паспорт для вклейки визы.",
];

export default function CanadaVisaPage() {
  const price = visaPrices.canada?.[0];

  return (
    <>
      <section className={styles.hero} aria-labelledby="canada-page-title">
        <div className="container">
          <div className={styles.heroTop}>
            <div className={styles.heroBrand}>VIZERA <span>/</span> VISA CONSULTING</div>
            <div className={styles.heroCode}>CANADA</div>
          </div>
          <div className={styles.breadcrumbs}>
            <Link href="/visas">Все направления</Link>
            <span aria-hidden="true">/</span>
            <Link href="/visas#americas">Северная и Южная Америка</Link>
          </div>
          <div className={styles.heroSplit}>
            <div>
              <h1 id="canada-page-title">Канада</h1>
              <p className={styles.heroIntro}>Поможем разобраться с оформлением визы и подготовкой документов для вашей поездки.</p>
              <Link className="button button-dark" href="#canada-application">Оставить заявку ↗</Link>
            </div>
            <figure className={styles.heroMedia}>
              <img src={assetBasePath + "/images/destinations/canada.jpg"} alt="Канада" width={1400} height={960} />
            </figure>
          </div>
        </div>
      </section>

      <section className={`section ${styles.visaOptions}`} aria-labelledby="canada-types-heading">
        <div className="container">
          <Eyebrow>ВАРИАНТЫ ОФОРМЛЕНИЯ</Eyebrow>
          <h2 className={styles.sectionTitle} id="canada-types-heading">Визы и разрешения</h2>
          {visaTypes.map((option) => (
            <div className={styles.optionRow} key={option.label}>
              <div><h3>{option.label}</h3><span>{option.subtitle}</span></div>
              <p>{option.description}</p>
            </div>
          ))}
          <p className={styles.priceFootnote}>
            Проверить, нужна ли вам виза или eTA, можно на{" "}
            <a className={styles.officialLink} href="https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/check-visa-eta.html" target="_blank" rel="noopener noreferrer">официальном сайте Канады ↗</a>.
          </p>
        </div>
      </section>

      <section className={`section ${styles.documents}`} aria-labelledby="canada-documents-heading">
        <div className="container">
          <Eyebrow>ДОКУМЕНТЫ И ПОДГОТОВКА</Eyebrow>
          <h2 className={styles.sectionTitle} id="canada-documents-heading">Что нужно для получения визы?</h2>
          <p className={styles.documentsLead}>Если кратко — нужно собрать максимально подробную информацию о себе.</p>
          <div className={styles.documentsContent}>
            <ul className={styles.documentList}>
              <li>
                <strong>Паспорта и история поездок.</strong>
                <span>Действующий паспорт и информация о предыдущих поездках.</span>
              </li>
              <li>
                <strong>Работа, финансы, семья и имущество.</strong>
                <span>Документы о занятости, доходах, семейных обстоятельствах и связях со страной проживания.</span>
              </li>
              <li>
                <strong>Детали планируемой поездки.</strong>
                <span>Цель визита, предполагаемые даты, маршрут, проживание и принимающая сторона, если есть.</span>
              </li>
              <li className={styles.questionnaireRow}>
                <strong>Заполненная анкета-опросник.</strong>
                <span>Опросник VIZERA поможет собрать данные для подготовки канадского визового заявления.</span>
                <div className={styles.questionnaireActions}>
                  <Link className="button button-dark" href="/questionnaire/canada/">Заполнить онлайн ↗</Link>
                  <BlankQuestionnaireDownload slug="canada" className={styles.downloadButton} />
                </div>
              </li>
              <li>
                <strong>Дополнительно для детей.</strong>
                <span>Свидетельство о рождении, согласие родителей при необходимости и другие документы в зависимости от того, с кем путешествует ребёнок.</span>
              </li>
            </ul>
            <p className={styles.note}>Это примерный список. Документы собираем в электронном виде. Всё, что возможно, готовим сразу на английском языке, с остальными переводами помогаем. Точный комплект зависит от вашей ситуации и требований визового ведомства.</p>
          </div>
        </div>
      </section>

      <section className={`section ${styles.steps}`} aria-labelledby="canada-steps-heading">
        <div className="container">
          <Eyebrow>ПОРЯДОК ОФОРМЛЕНИЯ</Eyebrow>
          <h2 className={styles.sectionTitle} id="canada-steps-heading">С чего начать?</h2>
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

      <section className={`section ${styles.interview}`} aria-labelledby="canada-passport-heading">
        <div className="container">
          <Eyebrow>ВАЖНЫЙ НЮАНС</Eyebrow>
          <h2 className={styles.sectionTitle} id="canada-passport-heading">Куда сдавать паспорт на вклейку визы?</h2>
          <p className={styles.introEmphasis}>С 28 января 2026 года визовые центры Канады в России больше не принимают паспорта и документы.</p>
          <p className={styles.interviewIntro}>После одобрения заявления и получения соответствующего запроса паспорт можно передать в визовый центр другой страны, который принимает документы на вклейку. Это может быть не тот центр, в котором вы сдавали биометрию. Порядок отправки и дополнительные расходы зависят от выбранного центра и страны подачи.</p>
          <p className={styles.interviewNote}>
            Перед отправкой обязательно проверяйте действующие инструкции:{" "}
            <a className={styles.officialLink} href="https://www.canada.ca/en/immigration-refugees-citizenship/corporate/contact-ircc/offices/find-visa-application-centre.html" target="_blank" rel="noopener noreferrer">официальный список визовых центров Канады ↗</a>.
          </p>
        </div>
      </section>

      <section className={`section ${styles.pricing}`} aria-labelledby="canada-pricing-heading">
        <div className="container">
          <Eyebrow>ТАРИФЫ</Eyebrow>
          <h2 className={styles.sectionTitle} id="canada-pricing-heading">Стоимость оформления</h2>
          {price && (
            <div className={styles.canadaPrice}>
              <div className={styles.priceItem}>
                <span>Сопровождение</span>
                <strong>{formatRub(price.rub)}</strong>
              </div>
            </div>
          )}
          <p className={styles.consularFee}><span aria-hidden="true">✓</span> Визовые сборы включены в стоимость.</p>
          <p className={styles.priceFootnote}>Помощь с передачей паспорта на вклейку и услуги визового центра оплачиваются дополнительно. Стоимость зависит от страны подачи и условий выбранного центра.</p>
        </div>
      </section>

      <section className={styles.notice} aria-labelledby="canada-notice-heading">
        <div className="container">
          <div className={styles.noticeInner}>
            <span className={styles.noticeIcon} aria-hidden="true">!</span>
            <div>
              <h2 id="canada-notice-heading">Важно! Планируйте оформление заранее.</h2>
              <p>Суммарный срок рассмотрения заявления и вклейки визы может превышать три месяца.</p>
            </div>
          </div>
        </div>
      </section>

      <div id="canada-application" className={styles.formAnchor}>
        <CtaBand
          title="Нужна более детальная консультация?"
          description="Расскажите о цели поездки, гражданстве и стране проживания. Мы посмотрим, чем можем помочь."
          hideEyebrow
          includeResidencyFields
        />
      </div>
    </>
  );
}
