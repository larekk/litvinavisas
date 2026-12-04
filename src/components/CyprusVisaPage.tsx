import Link from "next/link";
import { CtaBand } from "@/components/SectionParts";
import uk from "./UkVisaPage.module.css";
import s from "./VisaDestinationDetails.module.css";

const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const mainDocuments = [
  "Паспорт(а).",
  "Две фотографии.",
  "Подтверждение занятости (работа, ИП, самозанятость, учёба, пенсия и прочее).",
  "Выписка из банка.",
  "Документы о наличии недвижимости и семейных связях (при наличии).",
  "Приглашение или документы на недвижимость, в зависимости от цели поездки.",
];

const childrenDocuments = [
  "Справку с места учёбы.",
  "Финансовые документы спонсора.",
  "Свидетельство о рождении.",
  "Согласие на выезд от одного или обоих родителей, в зависимости от условий поездки.",
];

export default function CyprusVisaPage() {
  return (
    <>
      <section className={uk.hero} aria-labelledby="cyprus-title">
        <div className="container">
          <div className={uk.breadcrumbs}>
            <Link href="/visas">Все направления</Link>
            <span aria-hidden="true">/</span>
            <span>Кипр</span>
          </div>
          <div className={uk.heroSplit}>
            <div>
              <h1 id="cyprus-title">Кипр</h1>
              <Link className="button button-dark" href="#cyprus-application">Оставить заявку ↗</Link>
            </div>
            <figure className={uk.heroMedia}>
              <img src={assetBasePath + "/images/destinations/cyprus.jpg"} alt="Побережье Кипра" width={1400} height={960} />
            </figure>
          </div>
        </div>
      </section>

      <section className={"section " + uk.visaOptions} aria-labelledby="cyprus-visa-purpose">
        <div className="container">
          <h2 id="cyprus-visa-purpose" className={uk.sectionTitle}>С какой целью можно оформить визу?</h2>
          <p className={s.bodyLead}>Туризм, посещение родственников или друзей по приглашению, деловые поездки, посещение собственной недвижимости или недвижимости близких членов семьи.</p>
        </div>
      </section>

      <section className={"section " + uk.documents} aria-labelledby="cyprus-visa-documents">
        <div className="container">
          <div className={s.formColumns}>
            <h2 id="cyprus-visa-documents" className={uk.sectionTitle}>Документы и опросный лист</h2>
            <div>
              <p>Ниже — ориентировочный список документов, с которого можно начать подготовку.</p>
              <details className={s.documentDisclosure}>
                <summary>Список документов <span aria-hidden="true">+</span></summary>
                <div>
                  <h3 className={s.documentGroupTitle}>Основные документы</h3>
                  <ol>{mainDocuments.map((item) => <li key={item}>{item}</li>)}</ol>
                  <h3 className={s.documentGroupTitle}>Дополнительные документы для детей</h3>
                  <p>Помимо паспорта и двух фотографий необходимо предоставить:</p>
                  <ol>{childrenDocuments.map((item) => <li key={item}>{item}</li>)}</ol>
                  <p>Список документов может изменяться и дополняться в зависимости от гражданства, цели поездки и индивидуальной ситуации.</p>
                </div>
              </details>
              <Link className={s.questionnaireButton} href="/questionnaire/europe/">Заполнить опросный лист ↗</Link>
            </div>
          </div>
        </div>
      </section>

      <section className={"section " + uk.pricing} aria-labelledby="cyprus-pricing-russia">
        <div className="container">
          <div className={s.countryPrices}>
            <div className={s.countryPriceSection}>
              <h2 className={uk.sectionTitle} id="cyprus-pricing-russia">Стоимость сопровождения в России</h2>
              <div className={s.pricingLine}>
                <strong>Личная подача документов со своими билетами</strong>
                <span>13 000 ₽</span>
              </div>
              <div className={s.pricingLine}>
                <strong>Личная подача документов с нашими билетами</strong>
                <span>25 000 ₽</span>
              </div>
              <p className={s.priceNote}>Визовые сборы оплачиваются отдельно в день подачи документов.</p>
              <div className={s.pricingLine + " " + s.highlightLine}>
                <strong>Оформление под ключ без личного присутствия</strong>
                <span>50 000 ₽</span>
              </div>
            </div>
            <div className={s.countryPriceSection}>
              <h2 className={uk.sectionTitle}>Стоимость сопровождения в Беларуси</h2>
              <div className={s.pricingLine}>
                <strong>Личная подача документов со своими билетами</strong>
                <span>400 BYN</span>
              </div>
              <div className={s.pricingLine}>
                <strong>Личная подача документов с нашими билетами</strong>
                <span>800 BYN</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div id="cyprus-application" className={uk.formAnchor}>
        <CtaBand title="Остались вопросы?" description="" hideEyebrow />
      </div>
    </>
  );
}
