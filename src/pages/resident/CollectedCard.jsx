import Icon from '../../components/Icon.jsx';
import ParcelBox from '../../components/ParcelBox.jsx';
import { sizeName } from '../../data/building.js';
import { formatDuration, formatWhen } from '../../data/format.js';
import { expiryOf } from '../../data/messages.js';

function waitedText(seconds) {
  if (!Number.isFinite(seconds) || seconds < 60) {
    return 'less than a minute';
  }

  return formatDuration(seconds);
}

export default function CollectedCard({ parcel, index }) {
  const events = parcel.events ?? [];

  const opened = events.find(
    (event) => event.kind === 'opened'
  );

  const arrivedAt = Date.parse(parcel.droppedAt);

  const collectedAt = opened
    ? Date.parse(opened.at)
    : null;

  const expiry = expiryOf(parcel);

  const spare =
    opened &&
    expiry !== null &&
    Number.isFinite(collectedAt)
      ? (expiry - collectedAt) / 1000
      : null;

  return (
    <article
      className="collected-card"
      style={{ '--i': index }}
    >
      <div className="collected-art" aria-hidden="true">
        <ParcelBox
          size={parcel.sizeClass}
          label={[parcel.parcelId]}
          scale={0.78}
        />

        <span className="collected-check">
          <Icon name="check" size={13} strokeWidth={3} />
        </span>
      </div>

      <div className="collected-body">
        <header className="collected-head">
          <span className="collected-door mono">
            {parcel.door}
          </span>

          <span className="collected-size">
            {sizeName(parcel.sizeClass)} locker
          </span>

          <span className="collected-id mono">
            {parcel.parcelId}
          </span>
        </header>

        <ol className="collected-timeline">
          <li>
            <span className="collected-dot" />
            <span className="collected-when-label">
              Arrived
            </span>
            <time>{formatWhen(arrivedAt)}</time>
          </li>

          <li className="is-collected">
            <span className="collected-dot" />
            <span className="collected-when-label">
              Collected
            </span>

            {collectedAt !== null && (
              <time>{formatWhen(collectedAt)}</time>
            )}
          </li>
        </ol>

        {opened && (
          <footer className="collected-foot">
            <span className="collected-waited">
              <Icon name="clock" size={14} />
              {' '}Waited {waitedText(opened.dwellSeconds)}
            </span>

            {spare !== null && spare >= 0 && (
              <span className="pill pill-ok">
                Picked up {formatDuration(spare)} before the code expired
              </span>
            )}
          </footer>
        )}
      </div>
    </article>
  );
}
