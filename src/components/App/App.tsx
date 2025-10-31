import Input from '../Input/Input';
import Toast from '../Toast/Toast';
import css from './App.module.css';

function App() {

  return (
    <div className={css.container}>
      <Input />
      <Toast/>
    </div>
  )
}

export default App
