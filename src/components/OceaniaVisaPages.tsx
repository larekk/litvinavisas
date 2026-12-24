import Link from "next/link";
import { CtaBand } from "@/components/SectionParts";
import uk from "./UkVisaPage.module.css";
import s from "./VisaDestinationDetails.module.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const documentItems = [
  ["Паспорта и история поездок.", "Действующий и предыдущие паспорта, информация о прошлых поездках."],
  ["Работа и занятость.", "Справка с работы, документы о бизнесе или самозанятости, подтверждение учёбы или получения пенсии."],
  ["Финансы.", "Банковские выписки, сведения о доходах и накоплениях."],
  ["Семья и имущество.", "Документы о браке, детях, недвижимости, ипотеке и другие подтверждения связи со страной проживания."],
  ["Планы на поездку.", "Приглашения от родственников, друзей или компаний, документы о мероприятиях, обучении и другие подтверждения — в зависимости от цели поездки."],
  ["Дополнительно для детей.", "Свидетельство о рождении, согласие родителей при необходимости и другие документы в зависимости от того, с кем путешествует ребёнок."],
] as const;

function OceaniaHero({ title, slug, name }: { title: string; slug: string; name: string }) {
  return (
    <section className={uk.hero} aria-labelledby={slug + "-title"}>
      <div className="container">
        <div className={uk.heroTop}>
          <div className={uk.heroBrand}>VIZERA <span>/</span> VISA CONSULTING</div>
          <div className={uk.heroCode}>{name}</div>
        </div>
        <div className={uk.breadcrumbs}>
          <Link href="/visas">Все направления</Link>
          <span aria-hidden="true">/</span>
          <span>{title}</span>
        </div>
        <div className={uk.heroSplit}>
          <div>
            <h1 id={slug + "-title"}>{title}</h1>
            <Link className="button button-dark" href={"#" + slug + "-application"}>Оставить заявку ↗</Link>
          </div>
          <figure className={uk.heroMedia}>
            <img src={basePath + "/images/destinations/" + slug + ".jpg"} alt={title} width={1400} height={960} />
          </figure>
        </div>
      </div>
    </section>
  );
}

function OceaniaDocuments({ country }: { country: "australia" | "new-zealand" }) {
  const australia = country === "australia";
  return (
    <section className={"section " + uk.documents} aria-labelledby={country + "-docs-title"}>
      <div className="container">
        <h2 className={uk.sectionTitle} id={country + "-docs-title"}>Что нужно для получения визы?</h2>
        <p className={australia ? uk.introEmphasis : uk.documentsLead}>
          {australia
            ? "Для австралийской визы важно собрать максимум информации о себе. Чем подробнее мы сможем рассказать о вашей жизни и планах на поездку, тем более полноценным будет заявление."
            : "Собираем как можно больше информации о себе."}
        </p>
        <div className={uk.documentsContent}>
          <div className={australia ? s.documentColumns : s.documentRows}>
            {documentItems.slice(0, 5).map(([title, description]) => (
              <div className={s.documentEntry} key={title}>
                <strong>{title}</strong>
                <p>{australia && title === "Планы на поездку."
                  ? "Приглашения от родственников, друзей или компаний, документы о мероприятиях и другие подтверждения — в зависимости от цели поездки."
                  : description}</p>
              </div>
            ))}
            <div className={s.documentEntry}>
              <strong>Анкета-опросник.</strong>
              <Link className={s.textAction} href={"/questionnaire/" + country + "/"}>
                {australia ? "Ссылка на анкету-опросник ↗" : "Ссылка на анкету ↗"}
              </Link>
            </div>
            <div className={s.documentEntry}>
              <strong>{documentItems[5][0]}</strong>
              <p>{documentItems[5][1]}</p>
            </div>
            {!australia && (
              <div className={s.documentEntry}>
                <strong>Дополнительно для мужчин — военный билет.</strong>
              </div>
            )}
          </div>
          {australia && (
            <p className={uk.priceFootnote}><em>Список ориентировочный. Не все перечисленные документы обязательны — у каждого свой пакет документов.</em></p>
          )}
        </div>
      </div>
    </section>
  );
}

function VisaBundle({ target }: { target: "australia" | "new-zealand" }) {
  const isNZ = target === "new-zealand";
  return (
    <div className={s.bundle}>
      <h3>Австралия + Новая Зеландия</h3>
      {isNZ ? (
        <p>Планируете посетить обе страны? Можно оформить сразу две визы, используя общий пакет документов.</p>
      ) : (
        <p>Две визы, одно большое путешествие ;)</p>
      )}
      <div className={s.bundlePrice}>
        <strong>75 000 ₽</strong> <del>90 000 ₽</del>
      </div>
      <Link className={s.textAction} href={isNZ ? "/visas/australia/" : "/visas/new-zealand/"}>
        {isNZ ? "Подробнее о визе в Австралию ↗" : "Подробнее о визе в Новую Зеландию →"}
      </Link>
    </div>
  );
}

export function NewZealandVisaPage() {
  const steps = [
    "Вы собираете документы",
    "Мы их оформляем и подаём онлайн",
    "При одобрении получаем визу в электронном виде",
  ];
  return (
    <>
      <OceaniaHero title="Новая Зеландия" slug="new-zealand" name="NEW ZEALAND" />
      <section className={"section " + uk.visaOptions}>
        <div className="container">
          <div className={s.preface}>
            <p>Если вы перешли сюда со страницы австралийской визы, то уже знакомы с процессом оформления. С визой и в Новую Зеландию всё примерно так же, только информации нужно ещё больше. Хотя куда уж больше 🙈.</p>
            <p>Если вы ничего не знаете об оформлении визы в Новую Зеландию — читаем ниже.</p>
            <p>Виза в Новую Зеландию электронная, документы также подаются в электронном виде.</p>
          </div>
          <div className={uk.optionRow}>
            <div><h3>Visitor Visa</h3></div>
            <p>Для краткосрочных поездок: туризм, посещение родственников и друзей, деловые встречи.</p>
          </div>
          <div className={uk.optionRow}>
            <div><h3>NZeTA</h3></div>
            <p>Электронное разрешение на поездку в Новую Зеландию для граждан стран с безвизовым режимом. Возможность оформления зависит от гражданства и цели поездки.</p>
          </div>
        </div>
      </section>

      <OceaniaDocuments country="new-zealand" />

      <section className={"section " + uk.steps}>
        <div className="container">
          <h2 className={uk.sectionTitle}>Порядок оформления прост.</h2>
          <ol className={s.threeSteps}>
            {steps.map((text, index) => (
              <li key={text}><span aria-hidden="true">0{index + 1} /</span><p>{text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className={"section " + uk.pricing}>
        <div className="container">
          <h2 className={uk.sectionTitle}>Стоимость оформления</h2>
          <p>Консульский сбор включён в стоимость.</p>
          <div className={s.simplePrice}>
            <span>Новая Зеландия</span><strong>50 000 ₽</strong>
          </div>
          <VisaBundle target="new-zealand" />
          <div className={s.timing}>
            <p>Оформление визы небыстрое. Рассмотрение может занять два месяца и более.</p>
            <h3>Планируйте оформление заранее — за 3–4 месяца до поездки.</h3>
          </div>
        </div>
      </section>

      <div id="new-zealand-application" className={uk.formAnchor}>
        <CtaBand title="Остались вопросы?" description="" hideEyebrow />
      </div>
    </>
  );
}

export function AustraliaVisaPage() {
  const steps = [
    ["Подготовка документов.", "Собираем необходимую информацию. Все документы предоставляются в электронном виде."],
    ["Подача заявления.", "Заполняем анкету, подготавливаем пакет документов и подаём заявление онлайн."],
    ["Биометрия.", "При необходимости посещаете визовый центр."],
    ["Получаем электронную визу.", ""],
  ] as const;
  return (
    <>
      <OceaniaHero title="Австралия" slug="australia" name="AUSTRALIA" />
      <section className={"section " + uk.visaOptions}>
        <div className="container">
          <div className={uk.optionRow}>
            <div><h3>Visitor Visa (subclass 600)</h3></div>
            <p>— для туризма, посещения друзей и родственников, деловых поездок.</p>
          </div>
          <div className={uk.optionRow}>
            <div><h3>ETA (subclass 601) / eVisitor (subclass 651)</h3></div>
            <p>— для тех, кому они доступны по гражданству.</p>
          </div>
          <p className={s.preface}>Виза в Австралию электронная. Все документы также подаются в электронном виде, оригиналы документов и паспорт передавать нам не нужно.</p>
        </div>
      </section>

      <OceaniaDocuments country="australia" />

      <section className={"section " + uk.steps}>
        <div className="container">
          <div className={s.stepsAndPrice}>
            <div>
              <h2 className={uk.sectionTitle}>Как проходит оформление?</h2>
              <p>Большая часть процесса проходит дистанционно.</p>
              <ol className={uk.stepsList}>
                {steps.map(([title, description], index) => (
                  <li key={title}>
                    <span className={uk.stepNumber}>0{index + 1}</span>
                    <div><strong>{title}</strong>{description && <p>{description}</p>}</div>
                  </li>
                ))}
              </ol>
            </div>
            <aside className={s.priceAside}>
              <h3>Стоимость оформления</h3>
              <strong>40 000 ₽</strong>
              <p>Консульский сбор включён в стоимость.</p>
            </aside>
          </div>
        </div>
      </section>

      <section className={"section " + uk.story}>
        <div className="container">
          <h2>Раз уж на другой конец света...</h2>
          <h3>Почему бы не посетить сразу две страны?</h3>
          <p>Австралию и Новую Зеландию часто объединяют в одном путешествии. И если вы тоже задумываетесь о такой поездке, у нас есть специальное предложение на одновременное оформление двух виз.</p>
          <VisaBundle target="australia" />
        </div>
      </section>

      <section className={"section " + uk.visaOptions}>
        <div className="container">
          <h2 className={uk.sectionTitle}>Планируйте оформление заранее</h2>
          <p>Сроки рассмотрения заявления могут меняться в зависимости от сезона, загруженности иммиграционной службы и составлять более месяца.</p>
          <p>Чтобы подготовка к путешествию проходила без лишней спешки, рекомендуем начинать оформление за 3–5 месяцев до поездки.</p>
        </div>
      </section>

      <div id="australia-application" className={uk.formAnchor}>
        <CtaBand title="Остались вопросы?" description="" hideEyebrow />
      </div>
    </>
  );
}
