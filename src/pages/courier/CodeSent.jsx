
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { residentOf } from '../../data/building.js';
import { formatWhen } from '../../data/format.js';

export default function CodeSent({ flat, expiresAt }) {
  const [delivered, setDelivered] = useState(false);
  const family = residentOf(flat)?.name;

  useEffect(() => {
    const timer = setTimeout(() => setDelivered(true), 1400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`code-sent${delivered ? ' is-delivered' : ''}`}
      role="status"
      aria-live="polite"
    >
      <span className="code-sent-icon">
        <Icon name="message" size={18} strokeWidth={2} />
        {delivered && (
          <span className="code-sent-dot" aria-hidden="true" />
        )}
      </span>

      <div className="code-sent-body" key={delivered ? 'delivered' : 'sending'}>
        {delivered ? (
          <>
            <p className="code-sent-title">
              Pickup code sent to Flat {flat}
            </p>
            <p className="code-sent-text">
              <span className="code-sent-tick">
                <Icon name="check" size={11} strokeWidth={3} />
              </span>
              SMS delivered to the {family} family
            </p>
            {expiresAt && (
              <p className="code-sent-text">
                The code is valid until {formatWhen(Date.parse(expiresAt))}, counted from the drop.
              </p>
            )}
          </>
        ) : (
          <>
            <p className="code-sent-title">
              Sending the pickup code to Flat {flat}
            </p>
            <p className="code-sent-typing" aria-label="sending">
              <i /><i /><i />
            </p>
          </>
        )}
      </div>

      {delivered && (
        <Link to={`/resident?flat=${flat}`} className="link-btn code-sent-link">
          See as resident
        </Link>
      )}
    </div>
  );
}
