import Contact from '../Contact/Contact';
import { useSelector } from 'react-redux';
import { selectContacts, selectNameFilter } from '../../redux/selectors';
import s from './ContactList.module.css';

const ContactList = () => {
  const contacts = useSelector(selectContacts);
  const filters = useSelector(selectNameFilter);

  const filteredData = contacts.filter(item => item.name.toLowerCase().includes(filters.toLowerCase()));

  return (
    <ul className={s.contactList}>
      {filteredData.map(({ id, name, number }) => (
        <Contact key={id} id={id} name={name} number={number} />
      ))}
    </ul>
  );
};

export default ContactList;
