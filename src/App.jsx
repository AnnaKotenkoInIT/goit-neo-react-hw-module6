import ContactForm from './components/ContactForm/ContactForm.jsx';
import SearchBox from './components/SearchBox/SearchBox.jsx';
import ContactList from './components/ContactList/ContactList.jsx';
import s from './App.module.css';
import { BsPersonFillSlash } from 'react-icons/bs';
import { useSelector } from 'react-redux';
import { selectFilteredContacts } from './redux/selectors.js';

const App = () => {
  const filteredData = useSelector(selectFilteredContacts);

  return (
    <div className={s.container}>
      <h1 className={s.genTitle}>Phonebook</h1>
      <ContactForm />
      <SearchBox />
      {filteredData.length === 0 ? (
        <p className={s.noncontact}>
          There is no such contact <BsPersonFillSlash className={s.noContactIcon} />
        </p>
      ) : (
        <ContactList />
      )}
    </div>
  );
};

export default App;
