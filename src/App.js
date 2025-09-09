import './App.css';
import MyClassComponent from './MyClassComponent';
import MyHwComponent from './MyHwComponent';

function App() {
  const hello = 'Hello, React!';
  const component = 'functional component';

  return (
    <div className='App'>
      <header className='App-header'>
        <p>{hello}</p>
        {component === 'functional component' ? (
          <MyHwComponent />
        ) : (
          <MyClassComponent />
        )}
      </header>
    </div>
  );
}

export default App;
