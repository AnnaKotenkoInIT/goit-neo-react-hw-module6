import { FaUser, FaPhoneAlt } from 'react-icons/fa';
import s from './Contact.module.css';

const Contact = ({ id, name, number, onDelete }) => {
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
      <button className={s.deleteBtn} type="button" onClick={() => onDelete(id)}>
        Delete
      </button>
    </li>
  );
};

export default Contact;
