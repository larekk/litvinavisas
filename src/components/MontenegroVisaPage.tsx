import Link from "next/link";
import { CtaBand, Eyebrow } from "@/components/SectionParts";
import uk from "./UkVisaPage.module.css";
import s from "./VisaDestinationDetails.module.css";

const photoBasePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const freeEntryCountries = [
  "Страны Шенгенского соглашения", "Австралия",
  "Великобритания", "Ирландия",
  "Канада", "Новая Зеландия",
  "США", "Япония",
];

const purposes = [
  ["Туризм", "Отдых и путешествия."],
  ["По приглашению", "От родственников или друзей."],
  ["Недвижимость", "Собственная или принадлежащая близким членам семьи."],
] as const;

const documents = [
  "Паспорт(а)",
  "Две фотографии",
  "Подтверждение занятости (справка с работы, ИП, самозанятость, учёба, пенсионер и прочее)",
  "Выписка из банка",
  "Социально-экономические связи со страной, при наличии (недвижимость, семья)",
];

export default function MontenegroVisaPage() {
  return (
    <>
      <section className={s.montenegroHero} aria-labelledby="montenegro-title">
        <div className="container">
          <div className={uk.breadcrumbs}>
            <Link href="/visas">Все направления</Link>
            <span aria-hidden="true">/</span>
            <span>Черногория</span>
          </div>
          <div className={s.montenegroHeroGrid}>
            <div className={s.montenegroHeroCopy}>
              <Eyebrow>ВИЗОВОЕ НАПРАВЛЕНИЕ</Eyebrow>
              <h1 id="montenegro-title">Черногория</h1>
              <Link className="button button-dark" href="#montenegro-application">Оставить заявку ↗</Link>
            </div>
            <figure className={uk.heroMedia}>
              <img src={photoBasePath + "/images/destinations/montenegro.jpg"} alt="Пераст, Черногория" width={1400} height={960} />
            </figure>
          </div>
        </div>
      </section>

      <section className={"section " + uk.visaOptions}>
        <div className="container">
          <div className={s.montenegroCopy}>
            <p><strong>С 1 ноября 2026 года безвизовый въезд в Черногорию для граждан России и Беларуси отменён. Теперь для поездки потребуется черногорская виза.</strong></p>
            <p>Но не спешите оформлять ещё одну визу. Возможно, у вас уже есть всё необходимое для поездки.</p>
            <p>Для пребывания в Черногории до 30 дней получать черногорскую визу не нужно обладателям действующей визы или ВНЖ следующих стран:</p>
            <div className={s.freeEntryGrid}>
              {freeEntryCountries.map((country) => <span key={country}>• {country}</span>)}
            </div>
            <p>Если ничего из перечисленного выше у вас нет, необходимо заранее оформить визу Черногории.</p>
          </div>
        </div>
      </section>

      <section className={"section " + uk.visaOptions} aria-labelledby="montenegro-types">
        <div className="container">
          <h2 className={uk.sectionTitle} id="montenegro-types">С какой целью можно оформить визу?</h2>
          <div className={s.purposeGrid}>
            {purposes.map(([title, description]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={"section " + uk.documents} aria-labelledby="montenegro-documents">
        <div className="container">
          <div className={s.formColumns}>
            <div>
              <Eyebrow>ПОДГОТОВКА К ПОДАЧЕ</Eyebrow>
              <h2 className={uk.sectionTitle} id="montenegro-documents">Документы и опросный лист</h2>
            </div>
            <div>
              <p>Ниже — ориентировочный список документов. Раскройте его, чтобы посмотреть, с чего можно начать подготовку.</p>
              <details className={s.documentDisclosure}>
                <summary>Список документов <span aria-hidden="true">+</span></summary>
                <div>
                  <ol>{documents.map((item) => <li key={item}>{item}</li>)}</ol>
                  <p>Список документов может частично изменяться/дополняться в зависимости от ваших условий (гражданство и др.), а так же от типа визы, который вы бы хотели получить</p>
                </div>
              </details>
              <Link className={s.questionnaireButton} href="/questionnaire/montenegro/">Заполнить опросный лист ↗</Link>
            </div>
          </div>
        </div>
      </section>

      <section className={"section " + uk.pricing} aria-labelledby="montenegro-prices">
        <div className="container">
          <h2 className={uk.sectionTitle} id="montenegro-prices">Стоимость сопровождения</h2>
          <div className={s.priceRegions}>
            <article className={s.priceRegion}>
              <h3>В РОССИИ</h3>
              <div className={s.pricingLine}>
                <div>
                  <strong>Оформление с личной подачей</strong>
                  <p>Визовые сборы оплачиваются отдельно во время личной подачи.</p>
                </div>
                <span>18 000 руб.</span>
              </div>
              <div className={s.pricingLine}>
                <strong>Оформление под ключ без личного присутствия</strong>
                <span>38 000 руб.</span>
              </div>
            </article>
            <article className={s.priceRegion}>
              <h3>В БЕЛАРУСИ</h3>
              <div className={s.pricingLine}>
                <strong>Оформление с личной подачей</strong>
                <span>400 бел. руб.</span>
              </div>
            </article>
          </div>
          <Link className="button button-dark" href="#montenegro-application">Оставить заявку ↗</Link>
        </div>
      </section>

      <div id="montenegro-application" className={uk.formAnchor}>
        <CtaBand title="Остались вопросы?" description="" hideEyebrow />
      </div>
    </>
  );
}
