import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import Button from './Button.jsx';
import Modal from './Modal.jsx';

export default function LogoutButton() {
  const { logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Log out
      </Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Log out of AirVault?"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Stay logged in
            </Button>
            <Button onClick={logout}>Log out</Button>
          </>
        }
      >
        You will need your email and password to log in again.
      </Modal>
    </>
  );
}
