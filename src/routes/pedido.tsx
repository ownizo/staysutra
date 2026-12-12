import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Frame, useReadyShop } from "@/components/frame";
import { copy } from "@/lib/copy";
import { submitOrder } from "@/lib/order";
import { cartTotal, needsAddress, useShop, type HouseOrder } from "@/lib/store";

export const Route = createFileRoute("/pedido")({ component: Checkout });

function Checkout() {
  const navigate = useNavigate();
  const { lang, lines, ready } = useReadyShop();
  const place = useShop((s) => s.place);
  const t = copy[lang];
  const [house, setHouse] = useState("");
  const [city, setCity] = useState("");
  const [wifi, setWifi] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [recipient, setRecipient] = useState("");
  const [address, setAddress] = useState("");
  const [postcode, setPostcode] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const ship = needsAddress(lines);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!house.trim() || !city.trim() || !wifi.trim() || !password.trim()) {
      setError(t.required);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t.emailBad);
      return;
    }
    if (ship && (!recipient.trim() || !address.trim() || !postcode.trim())) {
      setError(t.required);
      return;
    }
    if (ship && !/^\d{5}$/.test(postcode.trim())) {
      setError(t.postcodeBad);
      return;
    }
    setSending(true);
    setError("");
    const id = `SS-${Math.floor(1000 + Math.random() * 9000)}`;
    try {
      const result = await submitOrder({
        data: {
          id,
          email: email.trim(),
          house: house.trim(),
          city: city.trim(),
          wifi: wifi.trim(),
          password: password.trim(),
          recipient: recipient.trim(),
          address: address.trim(),
          postcode: postcode.trim(),
          phone: phone.trim(),
          items: lines,
          total: cartTotal(lines),
          origin: window.location.origin,
        },
      });
      const order: HouseOrder = {
        id,
        email: email.trim(),
        house: house.trim(),
        city: city.trim(),
        wifi: wifi.trim(),
        password: password.trim(),
        recipient: recipient.trim(),
        address: address.trim(),
        postcode: postcode.trim(),
        phone: phone.trim(),
        items: lines,
        total: cartTotal(lines),
        gelatoId: result.gelatoId,
        gelatoNote: result.gelatoNote,
        mailNote: result.mailNote,
      };
      place(order);
      void navigate({ to: "/listo" });
    } catch {
      setError(t.required);
      setSending(false);
    }
  }

  if (ready && lines.length === 0) {
    return (
      <Frame>
        <main className="mx-auto max-w-xl px-5 py-12">
          <h1 className="font-serif text-4xl">{t.empty}</h1>
          <Link to="/" className="mt-8 inline-flex min-h-11 items-center text-sm text-ink underline">
            {t.browse}
          </Link>
        </main>
      </Frame>
    );
  }

  return (
    <Frame>
      <main className="mx-auto max-w-xl px-5 py-12">
        <h1 className="font-serif text-5xl tracking-tight">{t.orderTitle}</h1>
        <p className="mt-4 text-sm leading-relaxed text-mute">{t.orderLead}</p>
        <form onSubmit={(event) => void submit(event)} className="mt-10 grid gap-5">
          <Field label={t.house} value={house} onChange={setHouse} />
          <Field label={t.city} value={city} onChange={setCity} />
          <Field label={t.wifi} value={wifi} onChange={setWifi} />
          <Field label={t.password} value={password} onChange={setPassword} />
          <Field label={t.email} value={email} onChange={setEmail} type="email" />
          {ship ? (
            <>
              <Field label={t.recipient} value={recipient} onChange={setRecipient} />
              <Field label={t.address} value={address} onChange={setAddress} hint={t.addressHint} />
              <Field label={t.postcode} value={postcode} onChange={setPostcode} />
              <Field label={t.phone} value={phone} onChange={setPhone} type="tel" optional />
            </>
          ) : null}
          {error ? <p className="text-sm text-olive">{error}</p> : null}
          <button type="submit" disabled={sending} className="min-h-11 bg-olive px-5 text-sm text-paper disabled:opacity-60">
            {sending ? t.sending : t.confirm}
          </button>
          <p className="text-sm text-mute">{t.demo}</p>
        </form>
      </main>
    </Frame>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  hint,
  optional = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  hint?: string;
  optional?: boolean;
}) {
  return (
    <label className="grid gap-2 text-sm">
      <span className="text-mute">{label}</span>
      <input
        required={!optional}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-11 border border-line bg-paper px-3 text-ink outline-none focus:border-olive"
      />
      {hint ? <span className="text-xs text-mute">{hint}</span> : null}
    </label>
  );
}
