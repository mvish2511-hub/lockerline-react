
import { api } from '../api.js';

export async function parcelsOf(flat) {
  const inbox = await api.get(`/phones/${flat}/messages`);

  const messages =
    inbox.status === 200 ? inbox.body.messages ?? [] : [];

  const answers = await Promise.all(
    messages.map((message) =>
      api.get(`/parcels/${message.parcelId}`)
    )
  );

  return messages
    .map((message, index) => ({
      message,
      parcel: answers[index]?.body,
    }))
    .filter((item) => item.parcel?.parcelId)
    .sort(
      (a, b) =>
        Date.parse(a.parcel.droppedAt) -
        Date.parse(b.parcel.droppedAt)
    );
}

export async function waitingFor(flat) {
  return (await parcelsOf(flat)).filter(
    (item) => item.parcel.state === 'holding'
  );
}
