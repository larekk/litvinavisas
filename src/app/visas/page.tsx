import Link from "next/link";
import type { Metadata } from "next";
import { regions } from "@/lib/data";
import type { Destination } from "@/lib/data";
import styles from "./DirectionsDirectory.module.css";
import ContactForm from "@/components/ContactForm";

const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata: Metadata = { title: "Все направления" };

const mainDirections = [
  "Великобритания", "Кипр",
  "Ирландия", "Черногория",
  "США", "Канада",
  "Австралия",
  "Новая Зеландия",
];

const asiaDirections = [
  "Япония", "Китай",
  "Таиланд", "Тайвань",
  "Сингапур", "Южная Корея",
  "Индия", "Филиппины",
  "Вьетнам",
];

const africaDirections = ["ЮАР", "Кения", "Танзания"];
const destinations = regions.flatMap((region) => region.countries);
const schengenDirections = regions.find((region) => region.slug === "europe")!.countries.filter(
  (destination) => Boolean(destination.slug) && destination.slug !== "cyprus" && destination.slug !== "montenegro",
);

function getDestination(name: string): Destination {
  const destination = destinations.find((item) => item.name === name);
  if (!destination) throw new Error(`Direction not found: ${name}`);
  return destination;
}

function DirectionLink({ name }: { name: string }) {
  const destination = getDestination(name);
  const hasPage = Boolean(destination.slug);

  return (
    <Link
      id={destination.id}
      href={hasPage ? `/visas/${destination.slug}` : "/contacts#contact-form"}
      className={styles.directionLink}
      aria-label={`${destination.name} — ${hasPage ? "открыть направление" : "оставить заявку"}`}
    >
      <span className={styles.directionInfo}>
        <strong>{destination.name}</strong>
        <span className={styles.directionDetail}>Подробнее</span>
      </span>
      <span className={styles.arrow} aria-hidden="true">↗</span>
    </Link>
  );
}

export default function VisasPage() {
  return (
    <>
      <section className="visas-index-hero" aria-labelledby="visas-index-title">
        <div className="container visas-index-hero__grid">
          <div className="visas-index-hero__copy">
            <h1 id="visas-index-title">Все направления</h1>
            <p>Европа, Америка, Азия и не только. Выберите нужную страну в списке ниже. А если её там нет — напишите нам. Вероятно, мы сможем помочь и с ней.</p>
          </div>
          <figure className="visas-index-hero__figure">
            <img
              src={assetBasePath + "/images/visas-sheep.jpg"}
              width={1365}
              height={2048}
              alt="Овечка посреди туманного горного пейзажа"
            />
            <figcaption className="visas-index-hero__thought">Where the fuck am I</figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.catalog} aria-labelledby="directions-heading">
        <div className="container">
          <div className={styles.paper}>
            <h2 className={styles.catalogTitle} id="directions-heading">Все направления</h2>

            <section className={styles.schengenFlat} id="europe" aria-labelledby="schengen-heading">
              <h3 id="schengen-heading">Шенген</h3>
              <div className={styles.directionGrid}>
                <Link href="/visas/schengen-russia/" className={styles.directionLink} aria-label="Шенген в России — открыть направление">
                  <span className={styles.directionInfo}>
                    <strong>Шенген в России</strong>
                    <span className={styles.directionDetail}>Подробнее</span>
                  </span>
                  <span className={styles.arrow} aria-hidden="true">↗</span>
                </Link>
                {schengenDirections.map((destination) => <DirectionLink key={destination.id} name={destination.name} />)}
              </div>
            </section>

            <div className={styles.regionAnchors} aria-hidden="true">
              <span id="uk-ireland" />
              <span id="americas" />
              <span id="oceania" />
            </div>
            <div className={styles.directionGrid}>
              {mainDirections.map((name) => <DirectionLink key={name} name={name} />)}
            </div>

            <section id="asia" className={styles.group} aria-labelledby="asian-countries">
              <h3 id="asian-countries">Страны Азии</h3>
              <div className={styles.directionGrid}>
                {asiaDirections.map((name) => <DirectionLink key={name} name={name} />)}
              </div>
            </section>

            <section id="africa" className={styles.group} aria-labelledby="african-countries">
              <h3 id="african-countries">Страны Африки</h3>
              <div className={styles.directionGrid}>
                {africaDirections.map((name) => <DirectionLink key={name} name={name} />)}
              </div>
            </section>

            <section className={styles.formSection} aria-label="Форма обратной связи">
              <ContactForm compact />
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
