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
import alexM from '../../../images/alexM.jpeg';
import alexR from '../../../images/alexR.jpeg';
import esther from '../../../images/esther.jpg';
import fabriceAI from '../../../images/fabrice.png';
import jeremy from '../../../images/jeremy.jpeg';
import youcef from '../../../images/youcef.jpeg';
import '../styles/notre-equipe.scss';

const items = [
    {
        src: youcef,
        position: 'Dev',
        name: 'Youcef Anis Dilmi',
        github: '',
        linkedin: '',
        discord: '',
    },
    {
        src: fabriceAI,
        position: 'Ambassadeur',
        name: 'Fabrice Simo Defo',
        github: '',
        linkedin: '',
        discord: '',
    },
    {
        src: esther,
        position: 'Présidente',
        name: 'Esther Guerrier',
        github: '',
        linkedin: '',
        discord: '',
    },
    {
        src: jeremy,
        position: 'Événements',
        name: 'Jérémy Thai',
        github: '',
        linkedin: '',
        discord: '',
    },
    {
        src: alexM,
        position: 'Ambassadeur',
        name: 'Alexandre Musaraganyi',
        github: '',
        linkedin: '',
        discord: '',
    },
    {
        src: alexR,
        position: 'Ambassadeur',
        name: 'Alexandre Ramtoula',
        github: '',
        linkedin: '',
        discord: '',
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

    const goToIndex = (newIndex: number) => {
        if (animating) return;
        setActiveIndex(newIndex);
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
                    <a className="right-margin" href="">
                        <FontAwesomeIcon
                            style={{ paddingTop: '2px', color: '#7289DA' }}
                            size="3x"
                            icon={faDiscord}
                        />
                    </a>
                    <a className="right-margin" href="">
                        <FontAwesomeIcon
                            size="3x"
                            icon={faLinkedin}
                            style={{ color: '#2867B2' }}
                        />
                    </a>
                    <a className="right-margin" href="">
                        <FontAwesomeIcon
                            size="3x"
                            icon={faGithubSquare}
                            style={{ color: '#6cc644' }}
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
                pause={false}
                ride="carousel"
                interval="3500"
                enableTouch={false}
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
