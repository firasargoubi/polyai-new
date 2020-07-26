import React from 'react';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { autumnEvents, formatDate } from './events-data-v2';
import './events-calendar.scss';
import AOS from "aos";
import "aos/dist/aos.css";
import { Collapse } from 'reactstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus, faMinus, IconDefinition } from '@fortawesome/free-solid-svg-icons'



interface EventsCalendarProps {
  title: string;
  function: () => void;
}



class EventsCalendar extends React.Component<{}, { collapse: number | null, icon: IconDefinition }> {

  constructor(props: EventsCalendarProps) {
    super(props);
    AOS.init();
    this.toggle = this.toggle.bind(this);
    this.state = { collapse: null, icon: faPlus };
  }
  toggle(eventID: number) {
    this.setState({ collapse: this.state.collapse === eventID ? null : eventID });
  }
  render() {
    return (
      <section className='section-calendar'>
        <h2 className="heading-calendar" >Calendrier de la session</h2>
        <VerticalTimeline>
          {
            autumnEvents.map((data, key) => {
              return (
                <div key={key}>
                  {
                    data.events().length > 0 &&
                    <div className="circle" data-aos='fade-right' >{data.month}</div>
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
                            <div onClick={() => this.toggle(data.id)} className="details">voir&nbsp;<FontAwesomeIcon icon={this.state.collapse === data.id ? faMinus : faPlus} className="polyai-red" /></div>
                            <Collapse isOpen={this.state.collapse === data.id}>
                              <p>
                                {data.description}
                              </p>
                            </Collapse>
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

    )

  };
};

export default EventsCalendar;

// const EventsCalendar: FunctionComponent<EventsCalendarProps> = (props) => {
//   AOS.init();
//   return (
//     <section className='section-calendar'>
//       <h2 className="heading-calendar" >{props.title}</h2>
//       <VerticalTimeline>
//         {
//           autumnEvents.map((data, key) => {
//             return (
//               <div key={key}>
//                 {
//                   data.events().length > 0 &&
//                   <div className="circle" data-aos='fade-right' >{data.month}</div>
//                 }
//                 <div>
//                   {
//                     data.events().map((data, key) => {
//                       return (
//                         <VerticalTimelineElement
//                           className="vertical-timeline-element--work"
//                           iconStyle={{ background: '#ef4852', color: '#fff' }}
//                           key={key}
//                         >
//                           <h3 className="vertical-timeline-element-title">{data.title}</h3>
//                           <h4 className="vertical-timeline-element-subtitle">{data.place}</h4>
//                           <h4 className="vertical-timeline-element-subtitle">{formatDate(data.date)}</h4>
//                           <p>
//                             {data.description}
//                           </p>
//                         </VerticalTimelineElement>
//                       );
//                     })
//                   }
//                 </div>
//               </div>
//             );
//           }
//           )
//         }
//       </VerticalTimeline>
//     </section>

//   );
// };

// export default EventsCalendar;