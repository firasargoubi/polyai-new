import React, { FunctionComponent, useEffect } from 'react';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { autumnEvents, formatDate } from './events-data-v2';
import './events-calendar.scss';
import AOS from "aos";
import "aos/dist/aos.css";



interface EventsCalendarProps {
  title: string;
  function: () => void;
}

const EventsCalendar: FunctionComponent<EventsCalendarProps> = (props) => {
  useEffect(() => {
    AOS.init();
    AOS.refresh();
  });
  return (
    <section className='section-calendar'>
      <h2 className="heading-calendar" >{props.title}</h2>
      <VerticalTimeline>
        {
          autumnEvents.map((data, key) => {
            return (
              <div key={key}>
                {
                  data.events().length > 0 &&
                  <div className="circle myclass" data-aos='fade-right' >{data.month}</div>
                }
                <div>
                  {
                    data.events().map((data, key) => {
                      return (
                        <VerticalTimelineElement
                          className="vertical-timeline-element--work"
                          iconStyle={{ background: '#ef4852', color: '#fff' }}
                          key={key}
                        >
                          <h3 className="vertical-timeline-element-title">{data.title}</h3>
                          <h4 className="vertical-timeline-element-subtitle">{data.place}</h4>
                          <h4 className="vertical-timeline-element-subtitle">{formatDate(data.date)}</h4>
                          <p>
                            {data.description}
                          </p>
                        </VerticalTimelineElement>
                      );
                    })
                  }
                </div>
              </div>
            );
          }
          )
        }
      </VerticalTimeline>
    </section>

  );
};

export default EventsCalendar;