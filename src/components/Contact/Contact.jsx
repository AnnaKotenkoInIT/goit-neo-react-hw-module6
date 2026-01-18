import { FaUser, FaPhoneAlt } from 'react-icons/fa';
import { useDispatch } from 'react-redux';
import { deleteContact } from '../../redux/contactsSlice';
import s from './Contact.module.css';

const Contact = ({ id, name, number }) => {
  const dispatch = useDispatch();
  return (
    <li className={s.contactItem}>
      <div className={s.contactCard}>
        <p className={s.contactTitle}>
          <FaUser className={s.contactIcon} />
          {name}
        </p>
        <p className={s.contactTitle}>
          <FaPhoneAlt className={s.contactIcon} />
          {number}
        </p>
      </div>
      <button className={s.deleteBtn} type="button" onClick={() => dispatch(deleteContact(id))}>
        Delete
      </button>
    </li>
  );
};

export default Contact;
