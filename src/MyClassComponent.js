import { Component } from 'react';

class MyClassComponent extends Component {
  constructor(props) {
    super(props);
    this.state = { name: 'React' };
  }

  render() {
    return <h1>Вітаю, {this.state.name}!</h1>;
  }
}

export default MyClassComponent;
