import React from "react";
import AOS from "aos";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { Collapse } from "reactstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faMinus } from "@fortawesome/free-solid-svg-icons";
import { Event, autumnEvents, formatDate } from "../resources/events-data-v2";
import "aos/dist/aos.css";
import "react-vertical-timeline-component/style.min.css";
import "../styles/events-calendar.scss";


interface EventsCalendarProps {
  calendarHeading: string;
}

class EventsCalendar extends React.Component<{calendarHeading: string}, { collapse: number | null }> {
  constructor(props: EventsCalendarProps) {
    super(props);
    AOS.init();
    this.toggle = this.toggle.bind(this);
    this.state = { collapse: null };

    this.renderElement = this.renderElement.bind(this);
  }

  toggle(eventKey: number) {
    this.setState({
      collapse: this.state.collapse === eventKey ? null : eventKey,
    });
  }

  renderElement(data: Event, key: number) {
    return (
      <VerticalTimelineElement
        className="vertical-timeline-element--work"
        iconStyle={{ background: "#ef4852", color: "#fff" }}
        key={key}
      >
        <h3 className="vertical-timeline-element-title">{data.title}</h3>
        <h4 className="vertical-timeline-element-subtitle">{data.place}</h4>
        <h4 className="vertical-timeline-element-subtitle">
          {formatDate(data.date)}
        </h4>
        <div onClick={() => this.toggle(key)} className="details">
          voir&nbsp;
          <FontAwesomeIcon
            icon={this.state.collapse === key ? faMinus : faPlus}
            className="polyai-red"
          />
        </div>
        <Collapse isOpen={this.state.collapse === key}>
          <p>{data.description}</p>
        </Collapse>
      </VerticalTimelineElement>
    );
  }

  render() {
    return (
      <section className="section-calendar">
        <h2 className="heading-calendar">{this.props.calendarHeading}</h2>
        <VerticalTimeline>
          {autumnEvents.map((data: any, key: number) => {
            return (
              <div key={key}>
                {data.events().length > 0 && (
                  <div className="circle" data-aos="fade-right">
                    {data.month}
                  </div>
                )}
                <div>{data.events().map(this.renderElement)}</div>
              </div>
            );
          })}
        </VerticalTimeline>
      </section>
    );
  }
}

export default EventsCalendar;
