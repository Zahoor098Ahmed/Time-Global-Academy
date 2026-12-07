import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export default function EnrollmentNotice({ name }) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 5000);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;
  const firstName = name?.trim().split(/\s+/)[0];
  return createPortal(<div className="academy-enrollment-overlay">
    <div className="academy-enrollment-notice">
      <button type="button" aria-label="Dismiss enrolment confirmation" onClick={() => setVisible(false)}>×</button>
      <div role="status">
        <span className="academy-enrollment-check" aria-hidden="true">✓</span>
        <strong>{firstName ? <>Thank you, <bdi>{firstName}</bdi>!</> : 'Thank you!'}</strong>
        <p>Your enrolment request has been received. We’ll contact you about the next batch.</p>
      </div>
    </div>
  </div>, document.body);
}
