import {
    faDiscord,
    faGithubSquare,
    faLinkedin,
} from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import 'bootstrap/dist/css/bootstrap.min.css';
import React, { useState } from 'react';
import {
    Carousel,
    CarouselControl,
    CarouselIndicators,
    CarouselItem,
} from 'reactstrap';
import alexM from '../../../images/members/alexandreM.jpg';
import alexR from '../../../images/members/alexandreR.jpg';
import esther from '../../../images/members/esther.jpg';
import fabriceAI from '../../../images/members/fabriceAI.jpg';
import jeremy from '../../../images/members/jeremy.jpg';
import michelle from '../../../images/members/michelle.jpg';
import youcef from '../../../images/members/youcef.jpg';
import manu from '../../../images/members/manu.jpg';
import '../styles/notre-equipe.scss';

const items = [
    {
        src: youcef,
        position: 'Développeur',
        name: 'Youcef Anis Dilmi',
        linkedin: 'https://www.linkedin.com/in/youcef-anis-dilmi/',
    },
    {
        src: fabriceAI,
        position: 'Directeur Projets',
        name: 'Fabrice Simo Defo',
        linkedin: 'https://www.linkedin.com/in/fabrice-simo-defo-b76160114/',
    },
    {
        src: esther,
        position: 'Présidente',
        name: 'Esther Guerrier',
        linkedin: 'https://www.linkedin.com/in/esther-guerrier-973865179/',
    },
    {
        src: jeremy,
        position: 'Membre Événements',
        name: 'Jérémy Thai',
        linkedin: 'https://www.linkedin.com/in/jeremy-thai/',
    },
    {
        src: alexM,
        position: 'Secrétaire',
        name: 'Alexandre Musaraganyi',
        linkedin: 'https://www.linkedin.com/in/alexandre-musaraganyi-5295a7117/',
    },
    {
        src: alexR,
        position: 'Ambassadeur',
        name: 'Alexandre Ramtoula',
        linkedin: 'https://www.linkedin.com/in/alexandre-ramtoula/',
    },
    {
        src: michelle,
        position: 'Membre Événements',
        name: 'Michelle Sepkap',
        linkedin: 'https://www.linkedin.com/in/michelle-sepkap-78aa19145/',
    },
    {
        src: manu,
        position: 'Développeur',
        name: 'Manuel Pellerin',
        linkedin: 'https://www.linkedin.com/in/michelle-sepkap-78aa19145/',
    },
];

const Example = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [animating, setAnimating] = useState(false);

    const next = () => {
        if (animating) return;
        const nextIndex =
            activeIndex === items.length - 1 ? 0 : activeIndex + 1;
        setActiveIndex(nextIndex);
    };

    const previous = () => {
        if (animating) return;
        const nextIndex =
            activeIndex === 0 ? items.length - 1 : activeIndex - 1;
        setActiveIndex(nextIndex);
    };

    const slides = items.map((item, key) => {
        return (
            <CarouselItem
                onExiting={() => setAnimating(true)}
                onExited={() => setAnimating(false)}
                key={item.src}
            >
                <div className="member-card">
                    <div className="member-position">{item.position}</div>
                    <img className="member-portrait" src={item.src} />
                    <div className="member-name">{item.name}</div>
                    <a className="right-margin" href={item.linkedin} target="_blank" rel="noopener noreferrer">
                        <FontAwesomeIcon
                            size="3x"
                            icon={faLinkedin}
                            style={{ color: '#2867B2' }}
                        />
                    </a>
                </div>
            </CarouselItem>
        );
    });

    return (
        <div className="section-notre-equipe">
            <div className="heading">notre équipe</div>
            <Carousel
                // pause={false}
                ride="carousel"
                interval="3500"
                activeIndex={activeIndex}
                next={next}
                previous={previous}
            >
                {slides}
                <CarouselControl
                    direction="prev"
                    directionText="Previous"
                    onClickHandler={previous}
                />
                <CarouselControl
                    direction="next"
                    directionText="Next"
                    onClickHandler={next}
                />
            </Carousel>
        </div>
    );
};

export default Example;
