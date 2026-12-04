import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import uk from "./UkVisaPage.module.css";
import s from "./VisaDestinationDetails.module.css";

const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const tripTypes = [
  "Туризм",
  "Посещение друзей и родственников",
  "Деловые поездки",
  "Посещение конференций и мероприятий",
  "Краткосрочное обучение",
];

export default function IrelandVisaPage() {
  return (
    <>
      <section className={uk.hero} aria-labelledby="ireland-title">
        <div className="container">
          <div className={uk.breadcrumbs}>
            <Link href="/visas">Все направления</Link>
            <span aria-hidden="true">/</span>
            <span>Ирландия</span>
          </div>
          <div className={uk.heroSplit}>
            <div>
              <h1 id="ireland-title">Ирландия</h1>
              <p className={s.bodyLead}>Ирландия продолжает выдавать визы, однако сейчас оформление требует гораздо больше времени. Рекомендуем заранее планировать поездку и подготовку документов.</p>
              <Link className="button button-dark" href="#ireland-application">Оставить заявку ↗</Link>
            </div>
            <figure className={uk.heroMedia}>
              <img src={assetBasePath + "/images/destinations/ireland.jpg"} alt="Побережье Ирландии" width={1400} height={960} />
            </figure>
          </div>
        </div>
      </section>

      <section className={"section " + uk.visaOptions} aria-labelledby="ireland-visa-short-stay">
        <div className="container">
          <h2 className={uk.sectionTitle} id="ireland-visa-short-stay">Short Stay Visa (C)</h2>
          <p className={s.bodyLead}>Краткосрочная виза для поездок на срок до 90 дней.</p>
          <ul className={s.checkList}>
            {tripTypes.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className={s.irelandProcessing}>
            <h3>Сроки рассмотрения</h3>
            <p>Сроки рассмотрения визовых заявлений могут превышать полгода.</p>
          </div>
        </div>
      </section>

      <section className={"section " + uk.documents} aria-labelledby="ireland-documents">
        <div className="container">
          <h2 id="ireland-documents" className={uk.sectionTitle}>Документы и стоимость сопровождения</h2>
          <p className={s.bodyLead}>Перечень документов и стоимость сопровождения обсуждаем индивидуально по запросу, с учётом гражданства, страны проживания и цели поездки.</p>
        </div>
      </section>

      <section id="ireland-application" className={s.irelandContact} aria-label="Оставить заявку">
        <div className="container">
          <ContactForm compact hideIntro />
        </div>
      </section>
    </>
  );
}
