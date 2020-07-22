import React, { FunctionComponent } from 'react';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { eventsData } from './events-data-v2.js';
import './events-calendar.scss';

interface EventsCalendarProps {
  title: string;
  function: () => void;
}

const EventsCalendar: FunctionComponent<EventsCalendarProps> = (props) => {
  return (
    <section className='section-calendar'>
      <h2 className="heading-calendar" >{props.title}</h2>
      <VerticalTimeline>
        {eventsData.map((data, key) => {
          return (
            <VerticalTimelineElement
              className="vertical-timeline-element--work"
              date={data.date}
              iconStyle={{ background: 'rgb(33, 150, 243)', color: '#fff' }}
              key={key}
            >
              <h3 className="vertical-timeline-element-title">{data.title}</h3>
              <h4 className="vertical-timeline-element-subtitle">{data.place}</h4>
              <p>
                {data.description}
              </p>
            </VerticalTimelineElement>
          );
        })}
      </VerticalTimeline>
    </section>

  );
};

export default EventsCalendar;