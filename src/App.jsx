import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';

import ContactForm from './components/ContactForm/ContactForm';
import ContactList from './components/ContactForm/ContactList/ContactList';
import SearchBox from './components/SearchBox/SearchBox';

import styles from './App.module.css';
import { selectContacts, selectError, selectLoading } from './redux/contactsSlice';
import { fetchContacts } from './redux/contactsOps';

function App() {
  const dispatch = useDispatch();
  const contacts = useSelector(selectContacts);
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Phonebook</h1>
            <p className={styles.subtitle}>Add, find and manage your contacts</p>
          </div>
        </header>

        <main className={styles.grid}>
          <section className={styles.leftCol}>
            <h2 className={styles.sectionTitle}>New contact</h2>
            <ContactForm />
          </section>

          <section className={styles.rightCol}>
            <h2 className={styles.sectionTitle}>Contacts</h2>

            {loading && <p className={styles.empty}>Loading contacts...</p>}
            {error && (
              <p className={styles.empty}>Failed to load contacts: {error}</p>
            )}

            {contacts.length > 0 ? (
              <>
                <SearchBox />
                <ContactList />
              </>
            ) : (
              <p className={styles.empty}>
                No contacts yet. Add your first contact on the left.
              </p>
            )}
          </section>
        </main>

        <Toaster position="top-right" reverseOrder={false} />
      </div>
    </div>
  );
}

export default App;
