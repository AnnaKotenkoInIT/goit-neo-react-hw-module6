import { useEffect, useState } from 'react';
import ContactForm from './components/ContactForm/ContactForm.jsx';
import SearchBox from './components/SearchBox/SearchBox.jsx';
import ContactList from './components/ContactList/ContactList.jsx';
import initialContacts from './components/ContactList/contacts.json';
import s from './App.module.css';
import { BsPersonFillSlash } from 'react-icons/bs';

const App = () => {
  const [contacts, setContacts] = useState(() => JSON.parse(localStorage.getItem('contacts')) ?? initialContacts);

  const [filter, setFilter] = useState('');

  const visibleContacts = contacts.filter(contact => contact.name.toLowerCase().includes(filter.toLowerCase()));

  const addContacts = newContact => {
    setContacts(prevContacts => [...prevContacts, newContact]);
  };

  const deleteContacts = contactId => {
    setContacts(prevContacts => {
      return prevContacts.filter(contact => contact.id !== contactId);
    });
  };

  useEffect(() => {
    localStorage.setItem('contacts', JSON.stringify(contacts));
  }, [contacts]);

  return (
    <div className={s.container}>
      <h1 className={s.genTitle}>Phonebook</h1>
      <ContactForm onAdd={addContacts} />
      <SearchBox value={filter} onFilter={setFilter} />
      {visibleContacts.length === 0 ? (
        <p className={s.noncontact}>
          There is no such contact <BsPersonFillSlash className={s.noContactIcon} />
        </p>
      ) : (
        <ContactList contacts={visibleContacts} onDelete={deleteContacts} />
      )}
    </div>
  );
};

export default App;
