import { History, Location } from 'history';
import {PureComponent} from 'react';
import {withRouter} from 'react-router-dom';

interface ScrollToTopProps {
  location: Location;
  history: History;
  // ?? send help
  match: any;

}

class ScrollToTop extends PureComponent<ScrollToTopProps> {
  componentDidUpdate(prevProps: ScrollToTopProps) {
    if (this.props.location.pathname !== prevProps.location.pathname) {
      window.scrollTo(0, 0);
    }
  }

  render(): JSX.Element{
    return null;
  }
}

export default withRouter(ScrollToTop);