import React, { useState, useEffect } from "react";
import { Contact } from "./components/PTIT_CNTT3_IT104_De10/types";
import { Card } from "antd";
import Header from "./components/PTIT_CNTT3_IT104_De10/Header";
import ContactForm from "./components/PTIT_CNTT3_IT104_De10/ContactForm";
import ContactList from "./components/PTIT_CNTT3_IT104_De10/ContactList";

const App: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("contacts");
    if (stored) setContacts(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  const addContact = (contact: Contact) => {
    setContacts([...contacts, contact]);
  };

  const updateContact = (updated: Contact) => {
    setContacts(contacts.map((c) => (c.id === updated.id ? updated : c)));
    setEditingContact(null);
  };

  const deleteContact = (id: string) => {
    setContacts(contacts.filter((c) => c.id !== id));
  };

  return (
    <div style={{ maxWidth: 900, margin: "20px auto" }}>
      <Card>
        <Header />
        <ContactForm
          onAdd={addContact}
          onUpdate={updateContact}
          editingContact={editingContact}
          contacts={contacts}
        />
        <ContactList
          contacts={contacts}
          onEdit={setEditingContact}
          onDelete={deleteContact}
        />
      </Card>
    </div>
  );
};

export default App;