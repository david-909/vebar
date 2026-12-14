import { ExternalIcon } from '@/components/site/icons';
import Reveal from '@/components/site/reveal';
import SectionHeading from '@/components/site/section-heading';

type Project = {
    id: string;
    client: string;
    url: string;
    domain: string;
    type: string;
    text: string;
    results: string[];
    image: string;
    desktopAlt: string;
    mobileAlt: string;
};

export const PROJECTS: Project[] = [
    {
        id: 'rad-kelco',
        client: 'Kelco',
        url: 'https://kelco.rs',
        domain: 'kelco.rs',
        type: 'Katalog za veleprodaju · redizajn',
        text: 'Prodavnica elektronskih komponenti u Beogradu od 1991. Stari sajt se na telefonu nije mogao koristiti. Novi je napravljen tako da kupac nađe traženi deo za nekoliko sekundi.',
        results: [
            'Pretraga delova po nazivu i šifri, odmah na vrhu strane',
            'Katalog od oko 10.000 artikala, pregledan i na telefonu',
            'Cene za 1, 10 i 100 komada vidljive na svakom artiklu',
        ],
        image: 'kelco-katalog',
        desktopAlt:
            'Kelco stranica proizvoda na računaru: fotografija čipa, cena po komadu, dugme za korpu i tabela cena za 1, 10 i 100 komada.',
        mobileAlt:
            'Kelco katalog tranzistora na telefonu: pretraga, podkategorije sa fotografijama i mreža proizvoda.',
    },
    {
        id: 'rad-ekafa',
        client: 'Ekafa',
        url: 'https://ekafa.rs',
        domain: 'ekafa.rs',
        type: 'Web prodavnica · nov sajt',
        text: 'Prodaja kafe, automata za napitke i potrošnog materijala za vending. Prodavnica je napravljena od nule, sa korpom, korisničkim nalozima i katalogom po kategorijama i brendovima.',
        results: [
            'Kafa, automati, čaše i rezervni delovi u jednoj prodavnici',
            'Pretraga i korpa uvek pri ruci, i na telefonu',
            'Poručivanje u bilo koje doba, uz dostavu širom Srbije',
        ],
        image: 'ekafa',
        desktopAlt:
            'Ekafa prodavnica na računaru: pretraga, meni sa kategorijama i naslov „Sve za vaš aparat za kafu“.',
        mobileAlt:
            'Ekafa prodavnica na telefonu: pretraga, istaknuta ponuda i donji meni sa korpom.',
    },
];

export default function Work() {
    return (
        <section className="dark" id="radovi" aria-labelledby="radovi-h">
            <div className="wrap">
                <SectionHeading
                    number="02"
                    label="Radovi"
                    id="radovi-h"
                    title="Šta smo nedavno napravili"
                >
                    Dva sajta koja danas rade za svoje vlasnike. Otvorite ih i
                    probajte sami, na računaru ili na telefonu.
                </SectionHeading>

                <div className="work">
                    {PROJECTS.map((project) => (
                        <Reveal
                            as="article"
                            key={project.id}
                            id={project.id}
                            className="work-i"
                            aria-labelledby={`${project.id}-h`}
                        >
                            <a
                                href={project.url}
                                className="work-shots"
                                target="_blank"
                                rel="noopener"
                                tabIndex={-1}
                                aria-hidden="true"
                            >
                                <span className="work-desk">
                                    <span className="work-bar">
                                        <i />
                                        <i />
                                        <i />
                                        <span>{project.domain}</span>
                                    </span>
                                    <img
                                        src={`/images/radovi/${project.image}-desktop.webp`}
                                        alt={project.desktopAlt}
                                        width={1440}
                                        height={780}
                                        loading="lazy"
                                        decoding="async"
                                    />
                                </span>
                                <img
                                    className="work-mob"
                                    src={`/images/radovi/${project.image}-mobile.webp`}
                                    alt={project.mobileAlt}
                                    width={780}
                                    height={1360}
                                    loading="lazy"
                                    decoding="async"
                                />
                            </a>

                            <div className="work-txt">
                                <p className="kicker">{project.type}</p>
                                <h3 id={`${project.id}-h`}>{project.client}</h3>
                                <p className="work-desc">{project.text}</p>
                                <ul className="ref-res">
                                    {project.results.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                                <a
                                    href={project.url}
                                    className="ulink ref-link"
                                    target="_blank"
                                    rel="noopener"
                                >
                                    Otvorite {project.domain} <ExternalIcon />
                                </a>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
