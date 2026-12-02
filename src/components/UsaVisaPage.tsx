import Link from "next/link";
import { CtaBand, Eyebrow } from "@/components/SectionParts";
import BlankQuestionnaireDownload from "@/components/BlankQuestionnaireDownload";
import { visaPrices, formatRub } from "@/lib/visaPrices";
import styles from "./UkVisaPage.module.css";

// USA and UK deliberately share a theme-aware stylesheet, so subsequent
// country pages inherit VIZERA's light/dark palette rather than image colors.
const documents = [
  { title: "Паспорт.", text: "Действующий загранпаспорт. Предыдущие паспорта и историю поездок полезно иметь под рукой." },
  { title: "Фотография.", text: "В электронном виде для анкеты и в бумажном — если это требуется инструкцией места подачи." },
  { title: "Анкета DS-160.", text: "Заполненное электронное заявление и страница подтверждения с номером анкеты." },
  { title: "Подтверждение цели поездки.", text: "Дополнительные документы, например приглашения или сведения о маршруте, — при необходимости." },
];

const options = [
  {
    label: "B1/B2",
    subtitle: "Туризм, частные визиты и деловые поездки",
    description: "Для поездок с туристической, гостевой или деловой целью.",
  },
  {
    label: "F-1 / M-1",
    subtitle: "Учёба",
    description: "F-1 — университеты, колледжи, языковые и другие академические программы. M-1 — профессиональное и техническое обучение.",
  },
  {
    label: "ESTA",
    subtitle: "Электронное разрешение на поездку",
    description: "Доступно только гражданам стран, участвующих в программе безвизового въезда. Это не виза B1/B2.",
  },
];

const services = [
  "Консультация и разбор вашей ситуации",
  "Заполнение анкеты DS-160",
  "Помощь с записью на собеседование",
  "Помощь с оплатой консульского сбора",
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
            <Link href="/visas#americas">Северная и Южная Америка</Link>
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

      <section className={`section ${styles.visaOptions}`} aria-labelledby="usa-types">
        <div className="container">
          <Eyebrow>ВАРИАНТЫ ОФОРМЛЕНИЯ</Eyebrow>
          <h2 className={styles.sectionTitle} id="usa-types">Визы и разрешения</h2>
          {options.map((option) => (
            <div className={styles.optionRow} key={option.label}>
              <div><h3>{option.label}</h3><span>{option.subtitle}</span></div>
              <p>{option.description}</p>
            </div>
          ))}
          <div className={styles.optionExtra}>
            <h3>Лотерея Green Card</h3>
            <p>Сроки нового приёма заявок проверяйте на <a className={styles.officialLink} href="https://dvprogram.state.gov/" target="_blank" rel="noopener noreferrer">официальном сайте программы ↗</a>.</p>
          </div>
        </div>
      </section>

      <section className={`section ${styles.documents}`} aria-labelledby="usa-documents">
        <div className="container">
          <Eyebrow>ДОКУМЕНТЫ И ПОДГОТОВКА</Eyebrow>
          <h2 className={styles.sectionTitle} id="usa-documents">Что нужно для получения визы?</h2>
          <p className={styles.documentsLead}>Оформление американской визы отличается от многих других направлений. Для обычной туристической визы не всегда требуется заранее собирать справки с работы и банковские выписки. Важнее корректная анкета и последовательные ответы на собеседовании; дополнительные документы могут запросить.</p>
          <p className={styles.introEmphasis}>Чем понятнее ваша жизненная ситуация и логичнее цель поездки, тем лучше подготовка к собеседованию.</p>
          <div className={styles.documentsContent}>
            <ul className={styles.documentList}>
              {documents.slice(0, 3).map((document) => (
                <li key={document.title}>
                  <strong>{document.title}</strong>
                  <span>{document.text}</span>
                </li>
              ))}
              <li className={styles.questionnaireRow}>
                <strong>Опросный лист VIZERA.</strong>
                <span>Поможет собрать сведения для DS-160 и подготовиться к ответам о работе, семье, поездках и планах.</span>
                <div className={styles.questionnaireActions}>
                  <Link className="button button-dark" href="/questionnaire/usa/">Заполнить онлайн ↗</Link>
                  <BlankQuestionnaireDownload slug="usa" className={styles.downloadButton} />
                </div>
              </li>
              <li>
                <strong>{documents[3].title}</strong>
                <span>{documents[3].text}</span>
              </li>
            </ul>
            <p className={styles.note}>Впереди — собеседование с консулом, который принимает решение по визе. Результат обычно сообщают после собеседования, но в некоторых случаях требуется дополнительная проверка. Полный состав документов зависит от категории визы и места подачи.</p>
            <p className={styles.priceFootnote}>Требования к DS-160: <a className={styles.officialLink} href="https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/forms/ds-160-online-nonimmigrant-visa-application.html" target="_blank" rel="noopener noreferrer">Госдепартамент США ↗</a>.</p>
          </div>
        </div>
      </section>

      <section className={`section ${styles.interview}`} aria-labelledby="usa-interview">
        <div className="container">
          <Eyebrow>ПОДАЧА И СОБЕСЕДОВАНИЕ</Eyebrow>
          <h2 className={styles.sectionTitle} id="usa-interview">Где проходим собеседование?</h2>
          <p className={styles.interviewIntro}>Как правило, в стране гражданства или постоянного проживания, а в отдельных случаях — в назначенном консульском посту. Конкретное место подачи и наличие записи проверяем перед оформлением.</p>
          <div className={styles.interviewGrid}>
            <article className={styles.interviewCard}>
              <h3>Граждане России</h3>
              <p>Из вариантов, указанных в исходном примере: Астана (Казахстан), Варшава (Польша) или страна текущего резидентства. Возможность записи в конкретном городе необходимо уточнять по действующим правилам.</p>
            </article>
            <article className={styles.interviewCard}>
              <h3>Граждане Беларуси</h3>
              <p>Из вариантов, указанных в исходном примере: Варшава (Польша), Вильнюс (Литва) или страна текущего резидентства. Возможность записи в конкретном городе необходимо уточнять по действующим правилам.</p>
            </article>
          </div>
          <p className={styles.interviewNote}>Перед выбором консульства проверяйте действующие требования: <a className={styles.officialLink} href="https://travel.state.gov/en/newsroom/visas/2026/adjudicating-nonimmigrant-visa--niv--applicants-in-their-country.html" target="_blank" rel="noopener noreferrer">официальная информация о месте подачи ↗</a>.</p>
        </div>
      </section>

      <section className={`section ${styles.pricing}`} aria-labelledby="usa-pricing">
        <div className="container">
          <Eyebrow>ТАРИФЫ</Eyebrow>
          <h2 id="usa-pricing" className={styles.sectionTitle}>Стоимость оформления</h2>
          <div className={styles.priceGrid}>
            {prices.map((price) => (
              <div className={styles.priceItem} key={price.label}>
                <span>{price.label}</span>
                <strong>{formatRub(price.rub)}</strong>
              </div>
            ))}
          </div>
          <p className={styles.consularFee}><span aria-hidden="true">✓</span> Консульский сбор включён в стоимость.</p>
          <p className={styles.priceFootnote}>Стоимость зависит от варианта обращения. Окончательные условия уточняем до начала работы.</p>
        </div>
      </section>

      <section className={`section ${styles.visaOptions}`} aria-labelledby="usa-services">
        <div className="container">
          <Eyebrow>ОТДЕЛЬНЫЕ УСЛУГИ</Eyebrow>
          <h2 className={styles.sectionTitle} id="usa-services">Не нужно полное сопровождение?</h2>
          <p className={styles.sectionDescription}>Можно обратиться за одной услугой — без обязательного полного оформления.</p>
          <ul className={styles.serviceRows}>
            {services.map((service) => <li key={service}>{service}</li>)}
          </ul>
        </div>
      </section>

      <div id="usa-application" className={styles.formAnchor}>
        <CtaBand title="Остались вопросы по визе США?" description="Нужна консультация или хотите оценить шансы на получение визы? Расскажите нам о вашей ситуации." hideEyebrow />
      </div>
    </>
  );
}
