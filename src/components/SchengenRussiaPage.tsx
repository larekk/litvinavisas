import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import shared from "./VisaDestinationDetails.module.css";
import styles from "./SchengenRussiaPage.module.css";

const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const recommendations = [
  {
    countries: "Испания, Италия, Франция",
    description: "Наиболее лояльные направления, которые мы рекомендуем рассматривать в первую очередь. Особенно если вы ещё не определились с конкретной страной поездки, планируете путешествие заранее или оформление визы другой страны затруднено.",
  },
  {
    countries: "Венгрия, Австрия, Греция, Германия, Болгария, Португалия, Хорватия, Швейцария, Бельгия",
    description: "Эти страны рекомендуем выбирать, если вы действительно планируете поездку именно туда. Они более требовательны к документам и оплаченным бронированиям, поэтому желательно иметь собственные бронирования.",
  },
  {
    countries: "Норвегия, Нидерланды, Швеция",
    description: "По этим направлениям работаем только при наличии приглашения от близких родственников. Оформление виз по приглашению также возможно в перечисленные выше страны.",
  },
];

const priceCountries = [
  {
    title: "ФРАНЦИЯ",
    code: "FR",
    rows: [
      ["Стандарт", "20 000 ₽"],
      ["Ускоренная", "35 000 ₽"],
      ["ВИП-подача под ключ", "от 60 000 ₽"],
    ],
  },
  {
    title: "ИСПАНИЯ",
    code: "ES",
    rows: [
      ["Стандарт", "20 000 ₽"],
      ["Ускоренная", "35 000 ₽"],
      ["ВИП-подача под ключ", "от 67 000 ₽"],
    ],
  },
  {
    title: "ИТАЛИЯ",
    code: "IT",
    rows: [
      ["Москва и Московская область", "18 000 ₽"],
      ["Санкт-Петербург, Ленинградская область, Архангельск, Великий Новгород, Вологда, Мурманск, Псков и их области, Республика Карелия", "20 000 ₽"],
      ["Остальные регионы", "25 000 ₽"],
      ["ВИП-подача под ключ", "от 45 000 ₽"],
    ],
  },
  {
    title: "Норвегия, Нидерланды, Швеция",
    code: "NO",
    rows: [["По запросу", "от 15 000 ₽"]],
  },
];

const documents = [
  "Паспорт(а)",
  "Две фотографии",
  "Подтверждение занятости (справка с работы, ИП, самозанятость, учёба, пенсионер и прочее)",
  "Выписка из банка",
  "Социально-экономические связи со страной, при наличии (недвижимость, семья)",
];

export default function SchengenRussiaPage() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="schengen-russia-title">
        <div className="container">
          <div className={styles.breadcrumbs}>
            <Link href="/visas/">Все направления</Link>
            <span aria-hidden="true">/</span>
            <span>Шенген в России</span>
          </div>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <h1 id="schengen-russia-title">Шенген<br />в России</h1>
              <p>Оформляем шенгенские визы для туризма, посещения родственников или друзей по приглашению, деловых поездок, а также посещения собственной недвижимости или недвижимости близких членов семьи.</p>
              <Link className="button button-dark" href="#schengen-russia-application">Оставить заявку ↗</Link>
            </div>
            <figure className={styles.heroImage}>
              <img src={assetBasePath + "/images/destinations/europe.jpg"} alt="Париж, Франция" width={1400} height={1100} />
            </figure>
          </div>
        </div>
      </section>

      <section className={styles.recommendations} aria-labelledby="schengen-recommendations-title">
        <div className="container">
          <h2 id="schengen-recommendations-title">Какую страну выбрать?</h2>
          <div className={styles.recommendationList}>
            {recommendations.map((item) => (
              <div className={styles.recommendationRow} key={item.countries}>
                <h3>{item.countries}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.documents} aria-labelledby="schengen-russia-documents">
        <div className="container">
          <div className={styles.documentsGrid}>
            <h2 id="schengen-russia-documents">Документы и<br />опросный лист</h2>
            <div className={styles.documentsActions}>
              <p>Ниже — ориентировочный список документов, с которого можно начать подготовку.</p>
              <details className={shared.documentDisclosure}>
                <summary>Список документов <span aria-hidden="true">+</span></summary>
                <div>
                  <ol>{documents.map((item) => <li key={item}>{item}</li>)}</ol>
                  <p>Список документов может частично изменяться/дополняться в зависимости от ваших условий (гражданство и др.), а так же от типа визы, который вы бы хотели получить</p>
                </div>
              </details>
              <Link className={shared.questionnaireButton} href="/questionnaire/europe/">Заполнить опросный лист ↗</Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.pricing} aria-labelledby="schengen-russia-pricing">
        <div className="container">
          <h2 id="schengen-russia-pricing">Стоимость сопровождения</h2>
          <p className={styles.feeNotice}>Визовые сборы включены только в ВИП-тарифы. В остальных случаях оплачиваются дополнительно в день подачи — обычно не более 15 000 ₽, в зависимости от гражданства и возраста.</p>
          <div className={styles.countryCards}>
            {priceCountries.map((country) => (
              <article className={styles.priceCard} key={country.code}>
                <div className={styles.countryMark} aria-hidden="true">{country.code}</div>
                <div className={styles.countryPrices}>
                  <h3>{country.title}</h3>
                  <div className={styles.priceRows}>
                    {country.rows.map(([label, amount]) => (
                      <div className={styles.priceRow} key={label}>
                        <span>{label}</span>
                        <strong>{amount}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="schengen-russia-application" className={styles.application} aria-labelledby="schengen-russia-form-heading">
        <div className="container">
          <div className={styles.applicationGrid}>
            <div>
              <h2 id="schengen-russia-form-heading">Не знаете, какую визу выбрать?</h2>
              <p>Не гадайте 😉 Если вы ещё не определились с направлением, оставьте заявку. Обсудим ваши планы и подберём наиболее подходящий и выгодный вариант оформления визы.</p>
            </div>
            <ContactForm compact hideIntro />
          </div>
        </div>
      </section>
    </>
  );
}
