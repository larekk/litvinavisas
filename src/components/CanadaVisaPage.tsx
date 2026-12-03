import Link from "next/link";
import { CtaBand } from "@/components/SectionParts";
import { visaPrices } from "@/lib/visaPrices";
import styles from "./UkVisaPage.module.css";

const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const stages = [
  "Собираете документы в электронном виде.",
  "Мы готовим заявление и подаём его онлайн вместе с документами.",
  "Вы посещаете визовый центр для сдачи биометрии.",
  "Ожидаем решение по визе и после одобрения сдаём паспорт на вклейку.",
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
              <Link className="button button-dark" href="#canada-application">Оставить заявку ↗</Link>
            </div>
            <figure className={styles.heroMedia}>
              <img src={assetBasePath + "/images/destinations/canada.jpg"} alt="Канада" width={1400} height={960} />
            </figure>
          </div>
        </div>
      </section>

      <section className={"section " + styles.visaOptions} aria-label="Визы и разрешения Канады">
        <div className="container">
          <div className={styles.optionRow}>
            <div><h3>Temporary Resident Visa (TRV)</h3></div>
            <p>— для туризма, посещения друзей и родственников, деловых поездок.</p>
          </div>
          <div className={styles.optionRow}>
            <div><h3>eTA</h3></div>
            <div>
              <p>— Электронное разрешение на поездку.</p>
              <p>Для тех, кому оно доступно по гражданству.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={"section " + styles.documents} aria-labelledby="canada-documents-heading">
        <div className="container">
          <h2 className={styles.sectionTitle} id="canada-documents-heading">Что нужно для получения визы?</h2>
          <p className={styles.documentsLead}>Если кратко — нужно собрать максимально подробную информацию о себе.</p>
          <div className={styles.documentsContent}>
            <p className={styles.documentsLead}>Паспорта, документы о работе, финансах, семье и имуществе, детали планируемой поездки и заполненная анкета-опросник.</p>
            <p className={styles.note}><Link href="/questionnaire/canada/">Ссылка на анкету-опросник ↗</Link></p>
            <p className={styles.documentsLead}><strong>Дополнительно для детей.</strong> Свидетельство о рождении, согласие родителей при необходимости и другие документы в зависимости от того, с кем путешествует ребёнок.</p>
            <p className={styles.note}>Это примерный список. Документы собираем в электронном виде. Всё, что возможно, готовим сразу на английском языке, с остальными переводами помогаем.</p>
          </div>
        </div>
      </section>

      <section className={"section " + styles.steps} aria-labelledby="canada-steps-heading">
        <div className="container">
          <h2 className={styles.sectionTitle} id="canada-steps-heading">С чего начать?</h2>
          <ol className={styles.stepsList}>
            {stages.map((step, index) => (
              <li key={step}>
                <span className={styles.stepNumber}>{index + 1}.</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={"section " + styles.interview} aria-label="Передача паспорта на вклейку визы">
        <div className="container">
          <p className={styles.introEmphasis}>Важный нюанс!</p>
          <p className={styles.documentsLead}>Сдать паспорт на вклейку визы в российских визовых центрах больше нельзя.</p>
          <h2 className={styles.sectionTitle}>А куда теперь сдавать паспорт?</h2>
          <p className={styles.interviewIntro}>Паспорт можно сдать в другой стране, где есть канадский визовый центр, принимающий паспорта на вклейку. Если вы передаёте паспорт не в том визовом центре, где сдавали биометрию, за эту услугу взимается дополнительная плата.</p>
        </div>
      </section>

      <section className={"section " + styles.pricing} aria-labelledby="canada-pricing-heading">
        <div className="container">
          <h2 className={styles.sectionTitle} id="canada-pricing-heading">Стоимость оформления</h2>
          {price && (
            <div className={styles.canadaPrice}>
              <div className={styles.priceItem}>
                <strong>{price.rub.toLocaleString("ru-RU")} ₽</strong>
              </div>
            </div>
          )}
          <p className={styles.consularFee}>Визовые сборы включены в стоимость.</p>
          <p className={styles.priceFootnote}>Помощь с подачей паспорта на вклейку и услуги визового центра оплачиваются дополнительно. Стоимость зависит от страны подачи.</p>
        </div>
      </section>

      <section className={styles.notice} aria-labelledby="canada-notice-heading">
        <div className="container">
          <div className={styles.noticeInner}>
            <div>
              <h2 id="canada-notice-heading">Важно! Планируйте оформление заранее.</h2>
              <p>Суммарный срок рассмотрения заявления и вклейки визы может превышать три месяца.</p>
            </div>
          </div>
        </div>
      </section>

      <div id="canada-application" className={styles.formAnchor}>
        <CtaBand title="Нужна более детальная консультация?" description="" hideEyebrow includeResidencyFields />
      </div>
    </>
  );
}
